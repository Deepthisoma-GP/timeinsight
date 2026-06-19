import type { PersonaKey } from "./persona";

export type Tone = "critical" | "warning" | "info" | "success";
export type Category = "Nudge" | "Alert" | "Approval" | "System";

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  category: Category;
  tone: Tone;
  timestamp: string;
  unread: boolean;
  actionLabel?: string;
}

export const personaNotifications: Record<PersonaKey, NotificationItem[]> = {
  agent: [
    {
      id: "AGT-001",
      title: "Idle time exceeded threshold",
      message: "You logged 42 minutes of idle time this morning. Add an activity note to keep your timeline accurate.",
      category: "Nudge",
      tone: "warning",
      timestamp: "2026-06-19 10:12",
      unread: true,
      actionLabel: "Add note",
    },
    {
      id: "AGT-002",
      title: "Timesheet submission due",
      message: "Submit yesterday's timesheet before 5:00 PM today to stay compliant.",
      category: "Alert",
      tone: "critical",
      timestamp: "2026-06-19 09:30",
      unread: true,
      actionLabel: "Submit timesheet",
    },
    {
      id: "AGT-003",
      title: "Take a screen break",
      message: "You've been active for 2h 15m straight. A short break helps sustain focus.",
      category: "Nudge",
      tone: "info",
      timestamp: "2026-06-19 09:05",
      unread: true,
    },
    {
      id: "AGT-004",
      title: "Productivity goal achieved",
      message: "You hit 92% active time today — above your 85% target. Great work!",
      category: "System",
      tone: "success",
      timestamp: "2026-06-18 17:40",
      unread: false,
    },
  ],
  supervisor: [
    {
      id: "SUP-001",
      title: "3 timesheet approvals pending",
      message: "Michael Rodriguez, Alex Kumar and Nina Patel have submitted timesheets awaiting your review.",
      category: "Approval",
      tone: "warning",
      timestamp: "2026-06-19 10:02",
      unread: true,
      actionLabel: "Review approvals",
    },
    {
      id: "SUP-002",
      title: "Coverage dip detected",
      message: "Queue B is below target staffing for the 2:00–4:00 PM window. Consider reallocating agents.",
      category: "Alert",
      tone: "critical",
      timestamp: "2026-06-19 09:48",
      unread: true,
      actionLabel: "View live tracking",
    },
    {
      id: "SUP-003",
      title: "Team productivity trending up",
      message: "Ad Operations is up 6% week-over-week in active time. Share the win with your team.",
      category: "System",
      tone: "success",
      timestamp: "2026-06-19 08:15",
      unread: false,
    },
    {
      id: "SUP-004",
      title: "Meeting validation requested",
      message: "Daily standup for Customer Service needs validation before it's counted as productive time.",
      category: "Nudge",
      tone: "info",
      timestamp: "2026-06-18 16:22",
      unread: false,
      actionLabel: "Validate meeting",
    },
  ],
  admin: [
    {
      id: "ADM-001",
      title: "2 access requests awaiting provisioning",
      message: "New role requests from EMP-3081 and EMP-3094 require approval before access is granted.",
      category: "Approval",
      tone: "warning",
      timestamp: "2026-06-19 09:55",
      unread: true,
      actionLabel: "Review requests",
    },
    {
      id: "ADM-002",
      title: "HRIS integration sync delayed",
      message: "The HRIS sync last completed 6 hours ago. Verify the connector to avoid stale employee data.",
      category: "Alert",
      tone: "critical",
      timestamp: "2026-06-19 09:20",
      unread: true,
      actionLabel: "Check integration",
    },
    {
      id: "ADM-003",
      title: "Critical audit event recorded",
      message: "An employee record was deleted (EMP-2710 · contractor offboarded). Review the audit log.",
      category: "System",
      tone: "info",
      timestamp: "2026-06-19 07:59",
      unread: true,
      actionLabel: "Open audit logs",
    },
    {
      id: "ADM-004",
      title: "Nightly data sync completed",
      message: "373 employees synced with 0 errors. No action required.",
      category: "System",
      tone: "success",
      timestamp: "2026-06-18 18:22",
      unread: false,
    },
  ],
};

export function getUnreadCount(persona: PersonaKey) {
  return personaNotifications[persona].filter((item) => item.unread).length;
}
