import type { Lesson, RiggingDemo } from "./lessons";

// Fixed, static classroom cases. Neither user inputs nor equipment ratings.
const offset: RiggingDemo = {
  kind: "offset",
  prompt: "Centre of gravity from the left lug",
  cases: [2, 3, 4].map(x => {
    const left = (12 * (6 - x)) / 6;
    const right = 12 - left;
    const a = (left * Math.hypot(x, 4)) / 4;
    const b = (right * Math.hypot(6 - x, 4)) / 4;
    return {
      option: x + " m",
      position: x / 6,
      caption: `Vertical shares · ${left} kN left / ${right} kN right`,
      result: `Leg tension · ${a.toFixed(2)} kN left / ${b.toFixed(2)} kN right`,
    };
  }),
};

const spreader: RiggingDemo = {
  kind: "spreader",
  prompt: "Upper leg angle from vertical",
  cases: [30, 40, 45].map(degrees => {
    const angle = (degrees * Math.PI) / 180;
    return {
      option: degrees + "°",
      position: Math.tan(angle),
      caption: `Each upper leg · ${(9 / Math.cos(angle)).toFixed(2)} kN`,
      result: `Beam compression · 9 × tan(${degrees}°) ≈ ${(9 * Math.tan(angle)).toFixed(2)} kN`,
    };
  }),
};

export const riggingLessons: Lesson[] = [
  {
    chapter: 12,
    art: 7,
    pages: "95–99, 267",
    title: "Non-standard rigging review",
    summary: "What changes when a familiar rigging arrangement no longer fits?",
    detail:
      "Trace the load path from the hook to every attachment. A special fitting, an offset centre of gravity or restricted headroom can change the forces, the lift category and who needs to review it.",
    example:
      "A new pipe blocks the original sling route. Moving one connection changes the angle and can pull a lug sideways. Pause for a revised drawing, calculations and approval before any change.",
    mistake: "Assuming a light load makes an unusual arrangement routine.",
    tip: "Check all classification criteria. Resolve conflicting guidance with the appointed person and responsible engineer. Confirm the approved method, compatible gear, inspection records and team briefing.",
    question: "A proposed adaptor changes the line of pull. What comes first?",
    choices: [
      "Reuse the old plan because the mass is unchanged",
      "Reassess the load path and approval requirements",
    ],
    correct: 1,
    reason:
      "A different load path can change the demand on every connection, even at the same mass.",
  },
  {
    chapter: 12,
    art: 27,
    pages: "98, 144–150",
    title: "Restricted headroom",
    summary: "How much height is left for the sling triangle?",
    detail:
      "Separate the space for the block, connections and required clearances from the vertical rise of the sling legs. For level lugs and a centred hook, the tangent of the angle from vertical is half the span divided by the rise.",
    example:
      "There is 3.6 m above two level lugs spaced 4 m apart. In this sketch, block and clearance take 1.2 m and connections take another 0.4 m. The two legs meet above the midpoint.",
    mistake: "Using the whole overhead gap as sling rise.",
    tip: "Measure between bearing points. Check actual hardware dimensions, anti-two-block clearance, deflection, angle limits and the entire travel path. Less rise increases tension for a fixed span.",
    question:
      "What is the angle from vertical with a 2 m horizontal run and 2 m rise?",
    choices: ["45°", "90°"],
    correct: 0,
    reason:
      "The run equals the rise, so each leg is at 45° from vertical. The included angle is 90°.",
  },
  {
    chapter: 12,
    art: 28,
    pages: "191–196",
    demo: offset,
    title: "Unequal sling tensions",
    summary: "Move the centre of gravity and compare both legs.",
    detail:
      "Two straight legs meet over the centre of gravity. With level lugs, each vertical share equals weight times the opposite horizontal distance divided by span. Multiply each share by its own leg length divided by rise to get tension.",
    example:
      "A 12 kN load hangs still on two legs in one plane. The rise is 4 m over a 6 m span. Choose 2 m from the left. The left share is 12 × 4 ÷ 6 = 8 kN. Left tension is 8 × √(2² + 4²) ÷ 4 ≈ 8.94 kN.",
    mistake: "Choosing the longer leg as the most heavily loaded one.",
    tip: "Check both pulls. At the 2 m setting the two vertical shares total 12 kN and the horizontal components oppose each other at 4 kN each. This static model ignores sling weight and motion.",
    question: "At the 2 m setting, which leg carries the higher tension?",
    choices: ["The longer right leg", "The shorter left leg"],
    correct: 1,
    reason:
      "The left leg carries about 8.94 kN and the right about 5.66 kN. The steeper leg supports more of this offset load.",
  },
  {
    chapter: 12,
    art: 29,
    pages: "197–199",
    title: "Lugs at different heights",
    summary: "Why can equal horizontal runs give unequal forces?",
    detail:
      "For two taut legs in one plane meeting over the centre of gravity, divide each run by its own rise. This ratio times the vertical share gives the horizontal pull. At rest those pulls balance and the vertical shares add to the weight.",
    example:
      "A 10 kN load has a 1.5 m run on each side. The hook is 3 m above the left lug and 2 m above the right. The left vertical share uses the right ratio divided by the sum of both ratios.",
    mistake: "Splitting the weight equally because both runs are 1.5 m.",
    tip: "Check horizontal balance. Here 6 × 0.50 and 4 × 0.75 both give 3 kN. Combine horizontal and vertical components separately for each leg. This assumes a static load and negligible sling weight.",
    question:
      "What is the left leg tension if its components are 6 kN up and 3 kN across?",
    choices: ["About 6.71 kN", "9 kN"],
    correct: 0,
    reason:
      "The components are perpendicular. The pull is √(6² + 3²) ≈ 6.71 kN. The right leg carries √(4² + 3²) = 5 kN.",
  },
  {
    chapter: 12,
    art: 30,
    pages: "144–146, 200–202",
    title: "Four corners in 3D",
    summary: "Find a corner sling length from a plan and elevation.",
    detail:
      "A corner lies away from the hook in two horizontal directions. Find the distance in plan first. Combine it with the rise to find the straight distance between bearing points.",
    example:
      "Four level lugs form a 4 m by 3 m rectangle. The top connection is 2.5 m above the centre. Each corner is 2 m along and 1.5 m across from that centre.",
    mistake: "Using half the long side as the entire horizontal run.",
    tip: "Check all three coordinates, real connection dimensions and tolerances. Equal geometric lengths alone cannot establish equal load sharing or a rated capacity.",
    question: "What horizontal run belongs in the sling triangle?",
    choices: ["2 m", "2.5 m"],
    correct: 1,
    reason:
      "The plan diagonal is 5 m. The centre-to-corner run is half of it, or 2.5 m.",
  },
  {
    chapter: 12,
    art: 31,
    pages: "163–166, 200–204",
    title: "Slack legs on a long frame",
    summary: "Why might the inner legs never take their intended share?",
    detail:
      "Several lifting points can be different distances from one top connection. In an ideal side view, each taut leg must span the straight distance from its own point. Real load sharing also depends on stiffness and tolerances.",
    example:
      "Compare two lugs in one vertical plane. Both are 4 m below the hook. The outer run is 3 m and the inner run is 1 m. Ignore stretch and fitting dimensions in this geometry check.",
    mistake: "Counting every installed leg as a loaded leg.",
    tip: "Stop if the arrangement differs from the approved design. Have a competent engineer verify the load distribution, point capacities and any equalising system. Do not improvise shortening.",
    question:
      "Both legs are 5 m long. In the stated geometry, what happens to the inner one?",
    choices: ["It is slack", "It carries the same force as the outer one"],
    correct: 0,
    reason:
      "The straight inner distance is about 4.12 m. A 5 m leg cannot be taut between those points in this model.",
  },
  {
    chapter: 12,
    art: 32,
    pages: "206–209",
    demo: spreader,
    title: "Spreader compression",
    summary: "Compare upper sling pull with compression in the beam.",
    detail:
      "In a symmetric static model, vertical lower legs carry the payload. The upper legs also support the spreader. Each upper pull equals its vertical share divided by the cosine of its angle from vertical.",
    example:
      "A 16 kN payload hangs under a 2 kN spreader. Ignore other gear weight. Each lower leg carries 8 kN. Each upper leg provides (16 + 2) ÷ 2 = 9 kN vertically. Change the top angle and compare.",
    mistake: "Adding both inward forces to find axial compression.",
    tip: "For ideal concentric end connections, a cut through the beam sees one end’s inward component. Real spreaders also need checks for buckling, bending, eccentricity and the rated configuration.",
    question:
      "At 45° from vertical, what is the axial compression in this ideal model?",
    choices: ["18 kN", "9 kN"],
    correct: 1,
    reason:
      "One end applies 9 × tan 45° = 9 kN inwards. The opposite end balances it. Each top sling carries about 12.73 kN.",
  },
  {
    chapter: 12,
    art: 33,
    pages: "46, 52, 326",
    title: "Bending around a trunnion",
    summary: "Read the D/d ratio for a wire rope sling.",
    detail:
      "In this example D is the diameter of the round support and d is the rope diameter. A tighter bend increases local stresses. The applicable manufacturer’s data define how to measure and assess the bend.",
    example:
      "A 20 mm wire rope passes around a 120 mm support. Compare the same rope on a 240 mm support. The ratios describe geometry only.",
    mistake:
      "Turning a bend ratio into a capacity percentage without equipment data.",
    tip: "Verify the rope construction, bearing surface, termination, retention and trunnion design. Obtain applicable limits and reductions from the manufacturer or responsible engineer.",
    question: "What does D/d = 6 establish here?",
    choices: [
      "The support diameter is six rope diameters",
      "The sling retains 60% of its rating",
    ],
    correct: 0,
    reason:
      "120 mm ÷ 20 mm = 6. This dimensionless ratio alone gives no permitted working load.",
  },
  {
    chapter: 12,
    art: 5,
    pages: "40, 44–48, 161, 164",
    title: "Hitch-specific ratings",
    summary: "Which rating belongs in a hitch utilisation check?",
    detail:
      "The straight, basket and choke entries can differ for the same sling. Match the rated arrangement, angle, load shape and contact conditions before comparing demand with capacity.",
    example:
      "A fictional sling table lists 15 kN straight and 12 kN for the exact choke arrangement. The study gives an already factored demand of 9 kN on the same basis. Use the applicable entry once.",
    mistake:
      "Applying a choke reduction again to a rating that already includes it.",
    tip: "A choke angle is different from a leg angle. Verify both, along with bend limits, edge protection, grip and the risk of slipping. Do not infer a universal hitch factor from these figures.",
    question: "Which utilisation matches the specified choke entry?",
    choices: ["60%", "75%"],
    correct: 1,
    reason:
      "9 ÷ 12 × 100 = 75%. Dividing by 15 would use the straight rating for a different arrangement.",
  },
  {
    chapter: 12,
    art: 18,
    pages: "52, 167–168, 205, 267",
    title: "Check each connection",
    summary: "Find the most heavily utilised component in a load path.",
    detail:
      "Compare the design demand on each item with its own applicable rating. A top link can carry a different force from a sling leg. The component with the smallest marked capacity may not have the highest utilisation.",
    example:
      "A study gives three demand and rating pairs in kN. The master link is 18 of 24, one leg is 12 of 16 and its shackle is 12 of 14. Assume matching directions and rating bases.",
    mistake: "Using one acceptable percentage to approve the assembly.",
    tip: "Check all components, including lifting points and their supporting structure. Verify fit, alignment, pin and bow loading, traceability and inspection status. Unverified connections require review.",
    question:
      "Which item has the highest utilisation among these three checks?",
    choices: ["The shackle", "The master link"],
    correct: 0,
    reason:
      "The shackle is at about 85.7%. The other two are at 75%. These ratios alone do not prove the lift is safe.",
  },
];
