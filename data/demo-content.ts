export type Note = {
  id: string;
  title: string;
  course: string;
  date: string;
  tags: string[];
  snippet: string;
  body: string[];
  summary: string;
  flashcards: { front: string; back: string }[];
};

export type WorkspaceNote = {
  id: string;
  title: string;
  preview: string;
  content: string;
  createdAt: string;
  aiSummary: string;
  concepts: string[];
  studyQuestions: string[];
  source: "sample" | "created";
};

export type GraphNode = {
  id: string;
  label: string;
  course: string;
  x: string;
  y: string;
  color: string;
  connectsTo: string[];
};

export const notes: Note[] = [
  {
    id: "bio-feedback-loops",
    title: "Biology: Feedback Loops",
    course: "BIOL 1441",
    date: "Apr 19",
    tags: ["Exam 2", "Homeostasis", "Systems"],
    snippet: "Negative feedback restores balance, while positive feedback amplifies a change until an endpoint is reached.",
    body: [
      "Negative feedback is the body's stabilizer. A receptor detects change, the control center compares it to the set point, and the effector responds.",
      "Positive feedback is less common because it accelerates the original signal. Childbirth and blood clotting are classic examples.",
      "When I review this, I should compare mechanism, goal, and common examples side by side."
    ],
    summary:
      "This note centers on how organisms maintain internal stability. The big distinction is that negative feedback pushes a system back toward equilibrium, while positive feedback intensifies change until a defined outcome is reached.",
    flashcards: [
      { front: "What is the goal of negative feedback?", back: "To return a system to its set point or stable range." },
      { front: "Give a positive feedback example.", back: "Childbirth contractions or blood clotting." }
    ]
  },
  {
    id: "history-industrialization",
    title: "History: Industrialization",
    course: "HIST 1332",
    date: "Apr 16",
    tags: ["Essay", "Economics", "Society"],
    snippet: "Industrialization reshaped labor, urban life, and social class structures across the nineteenth century.",
    body: [
      "Factories centralized production, increased output, and changed the rhythm of daily work.",
      "Urbanization followed industry. Cities grew rapidly, often faster than housing, sanitation, and labor protections.",
      "The exam will probably connect technology gains with worker experience, inequality, and reform movements."
    ],
    summary:
      "The core thread is cause and consequence: technological advances increased production, but they also transformed where people lived, how they worked, and how reform movements emerged in response to inequality.",
    flashcards: [
      { front: "Why did urbanization accelerate?", back: "Factories concentrated jobs in cities, drawing workers from rural areas." },
      { front: "What tension defined industrialization?", back: "Productivity and growth increased while living and working conditions often worsened for laborers." }
    ]
  },
  {
    id: "cs-networking-basics",
    title: "CS: Networking Basics",
    course: "CSE 3318",
    date: "Apr 22",
    tags: ["Quiz", "OSI", "Protocols"],
    snippet: "Packets move through layers, with each layer handling a different responsibility in communication.",
    body: [
      "The OSI model separates communication tasks into layers so problems can be isolated more cleanly.",
      "TCP focuses on reliable transport, while IP handles addressing and routing between networks.",
      "I should remember examples for each layer instead of memorizing the list in isolation."
    ],
    summary:
      "This note frames networking as a stack of responsibilities. Each layer abstracts part of communication, and the most practical study strategy is pairing each layer with a real-world protocol or device.",
    flashcards: [
      { front: "What does TCP primarily provide?", back: "Reliable, ordered delivery of data." },
      { front: "What does IP primarily handle?", back: "Addressing and routing packets between networks." }
    ]
  }
];

// The notes workspace uses a flatter shape than the broader demo data.
// This helper lets the page start with polished sample notes while still
// supporting beginner-friendly local state for newly created notes.
export function createSeedWorkspaceNotes(): WorkspaceNote[] {
  return notes.map((note) => ({
    id: note.id,
    title: note.title,
    preview: note.snippet,
    content: note.body.join("\n\n"),
    createdAt: note.date,
    aiSummary: "",
    concepts: [],
    studyQuestions: [],
    source: "sample"
  }));
}

export const dashboardStats = [
  {
    label: "Notes Organized",
    value: "24",
    detail: "7 this week",
    tone: "bg-sky/45"
  },
  {
    label: "AI Study Guides",
    value: "12",
    detail: "3 newly generated",
    tone: "bg-mint/55"
  },
  {
    label: "Concept Links",
    value: "86",
    detail: "Across 5 courses",
    tone: "bg-gold/55"
  },
  {
    label: "Focus Score",
    value: "91%",
    detail: "Strong retention trend",
    tone: "bg-coral/50"
  }
] as const;

export const askAiPrompts = [
  "Explain negative vs positive feedback like I'm cramming before lab.",
  "Turn my industrialization notes into a thesis + 3 evidence points.",
  "Quiz me on the OSI model using short-answer questions."
];

export const askAiAnswer = {
  title: "AI Study Coach",
  response:
    "Here is the quick version: negative feedback corrects a change and restores balance, while positive feedback reinforces a change until a target event happens. If you are studying for lab, remember the pattern 'detect, compare, respond' for negative feedback and pair positive feedback with a built-in stopping point like delivery or clot formation.",
  followUps: [
    "Make this into flashcards",
    "Compare these concepts in a table",
    "Give me a practice question"
  ]
};

export const graphNodes: GraphNode[] = [
  {
    id: "homeostasis",
    label: "Homeostasis",
    course: "BIOL 1441",
    x: "9%",
    y: "18%",
    color: "bg-sky/75",
    connectsTo: ["feedback", "receptors"]
  },
  {
    id: "feedback",
    label: "Feedback Loops",
    course: "BIOL 1441",
    x: "33%",
    y: "7%",
    color: "bg-mint/75",
    connectsTo: ["effectors", "change"]
  },
  {
    id: "receptors",
    label: "Receptors",
    course: "BIOL 1441",
    x: "33%",
    y: "36%",
    color: "bg-gold/70",
    connectsTo: ["control-center"]
  },
  {
    id: "control-center",
    label: "Control Center",
    course: "BIOL 1441",
    x: "55%",
    y: "24%",
    color: "bg-coral/70",
    connectsTo: ["effectors"]
  },
  {
    id: "effectors",
    label: "Effectors",
    course: "BIOL 1441",
    x: "74%",
    y: "10%",
    color: "bg-sky/65",
    connectsTo: ["change"]
  },
  {
    id: "change",
    label: "System Change",
    course: "BIOL 1441",
    x: "76%",
    y: "42%",
    color: "bg-mint/70",
    connectsTo: []
  }
];

export const weeklyTimeline = [
  { day: "Mon", topic: "Biology review", minutes: "45 min" },
  { day: "Tue", topic: "CS concept map", minutes: "30 min" },
  { day: "Wed", topic: "History essay prep", minutes: "60 min" },
  { day: "Thu", topic: "AI recap session", minutes: "35 min" }
] as const;
