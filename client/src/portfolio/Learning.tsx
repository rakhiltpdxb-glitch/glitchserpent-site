import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Info,
  SlidersHorizontal,
  LockKeyhole,
  X,
} from "lucide-react";
import Diagram from "./Diagram";
import { Link, useLocation } from "wouter";
import Comparison, { noteActivity } from "./Comparison";
import { lessonHref, lessonId, type Lesson } from "./lessons";
import "./comparison.css";
import "./learning.css";
import { quickNotes, type QuickNote } from "./quickNotes";
import LiftSketch from "./LiftSketch";

const publicNotes = Object.values(quickNotes);

function Note({
  lesson,
  index,
  close,
}: {
  lesson: QuickNote;
  index: number;
  close: () => void;
}) {
  const activity = noteActivity(lessonId(lesson));
  const dialog = useRef<HTMLDialogElement>(null);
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
        {activity ? (
          <Comparison activity={activity} />
        ) : (
          <Diagram index={lesson.art} position={index} />
        )}
        <p>{lesson.detail}</p>
        <p>
          <strong>Example. </strong>
          {lesson.example}
        </p>
        <p>
          <strong>Common mistake. </strong>
          {lesson.mistake}
        </p>
        <div className="note-more">
          <strong>Want to know more?</strong>
          <p>Sign in with an approved account for the full lesson and quiz.</p>
          <Link
            className="primary learning-link"
            href={lessonHref(lesson)}
            onClick={close}
          >
            <LockKeyhole aria-hidden="true" /> Open Learning{" "}
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>
        <small>
          For study only. Follow the approved lift plan and manufacturer’s
          instructions.
        </small>
      </div>
    </dialog>
  );
}
export default function Learning({
  lessons = publicNotes,
  heading,
  label,
  returnTo,
  passed,
}: {
  lessons?: (Lesson | QuickNote)[];
  heading?: string;
  label?: string;
  returnTo?: string;
  passed?: ReadonlySet<string>;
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
        <div className="lesson-label">
          {label ?? "LiftKit / Quick notes"}
          {passed && (
            <span className="quiz-count">
              {lessons.filter(l => passed.has(lessonId(l))).length}/
              {lessons.length} quizzes correct
            </span>
          )}
        </div>
        <h2 id="learning-heading">
          {heading ?? (
            <>
              Lifting fundamentals<span>.</span>
            </>
          )}
        </h2>
        {!heading && (
          <div className="learning-intro">
            <p>
              Explore eight free notes. Try the interactive diagrams, or sign in
              for full lessons and quizzes.
            </p>
            <Link className="primary learning-link" href="/learning">
              <LockKeyhole aria-hidden="true" /> Open Learning{" "}
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        )}
        {!heading && (
          <section className="instructor" aria-labelledby="instructor-name">
            <div className="instructor-body">
              <article>
                <small>MEET YOUR INSTRUCTOR</small>
                <h3 id="instructor-name">
                  NAGARAJAN SUBBAIAH<span>.</span>
                </h3>
                <strong>Senior Appointed Person for Lifting Operations</strong>
                <p>
                  Nagarajan created LiftKit Learning to share what he’s learned
                  in over 10 years of lifting operations at onshore, offshore
                  and island sites across the UAE.
                </p>
              </article>
              <Link href="/instructor">
                See his profile <ArrowRight aria-hidden="true" />
              </Link>
            </div>
          </section>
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
              aria-label={heading ? "Previous lesson" : "Previous note"}
              disabled={range[0] === 1}
              onClick={() => move(-1)}
            >
              <ArrowLeft />
            </button>
            <button
              aria-label={heading ? "Next lesson" : "Next note"}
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
                  {passed?.has(lessonId(l)) ? (
                    <span className="passed">
                      <Check aria-hidden="true" />
                      Quiz correct
                    </span>
                  ) : (
                    <span>4 slides</span>
                  )}
                </Link>
              ) : (
                <button
                  aria-label={
                    (noteActivity(lessonId(l))
                      ? "Try the example on "
                      : "Read this note on ") + l.title
                  }
                  aria-haspopup="dialog"
                  onClick={() => setActive(i)}
                >
                  {noteActivity(lessonId(l)) ? (
                    <>
                      <SlidersHorizontal aria-hidden="true" />
                      Try the example
                    </>
                  ) : (
                    "Read this note"
                  )}{" "}
                  <ArrowRight />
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
