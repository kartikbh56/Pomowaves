import TaskOptions from "./TaskOptions";
import AddTask from "./AddTask";
import { useTasksStore } from "../../store/useTasksStore";

export default function Header() {
  const tasks = useTasksStore((state) => state.tasks);
  const completedTasksCount = tasks.filter((task) => task.completed === task.estimated).length;
  return <div className="queue-toolbar">
    <div><span className="queue-toolbar-label">TASK QUEUE</span><p>{String(tasks.length).padStart(2, "0")} items <span>/</span> {String(completedTasksCount).padStart(2, "0")} complete</p></div>
    <div className="queue-toolbar-actions"><AddTask /><TaskOptions /></div>
  </div>;
}
