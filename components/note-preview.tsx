import { BrainCircuit, Layers3, Sparkles } from "lucide-react";
import type { WorkspaceNote } from "@/data/demo-content";

type NotePreviewProps = {
  note: WorkspaceNote;
  isGenerating: boolean;
  onGenerateInsights: () => void;
};

export function NotePreview({ note, isGenerating, onGenerateInsights }: NotePreviewProps) {
  return (
    <article className="panel h-full p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-cloud px-3 py-1 text-xs font-medium text-ink/70">
            {note.source === "created" ? "Created in workspace" : "Sample class note"}
          </span>
          {note.concepts.map((concept) => (
            <span key={concept} className="rounded-full bg-white px-3 py-1 text-xs font-medium text-ink/65">
              {concept}
            </span>
          ))}
        </div>

        <button
          type="button"
          onClick={onGenerateInsights}
          disabled={isGenerating}
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-70"
        >
          <Sparkles className="h-4 w-4" />
          {isGenerating ? "Generating..." : "Generate Study Insights"}
        </button>
      </div>

      <div className="mt-5 space-y-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-ink/50">Note Detail</p>
          <p className="text-sm text-ink/55">{note.createdAt}</p>
          <h3 className="mt-2 text-2xl font-semibold text-ink">{note.title}</h3>
        </div>

        <div className="space-y-3 text-sm leading-7 text-ink/70 whitespace-pre-wrap">{note.content}</div>
      </div>

      <div className="mt-8 grid gap-4">
        <section className="rounded-2xl bg-cloud p-5">
          <div className="flex items-center gap-2">
            <BrainCircuit className="h-4 w-4 text-ink/55" />
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-ink/55">AI Summary</p>
          </div>
          <p className="mt-3 text-sm leading-7 text-ink/75">
            {note.aiSummary || "Generate insights to create a short AI-style study summary for this note."}
          </p>
        </section>

        <div className="grid gap-4 xl:grid-cols-2">
          <section className="rounded-2xl border border-ink/10 bg-white p-5">
            <div className="flex items-center gap-2">
              <Layers3 className="h-4 w-4 text-ink/55" />
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-ink/55">Key Concepts</p>
            </div>
            <div className="mt-3 space-y-3">
              {note.concepts.length > 0 ? (
                note.concepts.map((concept) => (
                  <div key={concept} className="rounded-2xl bg-cloud px-4 py-3">
                    <p className="text-sm font-semibold text-ink">{concept}</p>
                    <p className="mt-1 text-sm text-ink/65">A likely topic the student should remember during review.</p>
                  </div>
                ))
              ) : (
                <div className="rounded-2xl bg-cloud px-4 py-3">
                  <p className="text-sm font-semibold text-ink">No concepts yet</p>
                  <p className="mt-1 text-sm text-ink/65">Generate insights to pull out five likely concepts from the note.</p>
                </div>
              )}
            </div>
          </section>

          <section className="rounded-2xl border border-ink/10 bg-white p-5">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-ink/55" />
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-ink/55">Practice Questions</p>
            </div>
            <div className="mt-3 space-y-3">
              {note.studyQuestions.length > 0 ? (
                note.studyQuestions.map((question) => (
                  <div key={question} className="rounded-2xl bg-cloud px-4 py-3">
                    <p className="text-sm font-semibold text-ink">{question}</p>
                  </div>
                ))
              ) : (
                <div className="rounded-2xl bg-cloud px-4 py-3">
                  <p className="text-sm font-semibold text-ink">No practice questions yet</p>
                  <p className="mt-1 text-sm text-ink/65">Generate insights to create three study questions for this note.</p>
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </article>
  );
}
