import { Outlet, Link, useLocation } from "react-router";
import { 
  LayoutDashboard, 
  Activity, 
  Users, 
  Brain, 
  Settings, 
  Search, 
  Bell, 
  User,
  ChevronDown
} from "lucide-react";
import { QuickNav } from "./QuickNav";
import { JourneyProgress } from "./JourneyProgress";

export function DashboardLayout() {
  const location = useLocation();

  const navItems = [
    { path: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { path: "/agent", label: "Productivity", icon: Activity },
    { path: "/supervisor", label: "Workforce", icon: Users },
    { path: "/insights", label: "Insights", icon: Brain },
    { path: "/admin", label: "Admin", icon: Settings },
  ];

  const isActive = (path: string) => {
    if (path === "/dashboard") return location.pathname === "/dashboard";
    return location.pathname.startsWith(path);
  };

  // Show journey progress on key pages
  const showJourneyProgress = ["/agent", "/supervisor", "/admin"].includes(location.pathname);

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className="w-64 bg-card border-r border-[#494949]/20 flex flex-col">
        <div className="p-6 border-b border-[#494949]/20">
          <h1 className="text-2xl font-bold text-[#FD4E59]">TimeInsight</h1>
          <p className="text-sm text-[#6D7069] mt-1">Workforce Intelligence</p>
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
          <div className="text-xs text-[#6D7069]">
            <p>© 2026 TimeInsight</p>
            <p>v2.4.1</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {showJourneyProgress && <JourneyProgress />}
        
        {/* Header */}
        <header className="h-16 bg-white border-b border-[#494949]/20 flex items-center justify-between px-6">
          <div className="flex-1 max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6D7069]" size={18} />
              <input
                type="text"
                placeholder="Search..."
                className="w-full pl-10 pr-4 py-2 bg-[#FDF8F4] rounded-lg border border-[#494949]/20 focus:outline-none focus:ring-2 focus:ring-[#FD4E59]"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="relative p-2 hover:bg-[#FDF8F4] rounded-lg transition-colors">
              <Bell size={20} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-[#FD4E59] rounded-full"></span>
            </button>

            <div className="flex items-center gap-3 pl-4 border-l border-[#494949]/20">
              <div className="w-8 h-8 bg-[#FD4E59] rounded-full flex items-center justify-center text-white">
                <User size={18} />
              </div>
              <div className="text-sm">
                <p className="font-medium">Sarah Chen</p>
                <p className="text-[#6D7069] text-xs">Admin</p>
              </div>
              <ChevronDown size={16} className="text-[#6D7069]" />
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto">
          <Outlet />
        </main>
      </div>

      <QuickNav />
    </div>
  );
}