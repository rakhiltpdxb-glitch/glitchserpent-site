import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "wouter";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  CircleAlert,
  Lightbulb,
  RotateCcw,
  Maximize,
  Minimize,
} from "lucide-react";
import { lessonHref, lessonId, type Lesson } from "./lessons";
import { subjects } from "./courseIndex";
import { useCourse } from "./CourseContext";
import Diagram from "./Diagram";
import Comparison from "./Comparison";
import { comparisonFor } from "./Comparisons";
import { workedExample } from "./WorkedSteps";
import "./reader.css";
import { DrawingBoard, DrawingGuide } from "./DrawingBoard";

const steps = ["Idea", "Example", "Mistake", "Quiz"];
function Quiz({
  lesson,
  answer,
  onAnswer,
}: {
  lesson: Lesson;
  answer?: number;
  onAnswer: (answer: number) => void;
}) {
  const passed = answer === lesson.correct;
  const feedback = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (answer !== undefined)
      feedback.current?.scrollIntoView({
        block: "nearest",
        behavior: "instant",
      });
  }, [answer]);
  return (
    <>
      <h2>{lesson.question}</h2>
      <div className="study-choices">
        {lesson.choices.map((text, i) => (
          <button
            key={text}
            aria-pressed={i === answer}
            data-correct={i === answer && passed}
            onClick={() => onAnswer(i)}
          >
            <b>{"AB"[i]}</b>
            {text}
          </button>
        ))}
      </div>
      <div ref={feedback} aria-live="polite" className="study-answer">
        {answer !== undefined && (
          <p data-correct={passed}>
            <strong>{passed ? "Correct. " : "Try again. "}</strong>
            {lesson.reason}
          </p>
        )}
      </div>
    </>
  );
}

export default function Reader({
  lesson,
  onPass,
}: {
  lesson: Lesson;
  onPass: () => void;
}) {
  const view = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(false);
  useEffect(() => {
    const sync = () => setExpanded(document.fullscreenElement === view.current);
    document.addEventListener("fullscreenchange", sync);
    return () => document.removeEventListener("fullscreenchange", sync);
  }, []);
  async function toggleView() {
    const el = view.current!;
    if (expanded) {
      if (document.fullscreenElement === el)
        await document.exitFullscreen().catch(() => {});
      setExpanded(false);
    } else {
      // On phones without element fullscreen, hide the workspace toolbar instead.
      if (el.requestFullscreen) {
        try {
          await el.requestFullscreen();
          return;
        } catch {
          /* use in-page focus mode */
        }
      }
      setExpanded(true);
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }

  const [step, setStep] = useState(0);
  const [point, setPoint] = useState(0);
  const { drawing } = lesson;
  const [answer, setAnswer] = useState<number>();
  const touch = useRef<{ x: number; y: number } | null>(null);
  const panel = useRef<HTMLDivElement>(null);
  const { chapters, worked: examples } = useCourse();
  const chapter = lesson.chapter - 1;
  const group = chapters[chapter];
  const index = group.indexOf(lesson);
  const next = group[index + 1] ?? chapters[chapter + 1]?.[0];
  const activity = comparisonFor(lessonId(lesson), lesson.demo);
  const worked = step === 1 ? workedExample(examples, lessonId(lesson)) : null;
  const [exampleTitle, ...explanation] = lesson.example.split(". ");
  const final = step === steps.length - 1;

  useLayoutEffect(() => {
    const title = document.title;
    document.title = lesson.title + " | LiftKit Learning";
    window.scrollTo({ top: 0, behavior: "instant" });
    panel.current?.focus({ preventScroll: true });
    return () => {
      document.title = title;
    };
  }, [lesson]);

  function showPoint(index: number) {
    setPoint(index);
    // The answer can sit below the fold behind the sticky slide controls.
    requestAnimationFrame(() => {
      document.getElementById("drawing-detail")?.scrollIntoView({
        block: "nearest",
        behavior: "instant",
      });
    });
  }

  function go(n: number) {
    if (n < 0 || n >= steps.length || step === n) return;
    setStep(n);
    panel.current?.focus({ preventScroll: true });
    if (view.current) view.current.scrollTop = 0;
    if (window.scrollY > 0) window.scrollTo({ top: 0, behavior: "instant" });
  }

  return (
    <div
      className="study"
      ref={view}
      data-expanded={expanded}
      onKeyDown={e => {
        if (e.key === "Escape" && expanded) void toggleView();
      }}
    >
      <div className="folio-width">
        <div className="study-top">
          <Link href="/learning" replace>
            <ArrowLeft />
            All lessons
          </Link>
          <span>
            {subjects[chapter]} · {index + 1} of {group.length}
          </span>
          <button
            className="expand-study"
            onClick={toggleView}
            aria-label={expanded ? "Exit full screen" : "Full screen"}
            title={expanded ? "Exit full screen" : "Full screen"}
          >
            {expanded ? <Minimize /> : <Maximize />}
          </button>
        </div>
        <div className="study-title">
          <h1>{lesson.title}</h1>
          <span aria-live="polite">
            Slide {step + 1} of {steps.length}
          </span>
        </div>
        <div
          className="study-reader"
          tabIndex={-1}
          ref={panel}
          aria-label={lesson.title + " slides"}
          role="region"
          onKeyDown={e => {
            if (
              !e.altKey &&
              !e.metaKey &&
              !e.ctrlKey &&
              (e.key === "ArrowLeft" || e.key === "ArrowRight")
            ) {
              e.preventDefault();
              go(step + (e.key === "ArrowLeft" ? -1 : 1));
            }
          }}
        >
          <div className="study-steps" role="group" aria-label="Choose slide">
            {steps.map((s, i) => (
              <button
                key={s}
                aria-current={i === step ? "step" : undefined}
                onClick={() => go(i)}
              >
                <span>0{i + 1}</span>
                {i === 0 && drawing ? "Drawing" : s}
              </button>
            ))}
          </div>
          <div
            key={step}
            className={drawing ? "study-slide drawing-slide" : "study-slide"}
            onTouchStart={e => {
              const t = e.touches[0];
              touch.current =
                e.touches.length === 1 ? { x: t.clientX, y: t.clientY } : null;
            }}
            onTouchCancel={() => {
              touch.current = null;
            }}
            onTouchEnd={e => {
              const start = touch.current;
              touch.current = null;
              if (!start || e.touches.length) return;
              const end = e.changedTouches[0];
              const dx = end.clientX - start.x,
                dy = end.clientY - start.y;
              if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.6)
                go(step + (dx < 0 ? 1 : -1));
            }}
          >
            {drawing ? (
              <DrawingBoard
                drawing={drawing}
                active={point}
                select={showPoint}
                interactive={step === 0}
              />
            ) : (
              (worked ??
              (step === 1 && activity ? (
                <Comparison activity={activity} />
              ) : lesson.title === "Find a chart cell" && final && activity ? (
                <div className="reader-board">{activity.figure(-1)}</div>
              ) : (
                <div className="reader-board">
                  <Diagram index={lesson.art} />
                </div>
              )))
            )}
            <div className="study-body">
              {!(step === 0 && drawing) && (
                <div className="lesson-label">
                  {
                    [
                      "The idea",
                      activity
                        ? "Try it"
                        : worked
                          ? "Worked example"
                          : "Example",
                      "Watch out",
                      "Quick check",
                    ][step]
                  }
                </div>
              )}
              {step === 0 &&
                (drawing ? (
                  <DrawingGuide
                    drawing={drawing}
                    active={point}
                    select={showPoint}
                    intro={lesson.detail}
                  />
                ) : (
                  <>
                    <h2>{lesson.summary}</h2>
                    <p>{lesson.detail}</p>
                  </>
                ))}
              {step === 1 && (
                <>
                  <h2>{exampleTitle.replace(/\.$/, "")}.</h2>
                  {explanation.length > 0 && <p>{explanation.join(". ")}</p>}
                  {activity && (
                    <p className="study-hint">
                      <Lightbulb />
                      Select another option to compare the results.
                    </p>
                  )}
                </>
              )}
              {step === 2 && (
                <>
                  <h2>{lesson.mistake}</h2>
                  <div className="study-instead">
                    <strong>
                      <Check />
                      What to check
                    </strong>
                    <p>{lesson.tip}</p>
                  </div>
                </>
              )}
              {final && (
                <Quiz
                  lesson={lesson}
                  answer={answer}
                  onAnswer={choice => {
                    setAnswer(choice);
                    if (choice === lesson.correct) onPass();
                  }}
                />
              )}
            </div>
          </div>
          <div className="study-actions">
            <button
              className="study-prev"
              disabled={!step}
              onClick={() => go(step - 1)}
            >
              <ChevronLeft />
              Previous
            </button>
            {final ? (
              <button
                className="study-restart"
                aria-label="Restart lesson"
                onClick={() => {
                  setAnswer(undefined);
                  setPoint(0);
                  go(0);
                }}
              >
                <RotateCcw />
              </button>
            ) : null}
            {!final ? (
              <button className="study-next" onClick={() => go(step + 1)}>
                Next slide <ChevronRight />
              </button>
            ) : (
              <Link
                className="study-next"
                replace
                href={next ? lessonHref(next) : "/learning"}
              >
                {next
                  ? next.chapter === lesson.chapter
                    ? "Next lesson"
                    : "Next subject"
                  : "All lessons"}{" "}
                <ArrowRight />
              </Link>
            )}
          </div>
        </div>
        <div className="study-foot">
          {!drawing && (
            <p>
              <BookOpen />
              <span>
                Related reading · <cite>Appointed Person for Lifting Operations</cite>,{" "}
                {/^[0-9]+$/.test(lesson.pages) ? "p." : "pp."} {lesson.pages}
              </span>
            </p>
          )}
          <p>
            <CircleAlert />
            <span>
              Study examples only. For real lifts, follow the approved plan,
              current site rules and manufacturer’s instructions.
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
