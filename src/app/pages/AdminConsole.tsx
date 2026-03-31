import { KPICard } from "../components/KPICard";
import { ChartCard } from "../components/ChartCard";
import { Users, Activity, TrendingUp, Upload, Plus, Edit, Trash2, RotateCcw, CheckCircle } from "lucide-react";
import { Link } from "react-router";

const employeeData = [
  { id: "2847", name: "Michael Rodriguez", supervisor: "Jennifer Walsh", department: "Ad Operations", shift: "Morning", region: "NA" },
  { id: "2891", name: "Sarah Johnson", supervisor: "Jennifer Walsh", department: "Ad Operations", shift: "Morning", region: "NA" },
  { id: "2756", name: "Alex Kumar", supervisor: "Robert Chen", department: "Customer Service", shift: "Afternoon", region: "APAC" },
  { id: "3012", name: "Emily Chen", supervisor: "Jennifer Walsh", department: "Ad Operations", shift: "Morning", region: "NA" },
  { id: "2934", name: "James Wilson", supervisor: "Maria Santos", department: "Sales", shift: "Afternoon", region: "EMEA" },
  { id: "2821", name: "Maria Garcia", supervisor: "Robert Chen", department: "Customer Service", shift: "Evening", region: "LATAM" },
  { id: "2998", name: "David Lee", supervisor: "Jennifer Walsh", department: "Ad Operations", shift: "Morning", region: "APAC" },
  { id: "3045", name: "Lisa Anderson", supervisor: "Maria Santos", department: "Marketing", shift: "Afternoon", region: "NA" },
  { id: "2889", name: "Tom Bradley", supervisor: "Robert Chen", department: "Customer Service", shift: "Morning", region: "NA" },
  { id: "3067", name: "Nina Patel", supervisor: "Jennifer Walsh", department: "Ad Operations", shift: "Afternoon", region: "APAC" },
];

export function AdminConsole() {
  return (
    <div className="p-8 space-y-6">
      {/* Journey Completion Banner */}
      <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-2xl p-6 shadow-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-start gap-4">
            <div className="bg-white/20 rounded-full p-3">
              <CheckCircle size={32} />
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-2">🎉 Journey Complete!</h2>
              <p className="text-white/90 mb-4">
                You've successfully explored all key components of the TimeInsight platform: from agent onboarding through to administrative configuration.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/extension/login"
                  className="flex items-center gap-2 px-4 py-2 bg-white text-green-600 rounded-lg hover:bg-white/90 transition-colors font-semibold"
                >
                  <RotateCcw size={18} />
                  <span>Restart Journey</span>
                </Link>
                <Link
                  to="/dashboard"
                  className="flex items-center gap-2 px-4 py-2 bg-white/20 text-white rounded-lg hover:bg-white/30 transition-colors border border-white/30"
                >
                  <span>Explore All Screens</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[#161916]">Admin Console</h1>
          <p className="text-[#6D7069] mt-1">System configuration and employee management</p>
        </div>
        <div className="flex gap-3">
          <Link
            to="/admin/urls"
            className="px-4 py-2 bg-[#FDF8F4] text-[#161916] border border-[#494949]/20 rounded-lg hover:bg-[#FFF0DC] transition-colors"
          >
            URL Rules
          </Link>
          <Link
            to="/admin/meetings"
            className="px-4 py-2 bg-[#FDF8F4] text-[#161916] border border-[#494949]/20 rounded-lg hover:bg-[#FFF0DC] transition-colors"
          >
            Meeting Validation
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <KPICard
          title="Total Employees"
          value="373"
          change="12 added this week"
          changeType="positive"
          icon={Users}
          color="#FD4E59"
        />
        <KPICard
          title="Active Sessions"
          value="342"
          change="92% online"
          changeType="positive"
          icon={Activity}
          color="#FFAB28"
        />
        <KPICard
          title="Avg Productivity Score"
          value="84.2%"
          change="+2.1% this week"
          changeType="positive"
          icon={TrendingUp}
          color="#6D7069"
        />
      </div>

      {/* Employee Management */}
      <ChartCard 
        title="Employee Data Management" 
        subtitle="Manage employee information and assignments"
        action={
          <div className="flex gap-2">
            <button className="flex items-center gap-2 px-4 py-2 bg-[#FDF8F4] text-[#161916] border border-[#494949]/20 rounded-lg hover:bg-[#FFF0DC] transition-colors">
              <Upload size={16} />
              <span className="text-sm">Import CSV</span>
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-[#FD4E59] text-white rounded-lg hover:bg-[#FD4E59]/90 transition-colors">
              <Plus size={16} />
              <span className="text-sm">Add Employee</span>
            </button>
          </div>
        }
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#494949]/20">
                <th className="text-left py-3 px-4 text-sm text-[#6D7069]">Employee ID</th>
                <th className="text-left py-3 px-4 text-sm text-[#6D7069]">Name</th>
                <th className="text-left py-3 px-4 text-sm text-[#6D7069]">Supervisor</th>
                <th className="text-left py-3 px-4 text-sm text-[#6D7069]">Department</th>
                <th className="text-left py-3 px-4 text-sm text-[#6D7069]">Shift</th>
                <th className="text-left py-3 px-4 text-sm text-[#6D7069]">Region</th>
                <th className="text-right py-3 px-4 text-sm text-[#6D7069]">Actions</th>
              </tr>
            </thead>
            <tbody>
              {employeeData.map((employee) => (
                <tr key={employee.id} className="border-b border-[#494949]/10 hover:bg-[#FFF0DC] transition-colors">
                  <td className="py-3 px-4 text-sm text-[#161916]">EMP-{employee.id}</td>
                  <td className="py-3 px-4 text-sm font-medium text-[#161916]">{employee.name}</td>
                  <td className="py-3 px-4 text-sm text-[#6D7069]">{employee.supervisor}</td>
                  <td className="py-3 px-4 text-sm text-[#6D7069]">{employee.department}</td>
                  <td className="py-3 px-4">
                    <span className="inline-block px-3 py-1 bg-[#FFF0DC] text-[#161916] rounded-full text-xs">
                      {employee.shift}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm text-[#6D7069]">{employee.region}</td>
                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button className="p-2 hover:bg-[#FFF0DC] rounded-lg transition-colors">
                        <Edit size={16} className="text-[#6D7069]" />
                      </button>
                      <button className="p-2 hover:bg-red-50 rounded-lg transition-colors">
                        <Trash2 size={16} className="text-[#FD4E59]" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4 flex items-center justify-between">
          <p className="text-sm text-[#6D7069]">Showing 10 of 373 employees</p>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-[#FDF8F4] text-[#161916] border border-[#494949]/20 rounded-lg hover:bg-[#FFF0DC] transition-colors text-sm">
              Previous
            </button>
            <button className="px-4 py-2 bg-[#FD4E59] text-white rounded-lg hover:bg-[#FD4E59]/90 transition-colors text-sm">
              Next
            </button>
          </div>
        </div>
      </ChartCard>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-card rounded-xl p-6 border border-[#494949]/10 hover:shadow-md transition-shadow cursor-pointer">
          <div className="w-12 h-12 bg-[#FD4E59]/20 rounded-lg flex items-center justify-center mb-4">
            <Users size={24} className="text-[#FD4E59]" />
          </div>
          <h3 className="font-medium text-[#161916] mb-2">Bulk Operations</h3>
          <p className="text-sm text-[#6D7069] mb-4">Import, export, or update multiple employee records at once</p>
          <button className="text-sm text-[#FD4E59] hover:underline">Manage →</button>
        </div>

        <div className="bg-card rounded-xl p-6 border border-[#494949]/10 hover:shadow-md transition-shadow cursor-pointer">
          <div className="w-12 h-12 bg-[#FFAB28]/20 rounded-lg flex items-center justify-center mb-4">
            <Activity size={24} className="text-[#FFAB28]" />
          </div>
          <h3 className="font-medium text-[#161916] mb-2">System Settings</h3>
          <p className="text-sm text-[#6D7069] mb-4">Configure tracking rules, thresholds, and alert settings</p>
          <button className="text-sm text-[#FD4E59] hover:underline">Configure →</button>
        </div>

        <div className="bg-card rounded-xl p-6 border border-[#494949]/10 hover:shadow-md transition-shadow cursor-pointer">
          <div className="w-12 h-12 bg-[#6D7069]/20 rounded-lg flex items-center justify-center mb-4">
            <TrendingUp size={24} className="text-[#6D7069]" />
          </div>
          <h3 className="font-medium text-[#161916] mb-2">Reports & Analytics</h3>
          <p className="text-sm text-[#6D7069] mb-4">Generate custom reports and export analytics data</p>
          <button className="text-sm text-[#FD4E59] hover:underline">View Reports →</button>
        </div>
      </div>
    </div>
  );
}