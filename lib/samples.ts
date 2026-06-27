// Seeded sample consumption history for the connect step (no real OAuth).
// Spotify here means podcasts and spoken audio, not music.

export type PodcastEpisode = {
  title: string;
  show: string;
  description: string;
};

export type ReadingItem = {
  title: string;
  source: string;
  body: string;
};

export const samplePodcasts: PodcastEpisode[] = [
  {
    title: "The Limits of Prediction",
    show: "Conversations in Science",
    description:
      "Two forecasters who use opposite methods sit down to defend their track records. One leans on large statistical models, the other on structured human judgment, and the host keeps pressing them to say where each approach actually fails. The episode does not resolve into a winner; instead it weighs when you should trust a model over a person and how you would even know which one was right after the fact.",
  },
  {
    title: "How Cities Actually Work",
    show: "Systems and Society",
    description:
      "An urban planner walks through why a single new road can make traffic worse, tracing the feedback loops between housing, transit, jobs, and zoning. The conversation maps the whole system rather than any one part, showing how interventions ripple across pieces that look unrelated until you draw the connections between them.",
  },
  {
    title: "Translating Ideas Across Fields",
    show: "The Long Conversation",
    description:
      "A biologist and an economist discover they have been studying the same pattern under different names. The episode follows how a concept from evolutionary biology gets carried into market design, what survives the move, and what quietly breaks when an idea is lifted out of the domain it was built for.",
  },
  {
    title: "When Experts Disagree",
    show: "Open Questions",
    description:
      "Three specialists give conflicting advice on the same nutrition question, and the host refuses to paper over the gaps. The discussion is about how a non-expert should adjudicate between credentialed people who contradict each other, what counts as real evidence, and when confident disagreement should make you trust everyone a little less.",
  },
];

export const sampleReading: ReadingItem[] = [
  {
    title: "What We Get Wrong About Root Causes",
    source: "The Reframe",
    body: "Most post-mortems stop at the first plausible cause and call it the root, but that instinct usually hides the real problem. This piece argues that naming the problem is itself the hard part: the same failure can be framed as a training gap, a tooling gap, or an incentive gap, and each framing points at a completely different fix. Before you decompose a failure into steps, you have to decide which problem you are actually solving, because the wrong frame makes every later step efficient and useless.",
  },
  {
    title: "A Field Guide to Trade-offs",
    source: "Clearer Thinking",
    body: "Good decisions are rarely about finding the option with no downside; they are about stating, in advance, what you are willing to give up. This guide lays out how to write explicit criteria before you compare choices, how to weight them, and how to notice when a decision quietly changes its own goalposts. The discipline it pushes is precision about what good looks like, so that two reasonable people can disagree and still see exactly where their judgments part ways.",
  },
  {
    title: "Borrowing Models From Ecology",
    source: "Cross-Pollinate",
    body: "Organizations behave more like ecosystems than machines, and this essay takes that claim literally. It imports concepts like keystone species, succession, and carrying capacity and asks what each one predicts about how teams grow, stall, and collapse. The interesting move is the transfer itself: testing how far an ecological model stretches before it stops explaining anything, and being honest about where the analogy quietly fails.",
  },
  {
    title: "The Case Against Single Metrics",
    source: "Measured",
    body: "Pick one number to optimize and you will get exactly that number, usually at the expense of everything you forgot to measure. This article synthesizes examples from hospitals, schools, and software teams into a single argument about how composite judgment beats any lone metric, and how to combine several imperfect signals into a decision without pretending the combination is objective. It ends by weighing when a simple metric is still the honest choice.",
  },
];
