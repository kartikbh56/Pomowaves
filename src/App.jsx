import {
  AlarmClock,
  ArrowDownRight,
  ArrowUpRight,
  AudioLines,
  Bell,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  CloudMoon,
  Coffee,
  Headphones,
  MoreHorizontal,
  Pause,
  Plus,
  Repeat2,
  Settings2,
  SkipForward,
  Sparkles,
  Volume2,
  Waves,
} from "lucide-react";
import "./focus-studio.css";

const sessions = [
  { title: "Read chapter 04", detail: "Deep work · 25 min", done: true },
  { title: "Outline project brief", detail: "Writing · 50 min", active: true },
  { title: "Review visual references", detail: "Research · 25 min" },
];

const moods = [
  { name: "Rain on glass", note: "Soft rain · 64%", icon: CloudMoon, active: true },
  { name: "Vinyl warmth", note: "Lo-fi beats · 38%", icon: AudioLines },
  { name: "Night garden", note: "Crickets · 22%", icon: Waves },
];

function Brand() {
  return (
    <a className="brand" href="#home" aria-label="Pomowaves home">
      <span className="brand-mark"><Waves size={19} strokeWidth={2.3} /></span>
      <span>pomo<span className="brand-light">waves</span></span>
    </a>
  );
}

function Sidebar() {
  return (
    <aside className="sidebar">
      <Brand />
      <div className="sidebar-label">YOUR SPACE</div>
      <nav className="side-nav" aria-label="Main navigation">
        <a href="#focus" className="side-link selected"><AlarmClock /><span>Focus room</span><span className="live-dot" /></a>
        <a href="#sessions" className="side-link"><Check /><span>My sessions</span><span className="nav-count">8</span></a>
        <a href="#insights" className="side-link"><ArrowUpRight /><span>Insights</span></a>
      </nav>
      <div className="side-bottom">
        <div className="weekly-card">
          <div className="weekly-top"><span>THIS WEEK</span><ArrowUpRight size={14} /></div>
          <div className="weekly-value">12<span>h</span> 40<span>m</span></div>
          <div className="week-bars" aria-label="Weekly focus activity">
            {[32, 60, 42, 82, 52, 74, 35].map((height, i) => <span key={i} className={i === 3 ? "bar today" : "bar"} style={{ height: `${height}%` }} />)}
          </div>
          <div className="week-days"><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span></div>
        </div>
        <button className="profile-row" type="button" aria-label="Your profile">
          <span className="avatar">J</span><span className="profile-name">Jordan Lee<small>Free spirit plan</small></span><MoreHorizontal size={17} />
        </button>
      </div>
    </aside>
  );
}

function Topbar() {
  return (
    <header className="topbar">
      <div className="breadcrumb"><span>YOUR SPACE</span><ChevronRight size={13} /><strong>Focus room</strong></div>
      <div className="topbar-actions"><span className="date-pill">MONDAY, OCT 21</span><button type="button" className="icon-button" aria-label="Notifications"><Bell size={17} /><i /></button><button type="button" className="icon-button settings-button" aria-label="Settings"><Settings2 size={17} /></button></div>
    </header>
  );
}

function LandscapeTimer() {
  return (
    <section className="landscape-card" id="focus" aria-label="Focus timer">
      <div className="scene-image" />
      <div className="scene-shade" />
      <div className="scene-grain" />
      <div className="scene-topline"><div className="scene-location"><span className="location-pin" />KYOTO, JAPAN <span className="scene-separator">/</span> 9:41 PM</div><button className="scene-menu" type="button" aria-label="Scene settings"><MoreHorizontal size={19} /></button></div>
      <div className="scene-content">
        <div className="focus-kicker"><span className="focus-pulse" /> DEEP FOCUS <span className="kicker-dot">·</span> SESSION 04</div>
        <div className="timer-readout">24<span>:</span>38</div>
        <div className="focus-task">Outline project brief</div>
        <div className="task-subtitle">One thought at a time. You&apos;re doing great.</div>
        <div className="timer-controls"><button className="skip-button" type="button" aria-label="Previous session"><ChevronLeft size={18} /></button><button className="play-button" type="button" aria-label="Pause timer"><Pause size={18} fill="currentColor" /> <span>Pause session</span></button><button className="skip-button" type="button" aria-label="Skip session"><SkipForward size={17} /></button></div>
      </div>
      <div className="scene-bottom"><div className="session-progress"><div className="progress-label"><span>SESSION PROGRESS</span><span>01:22 / 25:00</span></div><div className="progress-track"><span /></div></div><div className="scene-weather"><CloudMoon size={16} /><span>18°</span><span className="weather-separator">·</span><span>Light rain</span></div></div>
      <div className="scene-pagination"><span className="pagination-active" /><span /><span /><span /></div>
    </section>
  );
}

function SessionPanel() {
  return (
    <section className="panel session-panel" id="sessions">
      <div className="panel-heading"><div><div className="eyebrow">STAY IN THE FLOW</div><h2>Your session</h2></div><button type="button" className="soft-icon" aria-label="More session options"><MoreHorizontal size={18} /></button></div>
      <div className="session-list">{sessions.map((session, i) => <div className={`session-row${session.active ? " session-current" : ""}`} key={session.title}><span className={`session-number${session.done ? " is-done" : ""}`}>{session.done ? <Check size={13} /> : `0${i + 1}`}</span><span className="session-copy"><span className="session-title">{session.title}</span><span className="session-detail">{session.detail}</span></span><span className="session-trailing">{session.active ? <span className="now-tag">NOW</span> : session.done ? <span className="done-time">24m</span> : <span className="upcoming-time">—</span>}</span></div>)}</div>
      <button type="button" className="add-session"><Plus size={15} /><span>Add a session</span><span className="add-hint">⌘ K</span></button>
      <div className="session-divider" />
      <div className="next-break"><span className="break-icon"><Coffee size={15} /></span><span className="break-copy"><strong>Next up: short break</strong><small>A little breathing room after this one</small></span><span className="break-duration">5 min</span></div>
    </section>
  );
}

function SoundPanel() {
  return (
    <section className="panel sound-panel">
      <div className="sound-heading"><div className="sound-title"><span className="sound-icon"><Headphones size={15} /></span><div><h2>Soundscape</h2><span>SET THE MOOD</span></div></div><button type="button" className="soft-icon" aria-label="Sound settings"><Volume2 size={17} /></button></div>
      <div className="sound-options">{moods.map(({ name, note, icon: Icon, active }) => <button type="button" className={`sound-option${active ? " sound-active" : ""}`} key={name}><span className="mood-icon"><Icon size={17} /></span><span className="mood-copy"><strong>{name}</strong><small>{note}</small></span>{active && <span className="equalizer"><i /><i /><i /><i /></span>}</button>)}</div>
      <div className="volume-row"><Volume2 size={15} /><div className="volume-track"><span /></div><span className="volume-value">64%</span></div>
    </section>
  );
}

function StatsStrip() {
  return (
    <section className="stats-strip" id="insights" aria-label="Today's focus stats">
      <div className="stat-item"><span className="stat-icon stat-lavender"><Sparkles size={15} /></span><div><span className="stat-label">TODAY&apos;S FOCUS</span><strong>2h 15m <small><ArrowUpRight size={12} /> 18%</small></strong></div></div>
      <span className="stat-divider" />
      <div className="stat-item"><span className="stat-icon stat-peach"><Repeat2 size={15} /></span><div><span className="stat-label">POMODOROS</span><strong>4 <small className="muted-small">of 8 goal</small></strong></div></div>
      <span className="stat-divider" />
      <div className="stat-item"><span className="stat-icon stat-blue"><CloudMoon size={15} /></span><div><span className="stat-label">CURRENT STREAK</span><strong>6 days <small className="muted-small">Keep it up</small></strong></div></div>
    </section>
  );
}

function WelcomeHeader() {
  return <div className="welcome-header"><div><div className="welcome-eyebrow"><span /> YOUR LITTLE CORNER OF CALM</div><h1>Find your <em>flow.</em></h1><p>A quieter mind starts with a single focused moment.</p></div><button className="scene-picker" type="button"><span className="scene-picker-art"><span /></span><span className="scene-picker-copy"><small>YOUR SCENE</small><strong>Kyoto at dusk</strong></span><ChevronDown size={15} /></button></div>;
}

export default function App() {
  return (
    <main className="studio-shell" id="home">
      <Sidebar />
      <div className="studio-main"><Topbar /><div className="studio-content"><WelcomeHeader /><div className="studio-grid"><div className="main-column"><LandscapeTimer /><StatsStrip /></div><div className="right-column"><SessionPanel /><SoundPanel /><div className="gentle-note"><Sparkles size={14} /><span>Slow progress is still progress.</span><ArrowDownRight size={14} /></div></div></div><footer className="studio-footer"><span>MADE FOR THE MOMENT YOU&apos;RE IN</span><span><CircleHelp size={13} /> Need a breather? Take one.</span></footer></div></div>
    </main>
  );
}
