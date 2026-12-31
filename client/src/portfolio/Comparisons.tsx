import { useState } from "react";
import type { ReactNode } from "react";

// Fixed classroom scenarios only. No user equipment data or real capacity tables.
type Activity = {
  prompt: string;
  options: string[];
  figure: (i: number) => ReactNode;
  result: (i: number) => string;
};
const gold = "#ffbf23";
function Sketch({ children }: { children: ReactNode }) {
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
function Label({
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
function dimension(x1: number, x2: number, y: number) {
  return (
    <path
      d={`M${x1} ${y}H${x2}m-6 -4 6 4-6 4M${x1 + 6} ${y - 4}l-6 4 6 4`}
      stroke={gold}
      strokeWidth={2}
    />
  );
}
const heights = [30, 45, 60];
const areas = [1, 2, 3];
const activities: Record<string, Activity> = {
  "centre-of-gravity": {
    prompt: "Move the motor along the frame",
    options: ["Left", "Centre", "Right"],
    figure: i => {
      const motor = 70 + 110 * i,
        balance = (180 + motor) / 2;
      return (
        <Sketch>
          <rect x="26" y="117" width="308" height="21" fill="#18344f" />
          <path d="M26 127h308M180 116v-86" strokeDasharray="4 5" />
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
    prompt: "Change the effective contact area",
    options: areas.map(n => n + " m²"),
    figure: i => {
      const width = areas[i] * 83;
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
          {Array.from({ length: areas[i] * 3 }, (_, j) => (
            <path
              key={j}
              stroke={gold}
              d={`M${180 - width / 2 + ((j + 0.5) * 83) / 3} 130v${36 / areas[i]}m-4-4 4 4 4-4`}
            />
          ))}
          <Label x={180} y={189}>
            Effective area · {areas[i]} m²
          </Label>
        </Sketch>
      );
    },
    result: i =>
      `60 kN ÷ ${areas[i]} m² = ${60 / areas[i]} kPa average pressure`,
  },
  "working-radius": {
    prompt: "Compare two boom positions",
    options: ["Steeper", "Flatter"],
    figure: i => {
      const y = i ? 82 : 21,
        x = 64 + Math.sqrt(184 ** 2 - (135 - y) ** 2);
      return (
        <Sketch>
          <path
            d="M17 139H134v17H17zm16-1v-26h71l13 26M17 159h124"
            fill="#163755"
          />
          <path d={`M64 135L${x} ${y}`} strokeWidth="11" />
          <path stroke="#12304b" strokeWidth="8" d={`M64 135L${x} ${y}`} />
          <path d={`M${x} ${y}V119h-6l6 10 6-10h-6`} stroke={gold} />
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
    prompt: "Choose the angle from vertical",
    options: heights.map(n => n + "°"),
    figure: i => {
      const a = (heights[i] * Math.PI) / 180,
        y = 158 - 76 / Math.tan(a);
      return (
        <Sketch>
          <rect x={90} y={158} width={180} height="18" fill="#1c425c" />
          <path d={`M180 0V${y}M180 ${y}V158`} strokeDasharray="5 4" />
          <circle cx={180} cy={y} r={5} fill={gold} />
          <path d={`M104 158L180 ${y}L256 158`} stroke={gold} strokeWidth="3" />
          <path
            d={`M180 ${y + 27}A27 27 0 0 0 ${180 + 27 * Math.sin(a)} ${y + 27 * Math.cos(a)}`}
          />
          <Label x={i === 2 ? 206 : 196} y={i === 2 ? y - 5 : y + 47}>
            {heights[i]}°
          </Label>
          <Label x={180} y={196}>
            12 kN load
          </Label>
        </Sketch>
      );
    },
    result: i =>
      `6 kN ÷ cos(${heights[i]}°) ≈ ${(6 / Math.cos((heights[i] * Math.PI) / 180)).toFixed(2)} kN per leg`,
  },
  "crane-utilisation": {
    prompt: "Compare demand against an 8 t rating",
    options: ["2 t", "4 t", "6 t"],
    figure: i => (
      <Sketch>
        <Label x={180} y={48}>
          Example rating · 8 t
        </Label>
        {Array.from({ length: 8 }, (_, j) => (
          <rect
            key={j}
            x={30 + j * 38}
            y="77"
            width="33"
            height="48"
            fill={j < 2 * (i + 1) ? gold : "#16334d"}
          />
        ))}
        <Label x={180} y={163}>
          {2 * (i + 1)} t demand
        </Label>
      </Sketch>
    ),
    result: i => `${2 * (i + 1)} ÷ 8 × 100 = ${25 * (i + 1)}% utilisation`,
  },
  "unequal-load-shares": {
    prompt: "Move a 12 kN force between supports",
    options: ["1 m", "1.5 m", "2 m"],
    figure: i => {
      const x = 145 + 35 * i;
      return (
        <Sketch>
          <rect x="55" y="109" width="250" height="18" fill="#16334d" />
          <path d="M75 127l-13 20h26zM285 127l-13 20h26z" />
          <path stroke={gold} strokeWidth="3" d={`M${x} 41v62m-6-8 6 8 6-8`} />
          <Label x={x} y={30}>
            12 kN
          </Label>
          {dimension(75, x, 70)}
          <Label x={(x + 75) / 2} y={60}>
            {1 + i * 0.5} m
          </Label>
          <Label x={75} y={169}>
            {8 - i * 2} kN
          </Label>
          <Label x={285} y={169}>
            {4 + i * 2} kN
          </Label>
          <Label x={180} y={191}>
            3 m span
          </Label>
        </Sketch>
      );
    },
    result: i =>
      `Left ${8 - i * 2} kN + right ${4 + i * 2} kN = 12 kN. Beam weight ignored.`,
  },
  "find-a-chart-cell": {
    prompt: "Trace a row under the 16 m boom",
    options: ["6 m", "8 m", "10 m"],
    figure: i => (
      <table className="study-chart">
        <caption>Practice grid · Boom length</caption>
        <thead>
          <tr>
            {["Radius", "12 m", "16 m", "20 m"].map((h, j) => (
              <th key={h} data-lit={j === 2}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {["6 m", "8 m", "10 m"].map((n, j) => (
            <tr key={n}>
              <th data-lit={j === i}>{n}</th>
              {[0, 1, 2].map(k => (
                <td
                  key={k}
                  data-lit={j === i || k === 1}
                  data-hit={j === i && k === 1}
                >
                  {String.fromCharCode(65 + j * 3 + k)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    ),
    result: i =>
      `${6 + 2 * i} m radius and 16 m boom meet at cell ${"BEH"[i]}.`,
  },
};
export function comparisonFor(id: string) {
  return Object.hasOwn(activities, id) ? activities[id] : undefined;
}
export default function Comparison({ activity }: { activity: Activity }) {
  const [i, setI] = useState(0);
  return (
    <div className="comparison">
      <div className="reader-board">{activity.figure(i)}</div>
      <fieldset>
        <legend>{activity.prompt}</legend>
        {activity.options.map((o, j) => (
          <button key={o} aria-pressed={i === j} onClick={() => setI(j)}>
            {o}
          </button>
        ))}
      </fieldset>
      <output aria-live="polite">{activity.result(i)}</output>
    </div>
  );
}
