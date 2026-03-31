import { Link } from "react-router";
import { Zap } from "lucide-react";

export function QuickNav() {
  const journeyFlow = [
    { name: "1. Extension Login", path: "/extension/login" },
    { name: "2. Identity Check", path: "/extension/identity" },
    { name: "3. Active Tracking", path: "/extension/tracking" },
    { name: "4. Agent Dashboard", path: "/agent" },
    { name: "5. Supervisor View", path: "/supervisor" },
    { name: "6. Admin Console", path: "/admin" },
  ];

  const otherScreens = [
    { category: "Other Dashboards", items: [
      { name: "Overview Dashboard", path: "/dashboard" },
      { name: "Agent Drilldown", path: "/agent/2847" },
      { name: "Workforce Dashboard", path: "/workforce" },
      { name: "Prediction Tool", path: "/prediction" },
      { name: "Insights Chatbot", path: "/insights" },
    ]},
    { category: "Admin Tools", items: [
      { name: "URL Rules", path: "/admin/urls" },
      { name: "Meeting Validation", path: "/admin/meetings" },
    ]},
  ];

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <div className="bg-card rounded-xl shadow-2xl border border-[#494949]/20 p-4 max-h-[80vh] overflow-y-auto w-72">
        <h3 className="font-bold text-[#161916] mb-4 flex items-center gap-2">
          <Zap size={18} className="text-[#FD4E59]" />
          Screen Navigator
        </h3>
        
        <div className="space-y-4">
          {/* Journey Flow Section */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="h-px flex-1 bg-gradient-to-r from-[#FD4E59] to-[#FFAB28]"></div>
              <h4 className="text-xs font-semibold text-[#FD4E59]">📍 USER JOURNEY</h4>
              <div className="h-px flex-1 bg-gradient-to-r from-[#FFAB28] to-[#FD4E59]"></div>
            </div>
            <div className="space-y-1 bg-gradient-to-br from-[#FFF0DC] to-[#FDF8F4] p-3 rounded-lg">
              {journeyFlow.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="block px-3 py-2 text-sm font-medium text-[#161916] hover:bg-white hover:shadow-sm rounded-lg transition-all"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Other Screens */}
          {otherScreens.map((section) => (
            <div key={section.category}>
              <h4 className="text-xs font-semibold text-[#6D7069] mb-2">{section.category}</h4>
              <div className="space-y-1">
                {section.items.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className="block px-3 py-2 text-sm text-[#161916] hover:bg-[#FFF0DC] rounded-lg transition-colors"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}