import test from "node:test";
import assert from "node:assert/strict";
import { course } from "../client/src/portfolio/course";
import { indexCourse } from "../client/src/portfolio/courseIndex";
import { comparisonFor } from "../client/src/portfolio/Comparisons";

const { bySlug, worked } = indexCourse(course);
function correctAnswer(id: string) {
  const lesson = bySlug.get(id)!;
  return lesson.choices[lesson.correct];
}
function result(id: string) {
  return worked[id].at(-1)![1];
}

test("the hook load chain and both comparison percentages use the right load basis", () => {
  const net = 16;
  const gross = net * 1.1;
  const hook = gross + 0.6 + 0.8;
  const dynamic = hook * 1.15;
  const utilisation = ((dynamic / 28) * 100).toFixed(1) + "%";
  const weightCheck = ((net / 28) * 100).toFixed(1) + "%";
  assert.ok(result("suspended-mass").endsWith(hook.toFixed(2) + " t"));
  assert.equal(correctAnswer("suspended-mass"), hook.toFixed(2) + " t");
  assert.ok(result("calculation-factors").endsWith(dynamic.toFixed(2) + " t"));
  const comparison = comparisonFor("crane-utilisation")!;
  assert.ok(comparison.result(0).includes(utilisation + " · utilisation"));
  assert.ok(
    comparison.result(1).includes(weightCheck + " · weight check only")
  );
  assert.equal(correctAnswer("crane-utilisation"), utilisation);
});

test("static leg tension balances the load and the separate rating rounds up only at the end", () => {
  const slings = comparisonFor("sling-angles-and-tension")!;
  for (const i of [0, 1, 2]) {
    const angle = [30, 45, 60][i];
    const tension = 12 / (2 * Math.sin(((90 - angle) * Math.PI) / 180));
    assert.equal(slings.options[i], angle + "°");
    assert.ok(slings.result(i).endsWith(tension.toFixed(2) + " kN per leg"));
  }
  const leg = (10 * 1.15) / Math.SQRT2;
  const rating = Math.ceil(leg * 1.0 * 1.3 * 100) / 100;
  assert.ok(result("required-sling-rating").endsWith(rating + " t"));
  assert.ok(
    bySlug.get("required-sling-rating")!.reason.includes(rating + " t")
  );
});

test("pressure uses effective area and vertical reactions balance the moments", () => {
  const ground = comparisonFor("ground-bearing-pressure")!;
  const shares = comparisonFor("unequal-load-shares")!;
  for (const i of [0, 1, 2]) {
    const area = i + 1;
    assert.equal(ground.options[i], area + " m²");
    assert.ok(ground.result(i).includes(60 / area + " kPa"));
    const right = (12 * (1 + 0.5 * i)) / 3;
    assert.ok(
      shares.result(i).includes(`Left ${12 - right} kN + right ${right} kN`)
    );
  }
  assert.equal(correctAnswer("unequal-load-shares"), "Left");
});

test("worked examples follow the stated geometry and units", () => {
  for (const id of Object.keys(worked)) assert.ok(bySlug.has(id), id);
  const steel = Math.PI * (0.05 ** 2 - 0.04 ** 2) * 1 * 7850;
  const cases: [string, string][] = [
    ["hollow-pipe-mass", steel.toFixed(2) + " kg"],
    ["units-and-checks", (500 / 1000) ** 2 + " m²"],
    ["triangles-and-angles", 90 - 30 + "°"],
    ["mass-from-volume", 0.2 * 2000 + " kg"],
    ["sling-length", Math.hypot(6 / 2, 4) + " m"],
    ["mechanical-advantage", 20 / 4 + " kN"],
    ["wind-and-exposed-area", 2 ** 2 + " times as much"],
    ["try-a-geometry-problem", Math.sqrt(5 ** 2 - 4 ** 2) + " m"],
    ["review-your-answers", 0.4 * 10 + " t"],
    ["formula-reference", 3 * 2 + " kN·m"],
    ["lifting-glossary", 40 / 2 + " kPa"],
    ["a-plate-with-a-cut-out", (10 * 2 - 2 * 3) / (10 - 2) + " m"],
  ];
  for (const [id, expected] of cases)
    assert.ok(result(id).endsWith(expected), id);
  assert.equal(correctAnswer("hollow-pipe-mass"), 100 - 2 * 10 + " mm");
  assert.ok(
    bySlug
      .get("rigging-detail")!
      .reason.includes(((Math.atan2(1.5, 2) * 180) / Math.PI).toFixed(2) + "°")
  );
});

test("non-standard rigging is searchable with or without the hyphen", () => {
  const { chapters, searchLessons } = indexCourse(course);
  assert.equal(chapters[11].length, 10);
  for (const name of ["non standard", "non-standard", "nonstandard"]) {
    assert.deepEqual(searchLessons(name + " rigging"), chapters[11]);
  }
  for (const lesson of chapters[11]) {
    assert.ok(lesson.pages);
    assert.ok(lesson.art !== undefined);
  }
});

test("two unequal legs balance horizontal force, vertical force and moments at every position", () => {
  const lesson = bySlug.get("unequal-sling-tensions")!;
  const demo = lesson.demo!;
  const view = comparisonFor("unequal-sling-tensions", demo)!;
  assert.deepEqual(view.options, ["2 m", "3 m", "4 m"]);
  demo.cases.forEach(({ caption, position }, i) => {
    const x = 2 + i;
    assert.equal(position, x / 6);
    const [a, b] = view
      .result(i)
      .match(/[\d.]+/g)!
      .map(Number);
    const alpha = Math.atan(x / 4),
      beta = Math.atan((6 - x) / 4);
    const va = a * Math.cos(alpha),
      vb = b * Math.cos(beta);
    // Values displayed to 0.01 kN.
    assert.ok(Math.abs(va + vb - 12) < 0.01);
    assert.ok(Math.abs(a * Math.sin(alpha) - b * Math.sin(beta)) < 0.01);
    assert.ok(Math.abs(va * x - vb * (6 - x)) < 0.03);
    assert.equal(
      caption,
      `Vertical shares · ${Math.round(va)} kN left / ${Math.round(vb)} kN right`
    );
  });
  assert.match(correctAnswer("unequal-sling-tensions"), /left/);
});

test("spreader top legs include beam weight and compression uses one end", () => {
  const demo = bySlug.get("spreader-compression")!.demo!;
  const view = comparisonFor("spreader-compression", demo)!;
  assert.deepEqual(view.options, ["30°", "40°", "45°"]);
  demo.cases.forEach(({ caption, position }, i) => {
    const angle = ((30 + [0, 10, 15][i]) * Math.PI) / 180;
    const pull = Number(caption.match(/[\d.]+/)![0]);
    assert.ok(Math.abs(2 * pull * Math.cos(angle) - (16 + 2)) < 0.01);
    assert.ok(Math.abs(Math.atan(position) - angle) < 1e-10);
    const compression = Number(view.result(i).split("≈ ")[1].split(" ")[0]);
    assert.ok(Math.abs(pull * Math.sin(angle) - compression) < 0.01);
  });
  assert.equal(correctAnswer("spreader-compression"), "9 kN");
});

test("rigging geometry, bend ratios and rating comparisons use their stated inputs", () => {
  const angle = (Math.atan(2 / (3.6 - 1.2 - 0.4)) * 180) / Math.PI;
  assert.equal(correctAnswer("restricted-headroom"), Math.round(angle) + "°");
  const left = (10 * (1.5 / 2)) / (1.5 / 2 + 1.5 / 3);
  const right = 10 - left;
  assert.equal((left * 1.5) / 3, (right * 1.5) / 2);
  assert.ok(result("lugs-at-different-heights").endsWith(right + " kN"));
  assert.ok(
    correctAnswer("lugs-at-different-heights").includes(
      Math.hypot(left, 3).toFixed(2)
    )
  );
  assert.ok(
    result("four-corners-in-3d").endsWith(
      Math.hypot(2, 1.5, 2.5).toFixed(2) + " m"
    )
  );
  assert.ok(
    result("slack-legs-on-a-long-frame").endsWith(
      (5 - Math.hypot(1, 4)).toFixed(2) + " m"
    )
  );
  assert.ok(result("bending-around-a-trunnion").endsWith("= " + 240 / 20));
  assert.equal(correctAnswer("hitch-specific-ratings"), (9 / 12) * 100 + "%");
  assert.ok(
    result("check-each-connection").endsWith(((12 / 14) * 100).toFixed(1) + "%")
  );
  assert.equal(correctAnswer("check-each-connection"), "The shackle");
});
