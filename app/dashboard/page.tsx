import Link from "next/link";
import { ArrowRight, Brain, CalendarRange, FileText, WandSparkles } from "lucide-react";
import { DashboardCard } from "@/components/dashboard-card";
import { SectionHeading } from "@/components/section-heading";
import { dashboardStats, notes, weeklyTimeline } from "@/data/demo-content";

export default function DashboardPage() {
  return (
    <div className="section-shell space-y-10 pb-24 pt-10">
      <SectionHeading
        eyebrow="Dashboard"
        title="Your study system, organized for the week ahead."
        description="This first version of Knowledge OS gives students a clean snapshot of note volume, AI-generated learning aids, and what to review next."
      />

      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {dashboardStats.map((stat) => (
          <DashboardCard key={stat.label} {...stat} />
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.25fr_0.75fr]">
        <div className="panel p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm text-ink/55">Priority review queue</p>
              <h2 className="mt-1 text-2xl font-semibold text-ink">Suggested for today</h2>
            </div>
            <Link href="/notes" className="inline-flex items-center gap-2 text-sm font-semibold text-ink">
              Open notes
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-6 space-y-4">
            {notes.map((note) => (
              <article key={note.id} className="rounded-3xl border border-ink/8 bg-cloud/60 p-5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-sm text-ink/55">
                      {note.course} • {note.date}
                    </p>
                    <h3 className="mt-2 text-xl font-semibold text-ink">{note.title}</h3>
                    <p className="mt-2 max-w-2xl text-sm leading-7 text-ink/68">{note.snippet}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {note.tags.map((tag) => (
                      <span key={tag} className="rounded-full bg-white px-3 py-1 text-xs font-medium text-ink/65">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="panel p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky/60 text-ink">
                <WandSparkles className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-ink/55">AI highlight</p>
                <h2 className="text-xl font-semibold text-ink">Auto-generated study guide</h2>
              </div>
            </div>
            <p className="mt-4 text-sm leading-7 text-ink/72">
              Knowledge OS grouped key lecture themes into short summaries, example prompts, and flashcards to speed up exam prep.
            </p>
          </div>

          <div className="panel p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mint/60 text-ink">
                <CalendarRange className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-ink/55">This week</p>
                <h2 className="text-xl font-semibold text-ink">Review timeline</h2>
              </div>
            </div>

            <div className="mt-5 space-y-4">
              {weeklyTimeline.map((item) => (
                <div key={item.day} className="flex items-center justify-between rounded-2xl bg-cloud px-4 py-3">
                  <div>
                    <p className="text-sm font-semibold text-ink">{item.day}</p>
                    <p className="text-sm text-ink/60">{item.topic}</p>
                  </div>
                  <p className="text-sm font-medium text-ink/70">{item.minutes}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="panel p-6">
            <div className="grid gap-3 sm:grid-cols-3 xl:grid-cols-1">
              {[
                { icon: FileText, label: "Source notes", value: "3 active" },
                { icon: Brain, label: "Practice prompts", value: "9 ready" },
                { icon: WandSparkles, label: "Summary drafts", value: "6 saved" }
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="rounded-2xl border border-ink/8 bg-white p-4">
                  <Icon className="h-4 w-4 text-ink/55" />
                  <p className="mt-3 text-sm text-ink/55">{label}</p>
                  <p className="text-lg font-semibold text-ink">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
