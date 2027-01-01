import type { Lesson } from "./lessons";
import { quickNotes } from "./quickNotes";

// Member-only material extends each public note.
export const featured: Lesson[] = [
  {
    ...quickNotes.balance,
    question:
      "The motor moves to the other end. Which point shifts towards it?",
    choices: ["The frame’s midpoint", "The combined centre of gravity"],
    correct: 1,
    reason:
      "Moving the motor redistributes mass without changing the frame’s length.",
    pages: "169–172, 185",
    chapter: 7,
    tip: "Mark the position and mass of each part, including the frame. The combined balance point moves towards the heavier parts.",
  },
  {
    ...quickNotes.ground,
    example:
      "Imagine 60 kN pushing down on a mat. Compare three areas that actually carry this force. 1 kN/m² equals 1 kPa. If given mass in tonnes, 1 t corresponds to about 9.81 kN under gravity.",
    question:
      "If the effective area doubles and force stays constant, what happens to average pressure?",
    choices: ["It halves", "It doubles"],
    correct: 0,
    reason:
      "Twice the area gives half the average pressure. That alone cannot establish ground suitability.",
    pages: "116, 247–253",
    chapter: 7,
    tip: "Check the peak reaction for each support, mat strength, effective area and ground report. Distinguish ultimate from allowable pressure and verify which safety factors are already included.",
  },
  {
    ...quickNotes.radius,
    question: "Which distance represents working radius?",
    choices: [
      "Along the boom",
      "Horizontally from the rotation axis to the load line",
    ],
    correct: 1,
    reason:
      "Radius measures horizontal reach. The applicable manufacturer’s chart gives capacity for that configuration.",
    pages: "213, 269",
    chapter: 7,
    tip: "Start at the crane’s rotation axis. Check the loaded radius along the entire route using the correct manufacturer’s chart.",
  },
  {
    ...quickNotes.slings,
    question:
      "Two legs share a centred load. Which angle gives more tension per leg?",
    choices: ["The flatter legs", "The steeper legs"],
    correct: 0,
    reason:
      "Flatter legs need more tension to provide the same upward force. Unequal loads require separate analysis.",
    pages: "149–150, 153–156",
    chapter: 7,
    tip: "For equal shares, divide the vertical share by cos β from vertical or sin α from horizontal. Verify angle limits, design factors, hitch and equipment ratings separately.",
  },
  {
    ...quickNotes.charts,
    question:
      "A crane now has shorter outrigger extensions. Can you assume the old chart still applies?",
    choices: ["Yes", "No"],
    correct: 1,
    reason:
      "The chart must also match the actual configuration and operating conditions.",
    pages: "215–216",
    chapter: 7,
    tip: "Match the crane, boom, supports, counterweight and sector. Check deductions and the full path. A blank cell gives no rating. Follow the maker’s instructions for in-between values.",
  },
  {
    ...quickNotes.accessories,
    question: "Can appearance alone confirm a shackle’s rating?",
    choices: ["Yes", "No"],
    correct: 1,
    reason:
      "Identification, manufacturer’s information, condition and inspection records all matter.",
    pages: "40–43, 315–317",
    chapter: 2,
    tip: "Set unidentified equipment aside for competent assessment. Check the actual item against its markings, records and intended direction of pull.",
  },
  {
    ...quickNotes.critical,
    question: "Can the team assume each crane carries half throughout?",
    choices: ["No", "Yes"],
    correct: 0,
    reason:
      "The load share depends on geometry and the centre of gravity at each stage.",
    pages: "95–101, 278–279",
    chapter: 6,
    tip: "The course treats two cranes lifting one load as non-routine complex. Verify the approval route and check both cranes’ load shares, radii and ratings at every stage.",
  },
  {
    ...quickNotes.briefing,
    question: "What should happen when the landing area is obstructed?",
    choices: [
      "Pause and report the change",
      "Choose a different spot without review",
    ],
    correct: 0,
    reason:
      "A changed landing area needs review before the operation proceeds.",
    pages: "87, 90",
    chapter: 5,
    tip: "Stop and make safe. The appointed person reassesses the change. Confirm approval of any revised plan, the risk assessment and a fresh briefing before resuming.",
  },
];
