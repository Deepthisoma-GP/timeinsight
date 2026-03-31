import { KPICard } from "../components/KPICard";
import { ChartCard } from "../components/ChartCard";
import { TrendingUp, Clock, AlertTriangle, Video, Users } from "lucide-react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Link } from "react-router";

const teamTrend = [
  { day: "Mon", score: 84 },
  { day: "Tue", score: 86 },
  { day: "Wed", score: 83 },
  { day: "Thu", score: 88 },
  { day: "Fri", score: 85 },
  { day: "Sat", score: 82 },
  { day: "Sun", score: 79 },
];

const employeeDistribution = [
  { name: "90-100", count: 12 },
  { name: "80-89", count: 28 },
  { name: "70-79", count: 15 },
  { name: "60-69", count: 8 },
  { name: "<60", count: 3 },
];

const teamMembers = [
  { id: "2847", name: "Michael Rodriguez", score: 87, productive: "6.4h", idle: "8%", meetings: "1.5h", mismatch: false },
  { id: "2891", name: "Sarah Johnson", score: 92, productive: "7.2h", idle: "5%", meetings: "1.2h", mismatch: false },
  { id: "2756", name: "Alex Kumar", score: 78, productive: "5.8h", idle: "15%", meetings: "2.1h", mismatch: true },
  { id: "3012", name: "Emily Chen", score: 89, productive: "6.9h", idle: "7%", meetings: "1.4h", mismatch: false },
  { id: "2934", name: "James Wilson", score: 85, productive: "6.5h", idle: "9%", meetings: "1.6h", mismatch: false },
  { id: "2821", name: "Maria Garcia", score: 91, productive: "7.1h", idle: "6%", meetings: "1.3h", mismatch: false },
  { id: "2998", name: "David Lee", score: 73, productive: "5.2h", idle: "18%", meetings: "2.3h", mismatch: true },
  { id: "3045", name: "Lisa Anderson", score: 88, productive: "6.8h", idle: "8%", meetings: "1.5h", mismatch: false },
];

export function SupervisorDashboard() {
  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[#161916]">Team Performance Dashboard</h1>
          <p className="text-[#6D7069] mt-1">Monitor and manage your team's productivity</p>
        </div>
        <div className="flex items-center gap-4">
          <select className="px-4 py-2 bg-[#FDF8F4] border border-[#494949]/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FD4E59]">
            <option>Last 7 Days</option>
            <option>Last 30 Days</option>
            <option>This Month</option>
          </select>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard
          title="Team Productivity Score"
          value="84.5%"
          change="+3.2% from last week"
          changeType="positive"
          icon={TrendingUp}
          color="#FD4E59"
        />
        <KPICard
          title="Total Productive Hours"
          value="523.4h"
          change="66 employees active"
          changeType="positive"
          icon={Clock}
          color="#FFAB28"
        />
        <KPICard
          title="Avg Idle Time"
          value="9.2%"
          change="-1.5% from last week"
          changeType="positive"
          icon={AlertTriangle}
          color="#6D7069"
        />
        <KPICard
          title="Avg Meeting Time"
          value="18%"
          change="1.5h per employee"
          changeType="neutral"
          icon={Video}
          color="#FD4E59"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="Team Productivity Trend" subtitle="7-day average performance">
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={teamTrend}>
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

        <ChartCard title="Productivity Distribution" subtitle="Number of employees by score range">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={employeeDistribution}>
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
              <Bar dataKey="count" fill="#FD4E59" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Team Members Table */}
      <ChartCard 
        title="Team Members Performance" 
        subtitle="Detailed breakdown by employee"
        action={
          <div className="flex items-center gap-2">
            <Users size={16} className="text-[#6D7069]" />
            <span className="text-sm text-[#6D7069]">66 Active</span>
          </div>
        }
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#494949]/20">
                <th className="text-left py-3 px-4 text-sm text-[#6D7069]">Employee</th>
                <th className="text-center py-3 px-4 text-sm text-[#6D7069]">Score</th>
                <th className="text-center py-3 px-4 text-sm text-[#6D7069]">Productive Hours</th>
                <th className="text-center py-3 px-4 text-sm text-[#6D7069]">Idle Time</th>
                <th className="text-center py-3 px-4 text-sm text-[#6D7069]">Meeting Time</th>
                <th className="text-center py-3 px-4 text-sm text-[#6D7069]">Mismatch</th>
                <th className="text-right py-3 px-4 text-sm text-[#6D7069]">Actions</th>
              </tr>
            </thead>
            <tbody>
              {teamMembers.map((member) => (
                <tr key={member.id} className="border-b border-[#494949]/10 hover:bg-[#FFF0DC] transition-colors">
                  <td className="py-3 px-4">
                    <div>
                      <p className="text-sm font-medium text-[#161916]">{member.name}</p>
                      <p className="text-xs text-[#6D7069]">EMP-{member.id}</p>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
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
                  <td className="py-3 px-4 text-center text-sm text-[#161916]">{member.productive}</td>
                  <td className="py-3 px-4 text-center">
                    <span
                      className={`text-sm ${
                        parseInt(member.idle) > 12 ? "text-[#FD4E59] font-medium" : "text-[#161916]"
                      }`}
                    >
                      {member.idle}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center text-sm text-[#161916]">{member.meetings}</td>
                  <td className="py-3 px-4 text-center">
                    {member.mismatch ? (
                      <AlertTriangle size={18} className="text-[#FD4E59] mx-auto" />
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
