import { lazy, useEffect, useState, useLayoutEffect, useRef } from "react";
import { Link, useSearch } from "wouter";
import {
  ArrowRight,
  BookOpen,
  ClipboardCheck,
  DraftingCompass,
  Search,
} from "lucide-react";
import { useQuizProgress } from "./useQuizProgress";
import Learning from "./Learning";
import { subjects, indexCourse } from "./courseIndex";
import { hasBook, requestLearning } from "../liftkit/api";
import { CourseContext, useCourse } from "./CourseContext";
import { lessonHref } from "./lessons";
import Practice, { PracticeList } from "./Practice";
import { examHref, practiceHref, searchTopics, topicHref } from "./scenarios";
import Reader from "./Reader";
import { Banner } from "./Diagram";
import "./library.css";

const number = (i: number) => String(i + 1).padStart(2, "0");
const BookReader = lazy(() => import("./BookReader"));
export default function Library({
  account,
  owner,
}: {
  account: string;
  owner: boolean;
}) {
  const reading = new URLSearchParams(useSearch()).has("book");
  const [available, setAvailable] = useState(owner);
  useEffect(() => {
    if (!owner && !reading)
      void hasBook(account)
        .then(setAvailable)
        .catch(() => setAvailable(false));
  }, [account, owner, reading]);
  if (reading) return <BookReader account={account} owner={owner} />;
  return <Lessons account={account} available={available} />;
}
function Lessons({
  account,
  available,
}: {
  account: string;
  available: boolean;
}) {
  const [course, setCourse] = useState<ReturnType<typeof indexCourse>>();
  const [failed, setFailed] = useState(false);
  const [attempt, retry] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    requestLearning(account, controller.signal)
      .then(data => {
        if (!controller.signal.aborted) setCourse(indexCourse(data));
      })
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      });
    return () => controller.abort();
  }, [account, attempt]);
  if (failed)
    return (
      <div className="wrap no-notes" role="alert">
        <p>Learning could not be loaded. Please try again.</p>
        <button
          onClick={() => {
            setFailed(false);
            retry(attempt + 1);
          }}
        >
          Retry
        </button>
      </div>
    );
  if (!course)
    return (
      <p role="status" className="wrap">
        Loading lessons…
      </p>
    );
  return (
    <CourseContext.Provider value={course}>
      <LibraryContent account={account} available={available} />
    </CourseContext.Provider>
  );
}
function LibraryContent({
  account,
  available,
}: {
  account: string;
  available: boolean;
}) {
  const { all, chapters, searchLessons, bySlug, topics, drawingLessons } =
    useCourse();
  const { passed, record } = useQuizProgress(account, all);
  const params = new URLSearchParams(useSearch());
  const id = params.get("lesson") ?? "";
  const current = bySlug.get(id);
  const practice = params.get("practice");
  const topic = topics.find(t => t.id === practice);
  const exam = practice === "exam";
  const showPractice = practice === "all";
  const [chapter, setChapter] = useState((current?.chapter ?? 1) - 1);
  const [query, setQuery] = useState("");
  const term = query.trim().toLowerCase();
  const matches = term ? searchLessons(term) : chapters[chapter];
  const scenarios = term ? searchTopics(topics, term) : topics;
  const showExam = !term || "practice exam".includes(term);
  const previous = useRef<string | undefined>(undefined);
  const returnTo = previous.current;
  useLayoutEffect(() => {
    if (current) {
      previous.current = lessonHref(current);
      if (!matches.includes(current)) {
        setChapter(current.chapter - 1);
        setQuery("");
      }
    } else if (topic || exam) {
      previous.current = topic ? topicHref(topic) : examHref;
      if (exam || (topic && !scenarios.includes(topic))) setQuery("");
    } else if (previous.current) {
      previous.current = undefined;
      if (showPractice) {
        const link = document.querySelector<HTMLAnchorElement>(
          `.practice-grid a[href="${returnTo}"]`
        );
        link?.focus({ preventScroll: true });
        link?.scrollIntoView({ block: "nearest", behavior: "instant" });
      } else {
        document
          .querySelector(".library-content")
          ?.scrollIntoView({ block: "start", behavior: "instant" });
      }
    }
  }, [current, topic, exam, showPractice]);
  if (current)
    return <Reader key={id} lesson={current} onPass={() => record(current)} />;
  if (topic || exam) return <Practice key={practice} topic={topic} />;
  function choose(i: number) {
    setChapter(i);
    setQuery("");
  }
  return (
    <div className="library">
      <div className="library-banner">
        <div className="folio-width">
          <div>
            <div className="crumb">
              <Link href="/">Lifting plans</Link> / Learning
            </div>
            <h1>
              LiftKit Learning<span>.</span>
            </h1>
            <label>
              <Search />
              <input
                type="search"
                placeholder="Search lessons and scenarios"
                aria-label="Search lessons and scenarios"
                value={query}
                onChange={e => setQuery(e.target.value)}
              />
            </label>
            <div className="reading-options">
              {available && (
                <Link className="open-study-book" href="/learning?book=1">
                  <BookOpen aria-hidden="true" />
                  Read a book
                </Link>
              )}
              {!showPractice && (
                <Link
                  className="drawing-shortcut"
                  href={lessonHref(drawingLessons[0])}
                >
                  <DraftingCompass aria-hidden="true" /> Read a lifting plan
                  drawing <ArrowRight aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>
          <Banner />
        </div>
      </div>
      <nav className="library-sections" aria-label="LiftKit Learning">
        <div className="folio-width">
          <Link
            href="/learning"
            aria-current={!showPractice ? "page" : undefined}
          >
            <BookOpen aria-hidden="true" /> Lessons{" "}
            <span>{term ? matches.length : all.length}</span>
          </Link>
          <Link
            href={practiceHref}
            aria-current={showPractice ? "page" : undefined}
          >
            <ClipboardCheck aria-hidden="true" /> Practice &amp; exam{" "}
            <span>{scenarios.length + Number(showExam)}</span>
          </Link>
        </div>
      </nav>
      {showPractice ? (
        scenarios.length || showExam ? (
          <PracticeList matches={scenarios} showExam={showExam} />
        ) : (
          <div className="folio-width no-notes" role="status">
            <h2>No matching scenarios</h2>
            {matches.length ? (
              <Link href="/learning">View matching lessons →</Link>
            ) : (
              <p>Try a shorter term such as “radio” or “rigging”.</p>
            )}
            <button onClick={() => setQuery("")}>Clear search</button>
          </div>
        )
      ) : (
        <div className="folio-width library-body">
          <aside aria-label="Subjects">
            <h2>Subjects</h2>
            <div className="quiz-total">
              <strong>Lesson quizzes</strong>
              <progress
                aria-label="Correct lesson quizzes"
                value={passed.size}
                max={all.length}
              />
              <span>
                {passed.size} of {all.length} correct on this device
              </span>
            </div>
            {subjects.map((s, i) => (
              <button
                key={s}
                aria-pressed={!term && i === chapter}
                onClick={() => choose(i)}
              >
                <span>{number(i)}</span>
                {s}
              </button>
            ))}
            <select
              aria-label="Choose subject"
              value={term ? "" : chapter}
              onChange={e => choose(Number(e.target.value))}
            >
              <option value="" disabled>
                Search results · Choose a subject
              </option>
              {subjects.map((s, i) => (
                <option key={s} value={i}>
                  {number(i)} · {s}
                </option>
              ))}
            </select>
          </aside>
          <div className="library-content">
            {matches.length ? (
              <Learning
                key={term ? "search:" + term : String(chapter)}
                returnTo={returnTo}
                passed={passed}
                heading={term ? "Search results" : subjects[chapter]}
                label={term ? "All subjects" : "Chapter " + number(chapter)}
                lessons={matches}
              />
            ) : (
              <div className="no-notes" role="status">
                <h2>No matching lessons</h2>
                {scenarios.length || showExam ? (
                  <Link href={practiceHref}>View matching practice →</Link>
                ) : (
                  <p>Try a shorter term such as “sling” or “radius”.</p>
                )}
                <button onClick={() => setQuery("")}>Clear search</button>
              </div>
            )}
            <p className="library-source">
              Examples are illustrative. Check current requirements with a
              competent lifting professional.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
