import { KPICard } from "../components/KPICard";
import { ChartCard } from "../components/ChartCard";
import { Users, TrendingUp, Clock, MapPin } from "lucide-react";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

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
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[#161916]">Workforce Management</h1>
          <p className="text-[#6D7069] mt-1">Operational workforce analytics and insights</p>
        </div>
        <div className="flex items-center gap-4">
          <select className="px-4 py-2 bg-[#FDF8F4] border border-[#494949]/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FD4E59]">
            <option>This Week</option>
            <option>Last Week</option>
            <option>This Month</option>
          </select>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard
          title="Total Workforce"
          value="373"
          change="12 new this week"
          changeType="positive"
          icon={Users}
          color="#FD4E59"
        />
        <KPICard
          title="Overall Productivity"
          value="84.2%"
          change="+1.8% from last week"
          changeType="positive"
          icon={TrendingUp}
          color="#FFAB28"
        />
        <KPICard
          title="Avg Work Hours/Day"
          value="7.2h"
          change="Within expected range"
          changeType="neutral"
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

      {/* Charts Row 1 */}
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

      {/* Charts Row 2 */}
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

      {/* Productivity Heatmap */}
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
    </div>
  );
}
