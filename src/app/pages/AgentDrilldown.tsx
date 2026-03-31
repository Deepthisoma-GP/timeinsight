import { useParams, Link } from "react-router";
import { ChartCard } from "../components/ChartCard";
import { ArrowLeft, TrendingUp, Clock, AlertCircle, Award } from "lucide-react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from "recharts";

const productivityTrend = [
  { date: "Mar 1", score: 82 },
  { date: "Mar 2", score: 85 },
  { date: "Mar 3", score: 81 },
  { date: "Mar 4", score: 87 },
  { date: "Mar 5", score: 89 },
  { date: "Mar 6", score: 85 },
  { date: "Mar 7", score: 90 },
  { date: "Mar 8", score: 88 },
  { date: "Mar 9", score: 87 },
];

const toolUsageData = [
  { tool: "Salesforce", hours: 4.2 },
  { tool: "Google Ads", hours: 2.8 },
  { tool: "Slack", hours: 1.5 },
  { tool: "Gmail", hours: 1.2 },
  { tool: "Zoom", hours: 1.0 },
  { tool: "Others", hours: 0.8 },
];

const idlePattern = [
  { time: "9:00", idle: 5 },
  { time: "10:00", idle: 8 },
  { time: "11:00", idle: 6 },
  { time: "12:00", idle: 25 },
  { time: "13:00", idle: 30 },
  { time: "14:00", idle: 7 },
  { time: "15:00", idle: 9 },
  { time: "16:00", idle: 8 },
  { time: "17:00", idle: 12 },
];

const aiInsights = [
  {
    type: "positive",
    title: "Strong Performance",
    description: "Productivity increased by 8% this week. Consistent morning performance shows excellent work habits.",
  },
  {
    type: "warning",
    title: "Increased Idle Time",
    description: "Idle time has increased by 15% over the last 3 days. Consider checking in with the employee.",
  },
  {
    type: "recommendation",
    title: "Meeting Optimization",
    description: "Meeting time is 20% higher than team average. Review meeting necessity and duration.",
  },
  {
    type: "positive",
    title: "Tool Proficiency",
    description: "Salesforce usage efficiency improved by 12%. Employee is adapting well to the platform.",
  },
];

export function AgentDrilldown() {
  const { id } = useParams();

  const employeeData = {
    name: "Michael Rodriguez",
    id: id || "2847",
    role: "Ad Operations Specialist",
    department: "Ad Operations",
    supervisor: "Jennifer Walsh",
    score: 87,
    productive: "6.4h",
    idle: "8%",
    meetings: "1.5h",
  };

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link 
          to="/supervisor" 
          className="p-2 hover:bg-[#FDF8F4] rounded-lg transition-colors"
        >
          <ArrowLeft size={24} />
        </Link>
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-[#161916]">{employeeData.name}</h1>
          <p className="text-[#6D7069] mt-1">
            {employeeData.role} • EMP-{employeeData.id}
          </p>
        </div>
        <div className="text-right">
          <p className="text-sm text-[#6D7069]">Department</p>
          <p className="font-medium text-[#161916]">{employeeData.department}</p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-[#FD4E59] to-[#FFAB28] rounded-xl p-6 text-white">
          <div className="flex items-center gap-2 mb-2">
            <Award size={20} />
            <p className="text-sm opacity-90">Productivity Score</p>
          </div>
          <p className="text-4xl font-bold">{employeeData.score}%</p>
          <p className="text-sm mt-2 opacity-90">Above team average</p>
        </div>

        <div className="bg-card rounded-xl p-6 border border-[#494949]/10">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp size={20} className="text-[#FD4E59]" />
            <p className="text-sm text-[#6D7069]">Productive Time</p>
          </div>
          <p className="text-3xl font-bold text-[#161916]">{employeeData.productive}</p>
          <p className="text-sm text-green-600 mt-2">+45m from yesterday</p>
        </div>

        <div className="bg-card rounded-xl p-6 border border-[#494949]/10">
          <div className="flex items-center gap-2 mb-2">
            <Clock size={20} className="text-[#FFAB28]" />
            <p className="text-sm text-[#6D7069]">Idle Time</p>
          </div>
          <p className="text-3xl font-bold text-[#161916]">{employeeData.idle}</p>
          <p className="text-sm text-[#6D7069] mt-2">Below team average</p>
        </div>

        <div className="bg-card rounded-xl p-6 border border-[#494949]/10">
          <div className="flex items-center gap-2 mb-2">
            <Clock size={20} className="text-[#6D7069]" />
            <p className="text-sm text-[#6D7069]">Meeting Time</p>
          </div>
          <p className="text-3xl font-bold text-[#161916]">{employeeData.meetings}</p>
          <p className="text-sm text-[#6D7069] mt-2">2 meetings today</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content - Charts */}
        <div className="lg:col-span-2 space-y-6">
          <ChartCard title="Productivity Trend (9 Days)" subtitle="Daily performance tracking">
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={productivityTrend}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FD4E59" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#FD4E59" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#494949" opacity={0.1} />
                <XAxis dataKey="date" stroke="#6D7069" />
                <YAxis stroke="#6D7069" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: "#FDF8F4", 
                    border: "1px solid #494949",
                    borderRadius: "8px" 
                  }} 
                />
                <Area 
                  type="monotone" 
                  dataKey="score" 
                  stroke="#FD4E59" 
                  strokeWidth={3}
                  fill="url(#colorScore)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="Tool Usage Analysis" subtitle="Time spent by application (hours)">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={toolUsageData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#494949" opacity={0.1} />
                <XAxis type="number" stroke="#6D7069" />
                <YAxis dataKey="tool" type="category" stroke="#6D7069" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: "#FDF8F4", 
                    border: "1px solid #494949",
                    borderRadius: "8px" 
                  }} 
                />
                <Bar dataKey="hours" fill="#FD4E59" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="Idle Time Pattern" subtitle="Idle percentage by hour">
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={idlePattern}>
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
                  dataKey="idle" 
                  stroke="#FFAB28" 
                  strokeWidth={2}
                  dot={{ fill: "#FFAB28", r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        {/* Sidebar - AI Insights */}
        <div className="space-y-6">
          <div className="bg-card rounded-xl p-6 border border-[#494949]/10">
            <h3 className="text-lg font-semibold text-[#161916] mb-4">AI Coaching Insights</h3>
            <div className="space-y-4">
              {aiInsights.map((insight, index) => (
                <div
                  key={index}
                  className={`p-4 rounded-lg border ${
                    insight.type === "positive"
                      ? "bg-green-50 border-green-200"
                      : insight.type === "warning"
                      ? "bg-[#FFAB28]/10 border-[#FFAB28]/30"
                      : "bg-blue-50 border-blue-200"
                  }`}
                >
                  <div className="flex items-start gap-2 mb-2">
                    {insight.type === "positive" ? (
                      <Award size={16} className="text-green-600 mt-0.5" />
                    ) : insight.type === "warning" ? (
                      <AlertCircle size={16} className="text-[#FFAB28] mt-0.5" />
                    ) : (
                      <TrendingUp size={16} className="text-blue-600 mt-0.5" />
                    )}
                    <h4 className="font-medium text-[#161916] text-sm">{insight.title}</h4>
                  </div>
                  <p className="text-xs text-[#6D7069]">{insight.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-card rounded-xl p-6 border border-[#494949]/10">
            <h3 className="text-lg font-semibold text-[#161916] mb-4">Recommendations</h3>
            <div className="space-y-3">
              <button className="w-full text-left px-4 py-3 bg-[#FFF0DC] rounded-lg hover:bg-[#FFAB28]/20 transition-colors">
                <p className="text-sm font-medium text-[#161916]">Schedule 1-on-1 Check-in</p>
                <p className="text-xs text-[#6D7069] mt-1">Discuss performance trends</p>
              </button>
              <button className="w-full text-left px-4 py-3 bg-[#FFF0DC] rounded-lg hover:bg-[#FFAB28]/20 transition-colors">
                <p className="text-sm font-medium text-[#161916]">Review Meeting Schedule</p>
                <p className="text-xs text-[#6D7069] mt-1">Optimize meeting time</p>
              </button>
              <button className="w-full text-left px-4 py-3 bg-[#FFF0DC] rounded-lg hover:bg-[#FFAB28]/20 transition-colors">
                <p className="text-sm font-medium text-[#161916]">Send Recognition</p>
                <p className="text-xs text-[#6D7069] mt-1">Acknowledge strong performance</p>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
