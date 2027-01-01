export type Drawing = {
  view: "Plan" | "Elevation" | "Rigging";
  description: string;
  points: {
    pin: [number, number];
    target: [number, number];
    title: string;
    text: string;
  }[];
};

export type RiggingDemo = {
  kind: "offset" | "spreader";
  prompt: string;
  cases: { option: string; position: number; caption: string; result: string }[];
};

export type Lesson = {
  demo?: RiggingDemo;
  chapter: number;
  title: string;
  summary: string;
  detail: string;
  example: string;
  mistake: string;
  tip: string;
  question: string;
  choices: [string, string];
  correct: 0 | 1;
  reason: string;
} & (
  | { art: number; pages: string; drawing?: never }
  | { drawing: Drawing; pages?: never; art?: never }
);
export function lessonId(lesson: Pick<Lesson, "title">) {
  return lesson.title
    .toLowerCase()
    .replace(/’/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/-$/, "");
}
export function lessonHref(lesson: Pick<Lesson, "title">) {
  return "/learning?lesson=" + lessonId(lesson);
}
