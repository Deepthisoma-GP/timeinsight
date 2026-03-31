import { KPICard } from "../components/KPICard";
import { ChartCard } from "../components/ChartCard";
import { TrendingUp, Users, Clock, Activity, AlertCircle, ArrowRight } from "lucide-react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { Link } from "react-router";

const productivityTrend = [
  { day: "Mon", score: 85 },
  { day: "Tue", score: 88 },
  { day: "Wed", score: 82 },
  { day: "Thu", score: 91 },
  { day: "Fri", score: 87 },
  { day: "Sat", score: 79 },
  { day: "Sun", score: 75 },
];

const departmentData = [
  { name: "Ad Ops", value: 87 },
  { name: "Customer Service", value: 82 },
  { name: "Sales", value: 79 },
  { name: "Marketing", value: 85 },
];

const activityData = [
  { name: "Productive", value: 68, color: "#FD4E59" },
  { name: "Non-Productive", value: 15, color: "#FFAB28" },
  { name: "Break", value: 12, color: "#6D7069" },
  { name: "Meeting", value: 5, color: "#FFF0DC" },
];

const recentAlerts = [
  { employee: "Sarah Johnson", issue: "High idle time detected", time: "10 mins ago" },
  { employee: "Mike Chen", issue: "Meeting mismatch reported", time: "23 mins ago" },
  { employee: "Alex Kumar", issue: "Productivity score below threshold", time: "1 hour ago" },
];

export function Dashboard() {
  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[#161916]">Dashboard Overview</h1>
          <p className="text-[#6D7069] mt-1">Workforce productivity intelligence at a glance</p>
        </div>
        <div className="flex gap-3">
          <Link
            to="/insights"
            className="px-4 py-2 bg-[#FDF8F4] text-[#161916] border border-[#494949]/20 rounded-lg hover:bg-[#FFF0DC] transition-colors flex items-center gap-2"
          >
            <span>AI Insights</span>
            <ArrowRight size={16} />
          </Link>
          <Link
            to="/prediction"
            className="px-4 py-2 bg-gradient-to-r from-[#FD4E59] to-[#FFAB28] text-white rounded-lg hover:opacity-90 transition-opacity flex items-center gap-2"
          >
            <span>View Predictions</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard
          title="Avg Productivity Score"
          value="84.2%"
          change="+2.4% from yesterday"
          changeType="positive"
          icon={TrendingUp}
          color="#FD4E59"
        />
        <KPICard
          title="Active Employees"
          value="342"
          change="89% attendance"
          changeType="positive"
          icon={Users}
          color="#FFAB28"
        />
        <KPICard
          title="Total Productive Hours"
          value="2,418"
          change="+156 from yesterday"
          changeType="positive"
          icon={Clock}
          color="#6D7069"
        />
        <KPICard
          title="Avg Meeting Time"
          value="1.2h"
          change="-15% from last week"
          changeType="positive"
          icon={Activity}
          color="#FD4E59"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="7-Day Productivity Trend" subtitle="Average team productivity score">
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={productivityTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#494949" opacity={0.1} />
              <XAxis dataKey="day" stroke="#6D7069" />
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
                dataKey="score" 
                stroke="#FD4E59" 
                strokeWidth={3}
                dot={{ fill: "#FD4E59", r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Time Distribution" subtitle="How employees spend their time">
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={activityData}
                cx="50%"
                cy="50%"
                innerRadius={70}
                outerRadius={110}
                paddingAngle={5}
                dataKey="value"
              >
                {activityData.map((entry, index) => (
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
          <div className="grid grid-cols-2 gap-4 mt-4">
            {activityData.map((item) => (
              <div key={item.name} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                <span className="text-sm text-[#6D7069]">{item.name}: {item.value}%</span>
              </div>
            ))}
          </div>
        </ChartCard>
      </div>

      {/* Department Performance & Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="Department Performance" subtitle="Productivity scores by department">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={departmentData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#494949" opacity={0.1} />
              <XAxis dataKey="name" stroke="#6D7069" />
              <YAxis stroke="#6D7069" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: "#FDF8F4", 
                  border: "1px solid #494949",
                  borderRadius: "8px" 
                }} 
              />
              <Bar dataKey="value" fill="#FD4E59" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Recent Alerts" subtitle="System notifications and flags">
          <div className="space-y-3">
            {recentAlerts.map((alert, index) => (
              <div
                key={index}
                className="flex items-start gap-3 p-4 bg-[#FFF0DC] rounded-lg border border-[#FFAB28]/30"
              >
                <AlertCircle size={20} className="text-[#FD4E59] mt-0.5" />
                <div className="flex-1">
                  <p className="font-medium text-[#161916]">{alert.employee}</p>
                  <p className="text-sm text-[#6D7069]">{alert.issue}</p>
                </div>
                <span className="text-xs text-[#6D7069] whitespace-nowrap">{alert.time}</span>
              </div>
            ))}
          </div>
          <button className="w-full mt-4 py-2 text-[#FD4E59] hover:bg-[#FFF0DC] rounded-lg transition-colors">
            View All Alerts
          </button>
        </ChartCard>
      </div>
    </div>
  );
}