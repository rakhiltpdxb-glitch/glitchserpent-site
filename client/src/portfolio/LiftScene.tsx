import { useEffect, useRef, useState } from "react";
import { DraftingCompass, Plus } from "lucide-react";
import lift from "./heavy-lift.webp";
import blueprint from "./crawler.svg";
import "./scene.css";

const points = [
  {
    part: "boom",
    label: "Lattice boom",
    title: "Boom configuration",
    text: "I check the crane’s load chart for the planned boom length and working radius.",
  },
  {
    part: "rigging",
    label: "Rigging",
    title: "Rigging & balance",
    text: "I check sling angles and the load’s centre of gravity.",
  },
  {
    part: "tracks",
    label: "Ground support",
    title: "Ground support",
    text: "I check whether the ground can support the load under each track.",
  },
];

function Guides() {
  return (
    <svg
      className="scene-guides"
      aria-hidden="true"
      viewBox="0 0 1838 856"
      preserveAspectRatio="none"
      fill="none"
    >
      <g stroke="currentColor" strokeWidth="1.2">
        <path
          className="guide-arc"
          d="M1106 594A351 351 0 0 1 1354 220"
          strokeDasharray="3 8"
        />
        <path
          d="M1115 534a344 344 0 0 1 98-221m283 229-195-239m227 292-46-55"
          opacity=".68"
        />
        <path
          d="M1005 71v16m0 65v120m0 365v72M1061 106h413M946 107h34m-52 456h-65m162 128h112m-223-98h-66m-27 0h-18"
          strokeDasharray="7 7"
        />
        <path d="M934 551h-32v27m175-27h32v27m0 29v31h-32m-143 0h-32v-31m-8-13h14m194 0h14" />
        <path d="M1128 482h-35m120-184-20-19m93-17-13-21m-131 162-18-9m-111-281h-39m32-23v27" />
        {Array.from({ length: 21 }, (_, index) => (
          <path
            key={index}
            transform={`rotate(${index * 3} 1456 548)`}
            d={index % 5 ? "M1098 548h11" : "M1090 548h21"}
          />
        ))}
      </g>
    </svg>
  );
}

export default function LiftScene() {
  const [drawing, setDrawing] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!active) return;
    function dismiss(event: Event) {
      if (event.target instanceof Node && !root.current?.contains(event.target))
        setActive(null);
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, [active]);

  return (
    <div
      className="lift-scene"
      role="group"
      aria-label="Interactive crane illustration"
      ref={root}
      data-drawing={drawing}
      onKeyDown={event => {
        if (event.key === "Escape") setActive(null);
      }}
    >
      <div className="scene-art" aria-hidden="true">
        <img
          className="quayside"
          src={lift}
          width="1838"
          height="856"
          fetchPriority="high"
          alt=""
        />
        <div className="scene-lights" />
        <div className="scene-plan">
          <div className="scene-print">
            <img
              key={String(drawing)}
              src={blueprint}
              width="1838"
              height="856"
              alt=""
            />
          </div>
        </div>
        <Guides />
        <svg
          className="scene-leaders"
          viewBox="0 0 1838 856"
          fill="none"
          stroke="#ffdb84"
          strokeWidth="1.6"
        >
          <path d="M1219 306l117-117h87M1004 437l-83-83h-61M1540 728l-88-88h-112" />
        </svg>
      </div>
      <button
        type="button"
        className="view-switch"
        aria-pressed={drawing}
        onClick={() => {
          setActive(null);
          setDrawing(!drawing);
        }}
      >
        <DraftingCompass /> Blueprint <span aria-hidden="true" />
      </button>
      <div
        className="scene-targets"
        onClick={event => {
          if (event.target === event.currentTarget) setActive(null);
        }}
      >
        {points.map(({ part, title, text, label }) => (
          <div key={part} className={"lift-point " + part}>
            <button
              type="button"
              aria-label={title}
              aria-controls={"note-" + part}
              aria-expanded={active === part}
              onClick={() => setActive(active === part ? null : part)}
            >
              <Plus />
              <span className="part-label" aria-hidden="true">
                {label}
              </span>
            </button>
            <div
              id={"note-" + part}
              hidden={active !== part}
              className="point-note"
            >
              <strong>{title}</strong>
              <p>{text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
