import { drawingLessons } from "./liftDrawing";
import { notes } from "./libraryNotes";
import { featured, lessonId, type Lesson } from "./lessons";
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
  "Reading a lift plan",
];
export const all: Lesson[] = [...featured, ...notes, ...drawingLessons];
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
      l.drawing && "lifting plan drawing " + l.drawing.description,
      ...(l.drawing?.points.map(point => point.title + " " + point.text) ?? []),
    ]
      .join(" ")
      .toLowerCase();
    return words.every(word => text.includes(word));
  });
}
