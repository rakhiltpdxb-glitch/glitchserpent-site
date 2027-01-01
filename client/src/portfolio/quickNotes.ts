// Only the short, public summaries belong in the homepage bundle.
export type QuickNote = {
  title: string;
  summary: string;
  art: number;
  detail: string;
  example: string;
  mistake: string;
  drawing?: never;
};
export const quickNotes = {
  balance: {
    title: "Centre of gravity",
    summary:
      "A load can tilt when its centre of gravity is offset from the hook.",
    art: 0,
    detail:
      "Think of balancing a ruler on one finger. The balance point is its centre of gravity. Add a heavy motor at one end and the balance point moves towards it.",
    example:
      "A 2 t frame balances at its centre. Add a 2 t motor. The new balance point is halfway between the frame’s centre and the motor’s centre.",
    mistake: "Assuming the balance point is the geometric centre.",
  },
  ground: {
    title: "Ground bearing pressure",
    summary:
      "For the same force, a larger contact area reduces average pressure.",
    art: 1,
    detail:
      "A boot heel sinks deeper than a flat sole. The force is the same, but the heel pushes on less ground. Average pressure is force divided by the area that carries it.",
    example:
      "A 60 kN force spread evenly over 2 m² gives an average pressure of 30 kPa. If only 1 m² carries that force, the average rises to 60 kPa.",
    mistake: "Assuming the full mat carries the load or treating average pressure as proof the ground is adequate.",
  },
  radius: {
    title: "Working radius",
    summary:
      "A crane’s rated capacity can change as the load moves farther out.",
    art: 2,
    detail:
      "Imagine looking straight down at the crane. Measure horizontally from its rotation axis to the vertical rope above the load. That distance is the working radius.",
    example:
      "Keep the boom length fixed. Lowering the boom angle moves the hook farther out. The same weight now has a greater turning effect.",
    mistake: "Measuring along the boom.",
  },
  slings: {
    title: "Sling angles and tension",
    summary:
      "As two equal sling legs become flatter, the tension in each leg rises.",
    art: 3,
    detail:
      "Each sling leg pulls along its own length. Only part of that pull acts upwards. Flatter legs need a stronger pull to support the same weight.",
    example:
      "Two symmetric legs hold a steady 12 kN load. Each provides 6 kN upwards. Divide 6 kN by the cosine of the angle from vertical to get static tension per leg. This alone cannot establish a sling rating or permitted angle.",
    mistake: "Mixing up angles from horizontal and vertical.",
  },
  charts: {
    title: "Crane load charts",
    summary:
      "Two cranes of the same model can have different rated capacities at the same radius.",
    art: 4,
    detail:
      "A chart tells you how much a crane can lift in a particular setup. Check the counterweight, supports, boom and direction of the lift before reading a number.",
    example:
      "Two identical cranes have different outrigger extensions. Even at the same radius, their chart pages can differ.",
    mistake: "Choosing a chart by model alone.",
  },
  accessories: {
    title: "Rigging accessories",
    summary:
      "A shackle connects components. Its markings help identify what it can carry.",
    art: 5,
    detail:
      "A shackle is a metal link with a removable pin. Its rating tells you the working limit under stated conditions. Its identification number links it to the inspection record.",
    example:
      "Two shackles look identical. One has a worn, unreadable mark. You cannot match it to its record by looking at the other one.",
    mistake: "Relying on colour to identify a rating.",
  },
  critical: {
    title: "Critical lifting operations",
    summary:
      "A lift involving two cranes can change how much weight each crane carries.",
    art: 6,
    detail:
      "When two cranes handle one load, each crane carries a share. That share can change as the load turns. Check the applicable lift category and approval requirements before planning the move.",
    example:
      "Two cranes raise a long vessel from horizontal to upright. One crane starts near the base. As the vessel turns, the other crane can take more of the weight.",
    mistake: "Assuming the load split stays constant.",
  },
  briefing: {
    title: "Pre-lift safety checks",
    summary:
      "The briefing connects the approved plan to the conditions the crew sees on site.",
    art: 7,
    detail:
      "Before a lift, the crew checks the plan against the actual work area. Everyone needs to know their role, the signals, the route and where people must stay clear.",
    example:
      "A truck parks in the landing area after the briefing. The team stops and reports it. The appointed person reviews the change. Any revised plan needs approval and the team needs a fresh briefing before work resumes.",
    mistake: "Continuing after site conditions change.",
  },
} satisfies Record<string, QuickNote>;
