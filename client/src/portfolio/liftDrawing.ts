import type { Lesson } from "./lessons";

// All three views describe the same fictional move. Coordinates are in the
// drawing's 440 × 310 viewBox, not site coordinates or dimensions.
export const drawingLessons = [
  {
    chapter: 11,
    title: "Plan view",
    summary: "Follow the skid from pick A to landing B.",
    detail:
      "A mobile crane moves a 2.00 t steel skid from A to B. This view looks down from above.",
    drawing: {
      view: "Plan",
      description:
        "Top view. A crane stands on four outrigger mats. The load travels a quarter circle from A on the right to B at the top, 8.0 m from the centre of rotation. A dashed boundary surrounds the area.",
      points: [
        {
          pin: [58, 103],
          target: [138, 205],
          title: "Centre of rotation",
          text: "The crane turns around the vertical axis marked O. Start measuring the working radius at this cross.",
        },
        {
          pin: [380, 265],
          target: [326, 274],
          title: "Working radius · 8.0 m",
          text: "Read the horizontal distance from O to the vertical hook line at A. The boom is longer than this distance because it also rises.",
        },
        {
          pin: [358, 90],
          target: [276, 88],
          title: "The load path",
          text: "The curved arrow follows the hook through a 90° turn at constant radius. The ends of the skid sweep a wider area. Check the whole load and the crane’s rear swing for obstructions.",
        },
        {
          pin: [43, 267],
          target: [16, 238],
          title: "Exclusion zone",
          text: "The dashed amber boundary marks restricted access in this sketch. The actual boundary, barriers and access controls must come from the site risk assessment.",
        },
      ],
    },
    example:
      "Compare the pick and landing radii. Both are 8.0 m on this arc. A path that swings farther out between A and B would need its own radius and capacity checks.",
    mistake:
      "Measuring from the nearest outrigger makes the radius look too small.",
    tip: "Find O and the hook line first. Check the full route against the correct load chart, including the operating sectors. Capacity can change even at a constant radius.",
    question: "Which two points define the working radius at pick A?",
    choices: [
      "The centre of rotation and the hook line at A",
      "The nearest outrigger and the edge of the skid",
    ],
    correct: 0,
    reason:
      "The drawing measures 8.0 m horizontally from O to the hook line. The supports and the skid edges are different reference points.",
  },
  {
    chapter: 11,
    title: "Side elevation",
    summary: "Read the hook height and the space below the load.",
    detail:
      "At A, the skid is clear of the ground. Both heights use the same ground line.",
    drawing: {
      view: "Elevation",
      description:
        "Side view of the crane at A. A sloping telescopic boom supports a vertical hook line at an 8.0 m radius. The hook is 4.5 m above ground and the bottom of the skid is 1.0 m above ground.",
      points: [
        {
          pin: [63, 60],
          target: [202, 119],
          title: "Boom and radius",
          text: "The boom slopes upwards. The 8.0 m radius runs horizontally from O to the hook line. Look up the actual boom configuration before reading a load chart.",
        },
        {
          pin: [390, 94],
          target: [332, 148],
          title: "Hook height · 4.5 m",
          text: "The vertical arrow runs from ground level to the hook’s load-bearing point. The hook block also needs room below the boom head. Check the manufacturer’s limits.",
        },
        {
          pin: [247, 151],
          target: [288, 232],
          title: "Under the skid · 1.0 m",
          text: "The lowest edge of the skid is 1.0 m above this ground line. The skid and its rigging occupy the other 3.5 m up to the hook. Clearance can change along the route.",
        },
        {
          pin: [94, 275],
          target: [48, 251],
          title: "Outriggers and mats",
          text: "The legs transfer crane loads to the mats. Their outlines tell you where the supports sit. To check adequacy you need support reactions, mat design and verified ground conditions.",
        },
      ],
    },
    example:
      "Imagine a 0.7 m obstruction. If the skid underside stayed at 1.0 m above the same level, the nominal gap would be 1.0 − 0.7 = 0.3 m. That calculation alone cannot establish safe clearance.",
    mistake: "Using hook height as the clearance beneath the load.",
    tip: "Identify the lowest part of the suspended assembly. Check it against surveyed obstacles throughout the move, allowing for movement, deflection and the required safety margins.",
    question:
      "How far above the ground is the underside of the skid in this view?",
    choices: ["4.5 m", "1.0 m"],
    correct: 1,
    reason:
      "The 4.5 m arrow ends at the hook. The short 1.0 m arrow ends at the underside of the skid.",
  },
  {
    chapter: 11,
    title: "Rigging detail",
    summary: "Trace the sling legs, lifting points and centre of gravity.",
    detail:
      "This detail shows two equal sling legs in one plane above a balanced skid.",
    drawing: {
      view: "Rigging",
      description:
        "Two sling legs run from a common connection to lifting points 3.0 m apart. The rise is 2.0 m. Each leg is about 37 degrees from vertical. The centre of gravity is marked below the hook on the 2.00 t skid.",
      points: [
        {
          pin: [111, 51],
          target: [171, 121],
          title: "Sling angle · 37°",
          text: "The angle is measured from the dashed vertical line to one leg. The horizontal offset is half the 3.0 m span, or 1.5 m, and the rise is 2.0 m. A flatter leg carries more tension for the same load.",
        },
        {
          pin: [364, 162],
          target: [328, 200],
          title: "Lifting points · 3.0 m apart",
          text: "Follow each leg down to its connection on the skid. The drawing gives their spacing. Verify the lifting point ratings, directions of force and fitting compatibility separately.",
        },
        {
          pin: [191, 174],
          target: [215, 225],
          title: "Centre of gravity",
          text: "The quartered circle marks the assumed centre of gravity directly below the hook. If equipment is added at one end, the balance point and the forces in each leg can change.",
        },
        {
          pin: [390, 253],
          target: [316, 238],
          title: "Skid mass · 2.00 t",
          text: "The label covers the skid only. Identify everything suspended from the hook and check what the crane chart includes before comparing any load with capacity.",
        },
      ],
    },
    example:
      "The skid and gear total 2.00 + 0.10 = 2.10 t. This is a mass subtotal only. Check applicable allowances and chart deductions, including how the hook block is treated.",
    mistake: "Treating the 2.00 t label as proof the lift is within capacity.",
    tip: "Verify the load mass, centre of gravity, sling angles, leg forces, equipment ratings and chart deductions. This sketch gives no rated capacity or approval.",
    question: "What does the 37° arc measure?",
    choices: [
      "The angle between both sling legs",
      "The angle of one leg from vertical",
    ],
    correct: 1,
    reason:
      "The arc starts at the vertical centreline. One leg is atan(1.5 ÷ 2) ≈ 36.87° from vertical. The angle between the two legs is about 74°.",
  },
] satisfies Lesson[];
