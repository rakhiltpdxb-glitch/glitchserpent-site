export const lessons = [
  {
    title: "Centre of gravity",
    summary:
      "A load can tilt when its centre of gravity is offset from the hook.",
    detail:
      "The centre of gravity is the balance point of a load. When a freely suspended load settles, that point tends to hang directly below the hook. A symmetrical frame can still carry most of its mass on one side.",
    example:
      "Imagine a pump skid with a heavy motor at the left end. The skid’s midpoint stays the same when the motor is fitted, but its balance point moves towards the motor.",
    question: "What shifts if the motor moves to the other end?",
    choices: ["The frame’s midpoint", "The combined centre of gravity"],
    correct: 1,
    reason:
      "Moving the motor redistributes mass without changing the frame’s length.",
    pages: "185",
  },
  {
    title: "Ground bearing pressure",
    summary:
      "For the same force, a larger contact area reduces average pressure.",
    detail:
      "Average pressure is the downward force divided by the effective area carrying it. The full footprint of an outrigger mat may not be in contact with the ground. Soil conditions and mat stiffness affect how the force spreads.",
    example:
      "A boot heel leaves a deeper mark in soft soil than a flat sole. The person weighs the same, but the heel concentrates the force on a smaller area.",
    question:
      "If the effective area doubles and force stays constant, what happens to average pressure?",
    choices: ["It halves", "It doubles"],
    correct: 0,
    reason:
      "Twice the area gives half the average pressure. That alone cannot establish ground suitability.",
    pages: "247",
  },
  {
    title: "Working radius",
    summary:
      "A crane’s rated capacity can change as the load moves farther out.",
    detail:
      "Working radius is the horizontal distance from the crane’s axis of rotation to the vertical load line. Boom length follows the inclined boom, so these two measurements can be quite different.",
    example:
      "Picture a crane lowering its boom angle without extending the boom. The hook moves farther from the rotation axis, increasing the radius and the turning effect of the same load.",
    question: "Which distance represents working radius?",
    choices: [
      "Along the boom",
      "Horizontally from the rotation axis to the load line",
    ],
    correct: 1,
    reason:
      "Radius measures horizontal reach. The applicable manufacturer’s chart gives capacity for that configuration.",
    pages: "213, 269",
  },
  {
    title: "Sling angles and tension",
    summary:
      "As two equal sling legs become flatter, the tension in each leg rises.",
    detail:
      "For a stationary, balanced load on two symmetrical legs, the vertical components of tension support the weight. As the legs move closer to horizontal, a smaller fraction of each leg’s tension acts upwards.",
    example:
      "Compare two sketches of the same beam with the same lifting points. In the second sketch the hook is closer to the beam. The legs form a wider angle at the hook and each carries more tension.",
    question: "Which arrangement has higher tension for this same load?",
    choices: ["The flatter legs", "The steeper legs"],
    correct: 0,
    reason:
      "Flatter legs need more tension to provide the same upward force. Unequal loads require separate analysis.",
    pages: "149–150",
  },
  {
    title: "Crane load charts",
    summary:
      "Two cranes of the same model can have different rated capacities at the same radius.",
    detail:
      "A manufacturer’s chart applies to a particular setup. Counterweight, outrigger extension, boom configuration and working sector can change which chart applies. Its notes explain restrictions and what the rating includes.",
    example:
      "One chart shows fully extended outriggers. A second shows partial extension. Even if both list the same radius, the ratings cannot be interchanged.",
    question: "Is matching the crane model and radius enough?",
    choices: ["Yes", "No"],
    correct: 1,
    reason:
      "The chart must also match the actual configuration and operating conditions.",
    pages: "215–216",
  },
  {
    title: "Rigging accessories",
    summary:
      "A shackle connects components. Its markings help identify what it can carry.",
    detail:
      "A shackle’s body and pin form a connection between items such as a sling and a lifting lug. Working load limit (WLL) markings describe a rating under specified conditions. Identification links the item to its records.",
    example:
      "Two shackles look alike, but one has unreadable markings. Shape and colour alone cannot establish its capacity or traceability. Set it aside for competent inspection.",
    question: "Can appearance alone confirm a shackle’s rating?",
    choices: ["Yes", "No"],
    correct: 1,
    reason:
      "Identification, manufacturer’s information, condition and inspection records all matter.",
    pages: "315–317",
  },
  {
    title: "Critical lifting operations",
    summary:
      "A lift involving two cranes can change how much weight each crane carries.",
    detail:
      "The applicable site procedure defines which lifts are critical and what approvals they require. A tandem lift illustrates why some operations need additional engineering review and coordinated supervision.",
    example:
      "Two cranes turn a long vessel upright. As it rotates, the geometry changes and the share carried by each crane can shift. The initial load split may not represent the most demanding stage.",
    question: "Can the team assume each crane carries half throughout?",
    choices: ["No", "Yes"],
    correct: 0,
    reason:
      "The load share depends on geometry and the centre of gravity at each stage.",
    pages: "278–279",
  },
  {
    title: "Pre-lift safety checks",
    summary:
      "The briefing connects the approved plan to the conditions the crew sees on site.",
    detail:
      "Before a lift, the team confirms roles, communication, equipment checks, the load path and exclusion zone. A change in the work area can invalidate assumptions made during planning.",
    example:
      "After the briefing, a delivery vehicle parks inside the planned landing area. The crew pauses the job and reports the change so the responsible person can reassess the area and brief the team again.",
    question: "What should happen when the landing area is obstructed?",
    choices: [
      "Pause and report the change",
      "Choose a different spot without review",
    ],
    correct: 0,
    reason:
      "A changed landing area needs review before the operation proceeds.",
    pages: "87",
  },
];
