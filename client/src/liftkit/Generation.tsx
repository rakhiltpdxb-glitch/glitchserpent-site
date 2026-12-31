import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Calculator,
  Check,
  CloudUpload,
  Download,
  FileCheck2,
  FileText,
  Files,
  LockKeyhole,
  RefreshCw,
  ScanLine,
  Trash2,
  X,
  LoaderCircle,
} from "lucide-react";
import type { Draft } from "@shared/liftkit";
import {
  looksLikePlan,
  maxPlanBytes,
  maxPlanMiB,
  planAccept,
  planFileType,
} from "@shared/planFiles";
import {
  outputs,
  readDocuments,
  type Documents,
  type Mode,
  type Output,
} from "@shared/generation";
import { requestEngine } from "./api";
import drawing from "./crane.svg";

export function useEngine(account: string) {
  const [state, setState] = useState<"checking" | "offline" | "ready">(
    "checking"
  );
  const [refresh, setRefresh] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    let active = true;
    setState("checking");
    requestEngine(account, controller.signal)
      .then(
        async response =>
          response.ok && (await response.json()).available === true
      )
      .catch(() => false)
      .then(ok => {
        clearTimeout(timeout);
        if (active) setState(ok ? "ready" : "offline");
      });
    return () => {
      active = false;
      clearTimeout(timeout);
      controller.abort();
    };
  }, [account, refresh]);
  return { state, retry: () => setRefresh(n => n + 1) };
}
type Engine = ReturnType<typeof useEngine>;

function Connection({ engine }: { engine: Engine }) {
  const checking = engine.state === "checking";
  return (
    <div className="connection">
      <span role="status" className={engine.state}>
        {checking
          ? "Checking engine…"
          : engine.state === "ready"
            ? "Engine connected"
            : "Engine offline"}
      </span>
      {engine.state === "offline" && (
        <button
          type="button"
          aria-label="Check engine connection"
          title="Check engine connection"
          onClick={engine.retry}
        >
          <RefreshCw />
        </button>
      )}
    </div>
  );
}

const descriptions = {
  drawing: {
    icon: ScanLine,
    label: "Lifting drawing",
    description: "Crane setup and load layout",
  },
  report: {
    icon: Calculator,
    label: "Calculation report",
    description: "Engineering calculations",
  },
  full: {
    icon: Files,
    label: "Full plan PDF",
    description: "Drawing and report together",
  },
};

function DownloadLink({ file, kind }: { file: Blob; kind: Output }) {
  const [url, setUrl] = useState<string>();
  useEffect(() => {
    const href = URL.createObjectURL(file);
    setUrl(href);
    return () => URL.revokeObjectURL(href);
  }, [file]);
  return (
    <a
      href={url}
      download={`liftkit-${kind}.pdf`}
      aria-label={`Download ${descriptions[kind].label}`}
      className="download"
    >
      <Download /> PDF
    </a>
  );
}

function DocumentList({
  mode,
  documents,
}: {
  mode: Mode;
  documents?: Documents;
}) {
  return (
    <ul className="documents">
      {outputs[mode].map(key => {
        const { icon: Icon, label, description } = descriptions[key];
        const file = documents?.[key];
        return (
          <li key={key}>
            <span className="doc-icon">
              <Icon />
            </span>
            <div>
              <strong>{label}</strong>
              <small>{description}</small>
            </div>
            {file ? (
              <DownloadLink file={file} kind={key} />
            ) : (
              <span className="pdf">PDF</span>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function ResultsPanel({
  mode,
  documents,
  engine,
}: {
  mode: Mode;
  documents?: Documents;
  engine: Engine;
}) {
  return (
    <aside className="panel engine" aria-label="Plan results">
      <img src={drawing} alt="" />
      <div className="outputs">
        <div className="line">
          <h2>
            {documents
              ? "Downloads"
              : mode === "full"
                ? "Plan outputs"
                : "Drawing only"}
          </h2>
          <Connection engine={engine} />
        </div>
        <DocumentList mode={mode} documents={documents} />
        {mode === "drawing" && !documents && (
          <p>
            The uploaded plan is used for the drawing only. No calculation
            report is requested.
          </p>
        )}
        <p className="safety">
          {documents
            ? "Download before editing or leaving. Have a qualified engineer check the results before use."
            : "Drafts are unchecked. Do not use them for lifting."}
        </p>
      </div>
    </aside>
  );
}

const fileSize = (file: File) =>
  file.size < 1024 * 1024
    ? Math.ceil(file.size / 1024) + " KB"
    : (file.size / (1024 * 1024)).toFixed(1) + " MB";

export function PlanUpload({
  file,
  onChange,
  onReview,
}: {
  file?: File;
  onChange: (file?: File) => void;
  onReview: () => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);
  const [checking, setChecking] = useState(false);
  const sequence = useRef(0);
  useEffect(
    () => () => {
      sequence.current++;
    },
    []
  );
  async function select(files: FileList | null) {
    if (!files?.length) return;
    const id = ++sequence.current;
    const plan = files[0];
    setError("");
    setChecking(true);
    onChange();
    try {
      if (files.length !== 1) throw new Error("Select a single lifting plan.");
      const type = planFileType(plan);
      if (!type)
        throw new Error("Choose a PDF, Excel (.xlsx) or Word (.docx) plan.");
      if (plan.size > maxPlanBytes)
        throw new Error(`Choose a plan up to ${maxPlanMiB} MB.`);
      if (!(await looksLikePlan(plan, type)))
        throw new Error(
          "This file is incomplete or unsupported. Export a new PDF, .xlsx or .docx file without a password or macros."
        );
      if (id === sequence.current) onChange(plan);
    } catch (e) {
      if (id === sequence.current)
        setError(e instanceof Error ? e.message : "Cannot open this file.");
    } finally {
      if (id === sequence.current) setChecking(false);
    }
  }
  return (
    <section className="editor-content upload-plan">
      <div>
        <h2>Upload a lifting plan</h2>
        <p>Use an existing plan to request a drawing-only PDF.</p>
      </div>
      <input
        ref={input}
        hidden
        type="file"
        aria-label="Lifting plan file"
        accept={planAccept}
        onChange={event => {
          void select(event.target.files);
          event.target.value = "";
        }}
      />
      <div
        className={"dropzone" + (dragging ? " dragging" : "")}
        onDragOver={event => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={event => {
          if (
            !(event.relatedTarget instanceof Node) ||
            !event.currentTarget.contains(event.relatedTarget)
          )
            setDragging(false);
        }}
        onDrop={event => {
          event.preventDefault();
          setDragging(false);
          void select(event.dataTransfer.files);
        }}
      >
        {file ? (
          <>
            <FileCheck2 />
            <strong>{file.name}</strong>
            <span>{fileSize(file)} · Selected on this device</span>
            <div className="buttons">
              <button
                className="secondary"
                onClick={() => input.current?.click()}
              >
                Replace file
              </button>
              <button className="danger" onClick={() => onChange()}>
                <Trash2 />
                Remove
              </button>
            </div>
          </>
        ) : (
          <>
            <CloudUpload />
            <strong>
              {checking ? "Checking file…" : "Drop your plan here"}
            </strong>
            <span>
              PDF, Excel (.xlsx) or Word (.docx) · Up to {maxPlanMiB} MB
            </span>
            <button
              className="secondary"
              disabled={checking}
              onClick={() => input.current?.click()}
            >
              Choose file
            </button>
          </>
        )}
      </div>
      {error && <div role="alert">{error}</div>}
      <div className="line save">
        <span className="local">
          <LockKeyhole />
          Stays on this device until you generate.
        </span>
        <button
          className="primary"
          disabled={!file || checking}
          onClick={onReview}
        >
          Review file <ArrowRight />
        </button>
      </div>
    </section>
  );
}

export type GenerationInput =
  | { mode: "full"; draft: Draft }
  | { mode: "drawing"; file: File };

export function Review({
  account,
  input,
  engine,
  documents,
  onResult,
  close,
}: {
  account: string;
  input: GenerationInput;
  engine: Engine;
  documents?: Documents;
  onResult: (documents: Documents) => void;
  close: () => void;
}) {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const controller = useRef<AbortController | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    dialog.current?.showModal();
    return () => controller.current?.abort();
  }, []);
  async function generate() {
    if (busy || engine.state !== "ready") return;
    setError("");
    setBusy(true);
    const task = new AbortController();
    controller.current = task;
    const timeout = setTimeout(() => task.abort(), 120000);
    try {
      const response = await requestEngine(
        account,
        task.signal,
        input.mode === "full" ? JSON.stringify(input.draft) : input.file
      );
      if (response.status === 503) engine.retry();
      if ([400, 413, 415, 422].includes(response.status)) {
        setError(
          "This plan could not be processed. Review the inputs and try again."
        );
        return;
      }
      if (!response.ok) throw new Error();
      const result = await readDocuments(await response.formData(), input.mode);
      if (!result) throw new Error();
      if (!task.signal.aborted) onResult(result);
    } catch {
      setError(
        task.signal.aborted
          ? "The request timed out. Try again."
          : "Couldn’t retrieve the requested PDFs. Please try again."
      );
    } finally {
      clearTimeout(timeout);
      setBusy(false);
    }
  }
  const full = input.mode === "full";
  return (
    <dialog
      ref={dialog}
      onCancel={close}
      aria-labelledby="review-title"
      className="review"
    >
      <div className="line">
        <h2 id="review-title">
          {documents
            ? "Downloads"
            : full
              ? "Review lift details"
              : "Review file"}
        </h2>
        <button aria-label="Close" onClick={close}>
          <X />
        </button>
      </div>
      {documents ? (
        <>
          <p role="status">
            Your {full ? "plan documents are" : "drawing PDF is"} ready to
            download. Have a qualified engineer check the results before use.
          </p>
          <DocumentList mode={input.mode} documents={documents} />
          <button className="primary" onClick={close}>
            <Check />
            Done
          </button>
        </>
      ) : (
        <>
          {full ? (
            <dl>
              <div>
                <dt>Plan name</dt>
                <dd>{input.draft.name}</dd>
              </div>
              <div>
                <dt>Crane model</dt>
                <dd>{input.draft.craneModel}</dd>
              </div>
              <div>
                <dt>Load weight</dt>
                <dd>{input.draft.loadWeight} t</dd>
              </div>
              <div>
                <dt>Working radius</dt>
                <dd>{input.draft.workingRadius} m</dd>
              </div>
              <div>
                <dt>Boom length</dt>
                <dd>{input.draft.boomLength} m</dd>
              </div>
              <div>
                <dt>Rigging</dt>
                <dd>{input.draft.rigging}</dd>
              </div>
            </dl>
          ) : (
            <div className="source-file">
              <FileText />
              <strong>{input.file.name}</strong>
              <span>{fileSize(input.file)}</span>
            </div>
          )}
          <p>
            {full
              ? "Request the lifting drawing, calculation report and combined plan PDF."
              : "Request one lifting drawing in PDF format. No calculations or report."}
          </p>
          <Connection engine={engine} />
          {engine.state === "offline" && (
            <p>
              Generation is unavailable.{" "}
              {full
                ? "You can still save your draft."
                : controller.current
                  ? "Check the connection and try again."
                  : "Your file has not been sent."}
            </p>
          )}
          {error && <div role="alert">{error}</div>}
          <div className="buttons">
            <button className="secondary" onClick={close}>
              {busy ? "Cancel" : "Back"}
            </button>
            <button
              className="primary"
              onClick={generate}
              disabled={busy || engine.state !== "ready"}
            >
              {busy ? (
                <>
                  <LoaderCircle className="spin" />
                  Generating…
                </>
              ) : full ? (
                "Generate full plan"
              ) : (
                "Generate drawing PDF"
              )}
            </button>
          </div>
        </>
      )}
    </dialog>
  );
}
