/* eslint-disable react/prop-types */
import { ArrowUpRight, Waves } from "lucide-react";
import Timer from "../components/Timer/Timer";
import Tasks from "../components/Tasks/Tasks";

export default function Home() {
  return (
    <main className="min-h-[calc(100vh-4rem)] px-4 py-6 sm:px-7 sm:py-8 lg:px-10">
      <div className="mx-auto max-w-[1440px]">
        <header className="mb-7 flex flex-col gap-4 sm:mb-9 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              <Waves className="size-4" aria-hidden="true" />
              Your focus space
            </div>
            <h1 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Make room for deep work.</h1>
            <p className="mt-2 max-w-xl text-sm text-muted-foreground sm:text-base">One thoughtful session at a time. Pick a task, find your rhythm, and let the rest wait.</p>
          </div>
          <div className="flex items-center gap-2 self-start rounded-full border border-border bg-card/70 px-3.5 py-2 text-xs text-muted-foreground sm:self-auto">
            <span className="size-2 rounded-full bg-primary shadow-[0_0_12px_var(--primary)]" />
            A little progress goes a long way
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </div>
        </header>
        <div className="grid items-start gap-6 xl:grid-cols-[minmax(360px,0.9fr)_minmax(0,1.1fr)] xl:gap-8">
          <section aria-label="Focus timer" className="min-w-0 rounded-[1.75rem] border border-border/80 bg-card/60 p-4 shadow-2xl shadow-black/10 backdrop-blur-xl sm:p-6 lg:p-8">
            <Timer />
          </section>
          <section aria-label="Tasks and progress" className="min-w-0 rounded-[1.75rem] border border-border/80 bg-card/60 p-4 shadow-2xl shadow-black/10 backdrop-blur-xl sm:p-6 lg:p-7">
            <Tasks />
          </section>
        </div>
      </div>
    </main>
  );
}
