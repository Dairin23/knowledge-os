import { askAiPrompts, notes } from "../data/demo-content";

export type AskResult = {
  answer: string;
  sourceNoteTitle: string;
  relatedConcepts: string[];
  confidence: number;
};

const fillerWords = new Set([
  "about",
  "after",
  "also",
  "before",
  "being",
  "between",
  "could",
  "during",
  "explain",
  "from",
  "have",
  "into",
  "like",
  "make",
  "note",
  "notes",
  "question",
  "study",
  "tell",
  "that",
  "them",
  "this",
  "turn",
  "what",
  "when",
  "where",
  "which",
  "with",
  "would"
]);

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((word) => word.length > 2 && !fillerWords.has(word));
}

function pickRelevantSentence(questionTokens: string[], sentences: string[]): string {
  const rankedSentences = sentences.map((sentence) => {
    const lowerSentence = sentence.toLowerCase();
    const score = questionTokens.reduce((total, token) => total + (lowerSentence.includes(token) ? 1 : 0), 0);

    return { sentence, score };
  });

  rankedSentences.sort((a, b) => b.score - a.score);
  return rankedSentences[0]?.sentence ?? sentences[0] ?? "";
}

// This helper gives the demo an "AI answer" feel by scoring local note text.
// It is intentionally simple so it is easy to swap later for a real API call.
export function answerQuestionLocally(question: string): AskResult {
  const questionTokens = tokenize(question);

  const rankedNotes = notes.map((note) => {
    const titleText = note.title.toLowerCase();
    const snippetText = note.snippet.toLowerCase();
    const bodyText = note.body.join(" ").toLowerCase();
    const tagsText = note.tags.join(" ").toLowerCase();

    const score = questionTokens.reduce((total, token) => {
      let tokenScore = 0;

      if (titleText.includes(token)) tokenScore += 5;
      if (tagsText.includes(token)) tokenScore += 4;
      if (snippetText.includes(token)) tokenScore += 3;
      if (bodyText.includes(token)) tokenScore += 2;

      return total + tokenScore;
    }, 0);

    return { note, score };
  });

  rankedNotes.sort((a, b) => b.score - a.score);
  const bestMatch = rankedNotes[0]?.note ?? notes[0];
  const bestScore = rankedNotes[0]?.score ?? 0;
  const noteSentences = bestMatch.body.flatMap((paragraph) => paragraph.split(/(?<=[.!?])\s+/)).filter(Boolean);
  const focusSentence = pickRelevantSentence(questionTokens, noteSentences);
  const supportSentence = pickRelevantSentence(questionTokens, [
    bestMatch.summary,
    bestMatch.snippet,
    ...noteSentences
  ]);
  const confidence = Math.min(98, Math.max(61, 61 + bestScore * 4));

  return {
    answer: `${bestMatch.summary} ${focusSentence} ${supportSentence}`.replace(/\s+/g, " ").trim(),
    sourceNoteTitle: bestMatch.title,
    relatedConcepts: bestMatch.tags,
    confidence
  };
}

export const starterAskQuestion = askAiPrompts[0];
