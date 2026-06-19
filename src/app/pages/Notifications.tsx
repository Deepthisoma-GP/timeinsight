import { useMemo, useState } from "react";
import {
  AlertTriangle,
  Bell,
  CheckCircle2,
  CheckCheck,
  Clock,
  Info,
} from "lucide-react";
import { getStoredPersona } from "../persona";
import {
  personaNotifications,
  type Category,
  type NotificationItem,
  type Tone,
} from "../notificationsData";
import { KPICard } from "../components/KPICard";
import { ChartCard } from "../components/ChartCard";

const toneStyles: Record<Tone, { className: string; Icon: typeof CheckCircle2; iconColor: string }> = {
  critical: { className: "bg-[#FD4E59]/15 text-[#FD4E59]", Icon: AlertTriangle, iconColor: "text-[#FD4E59]" },
  warning: { className: "bg-[#FFAB28]/20 text-[#9A6A00]", Icon: AlertTriangle, iconColor: "text-[#FFAB28]" },
  info: { className: "bg-[#2F6BFF]/12 text-[#2F6BFF]", Icon: Info, iconColor: "text-[#2F6BFF]" },
  success: { className: "bg-[#1FA971]/15 text-[#1FA971]", Icon: CheckCircle2, iconColor: "text-[#1FA971]" },
};

const filters: (Category | "All")[] = ["All", "Nudge", "Alert", "Approval", "System"];

export function Notifications() {
  const persona = getStoredPersona() ?? "agent";
  const [items, setItems] = useState<NotificationItem[]>(personaNotifications[persona]);
  const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]>("All");

  const filteredItems = useMemo(
    () => (activeFilter === "All" ? items : items.filter((item) => item.category === activeFilter)),
    [items, activeFilter],
  );

  const unreadCount = items.filter((item) => item.unread).length;
  const alertCount = items.filter((item) => item.category === "Alert" || item.tone === "critical").length;
  const nudgeCount = items.filter((item) => item.category === "Nudge").length;

  const markAllRead = () => setItems((prev) => prev.map((item) => ({ ...item, unread: false })));
  const dismiss = (id: string) => setItems((prev) => prev.filter((item) => item.id !== id));

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[#161916]">Notifications</h1>
          <p className="text-[#6D7069] mt-1">
            Alerts and nudges that require your attention, tailored to your role.
          </p>
        </div>
        <button
          onClick={markAllRead}
          className="flex items-center gap-2 px-4 py-2 bg-[#FD4E59] text-white rounded-lg hover:bg-[#FD4E59]/90 transition-colors disabled:opacity-50"
          disabled={unreadCount === 0}
        >
          <CheckCheck size={16} />
          <span className="text-sm">Mark all as read</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard title="Unread" value={String(unreadCount)} change="Need attention" changeType="negative" icon={Bell} color="#FD4E59" />
        <KPICard title="Alerts" value={String(alertCount)} change="Time-sensitive" changeType="negative" icon={AlertTriangle} color="#FFAB28" />
        <KPICard title="Nudges" value={String(nudgeCount)} change="Suggested actions" changeType="positive" icon={Info} color="#2F6BFF" />
        <KPICard title="Total" value={String(items.length)} change="Last 24 hours" changeType="positive" icon={Clock} color="#6D7069" />
      </div>

      <ChartCard title="Your notifications" subtitle="Filter by type and act on what matters">
        <div className="mb-4 flex flex-wrap gap-2">
          {filters.map((filter) => {
            const active = filter === activeFilter;
            return (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "bg-[#FD4E59] text-white"
                    : "bg-[#FDF8F4] text-[#6D7069] border border-[#494949]/20 hover:bg-[#FFF0DC]"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        <div className="space-y-3">
          {filteredItems.map((item) => {
            const tone = toneStyles[item.tone];
            const ToneIcon = tone.Icon;
            return (
              <div
                key={item.id}
                className={`flex items-start gap-4 rounded-xl border p-4 transition-colors ${
                  item.unread
                    ? "border-[#FD4E59]/25 bg-[#FFF0DC]/40"
                    : "border-[#494949]/15 bg-white"
                }`}
              >
                <div className={`mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#FDF8F4] ${tone.iconColor}`}>
                  <ToneIcon size={18} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-semibold text-[#161916]">{item.title}</p>
                    {item.unread && <span className="size-2 rounded-full bg-[#FD4E59]" aria-label="Unread" />}
                    <span className={`ml-auto inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium ${tone.className}`}>
                      {item.category}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-[#6D7069]">{item.message}</p>
                  <div className="mt-2 flex items-center gap-3">
                    <span className="font-mono text-xs text-[#6D7069]">{item.timestamp}</span>
                    {item.actionLabel && (
                      <button className="text-xs font-semibold text-[#FD4E59] hover:underline">
                        {item.actionLabel}
                      </button>
                    )}
                    <button
                      onClick={() => dismiss(item.id)}
                      className="ml-auto text-xs text-[#6D7069] hover:text-[#161916]"
                    >
                      Dismiss
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
          {filteredItems.length === 0 && (
            <div className="py-12 text-center">
              <CheckCircle2 size={32} className="mx-auto text-[#1FA971]" />
              <p className="mt-2 text-sm text-[#6D7069]">You&apos;re all caught up — no notifications here.</p>
            </div>
          )}
        </div>
      </ChartCard>
    </div>
  );
}
