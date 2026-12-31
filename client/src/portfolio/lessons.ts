export type Drawing = {
  view: "Plan" | "Elevation" | "Rigging";
  description: string;
  points: {
    pin: [number, number];
    target: [number, number];
    title: string;
    text: string;
  }[];
};

export type Lesson = {
  chapter: number;
  title: string;
  summary: string;
  detail: string;
  example: string;
  mistake: string;
  tip: string;
  question: string;
  choices: [string, string];
  correct: 0 | 1;
  reason: string;
} & (
  | { art: number; pages: string; drawing?: never }
  | { drawing: Drawing; pages?: never; art?: never }
);
export function lessonId(lesson: Lesson) {
  return lesson.title
    .toLowerCase()
    .replace(/’/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/-$/, "");
}
export function lessonHref(lesson: Lesson) {
  return "/learning?lesson=" + lessonId(lesson);
}
export const featured: Lesson[] = [
  {
    title: "Centre of gravity",
    summary:
      "A load can tilt when its centre of gravity is offset from the hook.",
    detail:
      "Think of balancing a ruler on one finger. The balance point is its centre of gravity. Add a heavy motor at one end and the balance point moves towards it.",
    example:
      "A 2 t frame balances at its centre. Add a 2 t motor. The new balance point is halfway between the frame’s centre and the motor’s centre.",
    question:
      "The motor moves to the other end. Which point shifts towards it?",
    choices: ["The frame’s midpoint", "The combined centre of gravity"],
    correct: 1,
    reason:
      "Moving the motor redistributes mass without changing the frame’s length.",
    pages: "169–172, 185",
    chapter: 7,
    art: 0,
    mistake: "Assuming the balance point is the geometric centre.",
    tip: "Mark the position and mass of each part, including the frame. The combined balance point moves towards the heavier parts.",
  },
  {
    title: "Ground bearing pressure",
    summary:
      "For the same force, a larger contact area reduces average pressure.",
    detail:
      "A boot heel sinks deeper than a flat sole. The force is the same, but the heel pushes on less ground. Average pressure is force divided by the area that carries it.",
    example:
      "Imagine 60 kN pushing down on a mat. Compare three areas that actually carry this force. One kN per square metre equals one kilopascal (kPa).",
    question:
      "If the effective area doubles and force stays constant, what happens to average pressure?",
    choices: ["It halves", "It doubles"],
    correct: 0,
    reason:
      "Twice the area gives half the average pressure. That alone cannot establish ground suitability.",
    pages: "247",
    chapter: 7,
    art: 1,
    mistake: "Using the full mat area without checking contact.",
    tip: "A mat can bridge a hollow. Its full area may not carry the force. Soil strength, mat stiffness and the highest support reaction all need review.",
  },
  {
    title: "Working radius",
    summary:
      "A crane’s rated capacity can change as the load moves farther out.",
    detail:
      "Imagine looking straight down at the crane. Measure horizontally from its rotation axis to the vertical rope above the load. That distance is the working radius.",
    example:
      "Keep the boom length fixed. Lowering the boom angle moves the hook farther out. The same weight now has a greater turning effect.",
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
    art: 2,
    mistake: "Measuring along the boom.",
    tip: "Start at the crane’s rotation axis. Check the loaded radius along the entire route using the correct manufacturer’s chart.",
  },
  {
    title: "Sling angles and tension",
    summary:
      "As two equal sling legs become flatter, the tension in each leg rises.",
    detail:
      "Each sling leg pulls along its own length. Only part of that pull acts upwards. Flatter legs need a stronger pull to support the same weight.",
    example:
      "Two identical legs hold a steady, centred 12 kN load. Each leg provides 6 kN upwards. Divide 6 by the cosine of its angle from vertical to find the pull along the leg.",
    question:
      "Two legs share a centred load. Which angle gives more tension per leg?",
    choices: ["The flatter legs", "The steeper legs"],
    correct: 0,
    reason:
      "Flatter legs need more tension to provide the same upward force. Unequal loads require separate analysis.",
    pages: "149–150",
    chapter: 7,
    art: 3,
    mistake: "Mixing up angles from horizontal and vertical.",
    tip: "Find the reference line in the drawing first. A leg at 30° from vertical is at 60° from horizontal. The formula must match the reference.",
  },
  {
    title: "Crane load charts",
    summary:
      "Two cranes of the same model can have different rated capacities at the same radius.",
    detail:
      "A chart tells you how much a crane can lift in a particular setup. Check the counterweight, supports, boom and direction of the lift before reading a number.",
    example:
      "Two identical cranes have different outrigger extensions. Even at the same radius, their chart pages can differ.",
    question:
      "A crane now has shorter outrigger extensions. Can you assume the old chart still applies?",
    choices: ["Yes", "No"],
    correct: 1,
    reason:
      "The chart must also match the actual configuration and operating conditions.",
    pages: "215–216",
    chapter: 7,
    art: 4,
    mistake: "Choosing a chart by model alone.",
    tip: "Match the chart to the actual setup, read its notes and account for the items included in the rating. Never borrow a value from another setup.",
  },
  {
    title: "Rigging accessories",
    summary:
      "A shackle connects components. Its markings help identify what it can carry.",
    detail:
      "A shackle is a metal link with a removable pin. Its rating tells you the working limit under stated conditions. Its identification number links it to the inspection record.",
    example:
      "Two shackles look identical. One has a worn, unreadable mark. You cannot match it to its record by looking at the other one.",
    question: "Can appearance alone confirm a shackle’s rating?",
    choices: ["Yes", "No"],
    correct: 1,
    reason:
      "Identification, manufacturer’s information, condition and inspection records all matter.",
    pages: "315–317",
    chapter: 2,
    art: 5,
    mistake: "Relying on colour to identify a rating.",
    tip: "Set unidentified equipment aside for competent assessment. Check the actual item against its markings, records and intended direction of pull.",
  },
  {
    title: "Critical lifting operations",
    summary:
      "A lift involving two cranes can change how much weight each crane carries.",
    detail:
      "When two cranes handle one load, each crane carries a share. That share can change as the load turns. The site procedure defines which lifts are critical and who must approve them.",
    example:
      "Two cranes raise a long vessel from horizontal to upright. One crane starts near the base. As the vessel turns, the other crane can take more of the weight.",
    question: "Can the team assume each crane carries half throughout?",
    choices: ["No", "Yes"],
    correct: 0,
    reason:
      "The load share depends on geometry and the centre of gravity at each stage.",
    pages: "95–101, 278–279",
    chapter: 6,
    art: 6,
    mistake: "Assuming the load split stays constant.",
    tip: "Review both cranes together at each stage. Their load shares, radii and available capacities can all change at different times.",
  },
  {
    title: "Pre-lift safety checks",
    summary:
      "The briefing connects the approved plan to the conditions the crew sees on site.",
    detail:
      "Before a lift, the crew checks the plan against the actual work area. Everyone needs to know their role, the signals, the route and where people must stay clear.",
    example:
      "A truck parks in the landing area after the briefing. The team stops and reports it. The supervisor reviews the change and briefs the crew before work resumes.",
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
    art: 7,
    mistake: "Continuing after site conditions change.",
    tip: "Walk through the route again after a change. Resolve any difference from the approved plan before movement.",
  },
];
