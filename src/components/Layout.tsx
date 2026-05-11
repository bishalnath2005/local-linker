import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useVehicle } from "@/contexts/VehicleContext";
import {
  LayoutDashboard, Car, Navigation, Zap, BarChart3, Settings, Shield, LogOut, Battery,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const navItems = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/navigate", label: "Navigate", icon: Navigation },
  { to: "/vehicles", label: "Vehicles", icon: Car },
  { to: "/stations", label: "Charging", icon: Zap },
  { to: "/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/admin", label: "Admin", icon: Shield },
  { to: "/settings", label: "Settings", icon: Settings },
];

export default function Layout() {
  const { user, signOut } = useAuth();
  const { battery, vehicle } = useVehicle();
  const nav = useNavigate();

  return (
    <div className="min-h-screen flex bg-background">
      {/* Sidebar */}
      <aside className="hidden md:flex w-64 flex-col bg-sidebar text-sidebar-foreground border-r border-sidebar-border">
        <div className="px-6 py-6 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-electric grid place-items-center glow-primary">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="font-display text-lg font-bold leading-none text-white">EV SmartRoute</div>
            <div className="text-[11px] uppercase tracking-widest text-sidebar-foreground/60 mt-1">v1.0</div>
          </div>
        </div>

        <nav className="flex-1 px-3 space-y-1">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-sidebar-accent text-sidebar-accent-foreground border-l-2 border-sidebar-primary"
                    : "text-sidebar-foreground/80 hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground"
                }`
              }
            >
              <Icon className="w-4 h-4" />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="m-3 p-4 rounded-xl bg-sidebar-accent border border-sidebar-border">
          <div className="flex items-center justify-between text-xs text-sidebar-foreground/70">
            <span>Battery</span>
            <span className="font-mono text-accent">{battery}%</span>
          </div>
          <div className="mt-2 h-2 rounded-full bg-sidebar-border overflow-hidden">
            <div
              className="h-full bg-gradient-charge transition-all"
              style={{ width: `${battery}%` }}
            />
          </div>
          <div className="mt-3 text-xs text-sidebar-foreground/60 truncate">
            {vehicle.brand} {vehicle.name}
          </div>
        </div>

        <div className="px-3 pb-4">
          <Button
            variant="ghost"
            className="w-full justify-start text-sidebar-foreground/80 hover:text-white hover:bg-sidebar-accent"
            onClick={async () => { await signOut(); nav("/auth"); }}
          >
            <LogOut className="w-4 h-4 mr-2" /> Sign out
          </Button>
        </div>
      </aside>

      {/* Mobile top bar */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="md:hidden sticky top-0 z-40 glass-dark text-white px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-electric grid place-items-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="font-display font-bold">EV SmartRoute</span>
          </div>
          <div className="flex items-center gap-2 text-xs font-mono">
            <Battery className="w-4 h-4 text-accent" />
            {battery}%
          </div>
        </header>

        <main className="flex-1 min-w-0">
          <Outlet />
        </main>

        {/* Mobile tab bar */}
        <nav className="md:hidden sticky bottom-0 z-40 glass-dark text-white border-t border-white/10 grid grid-cols-5">
          {navItems.slice(0, 5).map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center gap-1 py-2 text-[11px] ${
                  isActive ? "text-primary-glow" : "text-white/70"
                }`
              }
            >
              <Icon className="w-5 h-5" />
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </div>
  );
}
