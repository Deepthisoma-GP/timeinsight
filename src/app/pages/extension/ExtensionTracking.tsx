import { useState, useEffect } from "react";
import {
  Activity,
  CheckCircle,
  Clock3,
  ExternalLink,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { Link } from "react-router";
import { ExtensionBrowserShell } from "./ExtensionBrowserShell";
import { employeeData } from "./extensionData";

export function ExtensionTracking() {
  const [sessionTime, setSessionTime] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSessionTime((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, "0")}:${minutes
      .toString()
      .padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <ExtensionBrowserShell
      currentStep="tracking"
      title="Live Tracking"
      description="The toolbar extension is now capturing activity from the active TikTok web session in real time."
    >
      <div className="space-y-5">
        <div className="flex items-center justify-between rounded-3xl border border-[#22c55e]/20 bg-[#22c55e]/10 px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-[#161916] text-white">
              <Activity size={20} />
              <span className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full bg-[#22c55e]" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#161916]">Tracking active</p>
              <p className="text-sm text-[#6D7069]">
                Session linked to {employeeData.employeeId}
              </p>
            </div>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#22c55e]">
            <CheckCircle size={14} />
            Live
          </div>
        </div>

        <div className="rounded-3xl bg-gradient-to-br from-[#FD4E59] to-[#FF9E2C] p-5 text-center text-white">
          <p className="text-xs uppercase tracking-[0.22em] text-white/80">Session time</p>
          <p className="mt-3 font-mono text-4xl font-semibold">{formatTime(sessionTime)}</p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-[#161916]/10 bg-white p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#161916]">
              <TrendingUp size={16} className="text-[#FD4E59]" />
              Productive time
            </div>
            <p className="mt-2 text-2xl font-semibold text-[#161916]">4h 23m</p>
          </div>

          <div className="rounded-2xl border border-[#161916]/10 bg-white p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#161916]">
              <Clock3 size={16} className="text-[#FF9E2C]" />
              Break time
            </div>
            <p className="mt-2 text-2xl font-semibold text-[#161916]">42m</p>
          </div>
        </div>

        <div className="rounded-2xl border border-[#161916]/10 bg-white p-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-[#161916]">Productivity score</p>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#FFF2E4] px-3 py-1.5 text-sm font-semibold text-[#FD4E59]">
              <ShieldCheck size={14} />
              87%
            </div>
          </div>

          <div className="mt-4 h-3 overflow-hidden rounded-full bg-[#F5E8D8]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#FD4E59] to-[#FF9E2C]"
              style={{ width: "87%" }}
            />
          </div>
        </div>

        <Link
          to="/personas"
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#161916] px-4 py-3 text-white transition hover:bg-[#2A3044]"
        >
          <span>Open dashboard</span>
          <ExternalLink size={16} />
        </Link>
      </div>
    </ExtensionBrowserShell>
  );
}
