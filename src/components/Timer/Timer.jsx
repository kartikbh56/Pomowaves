import { useRef } from "react";
import TimerMode from "./TimerMode";
import Clock from "./Clock";
import CurrentTask from "./CurrentTask";

export default function Timer() {
  const firstClick = useRef(false);

  return <div className="focus-timer-layout">
    <div className="focus-timer-modes"><TimerMode firstClick={firstClick} /></div>
    <div className="focus-timer-clock"><Clock firstClick={firstClick} /></div>
    <div className="focus-timer-current"><CurrentTask /></div>
  </div>;
}
