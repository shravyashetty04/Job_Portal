import { Outlet, NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Code2,
  ClipboardList,
  BookOpen,
  User,
  History,
  ShieldCheck,
} from "lucide-react";

const navItems = [
  { to: "/readiness/dashboard", end: true, label: "Dashboard", icon: LayoutDashboard },
  { to: "/readiness/dashboard/practice", end: false, label: "Practice", icon: Code2 },
  { to: "/readiness/dashboard/assessments", end: false, label: "Assessments", icon: ClipboardList },
  { to: "/readiness/dashboard/resources", end: false, label: "Resources", icon: BookOpen },
  { to: "/readiness/dashboard/profile", end: false, label: "Profile", icon: User },
  { to: "/readiness/history", end: false, label: "History", icon: History },
  { to: "/readiness/proof", end: false, label: "Proof", icon: ShieldCheck },
];

export default function DashboardLayout() {
  return (
    <div className="min-h-screen flex bg-background">
      <aside className="w-56 bg-card border-r border-border flex flex-col">
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map(({ to, end, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-secondary"
                }`
              }
            >
              <Icon className="w-5 h-5 shrink-0" />
              {label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-14 px-6 flex items-center justify-between bg-card border-b border-border shrink-0">
          <h1 className="text-lg font-semibold text-foreground">Placement Prep</h1>
          <div className="w-9 h-9 rounded-full bg-primary-light flex items-center justify-center text-primary font-medium">
            U
          </div>
        </header>

        <main className="flex-1 p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
