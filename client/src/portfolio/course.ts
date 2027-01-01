import { worked } from "./workedData";
import { riggingLessons } from "./riggingLessons";
import { notes } from "./libraryNotes";
import { drawingLessons } from "./liftDrawing";
import { featured } from "./featured";
import { topics } from "./practiceTopics";
import type { CourseData } from "./courseIndex";

export const course: CourseData = {
  all: [...featured, ...notes, ...drawingLessons, ...riggingLessons],
  topics,
  worked,
};
