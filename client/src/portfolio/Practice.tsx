import { useCourse } from "./CourseContext";
import { useLayoutEffect, useRef, useState } from "react";
import { Link } from "wouter";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  CircleAlert,
  ClipboardCheck,
  RotateCcw,
} from "lucide-react";
import Diagram from "./Diagram";
import {
  examHref,
  examScore,
  practiceHref,
  topicHref,
  type Topic,
} from "./scenarios";
import "./reader.css";
import "./practice.css";

const guidance =
  "For study only. For real lifts, follow the approved plan, site rules and manufacturer’s instructions under competent supervision.";

export function PracticeList({
  matches,
  showExam,
}: {
  matches: Topic[];
  showExam: boolean;
}) {
  const { topics } = useCourse();
  return (
    <section
      className="folio-width practice-list"
      aria-label="Practice scenarios and exam"
    >
      <div className="practice-grid">
        {showExam && (
          <Link className="exam-invite" href={examHref}>
            <ClipboardCheck aria-hidden="true" />
            <span>
              <small>{topics.length} questions · Scored</small>
              Start practice exam
            </span>
            <ArrowRight aria-hidden="true" />
          </Link>
        )}
        {matches.map(topic => (
          <Link key={topic.id} href={topicHref(topic)}>
            <Diagram index={topic.art} />
            <span>
              <small>
                Scenario {String(topics.indexOf(topic) + 1).padStart(2, "0")}
              </small>
              {topic.title}
            </span>
            <ArrowRight aria-hidden="true" />
          </Link>
        ))}
      </div>
      <p className="library-source">{guidance}</p>
    </section>
  );
}

function Results({
  answers,
  restart,
}: {
  answers: number[];
  restart: () => void;
}) {
  const { topics } = useCourse();
  return (
    <>
      <div className="study-title">
        <h1>
          Score · {examScore(topics, answers)} / {topics.length}
        </h1>
        <button onClick={restart}>
          <RotateCcw /> Retake exam
        </button>
      </div>
      <ol className="exam-review">
        {topics.map(({ id, title, exam }, i) => {
          const correct = answers[i] === exam.correct;
          return (
            <li key={id} data-correct={correct}>
              <small>
                {correct ? <CheckCircle2 /> : <CircleAlert />}
                {correct ? "Correct" : "Incorrect"} · {title}
              </small>
              <p>{exam.situation}</p>
              <h2>{exam.question}</h2>
              <p>Your answer — {exam.choices[answers[i]]}</p>
              {!correct && (
                <p>
                  <strong>Correct answer — {exam.choices[exam.correct]}</strong>
                </p>
              )}
              <p>{exam.reason}</p>
            </li>
          );
        })}
      </ol>
      <div className="study-actions">
        <Link href={practiceHref} replace>
          <ArrowLeft /> Practice
        </Link>
        <button className="study-next" onClick={restart}>
          <RotateCcw /> Retake exam
        </button>
      </div>
    </>
  );
}

// A topic opens a single practice question. The exam uses a separate set
// and withholds feedback until all questions have been submitted.
export default function Practice({ topic }: { topic?: Topic }) {
  const { topics } = useCourse();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const panel = useRef<HTMLDivElement>(null);
  const feedback = useRef<HTMLDivElement>(null);
  const finished = step === topics.length;
  const current = topic ?? topics[step];
  const index = topic ? topics.indexOf(topic) : step;
  const next = topics[index + 1];
  const question = topic?.practice ?? current?.exam;
  const selected = answers[step];
  const passed = selected === question?.correct;
  const title = topic?.title ?? "Practice exam";

  useLayoutEffect(() => {
    const previousTitle = document.title;
    document.title = title + " | LiftKit Learning";
    window.scrollTo({ top: 0, behavior: "instant" });
    panel.current?.focus({ preventScroll: true });
    return () => {
      document.title = previousTitle;
    };
  }, [step, title]);

  useLayoutEffect(() => {
    if (topic && selected !== undefined)
      feedback.current?.scrollIntoView({
        block: "nearest",
        behavior: "instant",
      });
  }, [selected, topic]);

  function restart() {
    setAnswers([]);
    setStep(0);
  }

  return (
    <div className="study practice-study">
      <div
        className="folio-width"
        ref={panel}
        tabIndex={-1}
        role="region"
        aria-label={finished ? "Exam results" : title}
      >
        <div className="study-top">
          <Link href={practiceHref} replace>
            <ArrowLeft /> All practice
          </Link>
          <span>
            {finished
              ? "Exam review"
              : (topic ? "Scenario " : "Question ") +
                (index + 1) +
                " of " +
                topics.length}
          </span>
        </div>
        {finished ? (
          <Results answers={answers} restart={restart} />
        ) : (
          <>
            <div className="study-title">
              <h1>{title}</h1>
            </div>
            <div className="study-reader">
              <div className="study-slide" key={step}>
                <div>
                  <div className="reader-board">
                    <Diagram
                      index={topic?.art ?? current.exam.art ?? current.art}
                    />
                  </div>
                  <p className="case-text">{question.situation}</p>
                </div>
                <div className="study-body">
                  <div className="lesson-label">
                    {topic ? "Choose an answer" : current.title}
                  </div>
                  <h2 id="practice-question">{question.question}</h2>
                  <div
                    className="study-choices"
                    role="group"
                    aria-labelledby="practice-question"
                  >
                    {question.choices.map((choice, i) => (
                      <button
                        key={choice}
                        aria-pressed={selected === i}
                        data-correct={topic && selected === i && passed}
                        onClick={() => {
                          const updated = [...answers];
                          updated[step] = i;
                          setAnswers(updated);
                        }}
                      >
                        <b>{"ABC"[i]}</b>
                        {choice}
                      </button>
                    ))}
                  </div>
                  {topic && (
                    <div ref={feedback} className="study-answer" role="status">
                      {selected !== undefined && (
                        <p data-correct={passed}>
                          <strong>
                            {passed ? "Correct. " : "Try again. "}
                          </strong>
                          {question.reason}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>
              <div className="study-actions">
                {topic ? (
                  <>
                    <Link href={practiceHref} replace>
                      <ArrowLeft /> Practice
                    </Link>
                    <Link
                      className="study-next"
                      replace
                      href={next ? topicHref(next) : examHref}
                    >
                      {next ? "Next scenario" : "Start exam"} <ArrowRight />
                    </Link>
                  </>
                ) : (
                  <>
                    <button
                      className="study-prev"
                      disabled={!step}
                      onClick={() => setStep(step - 1)}
                    >
                      <ArrowLeft /> Previous
                    </button>
                    <button
                      className="study-next"
                      disabled={selected === undefined}
                      onClick={() => setStep(step + 1)}
                    >
                      {next ? "Next question" : "See results"} <ArrowRight />
                    </button>
                  </>
                )}
              </div>
            </div>
          </>
        )}
        <div className="study-foot">
          <p>
            <CircleAlert />
            <span>{guidance}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
