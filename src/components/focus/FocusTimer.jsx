/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import { Pause, Play, RotateCcw, SkipForward } from "lucide-react";
import { toast } from "sonner";
import { useAppState } from "../../context/AppState";

const modes = [{ id: "focus", label: "Focus", minutes: 25 }, { id: "short", label: "Short break", minutes: 5 }, { id: "long", label: "Long break", minutes: 15 }];
const initialSeconds = 24 * 60 + 32;

export default function FocusTimer({ task }) {
  const [mode, setMode] = useState("focus");
  const [seconds, setSeconds] = useState(initialSeconds);
  const [running, setRunning] = useState(false);
  const { setTasks } = useAppState();
  const selected = modes.find((item) => item.id === mode);
  const total = selected.minutes * 60;
  const progress = Math.max(0, Math.min(1, seconds / total));
  const circumference = 2 * Math.PI * 116;

  useEffect(() => {
    if (!running) return undefined;
    const interval = window.setInterval(() => setSeconds((current) => {
      if (current <= 1) {
        window.clearInterval(interval);
        setRunning(false);
        if (mode === "focus" && task?.id) {
          setTasks((items) => items.map((item) => item.id === task.id ? { ...item, done: Math.min(item.estimate, item.done + 1) } : item));
        }
        toast(mode === "focus" ? "Focus session complete" : "Break complete", { description: "Take a moment, then settle into what’s next." });
        return 0;
      }
      return current - 1;
    }), 1000);
    return () => window.clearInterval(interval);
  }, [running, mode, setTasks, task?.id]);

  function changeMode(nextMode) {
    const next = modes.find((item) => item.id === nextMode);
    setMode(nextMode);
    setSeconds(next.minutes * 60);
    setRunning(false);
  }
  function reset() { setRunning(false); setSeconds(selected.minutes * 60); }
  function skip() { changeMode(mode === "focus" ? "short" : "focus"); }

  return <section className="focus-timer-card" aria-label="Focus timer">
    <div className="timer-card-top"><span className="micro-label"><span className={`status-dot ${running ? "is-running" : ""}`} />{mode === "focus" ? "FOCUS SESSION" : `${selected.label.toUpperCase()} SESSION`}</span><span className="session-count">SESSION <b>03</b> / 04</span></div>
    <div className="timer-modes" role="group" aria-label="Timer mode">
      {modes.map((item) => <button key={item.id} type="button" className={mode === item.id ? "selected" : ""} onClick={() => changeMode(item.id)} aria-pressed={mode === item.id}>{item.label}</button>)}
    </div>
    <div className="timer-display">
      <svg className="timer-ring" viewBox="0 0 260 260" aria-hidden="true"><circle className="timer-ring-track" cx="130" cy="130" r="116" /><circle className="timer-ring-progress" cx="130" cy="130" r="116" strokeDasharray={circumference} strokeDashoffset={circumference * (1 - progress)} /></svg>
      <div className="timer-center"><span className="timer-mode-label">{selected.label.toUpperCase()}</span><strong aria-live="polite">{String(Math.floor(seconds / 60)).padStart(2, "0")}:{String(seconds % 60).padStart(2, "0")}</strong><span className="timer-status">{running ? "You’re in the zone" : "Ready when you are"}</span></div>
    </div>
    <div className="timer-task"><span className="micro-label">CURRENTLY WORKING ON</span><strong>{task?.title || "Choose a task to begin"}</strong><span>{task?.project || "Your focus, your pace"}</span></div>
    <div className="timer-controls"><button type="button" className="timer-play" onClick={() => setRunning(!running)}><span>{running ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}</span>{running ? "Pause session" : "Start focusing"}</button><button type="button" className="timer-secondary" aria-label="Reset timer" onClick={reset}><RotateCcw /></button><button type="button" className="timer-secondary" aria-label="Skip session" onClick={skip}><SkipForward /></button></div>
    <div className="timer-bottom"><span>ENDS IN <b>{Math.ceil(seconds / 60)} MIN</b></span><span className="timer-quote">One thing at a time.</span></div>
  </section>;
}
