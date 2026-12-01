import { Link } from "react-router-dom";
import { ArrowUpRight, Check, Circle, Plus } from "lucide-react";
import { useAppState } from "../../context/AppState";

export default function FocusTaskList() {
  const { tasks, setTasks, activeTaskId, setActiveTaskId } = useAppState();
  const todayTasks = tasks.filter((task) => task.status === "Today");
  function toggleTask(task) {
    setTasks((items) => items.map((item) => item.id === task.id ? { ...item, done: item.done >= item.estimate ? 0 : item.estimate } : item));
  }
  return <section className="task-panel">
    <div className="panel-heading"><div><span className="micro-label">TODAY’S FOCUS LIST</span><h2>Make it count.</h2></div><span className="task-total">{String(todayTasks.length).padStart(2, "0")} <small>TASKS</small></span></div>
    <div className="focus-task-list">{todayTasks.map((task, index) => <article key={task.id} className={`focus-task-row ${activeTaskId === task.id ? "current" : ""}`}>
      <button type="button" className="task-select" onClick={() => setActiveTaskId(task.id)} aria-label={`Focus on ${task.title}`}><span className="task-number">0{index + 1}</span><span className="task-copy"><strong>{task.title}</strong><small>{task.project} <i /> {task.done}/{task.estimate} pomodoros</small><span className="task-progress"><span style={{ width: `${Math.min(task.done / task.estimate * 100, 100)}%` }} /></span></span></button>
      <button type="button" className={`task-check ${task.done >= task.estimate ? "is-done" : ""}`} aria-label={task.done >= task.estimate ? `Reopen ${task.title}` : `Complete ${task.title}`} onClick={() => toggleTask(task)}>{task.done >= task.estimate ? <Check /> : <Circle />}</button>
    </article>)}</div>
    <Link className="add-task-link" to="/tasks"><span><Plus /></span>Add a task<ArrowUpRight /></Link>
  </section>;
}
