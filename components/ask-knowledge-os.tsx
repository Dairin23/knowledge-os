"use client";

import { FormEvent, useMemo, useState } from "react";
import { ArrowUpRight, Bot, BrainCircuit, Search, Sparkles } from "lucide-react";
import { askAiPrompts } from "@/data/demo-content";
import { answerQuestionLocally, starterAskQuestion } from "@/lib/ask-knowledge-os";

export function AskKnowledgeOs() {
  const [question, setQuestion] = useState(starterAskQuestion);
  const [result, setResult] = useState(() => answerQuestionLocally(starterAskQuestion));
  const [isThinking, setIsThinking] = useState(false);

  const followUps = useMemo(
    () => [
      "Summarize this as flashcards",
      "Turn this into a quiz",
      "Show me the main comparison"
    ],
    []
  );

  async function handleAsk(event?: FormEvent<HTMLFormElement>) {
    event?.preventDefault();

    const trimmedQuestion = question.trim();
    if (!trimmedQuestion) {
      return;
    }

    setIsThinking(true);

    // The delay makes the interaction feel intentional and AI-like for the demo,
    // even though the answer is generated locally from the demo note content.
    await new Promise((resolve) => setTimeout(resolve, 650));
    setResult(answerQuestionLocally(trimmedQuestion));
    setIsThinking(false);
  }

  return (
    <section className="grid gap-6 xl:grid-cols-[0.7fr_1.3fr]">
      <aside className="panel p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold/65 text-ink">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm text-ink/55">Suggested prompts</p>
            <h2 className="text-xl font-semibold text-ink">Start from a question</h2>
          </div>
        </div>

        <div className="mt-5 space-y-3">
          {askAiPrompts.map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => setQuestion(prompt)}
              className="w-full rounded-2xl border border-ink/8 bg-cloud px-4 py-4 text-left text-sm leading-7 text-ink transition hover:bg-white"
            >
              {prompt}
            </button>
          ))}
        </div>
      </aside>

      <div className="panel p-6 sm:p-8">
        <form onSubmit={handleAsk} className="rounded-[28px] bg-ink p-5 text-white sm:p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10">
              <Bot className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-white/65">Knowledge OS Assistant</p>
              <h2 className="text-2xl font-semibold">Ask Knowledge OS</h2>
            </div>
          </div>

          <div className="mt-6 rounded-3xl bg-white/8 p-5">
            <label className="block">
              <span className="text-sm text-white/70">Question</span>
              <textarea
                value={question}
                onChange={(event) => setQuestion(event.target.value)}
                rows={4}
                placeholder="Ask anything about the demo notes..."
                className="mt-3 w-full resize-none rounded-2xl border border-white/12 bg-white/10 px-4 py-4 text-sm leading-7 text-white outline-none transition placeholder:text-white/45 focus:border-white/30 focus:bg-white/14"
              />
            </label>

            <div className="mt-4 flex flex-wrap gap-3">
              <button
                type="submit"
                disabled={isThinking}
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 py-2 text-sm font-semibold text-ink transition hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-70"
              >
                <Search className="h-4 w-4" />
                {isThinking ? "Searching notes..." : "Ask Knowledge OS"}
              </button>

              {followUps.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setQuestion(item)}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-4 py-2 text-sm text-white transition hover:bg-white/14"
                >
                  {item}
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              ))}
            </div>
          </div>
        </form>

        <div className="mt-6 grid gap-4 xl:grid-cols-[1.25fr_0.75fr]">
          <section className="rounded-[28px] border border-ink/10 bg-white p-5">
            <div className="flex items-center gap-2 text-sm text-ink/65">
              <BrainCircuit className="h-4 w-4" />
              Answer
            </div>
            <p className="mt-4 text-base leading-8 text-ink/80">{result.answer}</p>
          </section>

          <section className="space-y-4">
            <div className="rounded-[28px] border border-ink/10 bg-cloud/75 p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-ink/55">Source Note</p>
              <p className="mt-3 text-lg font-semibold text-ink">{result.sourceNoteTitle}</p>
            </div>

            <div className="rounded-[28px] border border-ink/10 bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-ink/55">Related Concepts</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {result.relatedConcepts.map((concept) => (
                  <span key={concept} className="rounded-full bg-cloud px-3 py-2 text-sm font-medium text-ink/75">
                    {concept}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-[28px] border border-ink/10 bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-ink/55">Confidence Score</p>
              <div className="mt-3 flex items-center gap-3">
                <div className="h-3 flex-1 overflow-hidden rounded-full bg-cloud">
                  <div className="h-full rounded-full bg-ink transition-all" style={{ width: `${result.confidence}%` }} />
                </div>
                <p className="text-lg font-semibold text-ink">{result.confidence}%</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>
  );
}
