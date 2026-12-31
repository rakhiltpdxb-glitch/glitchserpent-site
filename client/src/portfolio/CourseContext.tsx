import { createContext, useContext } from "react";
import type { indexCourse } from "./courseIndex";

export const CourseContext = createContext<ReturnType<
  typeof indexCourse
> | null>(null);
export function useCourse() {
  const value = useContext(CourseContext);
  if (!value) throw new Error("Learning requires an active course.");
  return value;
}
