import { useState, useEffect, useRef } from "react";
import type { ReactNode } from "react";

// Fixed classroom scenarios only. No user equipment data or real capacity tables.
export type Activity = {
  prompt: string;
  options: string[];
  figure: (i: number) => ReactNode;
  result: (i: number) => string;
  caption?: (i: number) => string;
  continuous?: boolean;
};
export const gold = "#ffbf23";
export function Sketch({ children }: { children: ReactNode }) {
  return (
    <svg
      className="study-sketch"
      viewBox="0 0 360 205"
      aria-hidden="true"
      fill="none"
      stroke="#dbecf9"
      strokeWidth="1.7"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}
export function Label({
  x,
  y,
  children,
}: {
  x: number;
  y: number;
  children: ReactNode;
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor="middle"
      fill="white"
      stroke="none"
      fontSize="14"
      fontWeight="600"
    >
      {children}
    </text>
  );
}
export function dimension(x1: number, x2: number, y: number) {
  return (
    <path
      d={`M${x1} ${y}H${x2}m-6 -4 6 4-6 4M${x1 + 6} ${y - 4}l-6 4 6 4`}
      stroke={gold}
      strokeWidth={2}
    />
  );
}
const angles = [30, 45, 60];
const areas = [1, 2, 3];
const activities: Record<string, Activity> = {
  "centre-of-gravity": {
    continuous: true,
    prompt: "Move a 2 t motor along a uniform 2 t frame",
    options: ["Left", "Centre", "Right"],
    figure: i => {
      const motor = 70 + 110 * i,
        balance = (180 + motor) / 2;
      return (
        <Sketch>
          <rect x="26" y="117" width="308" height="21" fill="#18344f" />
          <path d="M26 127h308M180 116v-86" strokeDasharray="4 5" />
          <path stroke={gold} strokeDasharray="4 3" d={`M${balance} 59v78`} />
          <g transform={`translate(${motor} 0)`}>
            <rect
              x="-39"
              y="62"
              width="78"
              height="51"
              rx="12"
              fill="#082138"
            />
            <path d="M-26 63v49m52-49v49m-45-41h38m-38 7h38m-38 7h38m-38 7h38m-38 7h38M-32 113v4h64v-4" />
            <Label x={0} y={47}>
              Motor · 2 t
            </Label>
          </g>
          <path stroke={gold} fill="#533e0c" d={`M${balance} 138l-16 24h32z`} />
          <Label x={balance} y={184}>
            Balance point
          </Label>
        </Sketch>
      );
    },
    result: i =>
      [
        "The balance point shifts left, halfway towards the motor.",
        "The motor and frame balance at the centre.",
        "The balance point shifts right, halfway towards the motor.",
      ][i],
  },
  "ground-bearing-pressure": {
    continuous: true,
    prompt: "Change the effective contact area",
    options: areas.map(n => n + " m²"),
    figure: i => {
      const area = 1 + i,
        width = area * 83;
      return (
        <Sketch>
          <Label x={180} y={32}>
            60 kN
          </Label>
          <path stroke={gold} strokeWidth="3" d="M180 40v41m-9-10 9 10 9-10" />
          <path d="M145 42v54h-13v10h96V96h-13V42M149 96h62M10 126h340" />
          <rect
            x={180 - width / 2}
            y="107"
            width={width}
            height="18"
            fill="#ffbf2355"
            stroke={gold}
          />
          {Array.from({ length: Math.round(area * 3) }, (_, j) => (
            <path
              key={j}
              stroke={gold}
              d={`M${180 - width / 2 + ((j + 0.5) * width) / Math.round(area * 3)} 130v${36 / area}m-4-4 4 4 4-4`}
            />
          ))}
          <Label x={180} y={189}>
            Effective area · {Number(area.toFixed(1))} m²
          </Label>
        </Sketch>
      );
    },
    result: i =>
      `60 kN ÷ ${areas[i]} m² = ${60 / areas[i]} kPa average pressure`,
  },
  "working-radius": {
    continuous: true,
    prompt: "Compare two boom positions",
    options: ["Steeper", "Flatter"],
    figure: i => {
      const y = 21 + 61 * i,
        x = 64 + Math.sqrt(184 ** 2 - (135 - y) ** 2);
      return (
        <Sketch>
          <path
            d="M17 139H134v17H17zm16-1v-26h71l13 26M17 159h124"
            fill="#163755"
          />
          <g
            transform={`translate(64 135) rotate(${(Math.atan2(y - 135, x - 64) * 180) / Math.PI})`}
            fill="#12304b"
          >
            <path d="M0-8h74v16H0zM74-6h52V6H74zM126-4h58V4h-58z" />
            <path d="M70-10h5v20h-5zM122-8h5V8h-5z" fill={gold} />
            <circle cx={184} r={6} />
          </g>
          <path
            d={`M${x} ${y}V111h-6v7l6 5 6-5v-7h-6M${x} 123v3a4 4 0 1 0 4 4`}
            stroke={gold}
          />
          <path d="M34 135v-18h14v18zm53-20h14l12 20H87Z" />
          <path d={`M64 80V182M${x} 130V182`} strokeDasharray="5 4" />
          <circle cx={64} cy={135} r={6} fill={gold} />
          <Label x={64} y={68}>
            Slew axis
          </Label>
          {dimension(64, x, 174)}
          <Label x={(64 + x) / 2} y={197}>
            Radius
          </Label>
        </Sketch>
      );
    },
    result: i =>
      i
        ? "The same length reaches farther out. Radius increases."
        : "A steeper boom brings the rope closer to the centre of rotation.",
  },
  "sling-angles-and-tension": {
    continuous: true,
    prompt: "Static example · angle from vertical",
    options: angles.map(n => n + "°"),
    figure: i => {
      const degrees = angles[0] + (angles[1] - angles[0]) * i,
        a = (degrees * Math.PI) / 180,
        y = 158 - 76 / Math.tan(a);
      return (
        <Sketch>
          <path d={`M177 0V${y - 16} M183 0V${y - 16}`} />
          <g transform={`translate(180 ${y})`}>
            <path d="M-10-21H10v8l-5 5H-5l-5-5Z" fill="#102639" />
            <path
              d="M-9-15l5-5m-1 11 11-11m-2 11 5-5M0-8v3a3 3 0 1 0 3 3"
              stroke={gold}
              strokeWidth="2.5"
            />
            <path d={`M0 0V${158 - y}`} strokeDasharray="5 4" />
            <path d={`M-76 ${158 - y}L0 0L76 ${158 - y}`} strokeWidth="2.6" />
            <path
              stroke={gold}
              d={`M0 29A29 29 0 0 0 ${29 * Math.sin(a)} ${29 * Math.cos(a)} M${29 * Math.sin(a / 2)} ${29 * Math.cos(a / 2)}l72 -23h16`}
            />
            <Label x={123} y={8}>
              {Math.round(degrees)}°
            </Label>
            {[-1, 1].map(k => (
              <path
                key={k}
                transform={`translate(${k * 38} ${(158 - y) / 2}) rotate(${-k * degrees})`}
                d={`M${k * 10} 13v-26l-4 7m4-7 4 7`}
                stroke={gold}
                strokeWidth="2.4"
              />
            ))}
          </g>
          <path
            d="M90 162h180v16H90zM91 166h178M91 174h178M98 162l6-8 6 8m140 0 6-8 6 8"
            fill="#1c425c"
          />
          <g fill={gold}>
            <circle cx="104" cy="158" r="3" />
            <circle cx="256" cy="158" r="3" />
          </g>
          <Label x={180} y={196}>
            12 kN load
          </Label>
        </Sketch>
      );
    },
    result: i =>
      `6 kN ÷ cos(${angles[i]}°) ≈ ${(6 / Math.cos((angles[i] * Math.PI) / 180)).toFixed(2)} kN per leg`,
  },
};
export function noteActivity(id: string) {
  return Object.hasOwn(activities, id) ? activities[id] : undefined;
}
// Interpolate the geometry only. Text results always use the selected example.
function usePosition(target: number, continuous = false) {
  const position = useRef(target);
  const [value, setValue] = useState(target);
  useEffect(() => {
    if (!continuous || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      position.current = target;
      setValue(target);
      return;
    }
    const start = performance.now(),
      from = position.current;
    if (from === target) return;
    let frame: number;
    function advance(now: number) {
      const t = Math.max(0, Math.min(1, (now - start) / 380));
      position.current = from + (target - from) * t * t * (3 - 2 * t);
      setValue(position.current);
      if (t < 1) frame = requestAnimationFrame(advance);
    }
    frame = requestAnimationFrame(advance);
    return () => cancelAnimationFrame(frame);
  }, [target, continuous]);
  return continuous ? value : target;
}
export default function Comparison({ activity }: { activity: Activity }) {
  const [i, setI] = useState(0);
  const position = usePosition(i, activity.continuous);
  return (
    <div className="comparison">
      <div className="reader-board">{activity.figure(position)}</div>
      <fieldset>
        <legend>{activity.prompt}</legend>
        {activity.options.map((o, j) => (
          <button key={o} aria-pressed={i === j} onClick={() => setI(j)}>
            {o}
          </button>
        ))}
      </fieldset>
      <output aria-live="polite">
        {activity.caption && <span>{activity.caption(i)}</span>}
        {activity.result(i)}
      </output>
    </div>
  );
}
