import { Link } from "wouter";
import { ArrowRight, Hand } from "lucide-react";
import { useCourse } from "./CourseContext";
import { lessonHref, type Drawing } from "./lessons";
import LiftSketch from "./LiftSketch";
import "./drawing.css";

type Props = {
  drawing: Drawing;
  active: number;
  select: (index: number) => void;
};

export function DrawingBoard({
  drawing,
  active,
  select,
  interactive,
}: Props & { interactive: boolean }) {
  const { drawingLessons } = useCourse();
  return (
    <div className="drawing-board">
      <nav aria-label="Drawing views">
        {drawingLessons.map(lesson => (
          <Link
            key={lesson.title}
            href={lessonHref(lesson)}
            replace
            aria-current={lesson.drawing === drawing ? "page" : undefined}
          >
            {lesson.drawing.view}
          </Link>
        ))}
      </nav>
      <div className="drawing-paper">
        <LiftSketch
          drawing={drawing}
          active={interactive ? active : undefined}
        />
        {interactive &&
          drawing.points.map(({ pin, title }, i) => (
            <button
              type="button"
              key={title}
              style={{
                left: (pin[0] / 440) * 100 + "%",
                top: (pin[1] / 310) * 100 + "%",
              }}
              aria-label={`${i + 1}. ${title}`}
              aria-pressed={i === active}
              aria-controls="drawing-detail"
              onClick={() => select(i)}
            >
              <span>{i + 1}</span>
            </button>
          ))}
      </div>
      <div className="drawing-stamp">
        <span>SKID 01</span>
        <span>Study only · Not to scale</span>
      </div>
    </div>
  );
}

export function DrawingGuide({
  drawing,
  active,
  select,
  intro,
}: Props & { intro: string }) {
  const point = drawing.points[active];
  return (
    <div className="drawing-guide">
      <div className="lesson-label">
        <Hand aria-hidden="true" /> Tap a number
      </div>
      <p>{intro}</p>
      <div id="drawing-detail" aria-live="polite" aria-atomic="true">
        <h2>
          <span>{active + 1}</span>
          {point.title}
        </h2>
        <p>{point.text}</p>
      </div>
      <button onClick={() => select((active + 1) % drawing.points.length)}>
        {active + 1 === drawing.points.length ? "First detail" : "Next detail"}{" "}
        <ArrowRight />
      </button>
    </div>
  );
}
