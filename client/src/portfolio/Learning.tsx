import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Info, X } from "lucide-react";
import Diagram from "./Diagram";
import { Link } from "wouter";
import { lessons as originals } from "./lessons";
import "./learning.css";

export type Lesson = (typeof originals)[number] & {
  art: number;
  chapter: number;
  mistake: string;
};
const chapters = [7, 7, 7, 7, 7, 2, 6, 5];
const pitfalls = [
  "Assuming the balance point is the geometric centre.",
  "Using the full mat area without checking contact.",
  "Measuring along the boom.",
  "Mixing up angles from horizontal and vertical.",
  "Choosing a chart by model alone.",
  "Relying on colour to identify a rating.",
  "Assuming the load split stays constant.",
  "Continuing after site conditions change.",
];
export const featured: Lesson[] = originals.map((l, i) => ({
  ...l,
  art: i,
  chapter: chapters[i],
  mistake: pitfalls[i],
}));
function Note({
  lesson,
  index,
  close,
}: {
  lesson: Lesson;
  index: number;
  close: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [answer, setAnswer] = useState<number>();

  const result = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (answer !== undefined)
      result.current?.scrollIntoView({ block: "nearest" });
  }, [answer]);
  useEffect(() => {
    const el = dialog.current!;
    el.showModal();
    return () => el.close();
  }, []);
  return (
    <dialog
      ref={dialog}
      className="lesson-note"
      aria-labelledby="note-title"
      onCancel={close}
      onClick={e => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div>
        <header>
          <h3 id="note-title">{lesson.title}</h3>
          <button type="button" aria-label="Close note" onClick={close}>
            <X />
          </button>
        </header>
        <Diagram index={lesson.art} position={index} />
        <p>{lesson.detail}</p>
        <p>
          <strong>Example. </strong>
          {lesson.example}
        </p>
        <p>
          <strong>Common mistake. </strong>
          {lesson.mistake}
        </p>
        <fieldset>
          <legend>Check your understanding</legend>
          <p>{lesson.question}</p>
          {lesson.choices.map((choice, i) => (
            <button
              key={choice}
              onClick={() => setAnswer(i)}
              aria-pressed={answer === i}
            >
              {choice}
            </button>
          ))}
          <div ref={result} role="status">
            {answer !== undefined && (
              <p>
                <strong>
                  {answer === lesson.correct ? "Correct. " : "Try again. "}
                </strong>
                {lesson.reason}
              </p>
            )}
          </div>
        </fieldset>
        <small>
          Further reading · Nagarajan Subbaiah,{" "}
          <cite>Appointed Person for Lifting Operations</cite>,{" "}
          {/^\d+$/.test(lesson.pages) ? "p." : "pp."} {lesson.pages}. For
          learning only.
        </small>
      </div>
    </dialog>
  );
}
export default function Learning({
  lessons = featured,
  heading,
  label,
}: {
  lessons?: Lesson[];
  heading?: string;
  label?: string;
}) {
  const row = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number>();
  const [range, setRange] = useState([1, 3]);
  useEffect(() => {
    const el = row.current!;
    function measure() {
      if (lessons.length === 1) {
        setRange([1, 1]);
        return;
      }
      const step =
        el.children[1].getBoundingClientRect().left -
        el.children[0].getBoundingClientRect().left;
      const first = Math.round(el.scrollLeft / step);
      setRange([
        first + 1,
        Math.min(lessons.length, first + Math.round(el.clientWidth / step)),
      ]);
    }
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    el.addEventListener("scroll", measure);
    return () => {
      observer.disconnect();
      el.removeEventListener("scroll", measure);
    };
  }, [lessons.length]);
  function move(dir: number) {
    if (lessons.length < 2) return;
    const el = row.current!;
    const step =
      el.children[1].getBoundingClientRect().left -
      el.children[0].getBoundingClientRect().left;
    el.scrollBy({ left: dir * step });
  }
  return (
    <section
      className="learning"
      id="learning"
      aria-labelledby="learning-heading"
      aria-roledescription="carousel"
      onKeyDown={e => {
        if (
          active === undefined &&
          (e.key === "ArrowLeft" || e.key === "ArrowRight")
        ) {
          e.preventDefault();
          move(e.key === "ArrowRight" ? 1 : -1);
        }
      }}
    >
      <div className={heading ? "library-panel" : "folio-width"}>
        {heading ? (
          <div className="lesson-label">{label}</div>
        ) : (
          <Link href="/learning" className="lesson-label">
            LiftKit / Learning
          </Link>
        )}
        <h2 id="learning-heading">
          {heading ?? (
            <Link href="/learning">
              Lifting fundamentals<span>.</span>
            </Link>
          )}
        </h2>
        <div className="lesson-tools">
          {!heading && <p>Explore the principles behind a lifting plan.</p>}
          <div>
            <span aria-live="polite" aria-atomic="true">
              {range[0]}
              {range[0] !== range[1] && "–" + range[1]} of {lessons.length}
            </span>
            <button
              aria-label="Previous lesson"
              disabled={range[0] === 1}
              onClick={() => move(-1)}
            >
              <ArrowLeft />
            </button>
            <button
              aria-label="Next lesson"
              disabled={range[1] === lessons.length}
              onClick={() => move(1)}
            >
              <ArrowRight />
            </button>
          </div>
        </div>
        <div className="lesson-row" ref={row}>
          {lessons.map((l, i) => (
            <article key={l.title}>
              <Diagram index={l.art} position={i} />
              <h3>{l.title}</h3>
              <p>{l.summary}</p>
              <button
                aria-label={"Read note on " + l.title}
                aria-haspopup="dialog"
                onClick={() => setActive(i)}
              >
                Read note <ArrowRight />
              </button>
            </article>
          ))}
        </div>
        {heading && (
          <progress
            aria-label="Lessons in view"
            value={range[1]}
            max={lessons.length}
          />
        )}
        <p className="lesson-info">
          <Info size={18} />
          For learning only. Always follow the approved lift plan and
          manufacturer’s data.
        </p>
        {active !== undefined && (
          <Note
            lesson={lessons[active]}
            index={active}
            close={() => setActive(undefined)}
          />
        )}
      </div>
    </section>
  );
}
