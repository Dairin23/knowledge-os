import { KnowledgeGraphCanvas } from "@/components/knowledge-graph-canvas";
import { SectionHeading } from "@/components/section-heading";
import { graphNodes } from "@/data/demo-content";

export default function KnowledgeGraphPage() {
  return (
    <div className="section-shell space-y-10 pb-24 pt-10">
      <SectionHeading
        eyebrow="Knowledge Graph"
        title="See how the course concepts connect."
        description="This sample graph turns class concepts into visible nodes so students can review relationships instead of memorizing isolated facts."
      />

      <section className="grid gap-6 xl:grid-cols-[1.18fr_0.82fr]">
        <KnowledgeGraphCanvas />

        <aside className="space-y-6">
          <div className="panel p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-ink/55">Concept map</p>
            <h2 className="mt-3 text-2xl font-semibold text-ink">How to read this demo</h2>
            <p className="mt-3 text-sm leading-7 text-ink/70">
              Each node represents a concept pulled from a note. Dotted lines suggest relationships that a future AI pipeline could
              discover automatically from student content.
            </p>
          </div>

          <div className="panel p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-ink/55">Nodes in view</p>
            <div className="mt-4 space-y-3">
              {graphNodes.map((node) => (
                <div key={node.id} className="flex items-center justify-between rounded-2xl bg-cloud px-4 py-3">
                  <div>
                    <p className="text-sm font-semibold text-ink">{node.label}</p>
                    <p className="text-sm text-ink/55">{node.course}</p>
                  </div>
                  <p className="text-sm text-ink/60">{node.connectsTo.length} links</p>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </section>
    </div>
  );
}
