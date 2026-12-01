import { ArrowUpRight, CalendarDays, Flame, Target, Timer } from "lucide-react";
import { Link } from "react-router-dom";
import { useAppState } from "../context/AppState";
import FocusTimer from "../components/focus/FocusTimer";
import FocusTaskList from "../components/tasks/FocusTaskList";

const sessions = [
  { time: "09:00", task: "Landing page", length: "25 min", tone: "lime" },
  { time: "09:30", task: "Landing page", length: "25 min", tone: "lime" },
  { time: "10:15", task: "PR review", length: "25 min", tone: "blue" },
  { time: "11:00", task: "Documentation", length: "25 min", tone: "lavender" },
  { time: "11:30", task: "Next up", length: "25 min", tone: "empty" },
];

export default function Home() {
  const { tasks, activeTaskId } = useAppState();
  const task = tasks.find((item) => item.id === activeTaskId) || tasks.find((item) => item.status === "Today");
  const today = new Intl.DateTimeFormat("en", { weekday: "long", month: "long", day: "numeric" }).format(new Date());
  const complete = tasks.filter((item) => item.done >= item.estimate).length;

  return <div className="page-wrap focus-page">
    <section className="welcome-row"><div><div className="eyebrow"><CalendarDays aria-hidden="true" /> {today}</div><h1>Good evening, Kartik<span>.</span></h1><p>Make today count. One focused session at a time.</p></div><div className="day-status"><span className="status-pulse" /><span>YOU’RE BUILDING A RHYTHM</span><ArrowUpRight aria-hidden="true" /></div></section>
    <section className="metric-strip" aria-label="Today’s productivity">
      <article className="metric-item"><span className="metric-icon icon-soft-blue"><Timer /></span><div><span className="metric-label">FOCUS TIME</span><strong>3h 25m</strong><small>+18% from yesterday</small></div><span className="metric-spark">↗</span></article>
      <article className="metric-item"><span className="metric-icon icon-soft-lime"><Target /></span><div><span className="metric-label">SESSIONS DONE</span><strong>8 <small>/ 12</small></strong><small>4 sessions to your goal</small></div><span className="metric-fraction">67%</span></article>
      <article className="metric-item"><span className="metric-icon icon-soft-lavender"><Flame /></span><div><span className="metric-label">CURRENT STREAK</span><strong>6 days</strong><small>Your longest is 12 days</small></div><span className="streak-dots" aria-label="Six day streak"><i /><i /><i /><i /><i /><i /></span></article>
    </section>
    <div className="focus-workspace-grid"><FocusTimer task={task} /><FocusTaskList /></div>
    <section className="timeline-section"><div className="timeline-head"><div><span className="micro-label">A LITTLE MOMENTUM</span><h2>Today, in focus.</h2></div><Link to="/timesheet">View timesheet <ArrowUpRight /></Link></div>
      <div className="timeline-track" aria-label="Today’s focus timeline">{sessions.map((session, index) => <div className="timeline-entry" key={session.time}><div className={`timeline-marker ${session.tone}`} /><div className="timeline-line" /><span className="timeline-time">{session.time}</span><strong>{session.task}</strong><small>{session.length}</small>{index === 4 && <span className="next-break">BREAK IN 1 SESSION</span>}</div>)}</div>
      <div className="timeline-footer"><span><i className="legend-dot focus-dot" /> Focus session</span><span><i className="legend-dot break-dot" /> Break</span><span className="timeline-summary">{complete} tasks completed today</span></div>
    </section>
  </div>;
}
