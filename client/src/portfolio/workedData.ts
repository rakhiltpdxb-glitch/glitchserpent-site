// Show the units at each step so readers can repeat a calculation on paper.
export const worked: Record<string, [string, string][]> = {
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
    ["Gross load with contingency", "16 × 1.10 = 17.60 t"],
    ["Rigging and hook block", "0.60 + 0.80 = 1.40 t"],
    ["Static hook load", "17.60 + 1.40 = 19.00 t"],
  ],
  "calculation-factors": [
    ["Static hook load", "19.00 t"],
    ["Motion factor in this study", "1.15"],
    ["Dynamic hook load", "19.00 × 1.15 = 21.85 t"],
  ],
  "required-sling-rating": [
    ["Load with motion allowance", "10 × 1.15 = 11.5 t"],
    ["Pull per leg · T ≈ 8.132 tf", "T = 11.5 ÷ (2 × cos 45°)"],
    ["Required per leg · T × 1.0 × 1.3", "10.571… → 10.58 t"],
  ],
  "sling-length": [
    ["Half the span", "6 m ÷ 2 = 3 m"],
    ["Square the run and rise", "3² + 4² = 25 m²"],
    ["Length of one leg", "√25 = 5 m"],
  ],
  "hollow-pipe-mass": [
    ["Bore diameter", "100 − 2 × 10 = 80 mm"],
    ["Steel area in m²", "A = π(0.10² − 0.08²) ÷ 4"],
    ["Steel mass for 1 m", "A × 1 × 7,850 ≈ 22.20 kg"],
  ],
  "mechanical-advantage": [
    ["Total force", "20 kN"],
    ["Supporting parts", "4 vertical parts"],
    ["Ideal pull in each", "20 ÷ 4 = 5 kN"],
  ],
  "wind-and-exposed-area": [
    ["Fixed air density, shape and area", "Force ∝ speed²"],
    ["Double the speed", "2 × 2 = 4"],
    ["Relative force", "4 times as much"],
  ],
  "try-a-geometry-problem": [
    ["Run", "8 m ÷ 2 = 4 m"],
    ["Rise squared", "5² − 4² = 9 m²"],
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
