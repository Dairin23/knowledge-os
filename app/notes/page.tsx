import { NotesWorkspace } from "@/components/notes-workspace";
import { SectionHeading } from "@/components/section-heading";

export default function NotesPage() {
  return (
    <div className="section-shell pb-24 pt-10">
      <SectionHeading
        eyebrow="Notes Workspace"
        title="From raw lecture notes to guided study material."
        description="The notes page now supports real note creation in local state, while keeping the UI polished and beginner-friendly for demo storytelling."
      />

      <NotesWorkspace />
    </div>
  );
}
