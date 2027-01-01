import {
  type Activity,
  gold,
  Sketch,
  Label,
  dimension,
  noteActivity,
} from "./Comparison";
const activities: Record<string, Activity> = {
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
  return Object.hasOwn(activities, id) ? activities[id] : noteActivity(id);
}
