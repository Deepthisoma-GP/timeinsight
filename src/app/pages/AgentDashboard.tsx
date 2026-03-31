import { KPICard } from "../components/KPICard";
import { ChartCard } from "../components/ChartCard";
import { Clock, TrendingUp, Coffee, Video, Target } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const dailyTimeline = [
  { time: "9:00", productive: 80 },
  { time: "10:00", productive: 90 },
  { time: "11:00", productive: 85 },
  { time: "12:00", productive: 60 },
  { time: "13:00", productive: 50 },
  { time: "14:00", productive: 88 },
  { time: "15:00", productive: 92 },
  { time: "16:00", productive: 87 },
  { time: "17:00", productive: 75 },
];

const toolUsage = [
  { name: "Salesforce", value: 35, color: "#FD4E59" },
  { name: "Google Ads", value: 25, color: "#FFAB28" },
  { name: "Slack", value: 15, color: "#6D7069" },
  { name: "Email", value: 15, color: "#FFF0DC" },
  { name: "Other", value: 10, color: "#494949" },
];

const activityLog = [
  { time: "16:45", tool: "Salesforce", url: "dashboard.salesforce.com", category: "Productive", duration: "25m" },
  { time: "16:20", tool: "Google Ads", url: "ads.google.com", category: "Productive", duration: "18m" },
  { time: "16:00", tool: "Break", url: "-", category: "Break", duration: "15m" },
  { time: "15:30", tool: "Slack", url: "app.slack.com", category: "Communication", duration: "12m" },
  { time: "15:00", tool: "Gmail", url: "mail.google.com", category: "Productive", duration: "28m" },
  { time: "14:30", tool: "Zoom", url: "zoom.us", category: "Meeting", duration: "30m" },
  { time: "14:00", tool: "Salesforce", url: "dashboard.salesforce.com", category: "Productive", duration: "22m" },
  { time: "13:30", tool: "Lunch", url: "-", category: "Break", duration: "30m" },
];

export function AgentDashboard() {
  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[#161916]">My Productivity Dashboard</h1>
          <p className="text-[#6D7069] mt-1">Track your daily performance and insights</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-sm text-[#6D7069]">Today's Date</p>
            <p className="font-medium text-[#161916]">Monday, March 9, 2026</p>
          </div>
        </div>
      </div>

      {/* Productivity Score Card */}
      <div className="bg-gradient-to-br from-[#FD4E59] to-[#FFAB28] rounded-2xl p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-white/80 mb-2">Today's Productivity Score</p>
            <div className="flex items-baseline gap-2">
              <span className="text-6xl font-bold">87</span>
              <span className="text-3xl">/100</span>
            </div>
            <p className="mt-2 text-white/90">+5 points from yesterday 🎉</p>
          </div>
          <div className="w-32 h-32">
            <Target size={128} className="opacity-20" />
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard
          title="Productive Time"
          value="6h 24m"
          change="+45m from yesterday"
          changeType="positive"
          icon={TrendingUp}
          color="#FD4E59"
        />
        <KPICard
          title="Non-Productive Time"
          value="52m"
          change="-12m from yesterday"
          changeType="positive"
          icon={Clock}
          color="#FFAB28"
        />
        <KPICard
          title="Break Time"
          value="45m"
          change="Within policy"
          changeType="neutral"
          icon={Coffee}
          color="#6D7069"
        />
        <KPICard
          title="Meeting Time"
          value="1h 30m"
          change="2 meetings today"
          changeType="neutral"
          icon={Video}
          color="#FD4E59"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="Daily Productivity Timeline" subtitle="Productivity percentage by hour">
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={dailyTimeline}>
              <CartesianGrid strokeDasharray="3 3" stroke="#494949" opacity={0.1} />
              <XAxis dataKey="time" stroke="#6D7069" />
              <YAxis stroke="#6D7069" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: "#FDF8F4", 
                  border: "1px solid #494949",
                  borderRadius: "8px" 
                }} 
              />
              <Line 
                type="monotone" 
                dataKey="productive" 
                stroke="#FD4E59" 
                strokeWidth={3}
                dot={{ fill: "#FD4E59", r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Tool Usage Distribution" subtitle="Time spent by application">
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={toolUsage}
                cx="50%"
                cy="50%"
                innerRadius={70}
                outerRadius={110}
                paddingAngle={5}
                dataKey="value"
                label={(entry) => `${entry.value}%`}
              >
                {toolUsage.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: "#FDF8F4", 
                  border: "1px solid #494949",
                  borderRadius: "8px" 
                }} 
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-3 mt-4">
            {toolUsage.map((item) => (
              <div key={item.name} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                <span className="text-sm text-[#6D7069]">{item.name}</span>
              </div>
            ))}
          </div>
        </ChartCard>
      </div>

      {/* Activity Log Table */}
      <ChartCard title="Activity Log" subtitle="Detailed breakdown of your day">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#494949]/20">
                <th className="text-left py-3 px-4 text-sm text-[#6D7069]">Time</th>
                <th className="text-left py-3 px-4 text-sm text-[#6D7069]">Tool</th>
                <th className="text-left py-3 px-4 text-sm text-[#6D7069]">URL</th>
                <th className="text-left py-3 px-4 text-sm text-[#6D7069]">Category</th>
                <th className="text-right py-3 px-4 text-sm text-[#6D7069]">Duration</th>
              </tr>
            </thead>
            <tbody>
              {activityLog.map((activity, index) => (
                <tr key={index} className="border-b border-[#494949]/10 hover:bg-[#FFF0DC] transition-colors">
                  <td className="py-3 px-4 text-sm text-[#161916]">{activity.time}</td>
                  <td className="py-3 px-4 text-sm text-[#161916]">{activity.tool}</td>
                  <td className="py-3 px-4 text-sm text-[#6D7069]">{activity.url}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs ${
                        activity.category === "Productive"
                          ? "bg-green-100 text-green-700"
                          : activity.category === "Break"
                          ? "bg-[#FFF0DC] text-[#FFAB28]"
                          : activity.category === "Meeting"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {activity.category}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm text-[#161916] text-right font-medium">{activity.duration}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ChartCard>
    </div>
  );
}
