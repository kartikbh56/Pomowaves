import {
  BrowserRouter as Router,
  Routes,
  Route,
  Outlet,
} from "react-router-dom";

import {
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar";

import Home from "./pages/Home.jsx";

import Leaderboard from "./pages/Leaderboard.jsx";
import Reports from "./pages/Reports.jsx";
import Auth from "./pages/Auth";
import ProtectedRoute from "./pages/protectedRoute.jsx";

import AppSidebar from "./components/app-sidebar.jsx";

import { Toaster } from "@/components/ui/sonner";
import TimeSheet from "./pages/Timesheet.jsx";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

export default function App() {
  const queryClient = new QueryClient();

  return (
    <>
      <Router>
        <QueryClientProvider client={queryClient}>
          <Routes>
            <Route path="/auth" element={<Auth />} />
            <Route path="/auth/callback" element={<Auth />} />
            {/* Protected Routes */}
            <Route element={<ProtectedRoute />}>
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
      <Toaster
        richColors
        toastOptions={{
          classNames: {
            toast: "text-center font-varela text-base",
            title: "text-center font-varela",
            description: "text-center font-varela",
          },
        }}
      />
    </>
  );
}

function AppLayout() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <AppHeader />
        <Outlet />
      </SidebarInset>
    </SidebarProvider>
  );
}

function AppHeader() {
  return (
    <header className="flex h-14 shrink-0 items-center gap-3 border-b border-border/70 bg-background/80 px-4 backdrop-blur-xl lg:hidden">
      <SidebarTrigger className="-ml-1 rounded-xl" />
      <div className="flex items-center gap-2.5">
        <div className="flex size-7 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg shadow-primary/20">
          <span className="font-display text-sm font-extrabold">P</span>
        </div>
        <span className="font-display text-sm font-bold tracking-tight">PomoWaves</span>
      </div>
    </header>
  );
}
