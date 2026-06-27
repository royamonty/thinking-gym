export type Seed = {
  id: string;
  format: string;
  title: string;
  body: string;
};

export const seeds: Seed[] = [
  {
    id: "breaking-news",
    format: "Breaking-news brief",
    title: "Regional Transit Authority Halts Service After Power Fault",
    body: "The Metro Regional Transit Authority suspended all light-rail service shortly after 6 a.m. on Tuesday following an electrical fault at its central substation, officials said. Crews were dispatched immediately and shuttle buses were arranged along the three affected lines. The authority said it expected limited service to resume by midday and advised commuters to allow extra travel time. No injuries were reported. A spokesperson said the cause of the fault was under investigation and that a full statement would follow later in the day.",
  },
  {
    id: "how-to",
    format: "How-to guide",
    title: "How to Set Up a Compost Bin in a Small Backyard",
    body: "Start by choosing a level, partly shaded spot within easy reach of your kitchen door so you actually use the bin. Pick a container at least three feet wide; airflow matters more than size. Layer the bottom with coarse browns like twigs and shredded cardboard, then alternate one part green material (vegetable scraps, coffee grounds) with two parts brown (dry leaves, paper). Keep the pile as damp as a wrung-out sponge and turn it with a fork once a week to add oxygen. Avoid meat, dairy, and oils, which attract pests. In two to three months you should have dark, crumbly compost ready to spread on beds.",
  },
  {
    id: "opinion",
    format: "Opinion essay",
    title: "We Are Optimizing the Wrong Thing in Our Schools",
    body: "Every reform of the past two decades has chased a measurable number: test scores, graduation rates, college acceptances. These metrics feel like rigor, but I want to argue they have quietly hollowed out the very thing schools exist to build. When we reward what is easy to count, we teach students that learning is the production of correct answers on demand. The harder, slower capacities—sitting with a confusing problem, changing your mind in light of evidence, defending a judgment you are not certain of—leave no clean trace on a spreadsheet, so they go uncultivated. We should not abolish measurement, but we should be honest that our current instruments cannot see most of what matters, and we should stop pretending the number is the goal.",
  },
  {
    id: "analysis",
    format: "Long analytical piece",
    title: "Why Housing Costs Resist the Usual Economic Fixes",
    body: "Housing affordability looks like a simple supply-and-demand problem, but its persistence across very different cities suggests something more structural. Consider three interacting forces. First, land is fixed and locationally specific, so adding supply in one place does not relieve pressure in another the way a factory can ship goods anywhere. Second, zoning converts a market constraint into a political one: the residents who benefit most from scarcity are also those best organized to preserve it. Third, housing is simultaneously shelter and an investment vehicle, which means policies that lower prices threaten the largest asset most households own, creating a built-in constituency against the very fix economists prescribe. Seen together, these forces form a self-reinforcing system in which each actor behaves rationally while the aggregate outcome worsens. Any durable solution must therefore intervene at the level of the system—aligning the incentives of owners, builders, and local governments—rather than simply exhorting cities to build more.",
  },
  {
    id: "investigative",
    format: "Investigative report",
    title: "How a Failed Audit Trail Let Millions Slip Through a State Fund",
    body: "Over eighteen months, a review of more than four thousand pages of disbursement records, internal emails, and contractor invoices reveals how a state emergency-relief fund paid out at least $12 million with little verification. The records show that a 2019 decision to waive secondary sign-off, intended to speed aid during a crisis, was never reinstated. Three former program officers, speaking on condition of anonymity, described a culture in which flagged transactions were routinely approved to clear backlogs. Cross-referencing the fund's payment ledger against state business registrations, this investigation identified eleven vendors that received payments while listed as inactive. Agency officials, presented with these findings, acknowledged 'process gaps' but disputed the total, saying an internal recovery effort was already underway. The documents, however, indicate that recovery began only after reporters submitted their first records request.",
  },
];
