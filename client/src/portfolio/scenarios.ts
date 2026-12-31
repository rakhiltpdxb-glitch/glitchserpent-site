export type Question = {
  situation: string;
  question: string;
  choices: [string, string, string];
  correct: 0 | 1 | 2;
  reason: string;
};

export type Topic = {
  id: string;
  title: string;
  art: number;
  practice: Question;
  exam: Question & { art?: number };
};

export const practiceHref = "/learning?practice=all";
export const examHref = "/learning?practice=exam";

export function topicHref(topic: Topic) {
  return "/learning?practice=" + topic.id;
}

// Each exam question tests the same principle in a different situation.
export const topics: Topic[] = [
  {
    id: "team",
    title: "Roles and responsibilities",
    art: 8,
    practice: {
      situation:
        "At a shift change, two people give the operator different directions over the radio. The load is still on the ground.",
      question: "Whose movement instruction should the operator follow?",
      choices: [
        "The person closest to the load",
        "Neither, until the team confirms who is directing the move",
        "The person who spoke last",
      ],
      correct: 1,
      reason:
        "Conflicting directions can send a load into an occupied area. Keep the lift on hold and confirm the designated signaller and communication method. Always respect a stop signal from anyone.",
    },
    exam: {
      situation:
        "A worker outside the lifting team spots a hazard and signals stop. The designated signaller is still directing movement.",
      question: "Which message takes priority?",
      choices: [
        "The last movement instruction",
        "The signaller’s next radio call",
        "The stop signal",
      ],
      correct: 2,
      reason:
        "Anyone may warn of danger. Stop safely and resolve the hazard before any authorised restart.",
    },
  },
  {
    id: "classification",
    title: "Lift classification",
    art: 6,
    practice: {
      situation:
        "A pump was installed with one crane. A roof extension now blocks the original approach. The team suggests using two cranes to remove it.",
      question: "What needs a fresh review?",
      choices: [
        "The lift category, load sharing and approval requirements",
        "Only the availability of a second operator",
        "Only the pump’s original weight",
      ],
      correct: 0,
      reason:
        "Two hooks can share the load unevenly as the geometry changes. A competent planner needs to reassess the method and apply the site’s classification and approval rules.",
    },
    exam: {
      situation:
        "A skid normally travels through an empty bay. A temporary work platform now occupies part of its route.",
      art: 10,
      question: "What determines whether the original category still applies?",
      choices: [
        "Whether the same crane is available",
        "A review of the changed exposure against site rules",
        "Whether the skid weighs the same",
      ],
      correct: 1,
      reason:
        "Obstructions and people along the route change the consequences of a mistake. The task needs reassessment before work starts.",
    },
  },
  {
    id: "planning",
    title: "Lift planning and approval",
    art: 2,
    practice: {
      situation:
        "The approved drawing shows a landing point inside the yard. A delivery truck blocks it, and the proposed new point is farther from the crane.",
      question: "What should happen before the move?",
      choices: [
        "Keep the original radius because the pick point is unchanged",
        "Use the old plan if the operator can see the new point",
        "Pause for a revised assessment, approval and briefing",
      ],
      correct: 2,
      reason:
        "The greatest working radius can occur during travel or landing. A competent planner must check the full path, crane capacity and landing conditions before a change is authorised.",
    },
    exam: {
      situation:
        "The supervisor has an approved drawing. A newer sketch on the crew’s tablet shows a different crane position and has no approval record.",
      art: 7,
      question: "How should the discrepancy be resolved?",
      choices: [
        "Hold the lift and verify the authorised revision and actual setup",
        "Follow the most recent timestamp",
        "Combine the two layouts",
      ],
      correct: 0,
      reason:
        "A change in crane position can affect reach, clearances and ground support. The whole team needs one verified plan that matches the site.",
    },
  },
  {
    id: "toolbox-talk",
    title: "Pre-lift toolbox talk",
    art: 7,
    practice: {
      situation:
        "Everyone has signed the briefing sheet. When asked about the landing zone, a new rigger points to a different side of the building.",
      question:
        "How can the supervisor check that everyone understands the plan?",
      choices: [
        "Collect a second signature from the rigger",
        "Walk through the route and ask the crew to explain it back",
        "Give a reminder once the load is moving",
      ],
      correct: 1,
      reason:
        "Asking people to describe the route, boundaries and stop signals reveals misunderstandings before movement. Resolve any disagreement against the approved plan and repeat the briefing as needed.",
    },
    exam: {
      situation:
        "A replacement signaller arrives after the briefing. The rest of the team is ready to begin.",
      art: 8,
      question: "What should happen before the first movement?",
      choices: [
        "Brief the replacement and confirm the signals with the team",
        "Ask the signaller to read the plan during the lift",
        "Let the first movement serve as a demonstration",
      ],
      correct: 0,
      reason:
        "A replacement changes how the team communicates. Confirm roles, the agreed signals and the response to lost contact before work begins.",
    },
  },
  {
    id: "inspection",
    title: "Inspection and colour coding",
    art: 15,
    practice: {
      situation:
        "A wire rope sling carries the current inspection colour. During a pre-use check, the rigger spots broken wires near the eye.",
      question: "What does the colour tell the team about this damage?",
      choices: [
        "The damage was accepted by the inspector",
        "The sling can be used for a lighter load",
        "Nothing about its present condition",
      ],
      correct: 2,
      reason:
        "A colour mark can help track inspection status where a site uses that system. Damage can occur afterwards. Keep the sling out of use and report it for competent examination.",
    },
    exam: {
      situation:
        "A chain sling looks intact and has a colour mark, but its identification is unreadable. Two inspection records could match.",
      art: 16,
      question: "Which evidence is missing?",
      choices: [
        "A comparison with another sling of the same length",
        "A reliable link to this sling’s rating and records",
        "A measurement of the chain diameter alone",
      ],
      correct: 1,
      reason:
        "Without traceable identification the team cannot confirm the rating or history of the item. Keep it out of use until a competent person resolves the issue.",
    },
  },
  {
    id: "rigging",
    title: "Rigging and accessories",
    art: 5,
    practice: {
      situation:
        "A shackle has the planned working load limit. Its pin will not pass through the lifting lug, and a smaller spare pin is available.",
      question: "What needs to be checked before connecting the load?",
      choices: [
        "The compatibility of the complete shackle assembly and lug",
        "Whether the spare pin looks equally strong",
        "Whether the smaller pin can rotate freely",
      ],
      correct: 0,
      reason:
        "The pin and bow work as a rated assembly. Mixing parts can change the strength and contact forces. Stop and obtain a compatible, verified arrangement through the lifting team.",
    },
    exam: {
      situation:
        "Two sling eyes crowd together in the shackle bow. The rating stamped on the shackle exceeds the load weight.",
      question: "What must the team verify about this connection?",
      choices: [
        "Only whether the eyes can be squeezed into the bow",
        "Only whether each sling has the same rated capacity",
        "Fit, loading direction and the manufacturer’s restrictions",
      ],
      correct: 2,
      reason:
        "Crowding can pinch the eyes or introduce unintended loading. The team must verify the connection geometry as well as the rating.",
    },
  },
  {
    id: "crane-hazards",
    title: "Crane safety and hazards",
    art: 11,
    practice: {
      situation:
        "A thin cladding panel weighs less than a compact motor lifted earlier. Gusts have started, and the panel presents a broad face to the wind.",
      question: "Which difference matters most to wind loading?",
      choices: [
        "The length of the sling legs alone",
        "The smaller mass of the panel alone",
        "The exposed area, shape and orientation of the panel",
      ],
      correct: 2,
      reason:
        "Wind can push or rotate a large panel even when it is light. Hold the lift while the team checks actual conditions against the plan and equipment limits for this load.",
    },
    exam: {
      situation:
        "Before hoisting, the team sees a new crack beside an outrigger mat and one edge of the mat has sunk.",
      art: 26,
      question: "Which assumption in the setup needs urgent review?",
      choices: [
        "The stability of the ground and crane support",
        "The recorded centre of gravity of the load",
        "The rated capacity of the rigging connectors",
      ],
      correct: 0,
      reason:
        "Settlement can change crane level and load distribution. Stop the operation, keep people clear and seek competent assessment under the site’s safety procedure.",
    },
  },
];

export function searchTopics(term: string) {
  const words = term.trim().toLowerCase().split(/\s+/);
  return topics.filter(({ title, practice }) => {
    const text = [title, practice.situation, practice.question, practice.reason]
      .join(" ")
      .toLowerCase();
    return words.every(word => text.includes(word));
  });
}

export function examScore(answers: number[]) {
  return topics.filter(({ exam }, i) => exam.correct === answers[i]).length;
}
