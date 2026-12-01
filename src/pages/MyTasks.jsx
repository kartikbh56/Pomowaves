import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ArrowDownUp, CalendarDays, Check, ChevronRight, Circle, Flag, Plus, Search, X } from "lucide-react";
import { toast } from "sonner";
import { useAppState } from "../context/AppState";

const tabs = ["Today", "Upcoming", "Completed"];
export default function MyTasks() {
  const { tasks, setTasks, setActiveTaskId } = useAppState();
  const [searchParams] = useSearchParams();
  const [tab, setTab] = useState("Today");
  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [category, setCategory] = useState("All categories");
  const [selected, setSelected] = useState(null);
  const [adding, setAdding] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const categories = ["All categories", ...new Set(tasks.map((task) => task.category))];
  const filtered = useMemo(() => tasks.filter((task) => {
    const matchesTab = task.status === tab;
    const matchesCategory = category === "All categories" || task.category === category;
    const matchesQuery = `${task.title} ${task.project} ${task.category}`.toLowerCase().includes(query.toLowerCase());
    return matchesTab && matchesCategory && matchesQuery;
  }), [tasks, tab, category, query]);

  function addTask(event) {
    event.preventDefault();
    const title = newTitle.trim();
    if (!title) return;
    const task = { id: `task-${Date.now()}`, title, description: "A new focus to make progress on.", project: "Personal", category: "Planning", done: 0, estimate: 2, priority: "Medium", due: tab === "Today" ? "Today" : "Tomorrow", status: tab === "Completed" ? "Today" : tab };
    setTasks((items) => [task, ...items]);
    setActiveTaskId(task.id);
    setNewTitle("");
    setAdding(false);
    toast.success("Task added", { description: title });
  }
  function toggleComplete(task) {
    const complete = task.status !== "Completed";
    setTasks((items) => items.map((item) => item.id === task.id ? { ...item, done: complete ? item.estimate : Math.max(0, item.estimate - 1), status: complete ? "Completed" : "Today" } : item));
    toast(complete ? "Task completed" : "Task reopened");
  }
  const openTasks = tasks.filter((task) => task.status !== "Completed").length;

  return <div className="page-wrap tasks-page">
    <div className="page-heading-row"><div><div className="eyebrow">YOUR WORK, WITH ROOM TO THINK</div><h1>My tasks<span>.</span></h1><p>Organize your work. Make progress visible.</p></div><button className="button-primary" onClick={() => setAdding(true)}><Plus />Add task</button></div>
    <section className="task-overview-strip"><div><span className="micro-label">IN MOTION</span><strong>{openTasks}<small> open tasks</small></strong></div><div className="overview-progress"><span className="micro-label">TODAY’S PLAN</span><div className="progress-line"><span style={{ width: `${Math.round(tasks.filter((task) => task.status === "Today" && task.done >= task.estimate).length / Math.max(tasks.filter((task) => task.status === "Today").length, 1) * 100)}%` }} /></div><small>{tasks.filter((task) => task.status === "Today" && task.done >= task.estimate).length} of {tasks.filter((task) => task.status === "Today").length} tasks complete</small></div><div className="task-overview-date"><CalendarDays /> A good day to begin</div></section>
    <div className="task-toolbar"><div className="task-tabs" role="tablist" aria-label="Task views">{tabs.map((item) => <button key={item} role="tab" aria-selected={tab === item} className={tab === item ? "active" : ""} onClick={() => setTab(item)}>{item}<span>{tasks.filter((task) => task.status === item).length}</span></button>)}</div><div className="task-filters"><label className="task-search"><Search /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Find a task" aria-label="Search tasks" />{query && <button type="button" onClick={() => setQuery("")} aria-label="Clear search"><X /></button>}</label><label className="select-wrap"><span className="sr-only">Filter by category</span><select value={category} onChange={(event) => setCategory(event.target.value)}>{categories.map((item) => <option key={item}>{item}</option>)}</select><ArrowDownUp /></label></div></div>
    <div className="task-work-area"><section className="task-list-view" aria-label={`${tab} tasks`}>
      {adding && <form className="quick-add-task" onSubmit={addTask}><label htmlFor="new-task-title">A task worth your focus</label><div><input id="new-task-title" autoFocus value={newTitle} onChange={(event) => setNewTitle(event.target.value)} placeholder="What would you like to work on?" onKeyDown={(event) => { if (event.key === "Enter" && (event.nativeEvent.isComposing || event.keyCode === 229)) event.preventDefault(); }} /><button type="submit" className="button-primary">Add task</button><button type="button" className="icon-button" onClick={() => setAdding(false)} aria-label="Cancel"><X /></button></div></form>}
      {filtered.length ? filtered.map((task) => <article key={task.id} className={`managed-task ${selected?.id === task.id ? "selected" : ""}`}>
        <button className={`managed-check ${task.status === "Completed" ? "checked" : ""}`} type="button" aria-label={task.status === "Completed" ? `Reopen ${task.title}` : `Complete ${task.title}`} onClick={() => toggleComplete(task)}>{task.status === "Completed" ? <Check /> : <Circle />}</button>
        <button className="managed-task-main" onClick={() => setSelected(task)}><span className="managed-title">{task.title}</span><span className="managed-description">{task.description}</span><span className="managed-meta"><span>{task.project}</span><i />{task.category}<i /><span>{task.due === "Today" ? "Due today" : task.due}</span></span></button>
        <div className="managed-task-side"><span className={`priority priority-${task.priority.toLowerCase()}`}><Flag />{task.priority}</span><div className="pomodoro-count"><span className="pomodoro-ticks">{Array.from({ length: task.estimate }, (_, index) => <i className={index < task.done ? "filled" : ""} key={index} />)}</span><small>{task.done}/{task.estimate} pomodoros</small></div><button type="button" className="icon-button details-arrow" aria-label={`View ${task.title} details`} onClick={() => setSelected(task)}><ChevronRight /></button></div>
      </article>) : <div className="empty-task-state"><span><Search /></span><h3>Nothing on this list just yet.</h3><p>Try a different filter, or add a task to get started.</p><button className="button-secondary" onClick={() => setAdding(true)}><Plus />Add a task</button></div>}
    </section>
    <aside className="task-detail-panel">{selected ? <><button className="detail-close icon-button" onClick={() => setSelected(null)} aria-label="Close task details"><X /></button><span className="micro-label">TASK DETAILS</span><h2>{selected.title}</h2><p>{selected.description}</p><div className="detail-rule" /><dl><div><dt>Project</dt><dd>{selected.project}</dd></div><div><dt>Category</dt><dd>{selected.category}</dd></div><div><dt>Priority</dt><dd><span className={`priority priority-${selected.priority.toLowerCase()}`}><Flag />{selected.priority}</span></dd></div><div><dt>Due date</dt><dd>{selected.due}</dd></div></dl><div className="detail-progress"><div><span>Pomodoro progress</span><strong>{selected.done}/{selected.estimate}</strong></div><div className="progress-line"><span style={{ width: `${Math.min(selected.done / selected.estimate * 100, 100)}%` }} /></div></div><button className="button-primary full-button" onClick={() => { setActiveTaskId(selected.id); toast("Focus set", { description: selected.title }); }}>Focus on this task</button></> : <div className="detail-empty"><span className="detail-empty-icon"><Flag /></span><span className="micro-label">A LITTLE MORE CONTEXT</span><h3>Choose a task<br />to see the details.</h3><p>Keep your next step close and your attention clear.</p></div>}</aside></div>
  </div>;
}
