import { ArrowDownRight, CalendarDays, Check, Clock3, Sparkles } from "lucide-react";
import Timer from "../components/Timer/Timer";
import Tasks from "../components/Tasks/Tasks";
import { useTasksStore } from "../store/useTasksStore";

export default function Home() {
  const tasks = useTasksStore((state) => state.tasks);
  const completed = tasks.filter((task) => task.completed === task.estimated).length;
  const today = new Intl.DateTimeFormat("en", { weekday: "long", month: "long", day: "numeric" }).format(new Date());

  return <main className="focus-home">
    <section className="daily-intro">
      <div className="intro-copy"><div className="eyebrow"><CalendarDays aria-hidden="true" /> {today}</div><h1>One thing<br /><em>at a time.</em></h1></div>
      <div className="intro-aside"><span className="intro-aside-label">A NOTE TO SELF</span><p>Progress is not a race. Let your attention land where it matters.</p><a href="#focus-session">Settle in <ArrowDownRight aria-hidden="true" /></a></div>
      <div className="intro-tally"><span className="tally-mark"><Check aria-hidden="true" /></span><strong>{String(completed).padStart(2,"0")}<small> / {String(tasks.length).padStart(2,"0")}</small></strong><span>tasks complete</span></div>
    </section>

    <section id="focus-session" className="focus-runway" aria-label="Focus timer">
      <div className="runway-index"><span>01</span><span>FOCUS SESSION</span><span className="runway-live"><i /> LIVE</span></div>
      <Timer />
      <div className="runway-caption"><span><Clock3 aria-hidden="true" /> YOUR TIME, WELL SPENT</span><span><Sparkles aria-hidden="true" /> PROTECT YOUR ATTENTION</span></div>
    </section>

    <section id="task-queue" className="queue-section" aria-label="Task queue">
      <div className="queue-intro"><div><span className="eyebrow">THE PLAN</span><h2>Work in progress</h2></div><p>Choose a task to make it your focus.</p></div>
      <Tasks />
    </section>
    <footer className="focus-footer"><span>POMOWAVES <b>—</b> FIND YOUR OWN RHYTHM</span><a href="#focus-session">BACK TO THE TOP ↑</a></footer>
  </main>;
}
