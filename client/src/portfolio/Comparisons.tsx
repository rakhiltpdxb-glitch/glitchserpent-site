import type { RiggingDemo } from "./lessons";
import { OffsetSketch, SpreaderSketch } from "./RiggingSketch";
import {
  type Activity,
  gold,
  Sketch,
  Label,
  dimension,
  noteActivity,
} from "./Comparison";
// Assumed figures from the course exercise. Keep the two load bases distinct.
function skidRatio(i: number) {
  const load = i === 0 ? 21.85 : 16;
  const label = i === 0 ? "Dynamic hook load" : "Net load";
  return { load, label, percent: (load / 28) * 100 };
}

const activities: Record<string, Activity> = {
  "crane-utilisation": {
    prompt: "Same 28 t chart capacity · choose the check",
    options: ["Utilisation", "Weight check"],
    figure: i => {
      const { load, label, percent } = skidRatio(i);
      return (
        <Sketch>
          <Label x={180} y={49}>
            {label} · {load} t
          </Label>
          <rect x="30" y="74" width="300" height="34" fill="#16334d" />
          <rect x="30" y="74" width={3 * percent} height="34" fill={gold} />
          <Label x={180} y={142}>
            {percent.toFixed(1)}% of 28 t
          </Label>
          <Label x={180} y={171}>
            {i ? "One classification criterion" : "Crane utilisation"}
          </Label>
        </Sketch>
      );
    },
    result: i => {
      const { load, percent } = skidRatio(i);
      return `${load} ÷ 28 × 100 ≈ ${percent.toFixed(1)}% · ${i ? "weight check only" : "utilisation"}`;
    },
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
export function comparisonFor(
  id: string,
  demo?: RiggingDemo
): Activity | undefined {
  if (demo) {
    return {
      prompt: demo.prompt,
      options: demo.cases.map(c => c.option),
      figure: i => {
        const { position } = demo.cases[i];
        return (
          <Sketch>
            <g transform="translate(10 0)">
              {demo.kind === "offset" ? (
                <OffsetSketch position={position} />
              ) : (
                <SpreaderSketch slope={position} />
              )}
            </g>
          </Sketch>
        );
      },
      caption: i => demo.cases[i].caption,
      result: i => demo.cases[i].result,
    };
  }
  return Object.hasOwn(activities, id) ? activities[id] : noteActivity(id);
}
