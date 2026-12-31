import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, BookOpen, Info, X } from "lucide-react";
import Diagram from "./Diagram";
import { Link, useLocation } from "wouter";
import { featured, lessonHref, type Lesson } from "./lessons";
import "./learning.css";
import LiftSketch from "./LiftSketch";

function Note({
  lesson,
  index,
  close,
}: {
  lesson: Lesson & { pages: string };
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
        <Link className="note-slides" href={lessonHref(lesson)}>
          Open lesson slides <ArrowRight />
        </Link>
        <small>
          Further reading · <cite>Appointed Person for Lifting Operations</cite>
          , {/^\d+$/.test(lesson.pages) ? "p." : "pp."} {lesson.pages}. For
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
  returnTo,
}: {
  lessons?: Lesson[];
  heading?: string;
  label?: string;
  returnTo?: string;
}) {
  const [, navigate] = useLocation();
  const row = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number>();
  const note = active === undefined ? undefined : lessons[active];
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
    const target = lessons.findIndex(l => lessonHref(l) === returnTo);
    if (target >= 0) {
      const card = el.children[target] as HTMLElement;
      el.scrollTo({
        left:
          card.getBoundingClientRect().left -
          el.getBoundingClientRect().left +
          el.scrollLeft,
        behavior: "instant",
      });
      card.querySelector("a")?.focus({ preventScroll: true });
    }
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    el.addEventListener("scroll", measure);
    return () => {
      observer.disconnect();
      el.removeEventListener("scroll", measure);
    };
  }, [lessons.length, returnTo]);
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
        {!heading && (
          <div className="learning-intro">
            <p>
              Explore illustrated lessons, practise real-world scenarios and
              take a short exam.
            </p>
            <Link className="primary learning-link" href="/learning">
              <BookOpen aria-hidden="true" /> Open LiftKit Learning{" "}
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        )}
        <div className="lesson-tools">
          {!heading && <strong>Featured notes</strong>}
          <div>
            {heading && lessons.length > 1 && (
              <select
                aria-label="Jump to lesson"
                value=""
                onChange={e => navigate(e.target.value)}
              >
                <option value="" disabled>
                  Jump to lesson
                </option>
                {lessons.map((lesson, i) => (
                  <option key={lesson.title} value={lessonHref(lesson)}>
                    {i + 1} · {lesson.title}
                  </option>
                ))}
              </select>
            )}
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
              {l.drawing ? (
                <div className="drawing-preview">
                  <LiftSketch drawing={l.drawing} />
                </div>
              ) : (
                <Diagram index={l.art} position={i} />
              )}
              <h3>{l.title}</h3>
              <p>{l.summary}</p>
              {heading ? (
                <Link
                  className="lesson-open"
                  href={lessonHref(l)}
                  aria-label={"Start lesson on " + l.title}
                >
                  Start lesson <ArrowRight />
                  <span>4 slides</span>
                </Link>
              ) : (
                <button
                  aria-label={"Read this note on " + l.title}
                  aria-haspopup="dialog"
                  onClick={() => setActive(i)}
                >
                  Read this note <ArrowRight />
                </button>
              )}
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
        {active !== undefined && note && !note.drawing && (
          <Note
            lesson={note}
            index={active}
            close={() => setActive(undefined)}
          />
        )}
      </div>
    </section>
  );
}
