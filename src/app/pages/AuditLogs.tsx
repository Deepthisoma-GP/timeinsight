import { useMemo, useState } from "react";
import { Link } from "react-router";
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Download,
  Search,
  ShieldCheck,
  User as UserIcon,
} from "lucide-react";
import { KPICard } from "../components/KPICard";
import { ChartCard } from "../components/ChartCard";

type Severity = "info" | "warning" | "critical";
type LogCategory = "Authentication" | "Configuration" | "Data Access" | "User Management" | "System";

interface AuditLog {
  id: string;
  timestamp: string;
  actor: string;
  role: string;
  action: string;
  category: LogCategory;
  target: string;
  ip: string;
  severity: Severity;
}

const auditLogs: AuditLog[] = [
  { id: "LOG-10482", timestamp: "2026-06-19 09:42:18", actor: "Priya Sharma", role: "Admin", action: "Updated URL classification rule", category: "Configuration", target: "facebook.com → Unproductive", ip: "10.4.21.7", severity: "warning" },
  { id: "LOG-10481", timestamp: "2026-06-19 09:31:05", actor: "Jennifer Walsh", role: "Supervisor", action: "Exported team productivity report", category: "Data Access", target: "Ad Operations · May 2026", ip: "10.4.18.32", severity: "info" },
  { id: "LOG-10480", timestamp: "2026-06-19 09:15:47", actor: "System", role: "System", action: "Failed login attempt (3x)", category: "Authentication", target: "alex.kumar@timeinsight.com", ip: "203.0.113.55", severity: "critical" },
  { id: "LOG-10479", timestamp: "2026-06-19 08:58:12", actor: "Priya Sharma", role: "Admin", action: "Added new employee", category: "User Management", target: "EMP-3081 · Nina Patel", ip: "10.4.21.7", severity: "info" },
  { id: "LOG-10478", timestamp: "2026-06-19 08:44:33", actor: "Robert Chen", role: "Supervisor", action: "Approved meeting validation", category: "Data Access", target: "Standup · Customer Service", ip: "10.4.19.11", severity: "info" },
  { id: "LOG-10477", timestamp: "2026-06-19 08:30:09", actor: "Priya Sharma", role: "Admin", action: "Changed productivity threshold", category: "Configuration", target: "Alert threshold 70% → 65%", ip: "10.4.21.7", severity: "warning" },
  { id: "LOG-10476", timestamp: "2026-06-19 08:12:51", actor: "Michael Rodriguez", role: "Agent", action: "Signed in", category: "Authentication", target: "Chrome Extension · Windows", ip: "10.4.22.84", severity: "info" },
  { id: "LOG-10475", timestamp: "2026-06-19 07:59:40", actor: "Priya Sharma", role: "Admin", action: "Deleted employee record", category: "User Management", target: "EMP-2710 · Contractor offboarded", ip: "10.4.21.7", severity: "critical" },
  { id: "LOG-10474", timestamp: "2026-06-18 18:22:17", actor: "System", role: "System", action: "Nightly data sync completed", category: "System", target: "373 employees · 0 errors", ip: "internal", severity: "info" },
  { id: "LOG-10473", timestamp: "2026-06-18 17:05:02", actor: "Maria Santos", role: "Supervisor", action: "Bulk imported employees (CSV)", category: "User Management", target: "12 records · Sales", ip: "10.4.20.6", severity: "warning" },
];

const categories: (LogCategory | "All")[] = [
  "All",
  "Authentication",
  "Configuration",
  "Data Access",
  "User Management",
  "System",
];

const severityStyles: Record<Severity, { label: string; className: string; Icon: typeof CheckCircle2 }> = {
  info: { label: "Info", className: "bg-[#FFF0DC] text-[#6D7069]", Icon: CheckCircle2 },
  warning: { label: "Warning", className: "bg-[#FFAB28]/20 text-[#9A6A00]", Icon: AlertTriangle },
  critical: { label: "Critical", className: "bg-[#FD4E59]/15 text-[#FD4E59]", Icon: AlertTriangle },
};

export function AuditLogs() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<(typeof categories)[number]>("All");

  const filteredLogs = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return auditLogs.filter((log) => {
      const matchesCategory = activeCategory === "All" || log.category === activeCategory;
      const matchesQuery =
        normalized === "" ||
        [log.actor, log.action, log.target, log.id, log.ip]
          .join(" ")
          .toLowerCase()
          .includes(normalized);
      return matchesCategory && matchesQuery;
    });
  }, [query, activeCategory]);

  const criticalCount = auditLogs.filter((log) => log.severity === "critical").length;

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 text-sm text-[#6D7069]">
            <Link to="/admin" className="hover:text-[#FD4E59] transition-colors">
              Admin Console
            </Link>
            <span>/</span>
            <span className="text-[#161916]">Audit Logs</span>
          </div>
          <h1 className="text-3xl font-bold text-[#161916] mt-1">Audit Logs</h1>
          <p className="text-[#6D7069] mt-1">
            Immutable record of every administrative and security-relevant action.
          </p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-[#FD4E59] text-white rounded-lg hover:bg-[#FD4E59]/90 transition-colors">
          <Download size={16} />
          <span className="text-sm">Export Logs</span>
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard title="Events (24h)" value="1,284" change="+8% vs yesterday" changeType="positive" icon={Activity} color="#FD4E59" />
        <KPICard title="Critical Events" value={String(criticalCount)} change="Review required" changeType="negative" icon={AlertTriangle} color="#FFAB28" />
        <KPICard title="Active Admins" value="4" change="2 online now" changeType="positive" icon={ShieldCheck} color="#6D7069" />
        <KPICard title="Unique Actors" value="38" change="across all roles" changeType="positive" icon={UserIcon} color="#FD4E59" />
      </div>

      <ChartCard
        title="Activity Timeline"
        subtitle="Search and filter the full audit trail"
        action={
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6D7069]" />
            <input
              type="text"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search actor, action, IP…"
              className="w-64 rounded-lg border border-[#494949]/20 bg-[#FDF8F4] py-2 pl-9 pr-3 text-sm text-[#161916] outline-none focus:border-[#FD4E59]/50"
            />
          </div>
        }
      >
        {/* Category filters */}
        <div className="mb-4 flex flex-wrap gap-2">
          {categories.map((category) => {
            const active = category === activeCategory;
            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "bg-[#FD4E59] text-white"
                    : "bg-[#FDF8F4] text-[#6D7069] border border-[#494949]/20 hover:bg-[#FFF0DC]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#494949]/20">
                <th className="text-left py-3 px-4 text-sm text-[#6D7069]">Timestamp</th>
                <th className="text-left py-3 px-4 text-sm text-[#6D7069]">Actor</th>
                <th className="text-left py-3 px-4 text-sm text-[#6D7069]">Action</th>
                <th className="text-left py-3 px-4 text-sm text-[#6D7069]">Category</th>
                <th className="text-left py-3 px-4 text-sm text-[#6D7069]">Target</th>
                <th className="text-left py-3 px-4 text-sm text-[#6D7069]">IP Address</th>
                <th className="text-left py-3 px-4 text-sm text-[#6D7069]">Severity</th>
              </tr>
            </thead>
            <tbody>
              {filteredLogs.map((log) => {
                const severity = severityStyles[log.severity];
                const SeverityIcon = severity.Icon;
                return (
                  <tr key={log.id} className="border-b border-[#494949]/10 hover:bg-[#FFF0DC] transition-colors">
                    <td className="py-3 px-4 text-sm text-[#6D7069] whitespace-nowrap font-mono">{log.timestamp}</td>
                    <td className="py-3 px-4">
                      <span className="block text-sm font-medium text-[#161916]">{log.actor}</span>
                      <span className="block text-xs text-[#6D7069]">{log.role}</span>
                    </td>
                    <td className="py-3 px-4 text-sm text-[#161916]">{log.action}</td>
                    <td className="py-3 px-4">
                      <span className="inline-block px-3 py-1 bg-[#FFF0DC] text-[#161916] rounded-full text-xs whitespace-nowrap">
                        {log.category}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm text-[#6D7069]">{log.target}</td>
                    <td className="py-3 px-4 text-sm text-[#6D7069] font-mono">{log.ip}</td>
                    <td className="py-3 px-4">
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${severity.className}`}>
                        <SeverityIcon size={12} />
                        {severity.label}
                      </span>
                    </td>
                  </tr>
                );
              })}
              {filteredLogs.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-10 text-center text-sm text-[#6D7069]">
                    No audit events match your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <p className="text-sm text-[#6D7069]">
            Showing {filteredLogs.length} of {auditLogs.length} events
          </p>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-[#FDF8F4] text-[#161916] border border-[#494949]/20 rounded-lg hover:bg-[#FFF0DC] transition-colors text-sm">
              Previous
            </button>
            <button className="px-4 py-2 bg-[#FD4E59] text-white rounded-lg hover:bg-[#FD4E59]/90 transition-colors text-sm">
              Next
            </button>
          </div>
        </div>
      </ChartCard>
    </div>
  );
}
