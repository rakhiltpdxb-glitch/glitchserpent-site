import { notes } from "./libraryNotes";
import { featured, lessonId } from "./lessons";
export const subjects = [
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
export const all = [...featured, ...notes];
export const bySlug = new Map(all.map(l => [lessonId(l), l]));
export const chapters = subjects.map((_, i) =>
  all.filter(l => l.chapter === i + 1)
);
export function searchLessons(term: string) {
  const words = term.trim().toLowerCase().split(/\s+/);
  return all.filter(l => {
    const text = [
      subjects[l.chapter - 1],
      l.title,
      l.summary,
      l.detail,
      l.example,
      l.tip,
      l.mistake,
      l.question,
      l.pages,
    ]
      .join(" ")
      .toLowerCase();
    return words.every(word => text.includes(word));
  });
}
