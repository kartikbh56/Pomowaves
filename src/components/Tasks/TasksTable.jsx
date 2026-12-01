import { ListPlus } from "lucide-react";
import { useTasksStore } from "../../store/useTasksStore";
import TaskRow from "./TaskRow";

export default function TasksTable() {
  const tasks = useTasksStore((state) => state.tasks);
  const currentTask = useTasksStore((state) => state.currentTask);
  const updateCurrentTask = useTasksStore((state) => state.updateCurrentTask);
  const deleteTask = useTasksStore((state) => state.deleteTask);

  return <div className="queue-list">
    {tasks.length === 0 ? <EmptyTasksState /> : <ol className="queue-items">
      {tasks.map((task, index) => <li key={task.id}>
        <TaskRow index={index + 1} isCurrentTask={task.id === currentTask} task={task} onSelect={() => updateCurrentTask(task.id)} onDeleteTask={deleteTask} />
      </li>)}
    </ol>}
  </div>;
}

const EmptyTasksState = () => <div className="queue-empty">
  <span><ListPlus aria-hidden="true" /></span><div><strong>Your list is clear.</strong><p>Add one task to give your next session a direction.</p></div>
</div>;
