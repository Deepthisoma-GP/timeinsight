import { ChartCard } from "../components/ChartCard";
import { KPICard } from "../components/KPICard";
import {
  AlertTriangle,
  Clock3,
  Globe,
  ShieldAlert,
  TimerReset,
} from "lucide-react";

type TrackingStatus = "productive" | "non-productive" | "idle";

interface AgentTrackingSession {
  id: string;
  name: string;
  status: TrackingStatus;
  currentUrl: string;
  urlCategory: string;
  timeOnUrlMinutes: number;
  idleMinutes: number;
  supervisorAttention: string;
}

const liveAgentTracking: AgentTrackingSession[] = [
  {
    id: "EMP-2847",
    name: "Michael Rodriguez",
    status: "productive",
    currentUrl: "dashboard.salesforce.com",
    urlCategory: "Productive URL",
    timeOnUrlMinutes: 43,
    idleMinutes: 2,
    supervisorAttention: "None",
  },
  {
    id: "EMP-2891",
    name: "Sarah Johnson",
    status: "productive",
    currentUrl: "ads.google.com",
    urlCategory: "Productive URL",
    timeOnUrlMinutes: 37,
    idleMinutes: 1,
    supervisorAttention: "None",
  },
  {
    id: "EMP-3012",
    name: "Emily Chen",
    status: "productive",
    currentUrl: "mail.google.com",
    urlCategory: "Productive URL",
    timeOnUrlMinutes: 28,
    idleMinutes: 3,
    supervisorAttention: "None",
  },
  {
    id: "EMP-2821",
    name: "Maria Garcia",
    status: "productive",
    currentUrl: "dashboard.salesforce.com",
    urlCategory: "Productive URL",
    timeOnUrlMinutes: 31,
    idleMinutes: 2,
    supervisorAttention: "None",
  },
  {
    id: "EMP-2934",
    name: "James Wilson",
    status: "non-productive",
    currentUrl: "youtube.com",
    urlCategory: "Non-productive URL",
    timeOnUrlMinutes: 24,
    idleMinutes: 6,
    supervisorAttention: "Review extended YouTube browsing and redirect to productive queue work.",
  },
  {
    id: "EMP-2998",
    name: "David Lee",
    status: "non-productive",
    currentUrl: "instagram.com",
    urlCategory: "Non-productive URL",
    timeOnUrlMinutes: 41,
    idleMinutes: 9,
    supervisorAttention: "Coach on Instagram activity during active shift and refocus utilization.",
  },
  {
    id: "EMP-2756",
    name: "Alex Kumar",
    status: "idle",
    currentUrl: "-",
    urlCategory: "No URL detected",
    timeOnUrlMinutes: 0,
    idleMinutes: 18,
    supervisorAttention: "No URL signal with no keyboard or mouse activity",
  },
  {
    id: "EMP-3045",
    name: "Lisa Anderson",
    status: "idle",
    currentUrl: "mail.google.com",
    urlCategory: "Idle on active URL",
    timeOnUrlMinutes: 7,
    idleMinutes: 14,
    supervisorAttention: "Browser open with no active interaction",
  },
];

const formatMinutes = (minutes: number) => {
  if (minutes === 0) return "0m";
  if (minutes < 60) return `${minutes}m`;

  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  if (remainingMinutes === 0) return `${hours}h`;
  return `${hours}h ${remainingMinutes}m`;
};

const getStatusBadge = (status: TrackingStatus) => {
  if (status === "productive") return "bg-green-100 text-green-700";
  if (status === "non-productive") return "bg-[#FFF0DC] text-[#FF9E2C]";
  return "bg-red-100 text-red-700";
};

export function LiveProductivityTracking() {
  const productiveAgents = liveAgentTracking.filter((agent) => agent.status === "productive");
  const nonProductiveAgents = liveAgentTracking.filter((agent) => agent.status === "non-productive");
  const idleAgents = liveAgentTracking.filter((agent) => agent.status === "idle");
  const agentsNeedingAttention = liveAgentTracking.filter(
    (agent) => agent.status !== "productive" || agent.idleMinutes >= 10,
  );

  const productiveMinutes = productiveAgents.reduce(
    (total, agent) => total + agent.timeOnUrlMinutes,
    0,
  );
  const nonProductiveMinutes = nonProductiveAgents.reduce(
    (total, agent) => total + agent.timeOnUrlMinutes,
    0,
  );
  const idleMinutes = idleAgents.reduce((total, agent) => total + agent.idleMinutes, 0);

  return (
    <div className="p-8 space-y-6">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[#161916]">Live Productivity Tracking</h1>
          <p className="mt-1 text-[#6D7069]">
            Monitor productive URLs, non-productive URL drift, and idle time across the team in
            real time.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 rounded-full bg-[#FFF0DC] px-4 py-2 text-sm text-[#161916]">
          <Clock3 size={16} className="text-[#FD4E59]" />
          <span>Live sample scan refreshed 2 minutes ago</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <KPICard
          title="Productive URLs"
          value={`${productiveAgents.length} Agents`}
          change={`${formatMinutes(productiveMinutes)} active on productive URLs`}
          changeType="positive"
          icon={Globe}
          color="#22C55E"
        />
        <KPICard
          title="Non-Productive URLs"
          value={`${nonProductiveAgents.length} Agents`}
          change={`${formatMinutes(nonProductiveMinutes)} on non-productive URLs`}
          changeType="negative"
          icon={AlertTriangle}
          color="#FF9E2C"
        />
        <KPICard
          title="Idle Time"
          value={`${idleAgents.length} Agents`}
          change={`${formatMinutes(idleMinutes)} idle without activity`}
          changeType="negative"
          icon={TimerReset}
          color="#FD4E59"
        />
        <KPICard
          title="Needs Attention"
          value={`${agentsNeedingAttention.length} Agents`}
          change="Supervisor follow-up recommended"
          changeType="negative"
          icon={ShieldAlert}
          color="#FD4E59"
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <ChartCard
          title="Productive URL Watch"
          subtitle="Agents currently spending time on productive URLs"
          action={<span className="text-sm text-green-700">{productiveAgents.length} active</span>}
        >
          <div className="space-y-3">
            {productiveAgents.map((agent) => (
              <div key={agent.id} className="rounded-xl bg-green-50 border border-green-100 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-medium text-[#161916]">{agent.name}</p>
                    <p className="text-sm text-[#6D7069]">{agent.currentUrl}</p>
                  </div>
                  <span className="text-sm font-semibold text-green-700">
                    {formatMinutes(agent.timeOnUrlMinutes)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </ChartCard>

        <ChartCard
          title="Non-Productive URL Watch"
          subtitle="Agents currently drifting on non-productive URLs"
          action={
            <span className="text-sm text-[#FF9E2C]">{nonProductiveAgents.length} to review</span>
          }
        >
          <div className="space-y-3">
            {nonProductiveAgents.map((agent) => (
              <div key={agent.id} className="rounded-xl bg-[#FFF7EC] border border-[#FFE0AE] p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-medium text-[#161916]">{agent.name}</p>
                    <p className="text-sm text-[#6D7069]">{agent.currentUrl}</p>
                  </div>
                  <span className="text-sm font-semibold text-[#FF9E2C]">
                    {formatMinutes(agent.timeOnUrlMinutes)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </ChartCard>

        <ChartCard
          title="Idle / No Activity"
          subtitle="Agents with no URL detected or no interaction on active URLs"
          action={<span className="text-sm text-[#FD4E59]">{idleAgents.length} idle</span>}
        >
          <div className="space-y-3">
            {idleAgents.map((agent) => (
              <div key={agent.id} className="rounded-xl bg-red-50 border border-red-100 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-medium text-[#161916]">{agent.name}</p>
                    <p className="text-sm text-[#6D7069]">{agent.currentUrl}</p>
                  </div>
                  <span className="text-sm font-semibold text-[#FD4E59]">
                    {formatMinutes(agent.idleMinutes)}
                  </span>
                </div>
                <p className="mt-3 text-sm text-[#6D7069]">{agent.supervisorAttention}</p>
              </div>
            ))}
          </div>
        </ChartCard>
      </div>

      <ChartCard
        title="Live Agent URL Monitor"
        subtitle="URL classification, time spent, and idle time by agent"
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#494949]/20">
                <th className="text-left py-3 px-4 text-sm text-[#6D7069]">Agent</th>
                <th className="text-left py-3 px-4 text-sm text-[#6D7069]">Current URL</th>
                <th className="text-left py-3 px-4 text-sm text-[#6D7069]">Category</th>
                <th className="text-center py-3 px-4 text-sm text-[#6D7069]">Time on URL</th>
                <th className="text-center py-3 px-4 text-sm text-[#6D7069]">Idle Time</th>
                <th className="text-left py-3 px-4 text-sm text-[#6D7069]">Supervisor Attention</th>
              </tr>
            </thead>
            <tbody>
              {liveAgentTracking.map((agent) => (
                <tr
                  key={agent.id}
                  className="border-b border-[#494949]/10 hover:bg-[#FFF0DC] transition-colors"
                >
                  <td className="py-3 px-4">
                    <div>
                      <p className="text-sm font-medium text-[#161916]">{agent.name}</p>
                      <p className="text-xs text-[#6D7069]">{agent.id}</p>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-sm text-[#161916]">{agent.currentUrl}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${getStatusBadge(
                        agent.status,
                      )}`}
                    >
                      {agent.urlCategory}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center text-sm text-[#161916]">
                    {formatMinutes(agent.timeOnUrlMinutes)}
                  </td>
                  <td className="py-3 px-4 text-center text-sm text-[#161916]">
                    {formatMinutes(agent.idleMinutes)}
                  </td>
                  <td className="py-3 px-4 text-sm text-[#6D7069]">
                    {agent.supervisorAttention}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ChartCard>

      <ChartCard
        title="Agents Requiring Attention"
        subtitle="Prioritized supervision opportunities to improve utilization"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {agentsNeedingAttention.map((agent) => (
            <div key={agent.id} className="rounded-xl border border-[#FD4E59]/15 bg-red-50 p-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="font-medium text-[#161916]">{agent.name}</p>
                  <p className="text-sm text-[#6D7069]">{agent.currentUrl}</p>
                </div>
                <div className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#FD4E59]">
                  {agent.status === "idle" ? "Idle attention" : "URL attention"}
                </div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-lg bg-white px-3 py-3">
                  <p className="text-xs text-[#6D7069]">Time on URL</p>
                  <p className="mt-1 text-lg font-semibold text-[#161916]">
                    {formatMinutes(agent.timeOnUrlMinutes)}
                  </p>
                </div>
                <div className="rounded-lg bg-white px-3 py-3">
                  <p className="text-xs text-[#6D7069]">Idle Time</p>
                  <p className="mt-1 text-lg font-semibold text-[#161916]">
                    {formatMinutes(agent.idleMinutes)}
                  </p>
                </div>
              </div>
              <p className="mt-4 text-sm text-[#6D7069]">{agent.supervisorAttention}</p>
            </div>
          ))}
        </div>
      </ChartCard>
    </div>
  );
}
