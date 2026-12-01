/* eslint-disable react/prop-types */
import { CircleCheck, Edit, LoaderCircle, MoreHorizontal, Trash2 } from "lucide-react";
import { useState } from "react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import EditTask from "./EditTask";

export default function TaskRow({ task, index, isCurrentTask, onSelect, onDeleteTask }) {
  const [editingTask, setEditingTask] = useState(null);
  const status = getTaskStatus(task);
  const completed = Math.min(task.completed, task.estimated);
  const estimated = Math.max(task.estimated, 1);

  return <>
    <article className={`queue-row ${isCurrentTask ? "queue-row-active" : ""}`}>
      <span className="queue-number">{String(index).padStart(2, "0")}</span>
      <button className="queue-task-select" onClick={onSelect} aria-pressed={isCurrentTask}>
        <span className="queue-task-state"><TaskStatusIcon task={task} /></span>
        <span className="queue-task-title">{task.task}</span>
      </button>
      <div className="queue-task-status"><span className={`status-dot status-${status.type}`} /><span>{status.text}</span></div>
      <div className="queue-session-track" role="img" aria-label={`${completed} of ${task.estimated} focus sessions complete`}>
        {Array.from({ length: estimated }, (_, session) => <i key={session} className={session < completed ? "session-done" : ""} />)}
      </div>
      <span className="queue-session-count"><strong>{String(completed).padStart(2,"0")}</strong><small> / {String(task.estimated).padStart(2,"0")}</small></span>
      <DropdownMenu>
        <DropdownMenuTrigger asChild><Button variant="ghost" size="icon" className="queue-row-menu" aria-label={`Actions for ${task.task}`}><MoreHorizontal aria-hidden="true" /></Button></DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={() => setEditingTask(task)}><Edit className="mr-2 h-4 w-4" />Edit</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem className="text-destructive" onClick={() => onDeleteTask(task.id)}><Trash2 className="mr-2 h-4 w-4" />Delete</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </article>
    {editingTask && <Dialog open onOpenChange={() => setEditingTask(null)}><EditTask task={editingTask} onClose={() => setEditingTask(null)} /></Dialog>}
  </>;
}

const getTaskStatus = (task) => {
  if (task.completed === task.estimated) return { text: "Complete", type: "completed" };
  if (task.completed > 0) return { text: "In motion", type: "inProgress" };
  return { text: "Up next", type: "pending" };
};

const TaskStatusIcon = ({ task }) => {
  const status = getTaskStatus(task).type;
  if (status === "completed") return <CircleCheck aria-hidden="true" />;
  if (status === "inProgress") return <LoaderCircle aria-hidden="true" />;
  return <span className="queue-empty-state" aria-hidden="true" />;
};
