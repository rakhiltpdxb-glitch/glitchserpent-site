import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  List,
  Minus,
  Plus,
  Upload,
} from "lucide-react";
import {
  getDocument,
  GlobalWorkerOptions,
  type PDFDocumentProxy,
  type RenderTask,
} from "pdfjs-dist/legacy/build/pdf.mjs";
import worker from "pdfjs-dist/legacy/build/pdf.worker.min.mjs?url";
import { fetchBook, installBook } from "../liftkit/api";
import setup from "../../../supabase/book.sql?raw";
import "./book.css";

GlobalWorkerOptions.workerSrc = worker;
const pages = 332;
const fingerprint =
  "16051b82eca04a5cec672a96e6bce77bdfdec89615b7137883c933eb002c190d";
async function matchesEdition(data: ArrayBuffer) {
  const digest = await crypto.subtle.digest("SHA-256", data);
  return (
    Array.from(new Uint8Array(digest), x =>
      x.toString(16).padStart(2, "0")
    ).join("") === fingerprint
  );
}

function BookSetup({ account, retry }: { account: string; retry: () => void }) {
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  async function upload(file: File) {
    setBusy(true);
    setMessage("Checking the study edition…");
    try {
      if (
        file.size > 20 * 1024 * 1024 ||
        !(await matchesEdition(await file.arrayBuffer()))
      )
        throw new Error(
          "Select the edited Lifting-Operations-332.pdf supplied with this reader."
        );
      setMessage("Uploading to private storage…");
      await installBook(account, file);
      retry();
    } catch (e) {
      setMessage(e instanceof Error ? e.message : "Please try again.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="book-message">
      <small>OWNER SETUP</small>
      <h2>Add the private study book</h2>
      <p>
        First, run the setup SQL in your LiftKit project’s Supabase SQL Editor.
        Then select the edited 332-page PDF. Only approved members will have
        access.
      </p>
      <details>
        <summary>View setup SQL</summary>
        <textarea
          aria-label="Book setup SQL"
          readOnly
          value={setup}
          onFocus={e => e.target.select()}
        />
      </details>
      <button
        onClick={() =>
          void navigator.clipboard
            .writeText(setup)
            .then(() => setMessage("Setup SQL copied."))
            .catch(() =>
              setMessage("Open View setup SQL and copy the text manually.")
            )
        }
      >
        Copy setup SQL
      </button>
      <label>
        <Upload />
        Upload private book
        <input
          type="file"
          accept="application/pdf,.pdf"
          disabled={busy}
          onChange={e => {
            const f = e.target.files?.[0];
            e.target.value = "";
            if (f) void upload(f);
          }}
        />
      </label>
      <p role="status">{message}</p>
      <button disabled={busy} onClick={retry}>
        Retry opening the book
      </button>
    </section>
  );
}

type Hotspot = {
  target: number;
  left: string;
  top: string;
  width: string;
  height: string;
};
type Leaf = {
  num: number;
  canvas: HTMLCanvasElement;
  links: Hotspot[];
  text: string;
};
function Sheet({ leaf, go }: { leaf: Leaf; go: (n: number) => void }) {
  const holder = useRef<HTMLDivElement>(null);
  useEffect(() => {
    holder.current?.replaceChildren(leaf.canvas);
  }, [leaf]);
  return (
    <div className="book-sheet" aria-label={"Page " + leaf.num} role="group">
      <div ref={holder} aria-hidden="true" />
      <span className="sr-only">{leaf.text}</span>
      {leaf.links.map(({ target, ...style }, i) => (
        <button
          type="button"
          key={i}
          aria-label={"Open page " + target}
          onClick={() => go(target)}
          style={style}
        />
      ))}
    </div>
  );
}
function Reader({ pdf }: { pdf: PDFDocumentProxy }) {
  const [current, go] = useState(1);
  const [zoom, scale] = useState(0);
  const [wide, setWide] = useState(
    () => matchMedia("(min-width: 850px)").matches
  );
  const [sheets, setSheets] = useState<Leaf[]>([]);
  const [error, setError] = useState(false);
  const [attempt, retry] = useState(0);
  const desk = useRef<HTMLDivElement>(null);
  const swipe = useRef<number[] | null>(null);
  const count = wide && !zoom ? 2 : 1;
  const first = current - ((current - 1) % count);
  const [input, setInput] = useState("1");
  const previous = useRef(first);
  const [direction, setDirection] = useState("");
  useEffect(() => {
    const mq = matchMedia("(min-width: 850px)");
    function resize() {
      setWide(mq.matches);
    }
    mq.addEventListener("change", resize);
    return () => mq.removeEventListener("change", resize);
  }, []);
  function move(delta: number) {
    const next = first + delta * count;
    if (next > 0 && next <= pages) go(next);
  }
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (
        e.target instanceof HTMLInputElement ||
        e.altKey ||
        e.ctrlKey ||
        e.metaKey
      )
        return;
      if (e.key === "ArrowRight") move(1);
      else if (e.key === "ArrowLeft") move(-1);
      else if (e.key === "Home") go(1);
      else if (e.key === "End") go(pages);
      else return;
      e.preventDefault();
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [first, count]);
  useEffect(() => {
    setInput(String(current));
  }, [current]);
  useEffect(() => {
    let stale = false;
    const tasks: RenderTask[] = [];
    setError(false);
    async function render(num: number): Promise<Leaf> {
      const page = await pdf.getPage(num);
      if (stale) throw new Error("Cancelled");
      const viewport = page.getViewport({ scale: zoom > 1 ? 2.65 : 2 });
      const canvas = document.createElement("canvas");
      canvas.width = Math.ceil(viewport.width);
      canvas.height = Math.ceil(viewport.height);
      const task = page.render({ canvas, viewport });
      tasks.push(task);
      try {
        const [, annotations, content] = await Promise.all([
          task.promise,
          page.getAnnotations(),
          page.getTextContent(),
        ]);
        const links: Hotspot[] = [];
        for (const a of annotations) {
          if (a.subtype !== "Link" || !Array.isArray(a.dest)) continue;
          const target = 1 + (await pdf.getPageIndex(a.dest[0]));
          const [x, y] = viewport.convertToViewportPoint(a.rect[0], a.rect[1]);
          const [x2, y2] = viewport.convertToViewportPoint(
            a.rect[2],
            a.rect[3]
          );
          links.push({
            target,
            left: (100 * Math.min(x, x2)) / viewport.width + "%",
            top: (100 * Math.min(y, y2)) / viewport.height + "%",
            width: (100 * Math.abs(x2 - x)) / viewport.width + "%",
            height: (100 * Math.abs(y2 - y)) / viewport.height + "%",
          });
        }
        return {
          num,
          canvas,
          links,
          text: content.items
            .map(item => ("str" in item ? item.str : ""))
            .join(" "),
        };
      } finally {
        page.cleanup();
      }
    }
    Promise.all(Array.from({ length: count }, (_, j) => render(first + j)))
      .then(result => {
        if (stale) return;
        setDirection(
          previous.current === first
            ? ""
            : previous.current < first
              ? "forward"
              : "back"
        );
        previous.current = first;
        setSheets(result);
        desk.current?.scrollTo(0, 0);
      })
      .catch(() => {
        if (!stale) setError(true);
      });
    return () => {
      stale = true;
      tasks.forEach(t => t.cancel());
    };
  }, [pdf, first, count, zoom, attempt]);
  const loading = sheets[0]?.num !== first || sheets.length !== count;
  return (
    <>
      <header className="book-bar">
        <Link href="/learning">
          <ArrowLeft />
          Learning
        </Link>
        <strong>Lifting operations</strong>
        <button onClick={() => go(1)}>
          <List />
          Index
        </button>
        <button
          aria-label="Zoom out"
          disabled={!zoom}
          onClick={() => scale(zoom - 1)}
        >
          <Minus />
        </button>
        <button onClick={() => scale(0)} aria-label="Fit pages">
          Fit
        </button>
        <button
          aria-label="Zoom in"
          disabled={zoom === 3}
          onClick={() => scale(zoom + 1)}
        >
          <Plus />
        </button>
      </header>
      <div
        ref={desk}
        className={"book-desk zoom-" + zoom}
        onTouchStart={e => {
          const t = e.touches[0];
          swipe.current =
            e.touches.length === 1 && !zoom ? [t.clientX, t.clientY] : null;
        }}
        onTouchEnd={e => {
          if (!swipe.current) return;
          const [x, y] = swipe.current;
          swipe.current = null;
          const dx = e.changedTouches[0].clientX - x;
          if (
            Math.abs(dx) > 48 &&
            Math.abs(dx) > Math.abs(e.changedTouches[0].clientY - y) * 1.6
          )
            move(dx < 0 ? 1 : -1);
        }}
      >
        {error ? (
          <div className="book-message" role="alert">
            Page unavailable.{" "}
            <button onClick={() => retry(attempt + 1)}>Retry</button>
          </div>
        ) : (
          sheets.length > 0 && (
            <div
              key={sheets[0].num}
              className={
                "book-spread " +
                direction +
                (sheets.length === 2 ? " paired" : "")
              }
            >
              {sheets.map(leaf => (
                <Sheet key={leaf.num} leaf={leaf} go={go} />
              ))}
            </div>
          )
        )}
        {!error && loading && (
          <span role="status" className="turning">
            Opening page {first}…
          </span>
        )}
      </div>
      <footer className="book-bar">
        <button
          aria-label="Previous page"
          disabled={first === 1}
          onClick={() => move(-1)}
        >
          <ChevronLeft />
        </button>
        <form
          onSubmit={e => {
            e.preventDefault();
            const n = Number(input);
            if (Number.isInteger(n) && n > 0 && n <= pages) go(n);
            else setInput(String(current));
          }}
        >
          <label>
            Page{" "}
            <input
              inputMode="numeric"
              aria-label="Go to page"
              value={input}
              maxLength={3}
              onFocus={e => e.target.select()}
              onChange={e => setInput(e.target.value.replace(/\D/g, ""))}
            />
          </label>
          <span> / {pages}</span>
          <button>Go</button>
        </form>
        <button
          aria-label="Next page"
          disabled={first + count > pages}
          onClick={() => move(1)}
        >
          <ChevronRight />
        </button>
        <span className="sr-only" aria-live="polite">
          Page {first}
          {count === 2 ? " and " + (first + 1) : ""} of {pages}
        </span>
      </footer>
    </>
  );
}

export default function BookReader({
  account,
  owner,
}: {
  account: string;
  owner: boolean;
}) {
  const [pdf, setPdf] = useState<PDFDocumentProxy>();
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  function retry() {
    setFailed(false);
    setAttempt(n => n + 1);
  }
  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    let task: ReturnType<typeof getDocument> | undefined;
    async function open() {
      const data = await fetchBook(account, signal);
      if (!(await matchesEdition(data))) throw new Error("Unexpected edition");
      signal.throwIfAborted();
      task = getDocument({
        data,
        useWasm: false,
        useWorkerFetch: false,
        disableFontFace: true,
        useSystemFonts: true,
      });
      const doc = await task.promise;
      if (!signal.aborted) setPdf(doc);
    }
    void open().catch(() => {
      if (!signal.aborted) setFailed(true);
    });
    return () => {
      controller.abort();
      void task?.destroy();
    };
  }, [account, attempt]);
  return (
    <div className="study-book">
      {pdf ? (
        <Reader pdf={pdf} />
      ) : (
        <>
          <header className="book-bar">
            <Link href="/learning">
              <ArrowLeft />
              Learning
            </Link>
          </header>
          {failed ? (
            owner ? (
              <BookSetup account={account} retry={retry} />
            ) : (
              <div className="book-message" role="alert">
                The study book is unavailable.{" "}
                <button onClick={retry}>Retry</button>
              </div>
            )
          ) : (
            <div className="book-message" role="status">
              Opening Lifting operations…
            </div>
          )}
        </>
      )}
    </div>
  );
}
