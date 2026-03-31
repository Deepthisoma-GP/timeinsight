import { ChartCard } from "../components/ChartCard";
import { Link } from "react-router";
import { ArrowLeft, AlertTriangle, CheckCircle } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";

const comparisonData = [
  { date: "Mar 3", declared: 2.1, actual: 1.8 },
  { date: "Mar 4", declared: 1.9, actual: 1.9 },
  { date: "Mar 5", declared: 2.3, actual: 1.9 },
  { date: "Mar 6", declared: 2.0, actual: 2.0 },
  { date: "Mar 7", declared: 2.5, actual: 2.1 },
  { date: "Mar 8", declared: 1.8, actual: 1.8 },
  { date: "Mar 9", declared: 2.2, actual: 1.7 },
];

const mismatchData = [
  { employee: "Michael Rodriguez", declared: "1.5h", actual: "1.5h", difference: "0h", status: "Match" },
  { employee: "Alex Kumar", declared: "2.5h", actual: "1.8h", difference: "-0.7h", status: "Mismatch" },
  { employee: "Sarah Johnson", declared: "1.2h", actual: "1.2h", difference: "0h", status: "Match" },
  { employee: "David Lee", declared: "2.8h", actual: "2.1h", difference: "-0.7h", status: "Mismatch" },
  { employee: "Emily Chen", declared: "1.4h", actual: "1.4h", difference: "0h", status: "Match" },
  { employee: "James Wilson", declared: "1.6h", actual: "1.6h", difference: "0h", status: "Match" },
  { employee: "Maria Garcia", declared: "1.3h", actual: "1.3h", difference: "0h", status: "Match" },
  { employee: "Lisa Anderson", declared: "2.1h", actual: "1.6h", difference: "-0.5h", status: "Mismatch" },
  { employee: "Tom Bradley", declared: "1.8h", actual: "1.8h", difference: "0h", status: "Match" },
  { employee: "Nina Patel", declared: "2.0h", actual: "1.5h", difference: "-0.5h", status: "Mismatch" },
];

const accuracyByDept = [
  { dept: "Ad Ops", accuracy: 94 },
  { dept: "Customer Service", accuracy: 89 },
  { dept: "Sales", accuracy: 87 },
  { dept: "Marketing", accuracy: 91 },
];

export function MeetingValidation() {
  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link 
          to="/admin" 
          className="p-2 hover:bg-[#FDF8F4] rounded-lg transition-colors"
        >
          <ArrowLeft size={24} />
        </Link>
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-[#161916]">Meeting Validation Dashboard</h1>
          <p className="text-[#6D7069] mt-1">Compare declared vs actual meeting duration from calendar data</p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-card rounded-xl p-6 border border-[#494949]/10">
          <p className="text-sm text-[#6D7069] mb-1">Total Meetings</p>
          <p className="text-3xl font-bold text-[#161916]">1,247</p>
          <p className="text-xs text-green-600 mt-2">This week</p>
        </div>
        <div className="bg-card rounded-xl p-6 border border-[#494949]/10">
          <p className="text-sm text-[#6D7069] mb-1">Validated</p>
          <p className="text-3xl font-bold text-green-600">1,089</p>
          <p className="text-xs text-[#6D7069] mt-2">87.3% accuracy</p>
        </div>
        <div className="bg-card rounded-xl p-6 border border-[#494949]/10">
          <p className="text-sm text-[#6D7069] mb-1">Mismatches</p>
          <p className="text-3xl font-bold text-[#FD4E59]">158</p>
          <p className="text-xs text-[#6D7069] mt-2">12.7% flagged</p>
        </div>
        <div className="bg-card rounded-xl p-6 border border-[#494949]/10">
          <p className="text-sm text-[#6D7069] mb-1">Avg Difference</p>
          <p className="text-3xl font-bold text-[#FFAB28]">18m</p>
          <p className="text-xs text-[#6D7069] mt-2">When mismatch occurs</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="Declared vs Actual Meeting Duration" subtitle="7-day comparison (hours)">
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={comparisonData}>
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
              <Line 
                type="monotone" 
                dataKey="declared" 
                stroke="#FD4E59" 
                strokeWidth={3}
                name="Declared"
                dot={{ fill: "#FD4E59", r: 4 }}
              />
              <Line 
                type="monotone" 
                dataKey="actual" 
                stroke="#6D7069" 
                strokeWidth={3}
                name="Actual (Calendar)"
                dot={{ fill: "#6D7069", r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
          <div className="flex items-center justify-center gap-6 mt-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-[#FD4E59] rounded-full"></div>
              <span className="text-sm text-[#6D7069]">Declared Time</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-[#6D7069] rounded-full"></div>
              <span className="text-sm text-[#6D7069]">Actual (Calendar)</span>
            </div>
          </div>
        </ChartCard>

        <ChartCard title="Accuracy by Department" subtitle="Meeting validation accuracy percentage">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={accuracyByDept}>
              <CartesianGrid strokeDasharray="3 3" stroke="#494949" opacity={0.1} />
              <XAxis dataKey="dept" stroke="#6D7069" />
              <YAxis stroke="#6D7069" domain={[80, 100]} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: "#FDF8F4", 
                  border: "1px solid #494949",
                  borderRadius: "8px" 
                }} 
              />
              <Bar dataKey="accuracy" fill="#FFAB28" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Mismatch Table */}
      <ChartCard 
        title="Meeting Mismatch Report" 
        subtitle="Employees with declared vs actual meeting time differences"
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#494949]/20">
                <th className="text-left py-3 px-4 text-sm text-[#6D7069]">Employee</th>
                <th className="text-center py-3 px-4 text-sm text-[#6D7069]">Declared Time</th>
                <th className="text-center py-3 px-4 text-sm text-[#6D7069]">Actual Time (Calendar)</th>
                <th className="text-center py-3 px-4 text-sm text-[#6D7069]">Difference</th>
                <th className="text-center py-3 px-4 text-sm text-[#6D7069]">Status</th>
              </tr>
            </thead>
            <tbody>
              {mismatchData.map((record, index) => (
                <tr key={index} className="border-b border-[#494949]/10 hover:bg-[#FFF0DC] transition-colors">
                  <td className="py-3 px-4 text-sm font-medium text-[#161916]">{record.employee}</td>
                  <td className="py-3 px-4 text-center text-sm text-[#161916]">{record.declared}</td>
                  <td className="py-3 px-4 text-center text-sm text-[#161916]">{record.actual}</td>
                  <td className="py-3 px-4 text-center">
                    <span
                      className={`text-sm font-medium ${
                        record.difference === "0h" ? "text-[#6D7069]" : "text-[#FD4E59]"
                      }`}
                    >
                      {record.difference}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    {record.status === "Match" ? (
                      <div className="flex items-center justify-center gap-2">
                        <CheckCircle size={16} className="text-green-600" />
                        <span className="text-sm text-green-600">Match</span>
                      </div>
                    ) : (
                      <div className="flex items-center justify-center gap-2">
                        <AlertTriangle size={16} className="text-[#FD4E59]" />
                        <span className="text-sm text-[#FD4E59]">Mismatch</span>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ChartCard>

      {/* Info Card */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
        <div className="flex items-start gap-3">
          <AlertTriangle size={20} className="text-blue-600 mt-0.5" />
          <div>
            <h4 className="font-medium text-[#161916] mb-1">Meeting Validation Process</h4>
            <p className="text-sm text-[#6D7069] mb-3">
              TimeInsight automatically compares declared meeting time with actual calendar data from integrated systems (e.g., Power BI, Google Calendar, Outlook).
            </p>
            <ul className="text-sm text-[#6D7069] space-y-1">
              <li>• Mismatches are flagged when difference exceeds 15 minutes</li>
              <li>• Calendar integration syncs every 30 minutes</li>
              <li>• Supervisors receive alerts for repeated mismatches</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
