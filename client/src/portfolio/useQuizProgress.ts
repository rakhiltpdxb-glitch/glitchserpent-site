import { useEffect, useState } from "react";
import { lessonId, type Lesson } from "./lessons";

// Local study checkmarks only. Never use progress as proof of training or access.
export function useQuizProgress(account: string, lessons: Lesson[]) {
  const key = "liftkit:quiz:v1:" + account;
  function read() {
    try {
      const stored: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");
      const ids = new Set(Array.isArray(stored) ? stored : []);
      return new Set(lessons.map(lessonId).filter(id => ids.has(id)));
    } catch {
      return new Set<string>();
    }
  }
  const [passed, setPassed] = useState(read);
  useEffect(() => {
    function sync(e: StorageEvent) {
      if (e.key === key || e.key === null) setPassed(read());
    }
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, [key, lessons]);
  function record(lesson: Lesson) {
    const next = read();
    passed.forEach(id => next.add(id));
    next.add(lessonId(lesson));
    setPassed(next);
    try {
      localStorage.setItem(key, JSON.stringify(Array.from(next)));
    } catch {
      /* The in-memory marks still work when storage is unavailable. */
    }
  }
  return { passed, record };
}
