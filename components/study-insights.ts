import type { WorkspaceNote } from "@/data/demo-content";

type GeneratedInsights = Pick<WorkspaceNote, "aiSummary" | "concepts" | "studyQuestions">;

const stopWords = new Set([
  "about",
  "after",
  "again",
  "because",
  "before",
  "between",
  "briefly",
  "class",
  "compare",
  "content",
  "during",
  "example",
  "helps",
  "information",
  "lecture",
  "learning",
  "memory",
  "notes",
  "other",
  "review",
  "should",
  "their",
  "there",
  "these",
  "those",
  "through",
  "topic",
  "using",
  "while",
  "which",
  "would"
]);

function normalizeWords(text: string): string[] {
  return text
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((word) => word.length > 3 && !stopWords.has(word));
}

function toTitleCase(word: string): string {
  return word.charAt(0).toUpperCase() + word.slice(1);
}

function extractConcepts(text: string, title: string): string[] {
  const frequencyMap = new Map<string, number>();

  for (const word of normalizeWords(`${title} ${text}`)) {
    frequencyMap.set(word, (frequencyMap.get(word) ?? 0) + 1);
  }

  return [...frequencyMap.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([word]) => toTitleCase(word));
}

function extractSummary(text: string, title: string, concepts: string[]): string {
  const sentences = text
    .split(/(?<=[.!?])\s+/)
    .map((sentence) => sentence.trim())
    .filter(Boolean);

  const opening = sentences[0] ?? text.trim();
  const followUp = sentences[1] ?? "";
  const conceptLine = concepts.slice(0, 3).join(", ");

  if (followUp) {
    return `${title} focuses on ${conceptLine.toLowerCase() || "the core ideas in the note"}. ${opening} ${followUp}`;
  }

  return `${title} focuses on ${conceptLine.toLowerCase() || "the core ideas in the note"}. ${opening}`;
}

function buildStudyQuestions(title: string, concepts: string[], text: string): string[] {
  const firstConcept = concepts[0] ?? "the main idea";
  const secondConcept = concepts[1] ?? "supporting details";
  const thirdConcept = concepts[2] ?? "the overall process";

  return [
    `How would you explain ${firstConcept.toLowerCase()} in your own words for ${title}?`,
    `What is the relationship between ${firstConcept.toLowerCase()} and ${secondConcept.toLowerCase()} in this note?`,
    `Why does ${thirdConcept.toLowerCase()} matter when reviewing ${title.toLowerCase()}?`
  ].map((question) => (text.length > 40 ? question : `What key idea should you remember from ${title}?`));
}

// This helper mimics an AI pipeline with deterministic JavaScript logic.
// It keeps the demo realistic without needing a database or external API call.
export function generateStudyInsights(note: WorkspaceNote): GeneratedInsights {
  const concepts = extractConcepts(note.content, note.title);

  return {
    aiSummary: extractSummary(note.content, note.title, concepts),
    concepts,
    studyQuestions: buildStudyQuestions(note.title, concepts, note.content)
  };
}
