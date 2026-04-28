import Link from "next/link";
import { ArrowRight, BrainCircuit, Network, NotebookTabs, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { dashboardStats, notes } from "@/data/demo-content";

const featureCards = [
  {
    title: "Organize notes instantly",
    description: "Sort messy lecture notes into course-based study units with summaries, tags, and review prompts.",
    icon: NotebookTabs
  },
  {
    title: "Ask for study help",
    description: "Simulate an AI tutor experience with natural language answers, recap boxes, and next-step prompts.",
    icon: Sparkles
  },
  {
    title: "See concept connections",
    description: "Visualize how ideas relate across a course so exam review feels structured instead of scattered.",
    icon: Network
  }
] as const;

export default function HomePage() {
  return (
    <div className="pb-24">
      <section className="section-shell grid gap-12 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-20">
        <div className="space-y-8">
          <span className="eyebrow">UTA Handshake Challenge Demo</span>
          <div className="space-y-5">
            <h1 className="max-w-3xl font-display text-5xl font-semibold leading-tight text-ink sm:text-6xl">
              Knowledge OS turns scattered class notes into a sharp, AI-ready study system.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-ink/72">
              Built for students who need clarity fast: organize notes, generate study recaps, ask questions, and map concepts
              into one polished workflow.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-ink/20 transition hover:-translate-y-0.5"
            >
              Launch Demo
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/notes"
              className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/80 px-6 py-3 text-sm font-semibold text-ink transition hover:bg-white"
            >
              Explore Notes
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {featureCards.map(({ title, description, icon: Icon }) => (
              <article key={title} className="panel p-5">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cloud text-ink">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="mt-4 text-lg font-semibold text-ink">{title}</h2>
                <p className="mt-2 text-sm leading-6 text-ink/65">{description}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="gradient-frame animate-float p-5 sm:p-6">
          <div className="rounded-[28px] bg-[#f9fbff] p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-ink/60">Student workspace</p>
                <h2 className="mt-1 text-2xl font-semibold text-ink">Weekly Study Pulse</h2>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ink text-white">
                <BrainCircuit className="h-5 w-5" />
              </div>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {dashboardStats.map((stat) => (
                <div key={stat.label} className="rounded-3xl border border-white bg-white p-5 shadow-sm">
                  <div className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-ink ${stat.tone}`}>
                    {stat.label}
                  </div>
                  <p className="mt-5 text-4xl font-semibold text-ink">{stat.value}</p>
                  <p className="mt-2 text-sm text-ink/60">{stat.detail}</p>
                </div>
              ))}
            </div>

            <div className="mt-5 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="rounded-3xl bg-ink p-5 text-white">
                <p className="text-sm text-white/70">Latest AI summary</p>
                <p className="mt-3 text-lg leading-8">
                  {notes[0].summary}
                </p>
              </div>
              <div className="rounded-3xl border border-dashed border-ink/12 bg-white p-5">
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-ink/55">Preview</p>
                <h3 className="mt-3 text-xl font-semibold text-ink">{notes[2].title}</h3>
                <p className="mt-3 text-sm leading-7 text-ink/65">{notes[2].snippet}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell py-8 sm:py-12">
        <SectionHeading
          eyebrow="Why it works"
          title="A study flow that looks organized even when the input is chaotic."
          description="Knowledge OS is designed for demo impact and student usability: every surface turns raw notes into something more structured, actionable, and memorable."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {[
            "Landing on the dashboard shows progress, activity, and high-value next steps at a glance.",
            "The notes workspace combines raw content, AI summaries, and flashcards in the same review surface.",
            "The graph view turns abstract concepts into visible relationships so students can study by connection, not just repetition."
          ].map((item) => (
            <div key={item} className="panel p-6">
              <p className="text-base leading-7 text-ink/72">{item}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
