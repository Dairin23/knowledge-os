"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrainCircuit, LayoutDashboard, MessageSquareText, Network, NotebookTabs } from "lucide-react";
import clsx from "clsx";

const navItems = [
  { href: "/", label: "Home", icon: BrainCircuit },
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/notes", label: "Notes", icon: NotebookTabs },
  { href: "/ask-ai", label: "Ask AI", icon: MessageSquareText },
  { href: "/knowledge-graph", label: "Knowledge Graph", icon: Network }
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="relative min-h-screen">
      <div className="absolute inset-0 -z-10 bg-grid bg-[size:34px_34px] opacity-50" />
      <header className="sticky top-0 z-40 border-b border-white/60 bg-white/70 backdrop-blur-xl">
        <div className="section-shell flex items-center justify-between gap-4 py-4">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-ink text-white shadow-lg shadow-sky/30">
              <BrainCircuit className="h-5 w-5" />
            </div>
            <div>
              <p className="font-display text-xl font-semibold">Knowledge OS</p>
              <p className="text-sm text-ink/60">AI-powered note organization for students</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-2 lg:flex">
            {navItems.map(({ href, label, icon: Icon }) => {
              const isActive = pathname === href;

              return (
                <Link
                  key={href}
                  href={href}
                  className={clsx(
                    "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition",
                    isActive
                      ? "bg-ink text-white shadow-lg shadow-ink/20"
                      : "bg-white/70 text-ink/70 hover:bg-white hover:text-ink"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      <main>{children}</main>

      <div className="fixed inset-x-3 bottom-3 z-40 lg:hidden">
        <nav className="panel grid grid-cols-5 gap-2 p-2">
          {navItems.map(({ href, label, icon: Icon }) => {
            const isActive = pathname === href;

            return (
              <Link
                key={href}
                href={href}
                className={clsx(
                  "flex min-h-16 flex-col items-center justify-center gap-1 rounded-2xl text-[11px] font-medium transition",
                  isActive ? "bg-ink text-white" : "text-ink/65"
                )}
              >
                <Icon className="h-4 w-4" />
                <span className="text-center leading-tight">{label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
