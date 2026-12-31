import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Info, X } from "lucide-react";
import Diagram from "./Diagram";
import { lessons } from "./lessons";
import "./learning.css";

function Note({ index, close }: { index: number; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [answer, setAnswer] = useState<number>();
  const lesson = lessons[index];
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
        <Diagram index={index} />
        <p>{lesson.detail}</p>
        <p>
          <strong>Example. </strong>
          {lesson.example}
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
          {lesson.pages.length === 3 ? "p." : "pp."} {lesson.pages}. For
          learning only.
        </small>
      </div>
    </dialog>
  );
}
export default function Learning() {
  const row = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number>();
  const [range, setRange] = useState([1, 3]);
  useEffect(() => {
    const el = row.current!;
    function measure() {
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
  }, []);
  function move(dir: number) {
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
      <div className="folio-width">
        <div className="lesson-label">LiftKit / Learning</div>
        <h2 id="learning-heading">
          Lifting fundamentals<span>.</span>
        </h2>
        <div className="lesson-tools">
          <p>Explore the principles behind a lifting plan.</p>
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
              <Diagram index={i} />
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
        <p className="lesson-info">
          <Info size={18} />
          For learning only. Always follow the approved lift plan and
          manufacturer’s data.
        </p>
        {active !== undefined && (
          <Note index={active} close={() => setActive(undefined)} />
        )}
      </div>
    </section>
  );
}
