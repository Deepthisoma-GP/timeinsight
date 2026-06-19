import { Outlet, Link, Navigate, useLocation } from "react-router";
import {
  getPersonaConfig,
  getStoredPersona,
  isPathAllowedForPersona,
} from "../persona";
import { NavigationDropdown } from "./NavigationDropdown";
import { NotificationBell } from "./NotificationBell";
import { UserProfileDropdown } from "./UserProfileDropdown";

export function DashboardLayout() {
  const location = useLocation();
  const activePersona = getStoredPersona();

  if (!activePersona) {
    return <Navigate to="/personas" replace />;
  }

  if (!isPathAllowedForPersona(activePersona, location.pathname)) {
    return <Navigate to={getPersonaConfig(activePersona).landingPath} replace />;
  }

  const persona = getPersonaConfig(activePersona);
  const navItems = persona.navItems;

  const isActive = (path: string) => {
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-card border-r border-[#494949]/20 flex flex-col">
        <div className="p-6 border-b border-[#494949]/20">
          <h1 className="text-2xl font-bold text-[#FD4E59]">TimeInsight</h1>
          <p className="mt-1 text-sm text-[#6D7069]">Workforce Intelligence</p>
          <div className="mt-4 rounded-xl bg-[#FFF0DC] p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6D7069]">
              Active Persona
            </p>
            <p className="mt-2 text-lg font-semibold text-[#161916]">{persona.label}</p>
            <p className="mt-1 text-sm text-[#6D7069]">{persona.title}</p>
          </div>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);
            
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  active
                    ? "bg-[#FD4E59] text-white"
                    : "text-[#161916] hover:bg-[#FFF0DC]"
                }`}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-[#494949]/20">
          <p className="text-xs uppercase tracking-[0.18em] text-[#6D7069]">
            Navigate, notifications & account are in the top bar
          </p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <header className="sticky top-0 z-50 flex items-center justify-end gap-3 border-b border-[#494949]/15 bg-background/85 px-8 py-3 backdrop-blur-sm">
          <NavigationDropdown
            label="Navigate"
            align="end"
            triggerClassName="rounded-xl border border-[#494949]/15 bg-white/88 px-4 py-2.5 text-sm text-[#161916] shadow-[0_8px_24px_rgba(15,23,42,0.06)] transition hover:bg-white"
          />
          <NotificationBell
            triggerClassName="size-[42px] rounded-xl border border-[#494949]/15 bg-white/88 shadow-[0_8px_24px_rgba(15,23,42,0.06)] transition hover:bg-white"
          />
          <UserProfileDropdown
            align="end"
            triggerClassName="rounded-xl border border-[#494949]/15 bg-white/88 px-3 py-2 shadow-[0_8px_24px_rgba(15,23,42,0.06)] transition hover:bg-white"
          />
        </header>
        <Outlet />
      </main>
      </div>
    </div>
  );
}
