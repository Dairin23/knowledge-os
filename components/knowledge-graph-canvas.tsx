import { graphNodes } from "@/data/demo-content";

const linePairs = graphNodes.flatMap((node) =>
  node.connectsTo.map((target) => ({
    from: node.id,
    to: target
  }))
);

export function KnowledgeGraphCanvas() {
  return (
    <div className="gradient-frame min-h-[540px] p-6 sm:p-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(184,226,255,0.24),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(246,183,167,0.18),transparent_28%)]" />
      <div className="relative h-[480px] rounded-[28px] border border-white/70 bg-[#fdfefe]">
        <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
          {linePairs.map((pair) => {
            const from = graphNodes.find((node) => node.id === pair.from);
            const to = graphNodes.find((node) => node.id === pair.to);

            if (!from || !to) {
              return null;
            }

            return (
              <line
                key={`${pair.from}-${pair.to}`}
                x1={`calc(${from.x} + 72px)`}
                y1={`calc(${from.y} + 34px)`}
                x2={`calc(${to.x} + 72px)`}
                y2={`calc(${to.y} + 34px)`}
                stroke="rgba(16, 32, 51, 0.22)"
                strokeWidth="2"
                strokeDasharray="6 8"
              />
            );
          })}
        </svg>

        {graphNodes.map((node, index) => (
          <article
            key={node.id}
            className={`absolute w-36 rounded-2xl border border-white/80 p-4 shadow-lg shadow-ink/10 ${node.color} animate-appear`}
            style={{
              left: node.x,
              top: node.y,
              animationDelay: `${index * 120}ms`
            }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink/55">{node.course}</p>
            <h3 className="mt-2 text-base font-semibold text-ink">{node.label}</h3>
          </article>
        ))}
      </div>
    </div>
  );
}
