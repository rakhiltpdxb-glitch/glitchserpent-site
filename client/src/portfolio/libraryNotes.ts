import type { Lesson } from "./lessons";
export const notes: Lesson[] = [
  {
    chapter: 1,
    pages: "19",
    art: 7,
    title: "Learning and authority",
    summary: "What can a study example tell you?",
    detail:
      "A course example shows how a method works. Real equipment needs its own verified information and an approved plan.",
    example:
      "The book describes an empty tank. A similar tank on site still holds liquid, so the empty weight alone leaves part of the load out.",
    mistake: "Treating an assumed mass as a measured one.",
    question: "Which source establishes the actual mass?",
    choices: ["A similar sketch", "Verified job records"],
    correct: 1,
    reason: "Only evidence for this particular load can support the plan.",
    tip: "Check what the weight includes, where it came from and whether it describes this exact load.",
  },
  {
    chapter: 1,
    pages: "20",
    art: 26,
    title: "Why cranes fail",
    summary: "A small change can affect several safety checks.",
    detail:
      "If one support sinks, a crane can lean. That can move the hook farther out and increase the load’s turning effect.",
    example:
      "A buried trench settles under one outrigger. The load on the hook has not changed, but the crane has lost level support.",
    mistake: "Looking only at the load weight.",
    question: "The soil under one outrigger sinks. What has changed?",
    choices: ["The load’s mass", "The support conditions"],
    correct: 1,
    reason: "Settlement changes the crane’s geometry and support.",
    tip: "Ask what supports the crane, where the load is and what could change during movement. Weight alone cannot answer those questions.",
  },
  {
    chapter: 1,
    pages: "21–25",
    art: 5,
    title: "Rules and terminology",
    summary: "A rating has conditions attached.",
    detail:
      "A working load limit (WLL) applies under stated conditions. A different way of attaching the sling can change the permitted load.",
    example:
      "One tag shows a straight sling, a loop around the load and a basket. Each drawing has its own rating.",
    mistake: "Choosing the largest printed value by default.",
    question: "A tag gives several hitch ratings. Which one applies?",
    choices: ["The largest number", "The applicable hitch rating"],
    correct: 1,
    reason: "The way the sling is used affects its rating.",
    tip: "Identify the actual hitch and angles. Read the matching entry and check the manufacturer’s restrictions.",
  },
  {
    chapter: 1,
    pages: "26–28",
    art: 8,
    title: "The lifting team",
    summary: "Who plans, supervises and signals?",
    detail:
      "The appointed person plans the lift. The supervisor runs it on site. The rigger connects the load. The banksman signals the operator, who controls the crane.",
    example:
      "A different rigger joins after the briefing. The supervisor explains the task and asks the new rigger to describe the planned connections.",
    mistake: "Assuming a replacement crew knows the briefing.",
    question: "Who normally coordinates execution on site?",
    choices: ["The lifting supervisor", "A passing observer"],
    correct: 0,
    reason: "The supervisor checks that work follows the approved plan.",
    tip: "Confirm who does each job and how the team communicates. A replacement needs the same information as the rest of the team.",
  },
  {
    chapter: 2,
    pages: "30",
    art: 0,
    title: "The rigger’s role",
    summary: "Trace the connection from hook to load.",
    detail:
      "A rigger checks every connection from the hook to the load. Each part must fit, carry the planned force and point the right way.",
    example:
      "A lifting lug is too narrow for the planned connector. Even a strong shackle can sit badly in that gap.",
    mistake: "Forcing an incompatible connection.",
    question: "What matters besides capacity?",
    choices: ["Fit and alignment", "The largest rating alone"],
    correct: 0,
    reason: "A poor fit can introduce unintended loading.",
    tip: "Stop and report a mismatch. The planned parts must fit without forcing them or changing the load path.",
  },
  {
    chapter: 2,
    pages: "31–39",
    art: 17,
    title: "Sling materials",
    summary:
      "Wire rope, chain and textile slings respond differently to damage.",
    detail:
      "Wire rope contains steel wires. Chain uses metal links. Textile slings use fibres. Damage looks different in each material.",
    example:
      "A light steel plate has a sharp corner. A fabric sling can be cut where it bends around the edge.",
    mistake: "Assuming low weight eliminates edge damage.",
    question: "What can cut a textile sling?",
    choices: ["A legible tag", "An exposed sharp corner"],
    correct: 1,
    reason:
      "Local contact can damage fibres before the whole sling reaches its rating.",
    tip: "Look at the contact points, heat and chemicals as well as the weight. Follow the checks for that sling material.",
  },
  {
    chapter: 2,
    pages: "40–43",
    art: 5,
    title: "Shackles and fittings",
    summary: "How does force pass through a connector?",
    detail:
      "The pin goes through the connection. The curved part is the bow. Both must sit correctly so the load pulls as the maker intended.",
    example:
      "Two sling eyes crowd into a narrow bow. They push against one another and cannot sit properly.",
    mistake: "Assuming all pins of a similar diameter are interchangeable.",
    question: "What establishes pin compatibility?",
    choices: ["The specified matching assembly", "Diameter alone"],
    correct: 0,
    reason: "Material, threads and geometry must also match.",
    tip: "Use the maker’s specified combination of body and pin. Similar diameters can hide different threads or materials.",
  },
  {
    chapter: 2,
    pages: "44–48",
    art: 9,
    title: "Hitch arrangements",
    summary:
      "A vertical, basket or choke hitch changes how the sling bears on a load.",
    detail:
      "A hitch is the way a sling holds a load. A basket supports it from below. A choke tightens around it. A straight connection pulls directly on a lifting point.",
    example:
      "A round pipe rests in a basket. The sling holds its weight, yet the pipe may still roll or slide.",
    mistake: "Assuming every basket doubles capacity.",
    question: "A smooth pipe hangs in a basket hitch. Can it still move?",
    choices: ["Yes, it can roll", "No, the hitch locks it"],
    correct: 0,
    reason: "Supporting weight and restraining movement are separate checks.",
    tip: "Check how the load could move. The hitch, contact area and sling angles all affect the rating and stability.",
  },
  {
    chapter: 2,
    pages: "49–53",
    art: 7,
    title: "Certificates and condition",
    summary: "Can you connect the item to its inspection record?",
    detail:
      "A certificate records what an examiner found on a particular date. A pre-use check looks for what has happened since.",
    example:
      "A chain passed inspection last week. Today one link is bent. The crew sets it aside for assessment.",
    mistake: "Accepting paperwork in place of a pre-use check.",
    question: "Which issue can arise after inspection?",
    choices: ["A guaranteed increase in capacity", "New damage"],
    correct: 1,
    reason: "An inspection cannot predict later damage.",
    tip: "Match the ID, check the dates and inspect the actual item. A current certificate cannot rule out fresh damage.",
  },
  {
    chapter: 3,
    pages: "55",
    art: 8,
    title: "One signal source",
    summary: "Why identify the banksman before movement?",
    detail:
      "The designated banksman gives normal movement signals. Anyone who sees danger can call an emergency stop.",
    example:
      "Two people give opposite directions. The operator stops while the crew confirms who is directing the movement.",
    mistake: "Following whichever person is closest.",
    question:
      "Someone outside the lifting team spots danger. Who may call an emergency stop?",
    choices: ["Anyone seeing danger", "Only the banksman"],
    correct: 0,
    reason: "A safety stop takes priority over routine directions.",
    tip: "Identify the designated signaller before starting. Stop if directions conflict or become unclear.",
  },
  {
    chapter: 3,
    pages: "56–58",
    art: 2,
    title: "Hoist or change radius?",
    summary: "Hook height and boom angle are different controls.",
    detail:
      "Hoisting shortens the rope below the boom tip. Luffing means changing the boom angle. Raising the boom usually moves the hook closer to the crane.",
    example:
      "A load needs to rise beside a wall. Raising the boom could also move it sideways and reduce the gap.",
    mistake: "Using vague directions such as “up” without naming the motion.",
    question: "Which movement changes the boom angle?",
    choices: ["Hoisting alone", "Luffing"],
    correct: 1,
    reason: "Luffing pivots the boom while hoisting moves the rope.",
    tip: "Name the intended movement using the agreed signal system. “Up” alone can mean two different things.",
  },
  {
    chapter: 3,
    pages: "59–61",
    art: 10,
    title: "Slew, travel and stop",
    summary: "The crane and its load can follow different paths.",
    detail:
      "Slewing turns the upper part of the crane. Travel moves the base. Telescoping changes boom length. Each motion changes what the crane can reach.",
    example:
      "As the crane turns, the hook moves away from a fence. The counterweight at the back swings towards it.",
    mistake: "Watching the hook and missing the tail swing.",
    question: "What rotates during a slew?",
    choices: ["Only the hook block", "The upper structure"],
    correct: 1,
    reason: "The counterweight rotates with the upper structure.",
    tip: "Check the entire area swept by the crane, including its rear. People and obstacles may be outside the load path but inside the tail swing.",
  },
  {
    chapter: 3,
    pages: "62–63",
    art: 8,
    title: "Radio and blind lifts",
    summary: "What happens if communication breaks down?",
    detail:
      "A blind lift means the operator cannot see part of the operation. The team needs a reliable way to pass and confirm instructions.",
    example:
      "A wall hides the load. The radio cuts out halfway through a command. The operator can no longer confirm the route is clear.",
    mistake: "Guessing the missing instruction.",
    question: "What comes first after lost contact?",
    choices: ["Stop and re-establish contact", "Continue the last movement"],
    correct: 0,
    reason: "Silence cannot confirm a clear route.",
    tip: "Stop movement safely. Re-establish the agreed communication link and confirm instructions before proceeding.",
  },
  {
    chapter: 4,
    pages: "65",
    art: 2,
    title: "Operator responsibilities",
    summary: "What should the operator verify before movement?",
    detail:
      "The operator compares the machine in front of them with the plan. Actual equipment, settings and working conditions must agree.",
    example:
      "The cab display shows a different counterweight from the plan. A setting left over from a previous job could be wrong.",
    mistake: "Relying on a previous shift’s configuration.",
    question:
      "The planned counterweight differs from the display. What should the operator verify on the crane?",
    choices: ["The fitted counterweight", "Only the plan’s printed value"],
    correct: 0,
    reason: "Counterweight affects the applicable rating.",
    tip: "Check the fitted equipment against both the plan and display. Report any difference before moving the load.",
  },
  {
    chapter: 4,
    pages: "66–68",
    art: 6,
    title: "Crane types",
    summary: "Why does the support system matter?",
    detail:
      "A crawler transfers force through tracks. A mobile crane may use outriggers or tyres. A fixed crane transfers force into its foundation.",
    example:
      "A crawler replaces a crane on outriggers. The same weight now reaches the ground through tracks.",
    mistake: "Transferring a setup plan between crane types.",
    question: "Which check changes with the support system?",
    choices: ["The support pressure check", "The cargo mass"],
    correct: 0,
    reason: "The support geometry determines where reactions reach the ground.",
    tip: "Check the support layout and load distribution for the replacement machine. A previous ground assessment may no longer apply.",
  },
  {
    chapter: 4,
    pages: "69–74",
    art: 2,
    title: "Crane anatomy",
    summary: "Follow the load line back to the carrier.",
    detail:
      "Follow the rope from the hook block. It bends around grooved wheels called sheaves. The boom transfers forces back to the crane and its supports.",
    example:
      "A larger hook block takes up more space above the load. It can also weigh more than the original block.",
    mistake: "Treating the hook block as weightless.",
    question: "Which part redirects the rope?",
    choices: ["A sheave", "An outrigger mat"],
    correct: 0,
    reason: "A sheave guides the rope around a wheel.",
    tip: "Include block dimensions in the headroom check and its mass according to the chart instructions.",
  },
  {
    chapter: 4,
    pages: "75–76",
    art: 4,
    title: "Safety devices",
    summary: "What can a warning system actually detect?",
    detail:
      "A capacity indicator checks the load against the selected setup. Anti-two-block protection helps prevent the hook block hitting the boom head.",
    example:
      "The screen shows a low percentage, but the wrong setup is selected. The displayed capacity may belong to another configuration.",
    mistake: "Using a clear display as proof that the ground is suitable.",
    question: "Does an indicator verify buried services?",
    choices: ["Yes", "No"],
    correct: 1,
    reason: "Services need separate site investigation.",
    tip: "Confirm the machine settings and site conditions independently. The display cannot detect a weak spot in the ground.",
  },
  {
    chapter: 4,
    pages: "77–81",
    art: 1,
    title: "Crane setup",
    summary: "Support, level and surroundings work together.",
    detail:
      "Ground that looks flat can still be weak. As the crane turns, different supports can take a larger share of the load.",
    example:
      "A prepared pad ends near a trench. The soil beside the visible edge may also be disturbed.",
    mistake: "Assuming a flat surface has adequate strength.",
    question: "What can be hidden by a level surface?",
    choices: ["Weak material below", "A verified bearing assessment"],
    correct: 0,
    reason: "Surface appearance alone says little about subsurface support.",
    tip: "Review the ground below and around each support, including buried services and nearby excavations.",
  },
  {
    chapter: 4,
    pages: "82–83",
    art: 4,
    title: "Reading the manual",
    summary: "Match the manual to the actual crane.",
    detail:
      "Two cranes with the same trade name can have different booms or controls. The manual must match the machine and fitted equipment.",
    example:
      "The job file shows a boom option that the actual crane does not have. The chart in that file may not apply.",
    mistake: "Using a chart from a similar model.",
    question: "Which evidence identifies the right manual?",
    choices: ["Machine identification and revision", "Matching paint colour"],
    correct: 0,
    reason: "Variants can have different limits.",
    tip: "Check the machine identification, equipment options and manual revision before using the chart.",
  },
  {
    chapter: 5,
    pages: "85–87",
    art: 7,
    title: "Supervision and briefing",
    summary: "How does a plan become a shared understanding?",
    detail:
      "A briefing should help each person explain what they will do and when to stop. The supervisor checks that everyone understands.",
    example:
      "A replacement rigger arrives late. The supervisor asks them to point out the lifting points and describe the agreed signals.",
    mistake: "Equating attendance with understanding.",
    question:
      "How can a supervisor check that someone understood the briefing?",
    choices: ["A signature alone", "A crew member explaining their role"],
    correct: 1,
    reason: "Explaining the task reveals what a person understood.",
    tip: "Ask people to repeat their task in their own words. This can reveal a misunderstanding before the lift.",
  },
  {
    chapter: 5,
    pages: "88–89",
    art: 10,
    title: "Exclusion zones",
    summary: "A moving load can create trapping points.",
    detail:
      "An exclusion zone keeps people clear of places a load could fall, swing or trap them. The danger can extend beyond the space directly below it.",
    example:
      "A hanging frame turns slowly towards a column. The gap between them gets smaller until there is no room for a person.",
    mistake: "Standing between a load and a fixed object.",
    question: "Why is the narrowing gap dangerous?",
    choices: ["It can trap a person", "It reduces the load mass"],
    correct: 0,
    reason: "Even slow movement can cause crushing.",
    tip: "Look for closing gaps at the pickup, along the route and at landing. Keep clear of both the load and fixed objects.",
  },
  {
    chapter: 5,
    pages: "90–92",
    art: 11,
    title: "Changing conditions",
    summary: "When does a briefing need revisiting?",
    detail:
      "A plan relies on conditions such as light, weather and visibility. If those change, a control that worked earlier can stop working.",
    example:
      "At dusk a floodlight shines behind the banksman. The operator can see a person but cannot distinguish the signals.",
    mistake: "Assuming an unchanged load means an unchanged risk.",
    question:
      "A floodlight behind the banksman makes hand signals hard to see. Which control has weakened?",
    choices: ["Signal visibility", "The ground support"],
    correct: 0,
    reason: "Reliable communication depends on the actual conditions.",
    tip: "Pause, report the change and reassess the controls. The load may be unchanged while the conditions have changed.",
  },
  {
    chapter: 6,
    pages: "94",
    art: 7,
    title: "Planning responsibility",
    summary: "What information does an appointed person bring together?",
    detail:
      "The appointed person brings together the load details, equipment, route and safety checks. A change to one can affect the others.",
    example:
      "A supplier moves a lifting point on a revised drawing. The sling angles and forces may now be different.",
    mistake: "Updating a drawing without checking related calculations.",
    question: "The lifting point moved. What needs review besides the drawing?",
    choices: ["Only the cover sheet", "The rigging calculation"],
    correct: 1,
    reason: "Geometry links the drawing and the calculations.",
    tip: "Trace the change through the drawing, calculations and instructions. Keep the approved documents consistent.",
  },
  {
    chapter: 6,
    pages: "95–101",
    art: 6,
    title: "Lift categories",
    summary: "Why can a light lift require extensive review?",
    detail:
      "The course groups lifts as simple, complicated or non-routine complex. Check every applicable criterion and use the highest category triggered.",
    example:
      "Consider a light valve over live process equipment. The course treats that route as non-routine complex regardless of weight. First look for a way to avoid the crossing.",
    mistake: "Classifying by tonnes alone.",
    question: "Which factor can change the category?",
    choices: ["Exposure to live plant", "The plan’s page count"],
    correct: 0,
    reason: "Consequences can affect the required level of review.",
    tip: "In the course example, the weight check uses net load divided by rated capacity. Check all other triggers and approval requirements in the current procedure.",
  },
  {
    chapter: 6,
    pages: "102–103",
    art: 10,
    title: "Risk assessment",
    summary: "What is the difference between a hazard and a control?",
    detail:
      "A hazard is something that can cause harm. A control changes the work to reduce that danger. Check what risk remains after the control is in place.",
    example:
      "A pedestrian route crosses the load path. A separate walkway keeps people away from the moving load.",
    mistake: "Listing the hazard without assigning action.",
    question: "Which action reduces the risk of people entering the load path?",
    choices: ["A suspended load", "Redirecting pedestrians"],
    correct: 1,
    reason: "Separation reduces exposure to the hazard.",
    tip: "Name the action, who will carry it out and how the team will check it works.",
  },
  {
    chapter: 6,
    pages: "104–107",
    art: 7,
    title: "Method statements",
    summary: "What goes between setup and landing?",
    detail:
      "A method statement explains the order of the work and who does each part. A hold point is a planned pause for a required check.",
    example:
      "The plan requires confirmation that the ground is ready. The team waits at this stage for the named person to confirm it.",
    mistake: "Leaving the release authority unspecified.",
    question: "What makes a hold point useful?",
    choices: [
      "The next scheduled time alone",
      "A defined check and responsible person",
    ],
    correct: 1,
    reason: "The team must know what to verify and who can release the stage.",
    tip: "State what must be checked, what evidence is needed and who can release the hold point.",
  },
  {
    chapter: 6,
    pages: "108–111",
    art: 10,
    title: "Special lifts",
    summary: "Can the exposure be removed at the planning stage?",
    detail:
      "Planning starts by asking if the danger can be removed. Some lifts need extra permissions and specialist review because of what lies below.",
    example:
      "The shortest route crosses operating equipment. Assembling the load elsewhere could avoid that crossing altogether.",
    mistake: "Treating a shorter route as automatically safer.",
    question: "What should the planner consider first?",
    choices: ["Avoiding the exposure", "Only reducing travel time"],
    correct: 0,
    reason: "An alternative route can remove a hazard entirely.",
    tip: "Compare safer routes and methods first. Where exposure remains, follow the site’s special lift requirements.",
  },
  {
    chapter: 7,
    pages: "116–117",
    art: 12,
    title: "Units and checks",
    summary: "Start with a sketch and consistent units.",
    detail:
      "Use one unit for length before you multiply. A square metre means one metre along each of two sides.",
    example:
      "A 500 mm square has sides of 0.5 m. Multiply 0.5 m × 0.5 m to get 0.25 m².",
    mistake: "Converting only one of two dimensions.",
    question: "What is 500 mm in metres?",
    choices: ["5 m", "0.5 m"],
    correct: 1,
    reason: "There are 1,000 millimetres in one metre.",
    tip: "Write the unit beside each length. A length conversion happens twice for area and three times for volume.",
  },
  {
    chapter: 7,
    pages: "118–129",
    art: 13,
    title: "Triangles and angles",
    summary: "Where is the angle measured from?",
    detail:
      "A sling can be measured from a level line or a vertical line. In a right triangle the two acute angles add up to 90°.",
    example:
      "A leg slopes 30° above horizontal. Subtract 30° from 90° to find its angle from vertical, 60°.",
    mistake: "Using the same angle value after switching axes.",
    question: "A leg is 20° from vertical. What is its angle above horizontal?",
    choices: ["70°", "80°"],
    correct: 0,
    reason: "The two acute angles add to 90°.",
    tip: "Draw a short horizontal or vertical line beside the angle. Label the angle before choosing a formula.",
  },
  {
    chapter: 7,
    pages: "130–137",
    art: 12,
    title: "Mass from volume",
    summary: "How much material is actually present?",
    detail:
      "Density is mass per unit volume, for example kilograms per cubic metre. Multiply density by the volume of material to get its mass.",
    example:
      "Imagine a solid block with a volume of 0.2 m³. Each cubic metre has a mass of 2,000 kg. One fifth of that is 400 kg.",
    mistake: "Applying solid density to an empty box’s outer volume.",
    question:
      "A 0.2 m³ block has a density of 2,000 kg/m³. What is its mass in kilograms?",
    choices: ["400", "4,000"],
    correct: 0,
    reason: "The cubic metres cancel to leave kilograms.",
    tip: "Count the material actually present. Remove empty spaces and include any contents or attachments separately.",
  },
  {
    chapter: 7,
    pages: "138–143",
    art: 0,
    title: "Suspended mass",
    summary: "Which items travel with the load?",
    detail:
      "Start with net load. Apply the specified weight contingency to get gross load. For the study chart, add rigging and the hook block once to obtain static hook load.",
    example:
      "The course starts with a calculated 16 t skid. It assumes 10% contingency, 0.60 t of rigging and a 0.80 t block. The resulting 19 t is the static hook load, before the motion allowance.",
    mistake: "Omitting attachments or counting a deduction twice.",
    question:
      "Gross load is 17.60 t. Including 0.60 t of rigging and a 0.80 t block, what is the static hook load?",
    choices: ["18.20 t", "19.00 t"],
    correct: 1,
    reason:
      "17.60 + 0.60 + 0.80 = 19.00 t. The gross figure already includes contingency.",
    tip: "Verify the weight source, required contingency and chart notes. If the rating already deducts the block, do not deduct it again. Resolve unclear chart instructions with the manufacturer.",
  },
  {
    chapter: 7,
    pages: "144–148",
    art: 13,
    title: "Sling length",
    summary: "How do span and headroom relate?",
    detail:
      "With two equal legs and a centred hook, each leg makes a right triangle. The short sides are half the span and the height above the load.",
    example:
      "A 6 m span gives a 3 m horizontal run. The rise is 4 m. The straight distance between bearing points is √(3² + 4²) = 5 m.",
    mistake: "Using the full span for each leg.",
    question:
      "The hook is centred above a 6 m span. How far does each leg reach horizontally?",
    choices: ["3 m", "6 m"],
    correct: 0,
    reason: "The hook is over the centre in this example.",
    tip: "Draw one leg at a time. Half the span works only when the hook is centred between the points.",
  },
  {
    chapter: 7,
    pages: "149, 153–156, 244–246",
    art: 3,
    title: "Required sling rating",
    summary: "Why is a leg force different from a sling rating?",
    detail:
      "Start with the load each leg supports and account for the sling angle. Apply the specified design factors to the correct load basis. Compare the result with the rating for the actual hitch and arrangement.",
    example:
      "Two identical legs support a centred 10 t gross load at 45° from vertical. This study uses 1.15 for motion, 1.0 for skew and 1.3 for consequence. T is the pull in tonne-force (tf). Round up only at the end.",
    mistake: "Comparing only the vertical share with a rating.",
    question:
      "Which value in this example includes both the angled pull and the consequence factor?",
    choices: ["Vertical share alone", "Required rating per leg"],
    correct: 1,
    reason:
      "The vertical share is only one component. The example applies the angle and design factors to obtain 10.58 t per leg, rounded up.",
    tip: "Verify the applicable design method, factors, leg sharing and rated assembly. The study values are assumptions. Verify every connector and lifting point separately.",
  },
  {
    chapter: 7,
    pages: "157–162",
    art: 22,
    title: "Hollow pipe mass",
    summary: "How much of a pipe is steel?",
    detail:
      "A pipe has a hollow centre. Find the area of the outer circle and subtract the opening. Multiply the wall area by length and material density to get mass.",
    example:
      "Consider 1 m of bare steel pipe. The outside diameter is 100 mm and the wall is 10 mm thick. The bore is 80 mm. Use metres for both diameters and a density of 7,850 kg/m³.",
    mistake: "Subtracting the wall thickness only once.",
    question:
      "What is the bore if the outside diameter is 100 mm and each wall is 10 mm thick?",
    choices: ["90 mm", "80 mm"],
    correct: 1,
    reason: "The diameter crosses both walls.",
    tip: "Draw the pipe end. A straight line across it crosses two walls. Account separately for flanges, coatings or trapped contents.",
  },
  {
    chapter: 7,
    pages: "163–168",
    art: 3,
    title: "Sling set capacity",
    summary: "Do four legs always share equally?",
    detail:
      "Four legs do not always carry four equal shares. Even a small difference in length can leave one leg slack.",
    example:
      "One leg goes slack on a rigid frame. The other legs may carry unequal loads. Stop safely and have the arrangement reassessed.",
    mistake:
      "Multiplying a single-leg rating by four without checking the assembly.",
    question: "Does a slack leg carry its assumed share?",
    choices: ["No", "Yes"],
    correct: 0,
    reason: "A slack leg cannot sustain the assigned tension.",
    tip: "Use the rated assembly and the correct load sharing assumptions. Counting visible legs does not tell you the force in each.",
  },
  {
    chapter: 7,
    pages: "191–204",
    art: 25,
    title: "Unequal load shares",
    summary: "Which end of a beam carries more?",
    detail:
      "For a beam on two supports, the support closer to the balance point carries more. The turning effects must balance too.",
    example:
      "A 12 kN force acts 1 m from the left support. Ignore the beam’s own weight. The supports are 3 m apart. The right takes 12 × 1 ÷ 3 = 4 kN. The left takes 12 − 4 = 8 kN.",
    mistake: "Splitting an offset load equally.",
    question:
      "For the 12 kN load 1 m from the left support on a 3 m span, which support carries 8 kN?",
    choices: ["Right", "Left"],
    correct: 1,
    reason: "The reactions balance both force and moment.",
    tip: "Check both vertical force and moment balance. These are vertical reactions. Angled sling tension also depends on each leg’s angle.",
  },
  {
    chapter: 7,
    pages: "205–209",
    art: 9,
    title: "Spreader forces",
    summary: "What does a spreader do to the load path?",
    detail:
      "A spreader holds two lower connections apart. Angled slings above it pull its ends inwards. That squeeze is called compression.",
    example:
      "A frame needs vertical lower slings to keep them clear of its edges. The spreader keeps the top ends of those slings apart.",
    mistake: "Treating lifting beams and spreaders as interchangeable.",
    question: "What can the inward components produce?",
    choices: ["Compression", "Zero internal force"],
    correct: 0,
    reason: "Opposing inward forces compress the member.",
    tip: "Check the device design and marked configuration. A lifting beam may carry bending forces where a spreader carries compression.",
  },
  {
    chapter: 7,
    pages: "210–211",
    art: 5,
    title: "Offshore containers",
    summary: "Why does service type matter?",
    detail:
      "A container lifted at sea can move with the vessel. Its lifting points and sling set must be suitable for that service.",
    example:
      "Two containers show the same gross mass. Only one has documented approval for the intended offshore use.",
    mistake: "Inferring offshore suitability from mass alone.",
    question: "What distinguishes the service rating?",
    choices: ["Applicable approval and identification", "Colour alone"],
    correct: 0,
    reason: "The service conditions form part of the design basis.",
    tip: "Check the container identity, service approval and matching lifting set. Mass by itself tells you none of these.",
  },
  {
    chapter: 7,
    pages: "222–224",
    art: 10,
    title: "Working sectors",
    summary: "Can a rating change during rotation?",
    detail:
      "Some cranes have different ratings over the front, rear or side. As the crane turns, the load changes position relative to the supports.",
    example:
      "The hook travels in a circle at the same radius. It starts behind the crane and finishes over the side.",
    mistake: "Checking the pick position alone.",
    question:
      "The load crosses from the rear sector to the side. Must the team check which ratings apply?",
    choices: ["Yes", "No"],
    correct: 0,
    reason: "The chart may assign different ratings to different sectors.",
    tip: "Follow the full arc on the working area diagram. Check every sector the load crosses.",
  },
  {
    chapter: 7,
    pages: "225–228",
    art: 14,
    title: "Mechanical advantage",
    summary: "How do rope parts share a load?",
    detail:
      "Several rope sections can support one moving block. In a simple frictionless model each vertical supporting section carries an equal share.",
    example:
      "Four supporting sections carry 20 kN. Divide 20 by 4 to get 5 kN per section in this ideal example.",
    mistake: "Counting rope sections that do not support the moving block.",
    question:
      "Four vertical parts share 20 kN equally. How much does each carry?",
    choices: ["5 kN", "80 kN"],
    correct: 0,
    reason: "Divide 20 kN by four supporting parts.",
    tip: "Count only supporting parts. Account for the block and friction, and verify reeving, line pull and block limits against the manufacturer’s tables.",
  },
  {
    chapter: 7,
    pages: "95–98, 141, 229",
    art: 4,
    title: "Crane utilisation",
    summary: "How much of the applicable rating is used?",
    detail:
      "For this course example, crane utilisation is dynamic hook load divided by the applicable chart capacity, multiplied by 100. The weight check for classification uses net load instead.",
    example:
      "The study chart gives 28 t at 10 m radius with a 20 m boom. The skid alone is 16 t. With allowances, rigging and block the dynamic hook load is 21.85 t. Compare the two percentages.",
    mistake:
      "Using the crane’s advertised maximum instead of the applicable chart entry.",
    question:
      "For a 21.85 t dynamic hook load and a 28 t chart capacity, what is the utilisation to one decimal place?",
    choices: ["78.0%", "57.1%"],
    correct: 0,
    reason:
      "21.85 ÷ 28 × 100 ≈ 78.0%. The 57.1% figure uses the 16 t net load and only addresses one classification criterion.",
    tip: "Use the rated capacity for that position and setup. A percentage alone cannot tell you whether a lift is permitted.",
  },
  {
    chapter: 7,
    pages: "230–231",
    art: 11,
    title: "Wind and exposed area",
    summary: "Why can a light panel be difficult to control?",
    detail:
      "A broad surface catches wind like a sail. Wind force also grows quickly with speed. In a simple model, twice the speed means four times the force.",
    example:
      "Turn a light panel from edge-on to face-on. Its mass stays the same, but more surface faces the wind.",
    mistake: "Judging wind exposure by mass alone.",
    question: "Which presents more area to the wind?",
    choices: ["The same panel edge-on", "A panel face-on"],
    correct: 1,
    reason: "Orientation changes the area facing the wind.",
    tip: "Check projected area, shape, gusts and the manufacturer’s wind assessment for this load. Observe the most restrictive applicable limit. The force ratio alone gives no wind speed limit.",
  },
  {
    chapter: 7,
    pages: "232–242",
    art: 6,
    title: "Tandem load transfer",
    summary: "Why examine intermediate positions?",
    detail:
      "A tandem lift uses two cranes together. As the load turns, each crane’s share and distance to the load can change.",
    example:
      "One crane holds the top of a vessel and the other supports its base. While the vessel turns upright, more weight may transfer to the top crane.",
    mistake: "Checking only the initial and final positions.",
    question: "When could one crane carry its greatest share of the load?",
    choices: ["Intermediate positions too", "Only the start"],
    correct: 0,
    reason: "Load share and available rating can change together.",
    tip: "Check both cranes at the same stage. The most demanding point can come between the start and finish.",
  },
  {
    chapter: 7,
    pages: "138–142, 243–246",
    art: 12,
    title: "Calculation factors",
    summary: "Which effect does each allowance represent?",
    detail:
      "Weight contingency covers uncertainty. Dynamic amplification accounts for motion. The crane hook load and each rigging component have different checks.",
    example:
      "The study assumes an onshore motion factor of 1.15. Applying it once to the 19 t static hook load gives 21.85 t. Using it again on that result would count motion twice.",
    mistake: "Combining factors without checking their definitions.",
    question:
      "Before adding a factor, what do you need to know about the starting value?",
    choices: ["The largest number on the page", "The basis of each input"],
    correct: 1,
    reason: "The basis reveals which effects are already included.",
    tip: "Verify the lift category, environment, equipment and factor basis. Rigging checks can include skew and consequence factors. Do not transfer them to the crane calculation or reuse study factors by default.",
  },
  {
    chapter: 8,
    pages: "256–257",
    art: 7,
    title: "Building the plan",
    summary: "What information connects every sheet?",
    detail:
      "The plan connects the load, route, equipment and people. A new landing point can change more than the drawing.",
    example:
      "A route changes to avoid a pipe rack. The new landing point is farther from the crane. The capacity check must reflect the new radius.",
    mistake: "Changing the sketch alone.",
    question: "What needs rechecking after moving the landing point?",
    choices: ["The radius and capacity", "Only the landing area"],
    correct: 0,
    reason: "A changed position alters the geometry.",
    tip: "Follow each change through the route, drawings, calculations and plan before approval.",
  },
  {
    chapter: 8,
    pages: "258–264",
    art: 4,
    title: "Calculation sheets",
    summary: "Can a reviewer reproduce the result?",
    detail:
      "A reviewer needs enough information to repeat the calculation. Include the source, units, setup, position and chart entry.",
    example:
      "A sheet says “75% used” without saying which radius or capacity the planner used. Several different inputs could give that result.",
    mistake: "Reporting a percentage without its inputs.",
    question: "Which detail helps reproduce the result?",
    choices: ["The percentage alone", "The exact chart entry"],
    correct: 1,
    reason: "The chart entry establishes the comparison basis.",
    tip: "Keep the actual numbers next to the result. Make it possible to find the matching chart page and row.",
  },
  {
    chapter: 8,
    pages: "265–267",
    art: 10,
    title: "Plan and elevation",
    summary: "What does each drawing reveal?",
    detail:
      "A plan looks down from above. An elevation looks from the side. Use both to understand where the load travels and how much room it has.",
    example:
      "A load appears to fit between two columns from above. A side view reveals a pipe crossing the gap overhead.",
    mistake: "Assuming one view proves clearance.",
    question: "Which view best shows headroom?",
    choices: ["Plan alone", "Elevation"],
    correct: 1,
    reason: "Height is visible in the side view.",
    tip: "Check side clearance and headroom together. A clear space on one drawing can hide an obstruction in the other view.",
  },
  {
    chapter: 8,
    pages: "268–273",
    art: 21,
    title: "Crawler crane study",
    summary: "How do track orientation and radius interact?",
    detail:
      "A crawler travels on tracks. The position of the boom relative to the tracks can matter as much as the distance to the load.",
    example:
      "The load travels around a structure. The crane reaches farther during the turn than at either end of the route.",
    mistake: "Assuming the final radius is the largest.",
    question:
      "The hook travels farthest out during the turn. Which stage could set the capacity limit?",
    choices: ["The intermediate stage", "Only landing"],
    correct: 0,
    reason: "The governing point can occur during movement.",
    tip: "Check intermediate points along the route, including track orientation, support and the applicable chart.",
  },
  {
    chapter: 8,
    pages: "274–280",
    art: 6,
    title: "Two-crane sequence",
    summary: "How do two operators follow one plan?",
    detail:
      "Both cranes work on the same load. Their drawings and calculations need to show the same moment in the lift.",
    example:
      "One sheet shows the vessel horizontal. Another shows it halfway upright. Those two hook loads belong to different stages.",
    mistake:
      "Reviewing two independent drawings without matching their stages.",
    question: "What should align across both drawings?",
    choices: ["The stage and vessel position", "Only the stage number"],
    correct: 0,
    reason: "Both cranes act on the same load at the same time.",
    tip: "Give each stage a common number. Match both hook positions and load shares to the same vessel angle.",
  },
  {
    chapter: 8,
    pages: "281–282",
    art: 7,
    title: "Document control",
    summary: "Is the crew reading the approved revision?",
    detail:
      "The revision tells you which version of a document you have. The crew needs the approved version for the actual job.",
    example:
      "A lifting point moved in revision C. The crew still has a signed drawing from revision B.",
    mistake: "Assuming a signed older copy is current.",
    question:
      "Two copies show different lifting points. What resolves the mismatch?",
    choices: ["Using the nearest copy", "Confirming the approved revision"],
    correct: 1,
    reason: "Approval applies to a specific issue.",
    tip: "Compare the document number and revision against the approved list. Resolve any mismatch before the briefing.",
  },
  {
    chapter: 9,
    pages: "284",
    art: 7,
    title: "Practice routine",
    summary: "How can you test your understanding?",
    detail:
      "Test yourself by explaining a drawing without looking at the answer. Drawing the distances can reveal an assumption you missed.",
    example:
      "Sketch a hook above two lifting points. Mark the full span, then trace the shorter horizontal distance used for one leg.",
    mistake: "Memorising an answer without the geometry.",
    question: "What reveals a mistaken assumption?",
    choices: ["Explaining the sketch", "Repeating the final number"],
    correct: 0,
    reason: "The sketch exposes which distances you used.",
    tip: "Say why each number belongs in the calculation. If you cannot explain it, check the sketch before using it.",
  },
  {
    chapter: 9,
    pages: "285–288",
    art: 13,
    title: "Try a geometry problem",
    summary: "Find the rise of an ideal symmetrical sling.",
    detail:
      "In a right triangle, the square of the longest side equals the sum of the other two squares. You can work backwards to find a missing height.",
    example:
      "Two 5 m legs meet above the centre of an 8 m span. Each runs 4 m horizontally. The rise is √(5² − 4²) = √9.",
    mistake: "Using 8 m as the run of one leg.",
    question:
      "Each leg is 5 m long with a 4 m horizontal run. What is the rise?",
    choices: ["3 m", "4 m"],
    correct: 0,
    reason: "Three squared plus four squared equals five squared.",
    tip: "The sloping leg is the longest side. If a proposed horizontal run is longer than the leg, recheck the drawing.",
  },
  {
    chapter: 9,
    pages: "289–291",
    art: 4,
    title: "Spot the discrepancy",
    summary: "Can you find a mismatch between a drawing and a chart?",
    detail:
      "Follow one dimension from the drawing to the calculation. Both should describe the same position, setup and units.",
    example:
      "The drawing shows a 14 m radius. The associated capacity check uses 12 m. The figures disagree by 2 m.",
    mistake: "Assuming the smaller radius is a conservative choice.",
    question:
      "The drawing gives a 14 m radius, but the chart check uses 12 m. What should the reviewer do?",
    choices: ["Accept the smaller radius", "Flag and reconcile the mismatch"],
    correct: 1,
    reason: "A different radius may give a different capacity.",
    tip: "Flag the difference and verify the correct radius. A shorter radius can give an unrealistically high capacity.",
  },
  {
    chapter: 9,
    pages: "116, 229, 292",
    art: 12,
    title: "Review your answers",
    summary: "How can a second method catch an error?",
    detail:
      "Use a second method to check a result. Estimating first can help spot a misplaced decimal point.",
    example:
      "Someone says 40% of 10 t is 5 t. Half of 10 t is 5 t, so 40% must be less than that.",
    mistake: "Accepting an answer because it looks familiar.",
    question: "What is 40% of 10 t?",
    choices: ["4 t", "5 t"],
    correct: 0,
    reason: "Five tonnes would be half, or 50%.",
    tip: "Convert the percentage to a decimal and multiply. Compare the result with your estimate.",
  },
  {
    chapter: 10,
    pages: "295–300",
    art: 12,
    title: "Formula reference",
    summary: "Which quantities go into a moment?",
    detail:
      "A moment measures the turning effect of a force. Multiply the force by the shortest distance from the pivot to the force’s line of action.",
    example:
      "A downward force of 3 kN acts 2 m horizontally from a pivot. The turning effect is 3 × 2 = 6 kN·m.",
    mistake: "Using the sloping distance instead of the perpendicular arm.",
    question: "Which unit describes this moment?",
    choices: ["kN/m²", "kN·m"],
    correct: 1,
    reason: "Moment combines force and distance by multiplication.",
    tip: "Draw a right angle to the force line. For a vertical force, the lever arm is horizontal.",
  },
  {
    chapter: 10,
    pages: "116, 247, 301–304",
    art: 4,
    title: "Lifting glossary",
    summary: "How do mass, force and pressure differ?",
    detail:
      "Kilograms measure mass. Newtons measure force. Pressure tells you how much force acts on each unit of area.",
    example:
      "An outrigger applies 40 kN over an effective area of 2 m². The average pressure is 20 kN/m², which equals 20 kPa.",
    mistake: "Comparing a force directly to pressure.",
    question: "Which quantity uses kPa?",
    choices: ["Mass", "Pressure"],
    correct: 1,
    reason: "Pressure describes force distributed over area.",
    tip: "Compare like units. A ground pressure in kPa cannot be compared directly with a force in kN.",
  },
  {
    chapter: 10,
    pages: "305–329",
    art: 5,
    title: "Inspection notes",
    summary: "How do identity and condition fit together?",
    detail:
      "A hook can bend. Webbing can tear. Different items need different checks and different reasons for taking them out of service.",
    example:
      "A crew finds a cut on a textile sling. A wire rope checklist asks about broken wires and misses the cut entirely.",
    mistake: "Applying a wire rope rule to textile webbing.",
    question: "Which criteria apply to the web sling?",
    choices: ["Textile sling criteria", "Wire rope criteria"],
    correct: 0,
    reason: "Different construction leads to different failure modes.",
    tip: "Identify the type of equipment first. Use the right inspection criteria and refer damage to a competent person.",
  },
  {
    chapter: 10,
    pages: "330",
    art: 7,
    title: "Checking references",
    summary: "Where should a technical limit come from?",
    detail:
      "A limit only makes sense when you know its source, units and scope. Check the current site procedure and the manual for the exact equipment.",
    example:
      "A training sheet gives a different value from the current manual. The example may refer to a different model or setup.",
    mistake: "Treating a training example as an approved limit.",
    question: "What should happen when sources conflict?",
    choices: ["Average the two values", "Seek competent clarification"],
    correct: 1,
    reason: "Averaging unrelated limits has no technical basis.",
    tip: "Stop and resolve the difference with a competent reviewer. Averaging conflicting numbers cannot establish a valid limit.",
  },
  {
    chapter: 1,
    pages: "25",
    art: 5,
    title: "MBL, WLL and SWL",
    summary: "Which number tells you the limit for the job?",
    detail:
      "Minimum breaking load (MBL) describes strength at failure. Working load limit (WLL) is the maker’s rated limit under stated conditions. Safe working load (SWL) is the permitted load for a given use.",
    example:
      "A sling has a WLL on the tag. A site review sets a lower SWL for this use. The larger breaking value does not increase the permitted load.",
    mistake: "Using breaking strength as a working rating.",
    tip: "Check how your procedure defines each term and which lower restrictions apply. Never use the breaking load as a working limit.",
    question: "Which term refers to breaking strength?",
    choices: ["SWL", "MBL"],
    correct: 1,
    reason:
      "MBL is a strength specification. It is never permission to lift that load.",
  },
  {
    chapter: 1,
    pages: "23, 139–141",
    art: 6,
    title: "Loads in motion",
    summary: "How can a moving deck change the pull on a hook?",
    detail:
      "A vessel moves with the waves. As the gap between the hook and deck changes, a slack rope may tighten quickly and create a peak force.",
    example:
      "A crate rests on a rising deck. The deck then falls away while the hook takes the load. The crate still has the same mass, but the rope force can change.",
    mistake: "Treating a moving deck like fixed ground.",
    tip: "Offshore work needs a specific assessment of motion, weather and equipment limits. A static weight check is only one input.",
    question: "What can change while the mass stays constant?",
    choices: ["The force in the rope", "The crate’s empty mass"],
    correct: 0,
    reason: "Acceleration changes the required force.",
  },
  {
    chapter: 2,
    pages: "32–33",
    art: 15,
    title: "Wire rope damage",
    summary: "Why does a permanent kink matter?",
    detail:
      "Small steel wires form strands. The strands share the pull. A tight kink can distort the strands and damage wires inside the rope.",
    example:
      "A rope loop pulls tight. A sharp bend remains after the load comes off. The outside wires may still look intact.",
    mistake: "Straightening a kink and assuming the rope is sound.",
    tip: "Take suspect gear out of service and report it. The shape of the strands matters as well as the number of visible broken wires.",
    question: "What can a permanent kink indicate?",
    choices: ["Only a change in surface colour", "Damage inside the rope"],
    correct: 1,
    reason: "Distortion can stop the strands sharing force correctly.",
  },
  {
    chapter: 2,
    pages: "34–35",
    art: 16,
    title: "Chain sling damage",
    summary: "What can a stretched link tell you?",
    detail:
      "A link that stays longer or narrower than its original shape may have been overloaded. A damaged link changes how the chain sits and carries force.",
    example:
      "Two legs were the same length at the last check. One now hangs lower, and one link has an unusual shape.",
    mistake: "Shortening the leg to hide the difference.",
    tip: "Isolate the chain for competent examination. Do not heat, bend or weld a damaged link back into shape.",
    question: "Which observation needs investigation?",
    choices: ["The hook is at rest", "A lasting change in link shape"],
    correct: 1,
    reason: "Permanent deformation can indicate overload.",
  },
  {
    chapter: 2,
    pages: "36–39",
    art: 17,
    title: "Fabric sling damage",
    summary: "What is inside a round sling?",
    detail:
      "A flat web sling carries force in its woven straps. A round sling carries force in a core of fibres inside a protective cover.",
    example:
      "A cut in a round sling cover exposes the core. The cover no longer protects those fibres, and hidden damage is possible.",
    mistake: "Covering a cut with tape and carrying on.",
    tip: "Remove damaged gear from use. Check its identity and refer it for assessment under the maker’s instructions.",
    question: "Which part normally carries the pull in a round sling?",
    choices: ["The fibre core", "The outer cover alone"],
    correct: 0,
    reason: "The cover protects the load-bearing core.",
  },
  {
    chapter: 2,
    pages: "52, 326",
    art: 18,
    title: "Pad-eyes and lifting points",
    summary: "Where does the pull go after the shackle?",
    detail:
      "A pad-eye is a plate with a hole for a pin. It transfers force through the plate and its attachment into the structure.",
    example:
      "A new sling and shackle are ready. The lifting point has no matching drawing and its permitted direction of pull is unknown.",
    mistake: "Assuming any welded eye is suitable for lifting.",
    tip: "Verify the point, supporting structure, permitted direction and inspection evidence with the responsible engineer.",
    question: "What else needs verification after the shackle?",
    choices: ["Only the sling colour", "The lifting point and its attachment"],
    correct: 1,
    reason:
      "The load path continues through the lifting point into the structure.",
  },
  {
    chapter: 3,
    pages: "55, 62",
    art: 8,
    title: "Confirming a radio message",
    summary: "Why should the receiver repeat an instruction?",
    detail:
      "A repeat-back lets the sender hear what the receiver understood. A mismatch can then be caught before movement.",
    example:
      "The banksman identifies one crane, but the reply comes from another. The wrong operator heard the call.",
    mistake: "Assuming any acknowledgement confirms the right crane.",
    tip: "Stop and confirm the intended crane, signaller and agreed radio procedure. Resolve unclear words before any movement.",
    question: "Why ask for a repeat-back?",
    choices: [
      "To replace the designated signaller",
      "To catch a misunderstanding",
    ],
    correct: 1,
    reason: "It lets the sender compare what was said with what was heard.",
  },
  {
    chapter: 4,
    pages: "75",
    art: 24,
    title: "Two-blocking",
    summary: "What happens if the hook block runs out of space?",
    detail:
      "The lower hook block needs a gap below the upper block or boom head. If they collide, the rope and equipment can be damaged.",
    example:
      "The hook block is already high. A change in boom length can use up the remaining gap even without a hoist command.",
    mistake: "Watching only the load below the hook.",
    tip: "Include headroom in the plan. Follow the manufacturer’s instructions for anti-two-block protection and stop if a warning occurs.",
    question: "Which gap does anti-two-block protection monitor?",
    choices: ["Hook block to boom head", "Cab to counterweight"],
    correct: 0,
    reason: "The protection addresses contact at the top of the hoist travel.",
  },
  {
    chapter: 4,
    pages: "80",
    art: 19,
    title: "Overhead power lines",
    summary: "Why is a visible air gap insufficient?",
    detail:
      "Electricity can arc across an air gap. The boom, rope and load can all move closer to a line during the lift.",
    example:
      "A boom looks clear while stationary. A swinging load or changing radius can bring the rope closer to the conductor.",
    mistake: "Estimating a safe gap by eye.",
    tip: "Treat unknown lines as live. Stop and obtain the utility and site controls for the actual line and full movement area.",
    question: "Can electricity cross a gap without direct contact?",
    choices: ["No", "Yes"],
    correct: 1,
    reason:
      "An arc can cross air. The required controls depend on the electrical hazard and applicable rules.",
  },
  {
    chapter: 5,
    pages: "89–90",
    art: 10,
    title: "Hands and trapping points",
    summary: "Why can a small movement cause a serious injury?",
    detail:
      "A hand between a load and a fixed surface can be trapped before anyone reacts. Slow movement can still produce a large force.",
    example:
      "A frame is almost on its supports. It shifts sideways and closes the narrow gap beside a column.",
    mistake: "Using fingers to line up a suspended load.",
    tip: "Keep clear of closing gaps. Use the approved hands-free method and stop if the crew cannot stay clear.",
    question: "Where is the trapping point?",
    choices: [
      "Outside the controlled area",
      "Between the moving frame and column",
    ],
    correct: 1,
    reason: "The gap closes as the frame moves.",
  },
  {
    chapter: 6,
    pages: "109",
    art: 23,
    title: "Lifting people",
    summary: "Why does lifting a person need a separate review?",
    detail:
      "A person cannot be treated as ordinary cargo. A safer access method must be considered first. Personnel lifting has specific equipment, approval and rescue requirements.",
    example:
      "A work crew suggests using an empty goods cage for a short trip. Its cargo rating says nothing about suitability for people.",
    mistake: "Treating spare lifting capacity as approval to carry people.",
    tip: "Reject improvised carriers. Follow the applicable personnel lifting procedure and obtain specialist review, including emergency recovery.",
    question: "Does a goods rating establish suitability for people?",
    choices: ["No", "Yes"],
    correct: 0,
    reason:
      "A cargo rating cannot demonstrate personnel protection or rescue arrangements.",
  },
  {
    chapter: 7,
    pages: "176",
    art: 20,
    title: "A plate with a cut-out",
    summary: "Which way does the balance point move when material is removed?",
    detail:
      "Start with a solid plate of uniform thickness and density. Removing material from one side leaves a larger share of the mass on the opposite side.",
    example:
      "Imagine a rectangular plate balanced at its centre. Cut a hole near the right edge. The remaining plate now balances farther left.",
    mistake: "Moving the balance point towards the missing mass.",
    tip: "In a calculation, subtract both the missing mass and its moment about the same reference line.",
    question:
      "A hole is cut on the left. Which way does the balance point move?",
    choices: ["Left", "Right"],
    correct: 1,
    reason:
      "Removing mass from the left puts more of the remaining mass on the right.",
  },
  {
    chapter: 7,
    pages: "253",
    art: 26,
    title: "What is under the mat?",
    summary: "How can a level surface hide weak ground?",
    detail:
      "A filled trench may look like the soil beside it. A buried pipe or chamber can leave too little support under a mat.",
    example:
      "The top of a yard is paved. A service drawing shows an old drain crossing one planned support position.",
    mistake: "Treating intact paving as evidence of ground strength.",
    tip: "Check site records and underground services. Ask for a ground assessment that includes nearby voids and the actual support loads.",
    question: "Which feature could be hidden under paving?",
    choices: ["The height of the boom", "A buried chamber"],
    correct: 1,
    reason: "Paving can conceal voids and disturbed ground.",
  },
  {
    chapter: 9,
    pages: "215–216, 289",
    art: 4,
    title: "Find a chart cell",
    summary: "How do you follow a radius row and boom column?",
    detail:
      "In this practice grid, radius runs down the left and boom length runs across the top. Their intersection identifies a cell. Actual chart layouts vary.",
    example:
      "Use the 8 m radius row. Follow it across to the 16 m boom column. Note the letter at the crossing.",
    mistake: "Reading the radius as the boom length.",
    tip: "Check the headings and units before looking up a value. This fictional grid uses letters to practise reading, with no real capacities.",
    question:
      "In the practice grid, which cell is at 8 m radius and 16 m boom?",
    choices: ["E", "B"],
    correct: 0,
    reason:
      "The middle row meets the middle column at E. B belongs to the row above.",
  },
];
