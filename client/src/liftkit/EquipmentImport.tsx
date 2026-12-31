import { useEffect, useRef, useState } from "react";
import {
  ArrowDownToLine,
  ChevronLeft,
  ChevronRight,
  CloudUpload,
  FileText,
  LoaderCircle,
  LockKeyhole,
  Upload,
} from "lucide-react";
import { equipment, type Equipment } from "@shared/liftkit";
import { looksLikePdf } from "@shared/planFiles";
import { getEquipment, importEquipment, message } from "./api";
import { names, equipmentPdfBytes, equipmentPdfMiB } from "./equipmentNames";
import type { EquipmentDocument } from "./equipmentPdf";
import "./equipment.css";

const template = JSON.stringify(
  { craneModels: ["Example crane A"], rigging: ["Example sling A"] },
  null,
  2
);

function Preview({ pdf }: { pdf: EquipmentDocument }) {
  const [number, setNumber] = useState(1);
  const [failed, setFailed] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    let active = true;
    let cancel: (() => void) | undefined;
    setFailed(false);
    async function render() {
      const page = await pdf.getPage(number);
      if (!active || !canvas.current) return;
      const size = page.getViewport({ scale: 1 });
      const viewport = page.getViewport({
        scale: 1500 / Math.max(size.width, size.height),
      });
      canvas.current.width = viewport.width;
      canvas.current.height = viewport.height;
      const task = page.render({
        canvas: canvas.current,
        viewport,
        annotationMode: 0,
      });
      cancel = () => task.cancel();
      await task.promise;
      page.cleanup();
    }
    render().catch(() => {
      if (active) setFailed(true);
    });
    return () => {
      active = false;
      cancel?.();
    };
  }, [pdf, number]);
  return (
    <div className="equipment-preview">
      <div className="line">
        <button
          aria-label="Previous page"
          disabled={number <= 1}
          onClick={() => setNumber(number - 1)}
        >
          <ChevronLeft />
        </button>
        <span>
          Page {number} of {pdf.numPages}
        </span>
        <button
          aria-label="Next page"
          disabled={number >= pdf.numPages}
          onClick={() => setNumber(number + 1)}
        >
          <ChevronRight />
        </button>
      </div>
      {failed && (
        <div role="alert">
          This page could not be displayed. Check the original PDF.
        </div>
      )}
      <canvas
        hidden={failed}
        ref={canvas}
        aria-label={`Equipment PDF page ${number}`}
      />
    </div>
  );
}

type Review = {
  filename: string;
  pdf?: EquipmentDocument;
  craneModels: string;
  rigging: string;
};

export function ImportEquipment({
  account,
  current,
  onImport,
}: {
  account: string;
  current: Equipment;
  onImport: (value: Equipment) => void;
}) {
  const [review, setReview] = useState<Review>();
  const [showPage, setShowPage] = useState(false);
  const [replace, setReplace] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState("");
  const [progress, setProgress] = useState("");
  const [saving, setSaving] = useState(false);
  const source = useRef<HTMLInputElement>(null);
  const pending = useRef<AbortController | null>(null);
  useEffect(() => () => pending.current?.abort(), []);

  function reset() {
    pending.current?.abort();
    setProgress("");
    setError("");
    setReview(undefined);
    setShowPage(false);
    setReplace(false);
  }

  async function select(files: FileList | null, json = false) {
    if (!files?.length) return;
    reset();
    if (files.length !== 1) {
      setError("Select one equipment file at a time.");
      return;
    }
    const file = files[0];
    const task = new AbortController();
    pending.current = task;
    const { signal } = task;
    setProgress("Reading equipment names…");
    try {
      let catalog: Equipment;
      let pdf: EquipmentDocument | undefined;
      if (json) {
        if (!/\.json$/i.test(file.name) || file.size > 65536)
          throw new Error("Select a JSON list up to 64 KB.");
        const parsed = equipment.safeParse(JSON.parse(await file.text()));
        if (!parsed.success)
          throw new Error(
            "Use the equipment JSON template and check the names."
          );
        catalog = parsed.data;
        if (!signal.aborted) setReplace(true);
      } else {
        if (file.size > equipmentPdfBytes)
          throw new Error(
            `Choose an equipment PDF up to ${equipmentPdfMiB} MB.`
          );
        if (!/\.pdf$/i.test(file.name) || !(await looksLikePdf(file)))
          throw new Error("Select a complete PDF file.");
        try {
          const { readEquipmentPdf } = await import("./equipmentPdf");
          ({ catalog, pdf } = await readEquipmentPdf(
            file,
            signal,
            setProgress
          ));
        } catch (e) {
          if (e instanceof Error && e.name === "PasswordException")
            throw new Error(
              "This PDF requires a password. Choose an unlocked copy."
            );
          throw new Error(
            "Could not read this PDF. Try exporting a fresh copy."
          );
        }
      }
      if (!signal.aborted) {
        setShowPage(!catalog.craneModels.length && !catalog.rigging.length);
        setReview({
          filename: file.name,
          pdf,
          craneModels: catalog.craneModels.join("\n"),
          rigging: catalog.rigging.join("\n"),
        });
      }
    } catch (e) {
      if (!signal.aborted) {
        task.abort();
        setProgress("");
        setError(
          e instanceof SyntaxError
            ? "Invalid JSON. Check the template."
            : message(e)
        );
      }
    } finally {
      if (!signal.aborted) setProgress("");
    }
  }

  async function save() {
    if (!review || saving) return;
    setSaving(true);
    setError("");
    try {
      const previous = replace ? undefined : await getEquipment(account);
      if (pending.current?.signal.aborted) return;
      const combine = (key: keyof Equipment) =>
        names([...(previous?.[key] ?? []), review[key]].join("\n"));
      const next = await importEquipment(account, {
        craneModels: combine("craneModels"),
        rigging: combine("rigging"),
      });
      onImport(next);
    } catch (e) {
      setError(message(e));
    } finally {
      setSaving(false);
    }
  }

  const ready = review && (review.craneModels.trim() || review.rigging.trim());
  return (
    <div className="equipment-import">
      {progress ? (
        <div className="dropzone">
          <LoaderCircle className="spin" />
          <strong role="status">{progress}</strong>
          <button className="link" onClick={reset}>
            Cancel
          </button>
        </div>
      ) : !review ? (
        <>
          <p>
            Choose a PDF, then review the crane models and rigging names to add
            to your suggestions.
          </p>
          <input
            ref={source}
            type="file"
            hidden
            aria-label="Equipment PDF"
            accept=".pdf,application/pdf"
            onChange={e => {
              void select(e.target.files);
              e.target.value = "";
            }}
          />
          <div
            className={"dropzone" + (dragging ? " dragging" : "")}
            onDragOver={e => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={e => {
              if (
                !(e.relatedTarget instanceof Node) ||
                !e.currentTarget.contains(e.relatedTarget)
              )
                setDragging(false);
            }}
            onDrop={e => {
              e.preventDefault();
              setDragging(false);
              void select(e.dataTransfer.files);
            }}
          >
            <CloudUpload />
            <strong>Drop your equipment PDF here</strong>
            <span>One PDF up to {equipmentPdfMiB} MB</span>
            <button className="primary" onClick={() => source.current?.click()}>
              <FileText /> Choose PDF
            </button>
          </div>
          <div className="local">
            <LockKeyhole />
            The PDF stays on this device. Only confirmed names are saved.
          </div>
          <details>
            <summary>Use a JSON list instead</summary>
            <input
              aria-label="Equipment JSON"
              type="file"
              accept=".json,application/json"
              onChange={e => {
                void select(e.target.files, true);
                e.target.value = "";
              }}
            />
            <a
              download="liftkit-equipment.json"
              href={
                "data:application/json;charset=utf-8," +
                encodeURIComponent(template)
              }
            >
              <ArrowDownToLine /> JSON template · 64 KB limit
            </a>
          </details>
        </>
      ) : (
        <>
          <div className="source-file">
            <FileText />
            <strong>{review.filename}</strong>
            <button className="link" onClick={reset} disabled={saving}>
              Change
            </button>
          </div>
          <p>
            {ready
              ? "Review and edit the names, one per line."
              : "No names selected. For scanned pages, type the names below."}{" "}
            Leave out ratings and load charts.
          </p>
          {review.pdf && (
            <>
              <button
                className="link"
                aria-expanded={showPage}
                onClick={() => setShowPage(!showPage)}
              >
                <FileText /> {showPage ? "Hide PDF" : "View PDF"}
              </button>
              {showPage && <Preview pdf={review.pdf} />}
            </>
          )}
          <fieldset disabled={saving}>
            {(["craneModels", "rigging"] as const).map(key => (
              <label key={key}>
                {key === "craneModels" ? "Crane models" : "Rigging"}
                <textarea
                  rows={3}
                  spellCheck={false}
                  placeholder={
                    key === "craneModels"
                      ? "One crane model per line"
                      : "One rigging item per line"
                  }
                  value={review[key]}
                  onChange={e => {
                    setReview({ ...review, [key]: e.target.value });
                    setError("");
                  }}
                />
              </label>
            ))}
            {(current.craneModels.length > 0 || current.rigging.length > 0) && (
              <label className="replace-equipment">
                <input
                  type="checkbox"
                  checked={replace}
                  onChange={e => setReplace(e.target.checked)}
                />
                Replace my existing suggestions
              </label>
            )}
            <button className="primary" disabled={!ready} onClick={save}>
              <Upload />
              {saving ? "Saving…" : "Import equipment"}
            </button>
          </fieldset>
        </>
      )}
      {error && <div role="alert">{error}</div>}
    </div>
  );
}
