import { ArrowUpRight, CalendarDays, Circle, Sparkles } from "lucide-react";
import Timer from "../components/Timer/Timer";
import Tasks from "../components/Tasks/Tasks";
import { useTasksStore } from "../store/useTasksStore";

export default function Home() {
  const tasks = useTasksStore((state) => state.tasks);
  const completed = tasks.filter((task) => task.completed === task.estimated).length;
  const today = new Intl.DateTimeFormat("en", { weekday: "long", month: "long", day: "numeric" }).format(new Date());

  return (
    <main className="workspace-main">
      <div className="workspace-shell">
        <header className="workspace-heading">
          <div>
            <div className="eyebrow"><CalendarDays aria-hidden="true" /> {today}</div>
            <h1>Find your <span>flow.</span></h1>
            <p>A clear mind starts with one thing at a time.</p>
          </div>
          <div className="day-progress" aria-label={`${completed} of ${tasks.length} tasks completed today`}>
            <div className="day-progress-icon"><Sparkles aria-hidden="true" /></div>
            <div><span className="day-progress-label">TODAY&apos;S MOMENTUM</span><strong>{completed}<small> / {tasks.length} tasks done</small></strong></div>
            <ArrowUpRight className="day-progress-arrow" aria-hidden="true" />
          </div>
        </header>

        <div className="workspace-grid">
          <section className="focus-panel" aria-label="Focus timer">
            <div className="panel-kicker"><span className="live-indicator" /> THE FOCUS ROOM <span className="panel-rule" /></div>
            <Timer />
            <div className="focus-note"><Circle aria-hidden="true" /><span>Small steps. Full attention.</span><span className="focus-note-index">01 — 03</span></div>
          </section>
          <section className="tasks-panel" aria-label="Tasks and progress">
            <div className="tasks-panel-heading"><div><span className="eyebrow">YOUR PLAN</span><h2>Today&apos;s list</h2></div><span className="tasks-count">{String(tasks.length).padStart(2, "0")}</span></div>
            <Tasks />
          </section>
        </div>
        <footer className="workspace-footer"><span>MAKE SPACE FOR WHAT MATTERS</span><span>ONE SESSION AT A TIME <ArrowUpRight aria-hidden="true" /></span></footer>
      </div>
    </main>
  );
}
