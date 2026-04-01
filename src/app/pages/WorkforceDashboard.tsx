import { KPICard } from "../components/KPICard";
import { ChartCard } from "../components/ChartCard";
import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  Clock,
  MapPin,
  TrendingUp,
  Users,
} from "lucide-react";
import {
  BarChart,
  Bar,
  Cell,
  LineChart,
  Line,
  Pie,
  PieChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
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

const shiftData = [
  { shift: "Morning", productivity: 88 },
  { shift: "Afternoon", productivity: 85 },
  { shift: "Evening", productivity: 79 },
  { shift: "Night", productivity: 76 },
];

const regionData = [
  { region: "North America", productivity: 87, employees: 145 },
  { region: "EMEA", productivity: 84, employees: 98 },
  { region: "APAC", productivity: 82, employees: 76 },
  { region: "LATAM", productivity: 86, employees: 54 },
];

const idleTrend = [
  { day: "Mon", idle: 8.5 },
  { day: "Tue", idle: 9.2 },
  { day: "Wed", idle: 8.8 },
  { day: "Thu", idle: 7.9 },
  { day: "Fri", idle: 9.5 },
  { day: "Sat", idle: 11.2 },
  { day: "Sun", idle: 10.8 },
];

const meetingDistribution = [
  { type: "1-on-1", count: 156 },
  { type: "Team", count: 89 },
  { type: "Client", count: 67 },
  { type: "Training", count: 43 },
  { type: "All-Hands", count: 12 },
];

const heatmapData = [
  { hour: "9am", Mon: 85, Tue: 87, Wed: 84, Thu: 88, Fri: 86 },
  { hour: "10am", Mon: 88, Tue: 90, Wed: 87, Thu: 91, Fri: 89 },
  { hour: "11am", Mon: 89, Tue: 91, Wed: 88, Thu: 92, Fri: 90 },
  { hour: "12pm", Mon: 75, Tue: 76, Wed: 74, Thu: 78, Fri: 77 },
  { hour: "1pm", Mon: 70, Tue: 72, Wed: 71, Thu: 74, Fri: 73 },
  { hour: "2pm", Mon: 84, Tue: 86, Wed: 83, Thu: 87, Fri: 85 },
  { hour: "3pm", Mon: 87, Tue: 89, Wed: 86, Thu: 90, Fri: 88 },
  { hour: "4pm", Mon: 85, Tue: 87, Wed: 84, Thu: 88, Fri: 86 },
  { hour: "5pm", Mon: 80, Tue: 82, Wed: 79, Thu: 83, Fri: 81 },
];

const teamMembers = [
  {
    id: "2847",
    name: "Michael Rodriguez",
    score: 87,
    productive: "6.4h",
    idle: "8%",
    meetings: "1.5h",
    mismatch: false,
  },
  {
    id: "2891",
    name: "Sarah Johnson",
    score: 92,
    productive: "7.2h",
    idle: "5%",
    meetings: "1.2h",
    mismatch: false,
  },
  {
    id: "2756",
    name: "Alex Kumar",
    score: 78,
    productive: "5.8h",
    idle: "15%",
    meetings: "2.1h",
    mismatch: true,
  },
  {
    id: "3012",
    name: "Emily Chen",
    score: 89,
    productive: "6.9h",
    idle: "7%",
    meetings: "1.4h",
    mismatch: false,
  },
  {
    id: "2934",
    name: "James Wilson",
    score: 85,
    productive: "6.5h",
    idle: "9%",
    meetings: "1.6h",
    mismatch: false,
  },
  {
    id: "2821",
    name: "Maria Garcia",
    score: 91,
    productive: "7.1h",
    idle: "6%",
    meetings: "1.3h",
    mismatch: false,
  },
  {
    id: "2998",
    name: "David Lee",
    score: 73,
    productive: "5.2h",
    idle: "18%",
    meetings: "2.3h",
    mismatch: true,
  },
  {
    id: "3045",
    name: "Lisa Anderson",
    score: 88,
    productive: "6.8h",
    idle: "8%",
    meetings: "1.5h",
    mismatch: false,
  },
];

export function WorkforceDashboard() {
  const getHeatmapColor = (value: number) => {
    if (value >= 90) return "#FD4E59";
    if (value >= 85) return "#FF7A82";
    if (value >= 80) return "#FFAB28";
    if (value >= 75) return "#FFD699";
    return "#FFF0DC";
  };

  return (
    <div className="p-8 space-y-6">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[#161916]">Workforce Dashboard</h1>
          <p className="text-[#6D7069] mt-1">
            Combined executive and operational workforce analytics in one place
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <select className="px-4 py-2 bg-[#FDF8F4] border border-[#494949]/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FD4E59]">
            <option>This Week</option>
            <option>Last Week</option>
            <option>This Month</option>
          </select>
          <Link
            to="/insights"
            className="px-4 py-2 bg-[#FDF8F4] text-[#161916] border border-[#494949]/20 rounded-lg hover:bg-[#FFF0DC] transition-colors flex items-center gap-2"
          >
            <span>AI Insights</span>
            <ArrowRight size={16} />
          </Link>
          <Link
            to="/live-productivity"
            className="px-4 py-2 bg-gradient-to-r from-[#FD4E59] to-[#FFAB28] text-white rounded-lg hover:opacity-90 transition-opacity flex items-center gap-2"
          >
            <span>Live Tracking</span>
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
          title="Active Regions"
          value="4"
          change="Global coverage"
          changeType="neutral"
          icon={MapPin}
          color="#FD4E59"
        />
      </div>

      {/* Executive Charts */}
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
                  borderRadius: "8px",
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
                  borderRadius: "8px",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-4 mt-4">
            {activityData.map((item) => (
              <div key={item.name} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-sm text-[#6D7069]">
                  {item.name}: {item.value}%
                </span>
              </div>
            ))}
          </div>
        </ChartCard>
      </div>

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
                  borderRadius: "8px",
                }}
              />
              <Bar dataKey="value" fill="#FD4E59" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Recent Alerts" subtitle="System notifications and workforce flags">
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
        </ChartCard>
      </div>

      {/* Workforce Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="Productivity by Shift" subtitle="Performance across different work shifts">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={shiftData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#494949" opacity={0.1} />
              <XAxis dataKey="shift" stroke="#6D7069" />
              <YAxis stroke="#6D7069" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: "#FDF8F4", 
                  border: "1px solid #494949",
                  borderRadius: "8px" 
                }} 
              />
              <Bar dataKey="productivity" fill="#FD4E59" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Productivity by Region" subtitle="Performance and workforce distribution">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={regionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#494949" opacity={0.1} />
              <XAxis dataKey="region" stroke="#6D7069" />
              <YAxis stroke="#6D7069" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: "#FDF8F4", 
                  border: "1px solid #494949",
                  borderRadius: "8px" 
                }} 
              />
              <Bar dataKey="productivity" fill="#FFAB28" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-4 gap-2 mt-4">
            {regionData.map((item) => (
              <div key={item.region} className="text-center">
                <p className="text-xs text-[#6D7069]">{item.region}</p>
                <p className="text-sm font-medium text-[#161916]">{item.employees} emps</p>
              </div>
            ))}
          </div>
        </ChartCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="Idle Time Trend" subtitle="7-day average idle time percentage">
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={idleTrend}>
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
                dataKey="idle" 
                stroke="#FFAB28" 
                strokeWidth={3}
                dot={{ fill: "#FFAB28", r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Meeting Distribution" subtitle="Breakdown by meeting type">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={meetingDistribution} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#494949" opacity={0.1} />
              <XAxis type="number" stroke="#6D7069" />
              <YAxis dataKey="type" type="category" stroke="#6D7069" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: "#FDF8F4", 
                  border: "1px solid #494949",
                  borderRadius: "8px" 
                }} 
              />
              <Bar dataKey="count" fill="#6D7069" radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <ChartCard title="Productivity Heatmap" subtitle="Best productivity hours across the week">
        <div className="overflow-x-auto">
          <div className="min-w-[600px]">
            <div className="grid grid-cols-6 gap-2">
              <div></div>
              {["Mon", "Tue", "Wed", "Thu", "Fri"].map((day) => (
                <div key={day} className="text-center text-sm font-medium text-[#6D7069] pb-2">
                  {day}
                </div>
              ))}
              {heatmapData.map((row) => (
                <>
                  <div key={row.hour} className="text-sm text-[#6D7069] flex items-center pr-2">
                    {row.hour}
                  </div>
                  {["Mon", "Tue", "Wed", "Thu", "Fri"].map((day) => {
                    const value = row[day as keyof typeof row] as number;
                    return (
                      <div
                        key={`${row.hour}-${day}`}
                        className="aspect-square rounded-lg flex items-center justify-center text-sm font-medium transition-all hover:scale-105 cursor-pointer"
                        style={{ backgroundColor: getHeatmapColor(value) }}
                      >
                        {value}%
                      </div>
                    );
                  })}
                </>
              ))}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4 mt-6 justify-center">
          <span className="text-xs text-[#6D7069]">Low</span>
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="w-8 h-4 rounded"
                style={{ 
                  backgroundColor: getHeatmapColor(70 + i * 5) 
                }}
              ></div>
            ))}
          </div>
          <span className="text-xs text-[#6D7069]">High</span>
        </div>
      </ChartCard>

      <ChartCard
        title="Agent Level Performance"
        subtitle="Detailed productivity breakdown by employee"
        action={
          <div className="flex items-center gap-2">
            <Users size={16} className="text-[#6D7069]" />
            <span className="text-sm text-[#6D7069]">66 Active</span>
          </div>
        }
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px]">
            <thead>
              <tr className="border-b border-[#494949]/20">
                <th className="text-left py-3 px-4 text-sm text-[#6D7069]">Employee</th>
                <th className="text-center py-3 px-4 text-sm text-[#6D7069]">
                  Productivity Score
                </th>
                <th className="text-center py-3 px-4 text-sm text-[#6D7069]">
                  Productive Hours
                </th>
                <th className="text-center py-3 px-4 text-sm text-[#6D7069]">Idle Time</th>
                <th className="text-center py-3 px-4 text-sm text-[#6D7069]">
                  Meeting Time
                </th>
                <th className="text-center py-3 px-4 text-sm text-[#6D7069]">Mismatch</th>
                <th className="text-right py-3 px-4 text-sm text-[#6D7069]">Actions</th>
              </tr>
            </thead>
            <tbody>
              {teamMembers.map((member) => (
                <tr
                  key={member.id}
                  className="border-b border-[#494949]/10 transition-colors hover:bg-[#FFF0DC]"
                >
                  <td className="py-3 px-4">
                    <div>
                      <p className="text-sm font-medium text-[#161916]">{member.name}</p>
                      <p className="text-xs text-[#6D7069]">EMP-{member.id}</p>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span
                      className={`inline-block rounded-full px-3 py-1 text-sm font-medium ${
                        member.score >= 85
                          ? "bg-green-100 text-green-700"
                          : member.score >= 70
                            ? "bg-[#FFAB28]/20 text-[#FFAB28]"
                            : "bg-red-100 text-red-700"
                      }`}
                    >
                      {member.score}%
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center text-sm text-[#161916]">
                    {member.productive}
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span
                      className={`text-sm ${
                        parseInt(member.idle, 10) > 12
                          ? "font-medium text-[#FD4E59]"
                          : "text-[#161916]"
                      }`}
                    >
                      {member.idle}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center text-sm text-[#161916]">
                    {member.meetings}
                  </td>
                  <td className="py-3 px-4 text-center">
                    {member.mismatch ? (
                      <AlertTriangle size={18} className="mx-auto text-[#FD4E59]" />
                    ) : (
                      <span className="text-[#6D7069]">-</span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-right">
                    <Link
                      to={`/agent/${member.id}`}
                      className="text-sm text-[#FD4E59] hover:underline"
                    >
                      View Details
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ChartCard>
    </div>
  );
}
