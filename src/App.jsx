import { Suspense, lazy } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Toaster } from "sonner";
import AppShell from "./components/layout/AppShell";
import { AppStateProvider } from "./context/AppState";
const Home = lazy(() => import("./pages/Home.jsx"));
const MyTasks = lazy(() => import("./pages/MyTasks.jsx"));
const Analytics = lazy(() => import("./pages/Analytics.jsx"));
const Reports = lazy(() => import("./pages/Reports.jsx"));
const Timesheet = lazy(() => import("./pages/Timesheet.jsx"));
const Leaderboard = lazy(() => import("./pages/Leaderboard.jsx"));
const SettingsPage = lazy(() => import("./pages/Settings.jsx"));

export default function App() {
  return (
    <AppStateProvider>
      <BrowserRouter>
        <Suspense fallback={<div className="route-loading" role="status">Opening your workspace…</div>}>
        <Routes>
          <Route element={<AppShell />}>
            <Route path="/" element={<Home />} />
            <Route path="/tasks" element={<MyTasks />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/timesheet" element={<Timesheet />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        </Suspense>
        <Toaster position="top-right" richColors />
      </BrowserRouter>
    </AppStateProvider>
  );
}
