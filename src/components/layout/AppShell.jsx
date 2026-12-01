import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useAppState } from "../../context/AppState";
import {
  Activity, Bell, CalendarDays, ChevronDown, Command, FileBarChart2,
  Focus, Menu, Search, Settings, Sparkles, Timer, Trophy, Waves, X, Check,
} from "lucide-react";

const groups = [
  { label: "WORKSPACE", items: [{ to: "/", label: "Focus", icon: Focus }, { to: "/tasks", label: "My tasks", icon: Check }] },
  { label: "ANALYTICS", items: [{ to: "/analytics", label: "Overview", icon: Activity }, { to: "/reports", label: "Reports", icon: FileBarChart2 }, { to: "/timesheet", label: "Timesheet", icon: CalendarDays }, { to: "/leaderboard", label: "Leaderboard", icon: Trophy }] },
  { label: "PREFERENCES", items: [{ to: "/settings", label: "Settings", icon: Settings }] },
];
const pageNames = { "/": "Focus", "/tasks": "My tasks", "/analytics": "Overview", "/reports": "Reports", "/timesheet": "Timesheet", "/leaderboard": "Leaderboard", "/settings": "Settings" };

export default function AppShell() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { theme, accent } = useAppState();
  const title = pageNames[location.pathname] || "Focus";
  const today = new Intl.DateTimeFormat("en", { weekday: "short", month: "short", day: "numeric" }).format(new Date());

  useEffect(() => {
    function handleShortcut(event) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen(true);
      } else if (event.key === "Escape") {
        setSearchOpen(false);
      }
    }
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  function submitSearch(event) {
    event.preventDefault();
    const value = new FormData(event.currentTarget).get("q");
    if (value) navigate(`/tasks?q=${encodeURIComponent(value)}`);
    setSearchOpen(false);
  }

  return (
    <div className="app-layout" data-theme={theme} style={{ "--lime": accent }}>
      <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <Link className="brand-link" to="/" onClick={() => setMobileOpen(false)}>
            <span className="brand-mark"><Waves aria-hidden="true" /></span>
            <span className="brand-name">POMO<span>WAVES</span><small>Focus, intentionally.</small></span>
          </Link>
          <button type="button" className="sidebar-close icon-button" aria-label="Close navigation" onClick={() => setMobileOpen(false)}><X /></button>
        </div>
        <nav className="side-nav" aria-label="Main navigation">
          {groups.map((group) => <section className="nav-group" key={group.label}>
            <p className="nav-label">{group.label}</p>
            {group.items.map(({ to, label, icon: Icon }) => <NavLink key={to} end={to === "/"} to={to} className={({ isActive }) => `nav-link${isActive ? " active" : ""}`} onClick={() => setMobileOpen(false)}>
              <Icon aria-hidden="true" /><span>{label}</span>{to === "/" && <span className="nav-live" aria-label="Current workspace" />}
            </NavLink>)}
          </section>)}
        </nav>
        <div className="sidebar-bottom">
          <div className="sidebar-note"><Sparkles aria-hidden="true" /><p>Small steps make<br />a thoughtful day.</p></div>
          <button className="profile-button" type="button" onClick={() => navigate("/settings")}>
            <span className="avatar avatar-lime">KS</span><span className="profile-copy"><strong>Kartik Sharma</strong><small>Personal plan</small></span><ChevronDown aria-hidden="true" />
          </button>
        </div>
      </aside>
      {mobileOpen && <button className="mobile-scrim" aria-label="Close navigation" onClick={() => setMobileOpen(false)} />}
      <div className="app-main">
        <header className="topbar">
          <button type="button" className="icon-button mobile-menu" aria-label="Open navigation" onClick={() => setMobileOpen(true)}><Menu /></button>
          <div className="breadcrumb"><span>Workspace</span><span className="breadcrumb-slash">/</span><strong>{title}</strong></div>
          <div className="topbar-tools">
            {searchOpen ? <form className="search-form" onSubmit={submitSearch}><Search aria-hidden="true" /><input autoFocus name="q" placeholder="Search tasks…" aria-label="Search tasks" onKeyDown={(event) => { if (event.key === "Enter" && (event.nativeEvent.isComposing || event.keyCode === 229)) event.preventDefault(); }} /><button className="icon-button" type="button" aria-label="Close search" onClick={() => setSearchOpen(false)}><X /></button></form> : <button type="button" className="search-trigger" onClick={() => setSearchOpen(true)}><Search aria-hidden="true" /><span>Search</span><kbd><Command /> K</kbd></button>}
            <button className="icon-button notification-button" type="button" aria-label="Notifications" onClick={() => toast("You’re all caught up", { description: "Your focus space is quiet for now." })}><Bell aria-hidden="true" /><i /></button>
            <span className="topbar-divider" />
            <span className="topbar-date"><Timer aria-hidden="true" />{today}</span>
            <button className="avatar avatar-navy topbar-avatar" type="button" aria-label="Kartik Sharma profile" onClick={() => navigate("/settings")}>KS</button>
          </div>
        </header>
        <main className="page-content"><Outlet /></main>
        <nav className="mobile-bottom-nav" aria-label="Mobile navigation">
          {[groups[0].items[0], groups[0].items[1], groups[1].items[0], groups[1].items[2]].map(({ to, label, icon: Icon }) => <NavLink key={to} end={to === "/"} to={to} aria-label={label} className={({ isActive }) => `mobile-nav-link${isActive ? " active" : ""}`}><Icon aria-hidden="true" /><span>{label === "My tasks" ? "Tasks" : label}</span></NavLink>)}
        </nav>
      </div>
    </div>
  );
}
