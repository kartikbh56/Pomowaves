/* eslint-disable react/prop-types */
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { BarChart3, Settings, Timer, CalendarClock, Medal, Waves } from "lucide-react";
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar";
import SettingsDialog from "../components/SettingsDialog";

export default function AppSidebar() {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const timerItems = [
    { to: "/", icon: Timer, label: "Focus timer", tooltip: "Focus timer" },
    { onClick: () => setSettingsOpen(true), icon: Settings, label: "Preferences", tooltip: "Preferences" },
  ];
  const statsItems = [
    { to: "/reports", icon: BarChart3, label: "Insights", tooltip: "Insights" },
    { to: "/timesheet", icon: CalendarClock, label: "Time log", tooltip: "Time log" },
    { to: "/leaderboard", icon: Medal, label: "Community", tooltip: "Community" },
  ];

  return (
    <>
      <Sidebar variant="inset" collapsible="icon" className="studio-sidebar">
        <SidebarHeader className="studio-brand">
          <SidebarMenu><SidebarMenuItem><SidebarMenuButton size="lg" asChild>
            <Link to="/" className="brand-link"><span className="brand-mark"><Waves aria-hidden="true" /></span><span className="brand-copy"><strong>POMOWAVES</strong><small>FOCUS STUDIO</small></span></Link>
          </SidebarMenuButton></SidebarMenuItem></SidebarMenu>
        </SidebarHeader>
        <div className="sidebar-caption">YOUR WORKSPACE</div>
        <SidebarContent className="studio-navigation">
          <SidebarSection label="FOCUS" items={timerItems} />
          <SidebarSection label="REFLECT" items={statsItems} />
        </SidebarContent>
        <SidebarFooter className="studio-sidebar-footer">
          <div className="sidebar-quote"><span>“</span><p>Clarity comes from giving one thing your full attention.</p><small>THE PRACTICE</small></div>
          <div className="sidebar-profile"><span className="profile-monogram">D</span><div><strong>Demo workspace</strong><small>Personal studio</small></div></div>
        </SidebarFooter>
      </Sidebar>
      <SettingsDialog open={settingsOpen} onOpenChange={setSettingsOpen} />
    </>
  );
}

const NavItem = ({ to, onClick, icon: Icon, label, tooltip }) => {
  const location = useLocation();
  const isActive = to && location.pathname === to;
  const content = <><Icon aria-hidden="true" /><span>{label}</span></>;
  return <SidebarMenuItem><SidebarMenuButton asChild tooltip={tooltip} isActive={isActive}>
    {to ? <Link to={to}>{content}</Link> : <button onClick={onClick} className="w-full">{content}</button>}
  </SidebarMenuButton></SidebarMenuItem>;
};

const SidebarSection = ({ label, items }) => <SidebarGroup>
  <SidebarGroupLabel>{label}</SidebarGroupLabel>
  <SidebarGroupContent><SidebarMenu>{items.map((item) => <NavItem key={item.label} {...item} />)}</SidebarMenu></SidebarGroupContent>
</SidebarGroup>;
