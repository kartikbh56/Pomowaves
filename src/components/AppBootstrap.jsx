import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import Loader from "./Loader";
import { useReportsStore } from "../store/useReportsStore";
import { useTasksStore } from "../store/useTasksStore";
import { useTimerStore } from "../store/useTimerStore";

const demoUser = { $id: "pomowaves-demo-user", name: "Demo Focuser" };

export default function AppBootstrap() {
  const [ready, setReady] = useState(false);
  const initTimerSettings = useTimerStore((state) => state.initTimerSettings);
  const initTasks = useTasksStore((state) => state.initTasks);
  const initReports = useReportsStore((state) => state.initReports);
  const initLeaderBoard = useReportsStore((state) => state.initLeaderBoard);

  const secondsRemaining = useTimerStore((state) => state.secondsRemaining);
  const mode = useTimerStore((state) => state.mode);
  const pomodoro = useTimerStore((state) => state.pomodoro);
  const startedAt = useTimerStore((state) => state.startedAt);
  const startCountdown = useTimerStore((state) => state.startCountdown);
  const pauseTimer = useTimerStore((state) => state.pauseTimer);
  const status = useTimerStore((state) => state.status);
  const finishPomodoro = useTimerStore((state) => state.finishPomodoro);
  const finishBreak = useTimerStore((state) => state.finishBreak);
  const secsCompletedAtPause = useTimerStore((state) => state.secsCompletedAtPause);

  const tasks = useTasksStore((state) => state.tasks);
  const currentTaskId = useTasksStore((state) => state.currentTask);
  const updateCurrentTask = useTasksStore((state) => state.updateCurrentTask);
  const updateTask = useTasksStore((state) => state.updateTask);
  const addTimeLine = useReportsStore((state) => state.addTimeLine);

  useEffect(() => {
    let active = true;
    Promise.all([
      initTimerSettings(),
      initTasks(),
      initReports(),
      initLeaderBoard(demoUser),
    ]).then(() => {
      if (active) setReady(true);
    });
    return () => {
      active = false;
    };
  }, [initTimerSettings, initTasks, initReports, initLeaderBoard]);

  useEffect(() => {
    document.title = `${Math.floor(secondsRemaining / 60).toString().padStart(2, "0")}:${(secondsRemaining % 60).toString().padStart(2, "0")} — ${mode === "pomodoro" ? "Focus" : "Break"} | PomoWaves`;
    const favicon = document.querySelector("link[rel='icon']");
    if (favicon) {
      favicon.href = mode === "pomodoro" ? "/pomodoro.ico" : mode === "shortBreak" ? "/shortBreak.ico" : "/longBreak.ico";
    }
  }, [mode, secondsRemaining]);

  useEffect(() => {
    if (status === "started") startCountdown();
    if (status === "paused") pauseTimer();
  }, [status, startCountdown, pauseTimer]);

  useEffect(() => {
    if (!ready || secondsRemaining > 0) return;

    const currentTask = tasks.find((task) => task.id === currentTaskId);
    if (mode === "pomodoro") {
      finishPomodoro();
      if (currentTask) {
        updateTask(currentTaskId, { completed: currentTask.completed + 1 });
        if (startedAt) {
          addTimeLine(
            currentTask.task,
            startedAt,
            new Date(startedAt.getTime() + pomodoro * 60_000 - secsCompletedAtPause * 1000),
          );
        }
      }
    } else {
      finishBreak();
      if (currentTask && currentTask.completed + 1 >= currentTask.estimated) {
        const nextTask = tasks.find((task) => task.id !== currentTaskId && task.completed < task.estimated);
        if (nextTask) updateCurrentTask(nextTask.id);
      }
    }

    try {
      const alarm = new Audio("/sounds/alarm-bell.mp3");
      void alarm.play().catch(() => {});
    } catch {
      // Audio may be unavailable in the browser preview.
    }
  }, [
    ready,
    secondsRemaining,
    mode,
    tasks,
    currentTaskId,
    finishPomodoro,
    finishBreak,
    updateTask,
    updateCurrentTask,
    addTimeLine,
    startedAt,
    pomodoro,
    secsCompletedAtPause,
  ]);

  if (!ready) return <Loader />;
  return <Outlet />;
}
