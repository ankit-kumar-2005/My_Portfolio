export const work = [
  {
    slug: "truhome-los",
    name: "Truhome LOS",
    tag: "Current · TechMatrix Consulting",
    intro:
      "I work on Truhome LOS as an Associate Software Developer at TechMatrix Consulting.",
    focus:
      "My focus is Salesforce development. I work with Apex, Lightning Web Components and Flow. When I pick up a change, I start by tracing the data behind the screen.",
    outcome:
      "I keep client workflows, internal screens and implementation details private.",
  },
  {
    slug: "sungrid",
    name: "SunGrid",
    tag: "Solar onboarding · Agentforce",
    intro:
      "How much solar does my home need? A homeowner usually knows the electricity bill long before they know what size system to buy.",
    focus:
      "After Agentforce training I built a conversational onboarding agent around that bill. The agent answers questions on financing and subsidies and helps homeowners move from an estimate to a site visit.",
    outcome:
      "The agent supports survey booking and application status checks in the same conversation.",
  },
];
export const routes = [
  "",
  "about",
  "experience",
  "skills",
  "projects",
  "achievements",
  "gallery",
  "contact",
  ...work.map((p) => "projects/" + p.slug),
];
