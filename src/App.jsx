import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Outlet, Navigate, Link, useLocation } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Settings, Waves } from "lucide-react";
import Home from "./pages/Home.jsx";
import Leaderboard from "./pages/Leaderboard.jsx";
import Reports from "./pages/Reports.jsx";
import AppBootstrap from "./components/AppBootstrap.jsx";
import SettingsDialog from "./components/SettingsDialog.jsx";
import { Toaster } from "@/components/ui/sonner";
import { Button } from "@/components/ui/button";
import TimeSheet from "./pages/Timesheet.jsx";

const queryClient = new QueryClient();

export default function App() {
  return <>
    <Router>
      <QueryClientProvider client={queryClient}>
        <Routes>
          <Route path="/auth/*" element={<Navigate to="/" replace />} />
          <Route element={<AppBootstrap />}>
            <Route element={<AppLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/reports" element={<Reports />} />
              <Route path="/timesheet" element={<TimeSheet />} />
              <Route path="/leaderboard" element={<Leaderboard />} />
            </Route>
          </Route>
        </Routes>
      </QueryClientProvider>
    </Router>
    <Toaster richColors toastOptions={{ classNames: { toast: "text-center font-varela text-base", title: "text-center font-varela", description: "text-center font-varela" } }} />
  </>;
}

function AppLayout() {
  return <div className="app-frame"><AppHeader /><Outlet /></div>;
}

function AppHeader() {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const location = useLocation();
  const navItems = [
    { to: "/", label: "Focus" },
    { to: "/reports", label: "Insights" },
    { to: "/timesheet", label: "Time log" },
    { to: "/leaderboard", label: "Community" },
  ];
  return <>
    <header className="topbar">
      <Link to="/" className="topbar-brand" aria-label="PomoWaves home"><span className="topbar-mark"><Waves aria-hidden="true" /></span><span>POMO<span>WAVES</span></span></Link>
      <nav className="topbar-nav" aria-label="Main navigation">{navItems.map(({ to, label }) => <Link key={to} to={to} aria-current={location.pathname === to ? "page" : undefined} className={location.pathname === to ? "topbar-link is-active" : "topbar-link"}>{label}</Link>)}</nav>
      <div className="topbar-actions"><span className="topbar-status"><i /> Workspace ready</span><Button variant="outline" size="icon" className="topbar-settings" aria-label="Open preferences" onClick={() => setSettingsOpen(true)}><Settings aria-hidden="true" /></Button></div>
    </header>
    <SettingsDialog open={settingsOpen} onOpenChange={setSettingsOpen} />
  </>;
}
