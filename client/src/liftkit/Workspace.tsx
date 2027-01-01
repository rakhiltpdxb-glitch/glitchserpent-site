import { Link } from "wouter";
import {
  lazy,
  Suspense,
  useState,
  useEffect,
  useRef,
  type ReactNode,
  type FormEvent,
} from "react";
import {
  BookOpen,
  ArrowRight,
  CloudUpload,
  PencilLine,
  Check,
  FileText,
  FolderOpen,
  LogOut,
  Plus,
  RefreshCw,
  Save,
  Upload,
  Users,
  X,
} from "lucide-react";
import type {
  Draft,
  Equipment,
  Member,
  SavedPlan,
  User,
} from "@shared/liftkit";
import { Brand } from "./Brand";
import { ImportEquipment } from "./EquipmentImport";
import {
  message,
  decide,
  members as listMembers,
  getEquipment,
  savePlan,
  getPlans,
  logout,
} from "./api";
import { completePlan, type Mode, type Documents } from "@shared/generation";
import {
  PlanUpload,
  ResultsPanel,
  Review,
  useEngine,
  type GenerationInput,
} from "./Generation";

const Library = lazy(() => import("../portfolio/Library"));
const blank: Draft = {
  name: "",
  craneModel: "",
  loadWeight: "",
  workingRadius: "",
  boomLength: "",
  rigging: "",
};
const empty: Equipment = { craneModels: [], rigging: [] };

function Modal({
  title,
  children,
  close,
}: {
  title: string;
  children: ReactNode;
  close: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    ref.current?.showModal();
  }, []);
  return (
    <dialog ref={ref} onCancel={close} aria-labelledby="modal-title">
      <div className="line">
        <h2 id="modal-title">{title}</h2>
        <button aria-label="Close" onClick={close}>
          <X />
        </button>
      </div>
      {children}
    </dialog>
  );
}

function Members() {
  const [members, setMembers] = useState<Member[]>();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function update(member?: Member, status?: Member["status"]) {
    if (member && !confirm(`Set access for ${member.email} to ${status}?`))
      return;
    setBusy(true);
    setError("");
    try {
      if (member && status) await decide(member, status);
      setMembers(await listMembers());
    } catch (e) {
      setError(message(e));
    } finally {
      setBusy(false);
    }
  }
  useEffect(() => {
    void update();
  }, []);
  return (
    <>
      <p>
        Confirm each person’s identity independently before granting access.
        Only verified accounts can be approved.
      </p>
      <button className="secondary" onClick={() => update()} disabled={busy}>
        <RefreshCw />
        Refresh requests
      </button>
      {error && <div role="alert">{error}</div>}
      {members?.length === 0 && <p>No access requests yet.</p>}
      {members?.map(member => (
        <div key={member.id} className="member">
          <div className="line">
            <strong>
              <bdi>{member.name}</bdi>
            </strong>
            <small>{member.verified ? member.status : "Unverified"}</small>
          </div>
          <p>
            <bdi>{member.email}</bdi> ·{" "}
            {new Date(member.created).toLocaleDateString()}
          </p>
          <div className="buttons">
            {member.status === "approved" ? (
              <button
                className="secondary danger"
                disabled={busy}
                onClick={() => update(member, "revoked")}
              >
                Revoke access
              </button>
            ) : (
              <button
                className="primary"
                disabled={busy || !member.verified}
                onClick={() => update(member, "approved")}
              >
                <Check />
                Approve
              </button>
            )}
            {member.status === "pending" && (
              <button
                className="secondary danger"
                disabled={busy}
                onClick={() => update(member, "rejected")}
              >
                Reject
              </button>
            )}
          </div>
        </div>
      ))}
    </>
  );
}

function Suggestions({
  label,
  options,
  value,
  set,
}: {
  label: string;
  options: string[];
  value: string;
  set: (value: string) => void;
}) {
  const listId = label.replace(" ", "-");
  return (
    <label>
      {label}
      <span className="field">
        <input
          list={listId}
          required
          pattern=".*\S.*"
          title="Enter a name"
          maxLength={100}
          value={value}
          placeholder={
            options.length ? "Select or type a name" : "Enter crane model"
          }
          onChange={e => set(e.target.value)}
        />
        <datalist id={listId}>
          {options.map(option => (
            <option key={option} value={option} />
          ))}
        </datalist>
      </span>
    </label>
  );
}

export default function Workspace({
  user,
  learning,
  onLogout,
}: {
  user: User;
  learning: boolean;
  onLogout: () => void;
}) {
  const [modal, setModal] = useState<"members" | "import" | "open" | null>(
    null
  );
  const [mode, setMode] = useState<Mode>("full");
  const [file, setFile] = useState<File>();
  const [review, setReview] = useState<GenerationInput>();
  const [documents, setDocuments] = useState<Documents>();
  const engine = useEngine(user.id);
  const [saved, setSaved] = useState<SavedPlan>();
  const [draft, setDraft] = useState<Draft>(blank);
  const [equipment, setEquipment] = useState<Equipment>(empty);
  const [plans, setPlans] = useState<SavedPlan[]>([]);
  const [error, setError] = useState("");
  const [feedback, setFeedback] = useState("");
  const [busy, setBusy] = useState(false);
  const name = useRef<HTMLInputElement>(null);
  const dirty = JSON.stringify(draft) !== JSON.stringify(saved?.draft ?? blank);
  useEffect(() => {
    getEquipment(user.id)
      .then(setEquipment)
      .catch(e => setError(message(e)));
  }, [user.id]);
  useEffect(() => {
    if (!dirty) return;
    function warn(event: BeforeUnloadEvent) {
      event.preventDefault();
      event.returnValue = true;
    }
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);
  function canLeave() {
    return !dirty || confirm("Discard your unsaved changes?");
  }
  function change(key: keyof Draft, value: string) {
    setDocuments(undefined);
    setDraft({ ...draft, [key]: value });
    setFeedback("");
    setError("");
  }
  function switchMode(next: Mode) {
    if (mode === next) return;
    setMode(next);
    setDocuments(undefined);
    setError("");
  }
  function select(item?: SavedPlan) {
    switchMode("full");
    setDocuments(undefined);
    setFile(undefined);
    setSaved(item);
    setDraft(item?.draft ?? blank);
    setModal(null);
    setFeedback("");
    setError("");
  }
  async function perform(work: () => Promise<void>) {
    setBusy(true);
    setError("");
    setFeedback("");
    try {
      await work();
    } catch (e) {
      setError(message(e));
    } finally {
      setBusy(false);
    }
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const submitter = (event.nativeEvent as SubmitEvent).submitter;
    if (submitter?.getAttribute("value") !== "save") {
      const result = completePlan.safeParse(draft);
      if (result.success) {
        setError("");
        setReview({ mode: "full", draft: result.data });
      } else {
        setError(
          "Complete all six fields with positive measurements before reviewing."
        );
      }
      return;
    }
    void perform(async () => {
      const result = await savePlan(user.id, draft, saved?.id);
      setDraft(result.draft);
      setSaved(result);
      setFeedback("Draft saved");
    });
  }
  return (
    <div className={learning ? "portfolio member-learning" : "workspace"}>
      <header className="member-header">
        <div className="wrap line">
          <Brand />
          <Link className="member-link" href={learning ? "/" : "/learning"}>
            {learning ? (
              <FolderOpen aria-hidden="true" />
            ) : (
              <BookOpen aria-hidden="true" />
            )}
            {learning ? "Lifting plans" : "Learning"}
          </Link>
          <div className="buttons">
            <span className="identity">
              <span aria-hidden="true">
                {user.name.slice(0, 1).toUpperCase()}
              </span>
              <span>{user.name}</span>
            </span>
            {user.owner && (
              <button onClick={() => setModal("members")}>
                <Users />
                Manage access
              </button>
            )}
            <button
              disabled={busy}
              onClick={() => {
                if (canLeave())
                  void perform(async () => {
                    await logout();
                    onLogout();
                  });
              }}
            >
              <LogOut />
              Sign out
            </button>
          </div>
        </div>
      </header>
      {learning && (
        <main>
          <Suspense fallback={<p role="status">Loading lessons…</p>}>
            <Library key={user.id} account={user.id} owner={user.owner} />
          </Suspense>
        </main>
      )}
      <main className="wrap" hidden={learning}>
        <div className="line title">
          <div>
            <span className="eyebrow">LiftKit Engineering</span>
            <h1>Lifting plans</h1>
          </div>
          <div className="buttons">
            <button
              className="secondary"
              disabled={busy}
              onClick={() =>
                perform(async () => {
                  setPlans(await getPlans(user.id));
                  setModal("open");
                })
              }
            >
              <FolderOpen />
              Open existing plan
            </button>
            <button
              className="primary"
              disabled={busy}
              onClick={() => {
                if (canLeave()) {
                  select();
                  requestAnimationFrame(() => name.current?.focus());
                  setFeedback("New draft started");
                }
              }}
            >
              <Plus />
              Create new lifting plan
            </button>
          </div>
        </div>
        {error && <div role="alert">{error}</div>}
        <div className="work-grid">
          <div className="panel editor">
            <div className="modes" role="group" aria-label="Plan source">
              <button
                disabled={busy}
                aria-pressed={mode === "full"}
                onClick={() => switchMode("full")}
              >
                <PencilLine />
                Enter lift details
              </button>
              <button
                disabled={busy}
                aria-pressed={mode === "drawing"}
                onClick={() => switchMode("drawing")}
              >
                <CloudUpload />
                Upload plan
              </button>
            </div>
            {mode === "drawing" ? (
              <PlanUpload
                file={file}
                onChange={next => {
                  setFile(next);
                  setDocuments(undefined);
                }}
                onReview={() => {
                  if (file) setReview({ mode: "drawing", file });
                }}
              />
            ) : (
              <form className="editor-content" onSubmit={submit}>
                <div className="line">
                  <h2>Lift details</h2>
                  <button
                    className="link"
                    disabled={busy}
                    type="button"
                    onClick={() => setModal("import")}
                  >
                    <Upload />
                    Import equipment data
                  </button>
                </div>
                <fieldset disabled={busy}>
                  <label>
                    Plan name
                    <span className="field">
                      <input
                        ref={name}
                        required
                        pattern=".*\S.*"
                        title="Enter a plan name"
                        maxLength={100}
                        placeholder="Enter a plan name"
                        value={draft.name}
                        onChange={e => change("name", e.target.value)}
                      />
                    </span>
                  </label>
                  <div className="equipment-row">
                    <Suggestions
                      label="Crane model"
                      value={draft.craneModel}
                      options={equipment.craneModels}
                      set={value => change("craneModel", value)}
                    />
                    <Suggestions
                      label="Rigging"
                      value={draft.rigging}
                      options={
                        equipment.rigging.length
                          ? equipment.rigging
                          : [
                              "Wire rope sling",
                              "Chain sling",
                              "Webbing sling",
                              "Round sling",
                            ]
                      }
                      set={value => change("rigging", value)}
                    />
                  </div>
                  <div className="measurements">
                    {(
                      [
                        ["loadWeight", "Load weight", "t"],
                        ["workingRadius", "Working radius", "m"],
                        ["boomLength", "Boom length", "m"],
                      ] as const
                    ).map(([key, label, unit]) => (
                      <label key={key}>
                        {label}
                        <span className="field">
                          <input
                            type="text"
                            inputMode="decimal"
                            placeholder="0.00"
                            pattern="(?=.*[1-9])[0-9]+([.][0-9]+)?"
                            required
                            title="Enter a positive decimal number"
                            maxLength={24}
                            value={draft[key]}
                            onChange={e => change(key, e.target.value)}
                          />
                          {unit}
                        </span>
                      </label>
                    ))}
                  </div>
                  <div className="line save">
                    <span role="status">
                      {feedback ||
                        (dirty
                          ? "Unsaved changes"
                          : saved
                            ? "Saved draft"
                            : "New draft")}
                    </span>
                    <div className="buttons">
                      <button
                        className="secondary"
                        type="submit"
                        value="save"
                        formNoValidate
                      >
                        <Save /> Save draft
                      </button>
                      <button className="primary" type="submit" value="review">
                        Review plan <ArrowRight />
                      </button>
                    </div>
                  </div>
                </fieldset>
              </form>
            )}
          </div>
          <ResultsPanel mode={mode} documents={documents} engine={engine} />
        </div>
      </main>
      {review && (
        <Review
          account={user.id}
          input={review}
          engine={engine}
          documents={documents}
          onResult={setDocuments}
          close={() => setReview(undefined)}
        />
      )}
      {modal && (
        <Modal
          close={() => setModal(null)}
          title={
            modal === "members"
              ? "Manage access"
              : modal === "import"
                ? "Import equipment data"
                : "Open existing plan"
          }
        >
          {modal === "members" ? (
            <Members />
          ) : modal === "import" ? (
            <ImportEquipment
              account={user.id}
              current={equipment}
              onImport={data => {
                setEquipment(data);
                setModal(null);
                setFeedback("Equipment imported");
              }}
            />
          ) : plans.length === 0 ? (
            <p>
              No saved plans yet. Give your first plan a name and select Save
              draft.
            </p>
          ) : (
            plans.map(item => (
              <button
                key={item.id}
                className="plan"
                onClick={() => {
                  if (canLeave()) select(item);
                }}
              >
                <FileText />
                <span>
                  {item.draft.name}
                  <small>{new Date(item.updated).toLocaleString()}</small>
                </span>
              </button>
            ))
          )}
        </Modal>
      )}
    </div>
  );
}
