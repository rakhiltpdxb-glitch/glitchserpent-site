// Show the units at each step so readers can repeat a calculation on paper.
const worked: Record<string, [string, string][]> = {
  "units-and-checks": [
    ["Convert one side", "500 ÷ 1,000 = 0.5 m"],
    ["Multiply both sides", "0.5 m × 0.5 m"],
    ["Area", "0.25 m²"],
  ],
  "triangles-and-angles": [
    ["Right angle", "90°"],
    ["Above horizontal", "30°"],
    ["From vertical", "90° − 30° = 60°"],
  ],
  "mass-from-volume": [
    ["Volume", "0.2 m³"],
    ["Density", "2,000 kg/m³"],
    ["Mass", "0.2 × 2,000 = 400 kg"],
  ],
  "suspended-mass": [
    ["Payload", "900 kg"],
    ["Rigging", "+ 100 kg"],
    ["Subtotal", "1,000 kg"],
  ],
  "sling-length": [
    ["Half the span", "6 m ÷ 2 = 3 m"],
    ["Square the run and rise", "3² + 4² = 25"],
    ["Length of one leg", "√25 = 5 m"],
  ],
  "hollow-pipe-mass": [
    ["Outside diameter", "100 mm"],
    ["Two walls", "2 × 10 = 20 mm"],
    ["Inside diameter", "100 − 20 = 80 mm"],
  ],
  "mechanical-advantage": [
    ["Total force", "20 kN"],
    ["Supporting parts", "4 vertical parts"],
    ["Ideal pull in each", "20 ÷ 4 = 5 kN"],
  ],
  "wind-and-exposed-area": [
    ["Same shape and area", "Force ∝ speed²"],
    ["Double the speed", "2 × 2 = 4"],
    ["Relative force", "4 times as much"],
  ],
  "try-a-geometry-problem": [
    ["Run", "8 m ÷ 2 = 4 m"],
    ["Rise squared", "5² − 4² = 9"],
    ["Rise", "√9 = 3 m"],
  ],
  "review-your-answers": [
    ["Convert the percentage", "40 ÷ 100 = 0.4"],
    ["Multiply by the total", "0.4 × 10 t"],
    ["Result", "4 t"],
  ],
  "formula-reference": [
    ["Downward force", "3 kN"],
    ["Horizontal distance", "2 m"],
    ["Moment", "3 × 2 = 6 kN·m"],
  ],
  "lifting-glossary": [
    ["Force", "40 kN"],
    ["Effective area", "2 m²"],
    ["Average pressure", "40 ÷ 2 = 20 kPa"],
  ],
  "a-plate-with-a-cut-out": [
    ["Full plate", "10 kg centred at 2 m"],
    ["Hole on the right", "Remove 2 kg at 3 m"],
    ["New balance point from left", "(10 × 2 − 2 × 3) ÷ 8 = 1.75 m"],
  ],
};
export function workedExample(id: string) {
  if (!Object.hasOwn(worked, id)) return null;
  return (
    <div className="reader-board">
      <ol className="study-work">
        {worked[id].map(([label, value], i) => (
          <li key={label}>
            <b>{i + 1}</b>
            <div>
              <span>{label}</span>
              <strong>{value}</strong>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
