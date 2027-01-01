import { lessonId, type Lesson } from "./lessons";
import { type Topic } from "./scenarios";
export type CourseData = {
  all: Lesson[];
  topics: Topic[];
  worked: Record<string, [string, string][]>;
};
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
  "Non-standard rigging",
];

export function indexCourse(data: CourseData) {
  const { all } = data;
  const bySlug = new Map(all.map(l => [lessonId(l), l]));
  const chapters = subjects.map((_, i) => all.filter(l => l.chapter === i + 1));
  const normalize = (text: string) =>
    text.toLowerCase().replace(/non[- ]?standard/g, "nonstandard");
  function searchLessons(term: string) {
    const words = normalize(term.trim()).split(/\s+/);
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
        ...(data.worked[lessonId(l)] ?? []).flat(),
        l.pages,
        l.drawing && "lifting plan drawing " + l.drawing.description,
        ...(l.drawing?.points.map(point => point.title + " " + point.text) ??
          []),
      ].join(" ");
      const haystack = normalize(text);
      return words.every(word => haystack.includes(word));
    });
  }

  const drawingLessons = all.filter(l => l.drawing !== undefined);
  return { ...data, chapters, bySlug, searchLessons, drawingLessons };
}
