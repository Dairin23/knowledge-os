import { AskKnowledgeOs } from "@/components/ask-knowledge-os";
import { SectionHeading } from "@/components/section-heading";

export default function AskAiPage() {
  return (
    <div className="section-shell space-y-10 pb-24 pt-10">
      <SectionHeading
        eyebrow="Ask AI"
        title="A demo AI tutor box built for showcase storytelling."
        description="This version searches the demo notes locally, then returns a polished answer with source context and confidence without using a real API yet."
      />

      <AskKnowledgeOs />
    </div>
  );
}
