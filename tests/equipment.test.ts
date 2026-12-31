import test from "node:test";
import assert from "node:assert/strict";
import {
  equipmentPdfBytes,
  names,
  suggestEquipment,
} from "../client/src/liftkit/equipmentNames";
import { maxPlanBytes } from "../shared/planFiles";

test("equipment PDFs and lifting plans have independent file limits", () => {
  assert.equal(equipmentPdfBytes, 30 * 1024 * 1024);
  assert.equal(maxPlanBytes, 40 * 1024 * 1024);
});

test("collect and deduplicate crane and rigging names across pages", () => {
  const first = suggestEquipment([
    "Crane and rigging register",
    "Crane model: Liebherr LTM 1100-5.2",
    "Rigging: Wire rope sling, Bow shackle",
    "Capacity: 500 t",
    "Certificate: Test 123",
    "Boom length: 12 m",
  ]);
  const second = suggestEquipment(
    [
      "Crane Models",
      "Grove GMK5250L",
      "Liebherr LTM 1100-5.2",
      "Rigging",
      "Chain sling",
      "Bow shackle",
      "WLL: 1 t",
    ],
    first
  );
  assert.deepEqual(second, {
    craneModels: ["Liebherr LTM 1100-5.2", "Grove GMK5250L"],
    rigging: ["Wire rope sling", "Bow shackle", "Chain sling"],
  });
});

test("keep name suggestions separate from ratings and other metadata", () => {
  assert.deepEqual(
    suggestEquipment([
      "Crane model: Example A",
      "Crane Models",
      "• Example B",
      "Load chart",
      "15.8  25  32",
      "Serial number: 123",
      "Sling type: Chain sling 2 t",
      "Rigging equipment: 3 t Bow shackle",
    ]),
    {
      craneModels: ["Example A", "Example B"],
      rigging: ["Chain sling", "Bow shackle"],
    }
  );
  assert.deepEqual(suggestEquipment([]), { craneModels: [], rigging: [] });
  assert.deepEqual(names(" Sample A\n\nSample A\r\nSample B "), [
    "Sample A",
    "Sample B",
  ]);
});
