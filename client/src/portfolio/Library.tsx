import { useState } from "react";
import { Link } from "wouter";
import { Search } from "lucide-react";
import Learning, { featured } from "./Learning";
import { notes } from "./libraryNotes";
import { Banner } from "./Diagram";
import "./library.css";

const subjects = [
  "Getting started",
  "Rigging",
  "Banksman signals",
  "Crane operation",
  "Lift supervision",
  "Appointed person",
  "Calculations",
  "Lifting plans",
  "Practice",
  "Quick reference",
];
const all = [...featured, ...notes];
const number = (i: number) => String(i + 1).padStart(2, "0");
export default function Library() {
  const [chapter, setChapter] = useState(6);
  const [query, setQuery] = useState("");
  const term = query.trim().toLowerCase();
  const matches = all.filter(l => {
    if (!term) return l.chapter === chapter + 1;
    const text = [
      subjects[l.chapter - 1],
      l.title,
      l.summary,
      l.detail,
      l.example,
      l.mistake,
      l.pages,
    ]
      .join(" ")
      .toLowerCase();
    return term.split(/\s+/).every(word => text.includes(word));
  });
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
              <Link href="/">Home</Link> / Learning
            </div>
            <h1>
              LiftKit Learning<span>.</span>
            </h1>
            <label>
              <Search />
              <input
                type="search"
                placeholder="Search all lessons"
                aria-label="Search all lessons"
                value={query}
                onChange={e => setQuery(e.target.value)}
              />
            </label>
          </div>
          <Banner />
        </div>
      </div>
      <div className="folio-width library-body">
        <aside aria-label="Subjects">
          <h2>Subjects</h2>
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
              key={term || String(chapter)}
              heading={term ? "Search results" : subjects[chapter]}
              label={term ? "All subjects" : "Chapter " + number(chapter)}
              lessons={matches}
            />
          ) : (
            <div className="no-notes" role="status">
              <h2>No matching lessons</h2>
              <p>Try a shorter term such as “sling” or “radius”.</p>
              <button onClick={() => setQuery("")}>Clear search</button>
            </div>
          )}
          <p className="library-source">
            Study notes based on Nagarajan Subbaiah’s{" "}
            <cite>Appointed Person for Lifting Operations</cite>. Examples are
            illustrative. Check current requirements with a competent lifting
            professional.
          </p>
        </div>
      </div>
    </div>
  );
}
