"use client";

import { FormEvent, useState } from "react";
import { Plus, Sparkles } from "lucide-react";
import { NotePreview } from "@/components/note-preview";
import { generateStudyInsights } from "@/components/study-insights";
import { type WorkspaceNote, createSeedWorkspaceNotes } from "@/data/demo-content";

export function NotesWorkspace() {
  const starterNotes = createSeedWorkspaceNotes();

  // `notes` is the in-memory store for this page. When a student creates a note,
  // we append it here so the UI updates immediately without needing a database yet.
  const [workspaceNotes, setWorkspaceNotes] = useState<WorkspaceNote[]>(starterNotes);
  const [selectedNoteId, setSelectedNoteId] = useState<string>(starterNotes[0]?.id ?? "");
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [generatingNoteId, setGeneratingNoteId] = useState<string | null>(null);

  const selectedNote =
    workspaceNotes.find((note) => note.id === selectedNoteId) ??
    workspaceNotes[0];

  function handleCreateNote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedTitle = title.trim();
    const trimmedContent = content.trim();

    if (!trimmedTitle || !trimmedContent) {
      return;
    }

    const newNote: WorkspaceNote = {
      id: `note-${Date.now()}`,
      title: trimmedTitle,
      preview: `${trimmedContent.slice(0, 115)}${trimmedContent.length > 115 ? "..." : ""}`,
      content: trimmedContent,
      createdAt: "Just now",
      aiSummary: "",
      concepts: [],
      studyQuestions: [],
      source: "created"
    };

    // We create a new array instead of mutating the existing one so React can
    // detect the change and re-render the notes list right away.
    setWorkspaceNotes((currentNotes) => [newNote, ...currentNotes]);
    setSelectedNoteId(newNote.id);
    setTitle("");
    setContent("");
    setShowCreateForm(false);
  }

  async function handleGenerateInsights(note: WorkspaceNote) {
    setGeneratingNoteId(note.id);

    // A short delay makes the demo feel closer to an AI feature without needing
    // a real API call yet. The actual insight generation still happens locally.
    await new Promise((resolve) => setTimeout(resolve, 700));
    const generatedInsights = generateStudyInsights(note);

    setWorkspaceNotes((currentNotes) =>
      currentNotes.map((currentNote) =>
        currentNote.id === note.id ? { ...currentNote, ...generatedInsights } : currentNote
      )
    );
    setGeneratingNoteId(null);
  }

  return (
    <div className="mt-10 grid gap-6 xl:grid-cols-[0.82fr_1.18fr]">
      <aside className="panel p-4">
        <div className="rounded-2xl bg-cloud p-4">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-ink/55">Saved notes</p>
              <p className="mt-2 text-sm leading-6 text-ink/68">
                Create a note here and it will appear instantly in the list using local React state.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowCreateForm((currentValue) => !currentValue)}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5"
            >
              <Plus className="h-4 w-4" />
              Create Note
            </button>
          </div>
        </div>

        {showCreateForm ? (
          <form onSubmit={handleCreateNote} className="mt-4 rounded-3xl border border-ink/10 bg-white p-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-ink">
              <Sparkles className="h-4 w-4" />
              New note
            </div>

            <div className="mt-4 space-y-4">
              <label className="block">
                <span className="text-sm font-medium text-ink/70">Title</span>
                <input
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  placeholder="Ex: Chemistry lecture review"
                  required
                  className="mt-2 w-full rounded-2xl border border-ink/10 bg-cloud/50 px-4 py-3 text-sm text-ink outline-none transition focus:border-ink/30 focus:bg-white"
                />
              </label>

              <label className="block">
                <span className="text-sm font-medium text-ink/70">Content</span>
                <textarea
                  value={content}
                  onChange={(event) => setContent(event.target.value)}
                  placeholder="Paste or type your class notes here..."
                  rows={7}
                  required
                  className="mt-2 w-full resize-none rounded-2xl border border-ink/10 bg-cloud/50 px-4 py-3 text-sm leading-7 text-ink outline-none transition focus:border-ink/30 focus:bg-white"
                />
              </label>

              <div className="flex flex-wrap gap-3">
                <button
                  type="submit"
                  className="inline-flex min-h-11 items-center rounded-full bg-ink px-5 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5"
                >
                  Save note
                </button>
                <button
                  type="button"
                  onClick={() => setShowCreateForm(false)}
                  className="inline-flex min-h-11 items-center rounded-full border border-ink/10 bg-white px-5 py-2 text-sm font-semibold text-ink/75 transition hover:bg-cloud"
                >
                  Cancel
                </button>
              </div>
            </div>
          </form>
        ) : null}

        <div className="mt-4 space-y-3">
          {workspaceNotes.map((note, index) => {
            const selected = note.id === selectedNote?.id;

            return (
              <button
                key={note.id}
                type="button"
                onClick={() => setSelectedNoteId(note.id)}
                className={`w-full rounded-3xl border p-5 text-left transition ${
                  selected ? "border-ink/15 bg-ink text-white" : "border-ink/8 bg-white hover:border-ink/15 hover:bg-cloud/50"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <p className={`text-sm ${selected ? "text-white/75" : "text-ink/55"}`}>
                    {note.source === "created" ? "Created note" : "Sample note"}
                  </p>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      selected ? "bg-white/15 text-white" : "bg-cloud text-ink/65"
                    }`}
                  >
                    {index + 1}
                  </span>
                </div>

                <h2 className="mt-3 text-xl font-semibold">{note.title}</h2>
                <p className={`mt-2 text-sm leading-7 ${selected ? "text-white/80" : "text-ink/68"}`}>{note.preview}</p>
              </button>
            );
          })}
        </div>
      </aside>

      {selectedNote ? (
        <NotePreview
          note={selectedNote}
          isGenerating={generatingNoteId === selectedNote.id}
          onGenerateInsights={() => handleGenerateInsights(selectedNote)}
        />
      ) : (
        <article className="panel flex min-h-[420px] items-center justify-center p-6 text-center text-ink/60">
          Select a note or create one to begin.
        </article>
      )}
    </div>
  );
}
