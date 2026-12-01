/* eslint-disable react/prop-types, react-refresh/only-export-components */
import { createContext, useContext, useMemo, useState } from "react";
import { initialTasks } from "../data/sampleData";

const AppStateContext = createContext(null);

export function AppStateProvider({ children }) {
  const [tasks, setTasks] = useState(initialTasks);
  const [activeTaskId, setActiveTaskId] = useState(initialTasks[0].id);
  const [theme, setTheme] = useState("light");
  const [accent, setAccent] = useState("#d9f36a");
  const value = useMemo(() => ({ tasks, setTasks, activeTaskId, setActiveTaskId, theme, setTheme, accent, setAccent }), [tasks, activeTaskId, theme, accent]);
  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState() {
  const context = useContext(AppStateContext);
  if (!context) throw new Error("useAppState must be used within AppStateProvider");
  return context;
}
