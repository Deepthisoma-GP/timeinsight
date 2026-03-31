import { ChartCard } from "../components/ChartCard";
import { Link } from "react-router";
import { ArrowLeft, Plus, Edit, Trash2, CheckCircle, XCircle, AlertCircle } from "lucide-react";

const urlRules = [
  { url: "dashboard.salesforce.com", category: "Productive", status: "Active", usage: "High" },
  { url: "ads.google.com", category: "Productive", status: "Active", usage: "High" },
  { url: "app.slack.com", category: "Communication", status: "Active", usage: "High" },
  { url: "mail.google.com", category: "Productive", status: "Active", usage: "High" },
  { url: "zoom.us", category: "Meeting", status: "Active", usage: "Medium" },
  { url: "youtube.com", category: "Non-Productive", status: "Active", usage: "Low" },
  { url: "facebook.com", category: "Non-Productive", status: "Active", usage: "Low" },
  { url: "twitter.com", category: "Communication", status: "Active", usage: "Medium" },
  { url: "linkedin.com", category: "Productive", status: "Active", usage: "Medium" },
  { url: "instagram.com", category: "Non-Productive", status: "Active", usage: "Low" },
  { url: "reddit.com", category: "Non-Productive", status: "Active", usage: "Low" },
  { url: "github.com", category: "Productive", status: "Active", usage: "Low" },
  { url: "stackoverflow.com", category: "Productive", status: "Active", usage: "Medium" },
  { url: "analytics.google.com", category: "Productive", status: "Active", usage: "Medium" },
  { url: "drive.google.com", category: "Productive", status: "Active", usage: "High" },
];

export function URLRules() {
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
          <h1 className="text-3xl font-bold text-[#161916]">URL Productivity Rules</h1>
          <p className="text-[#6D7069] mt-1">Define how URLs are categorized for productivity tracking</p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-card rounded-xl p-6 border border-[#494949]/10">
          <p className="text-sm text-[#6D7069] mb-1">Total Rules</p>
          <p className="text-3xl font-bold text-[#161916]">256</p>
        </div>
        <div className="bg-card rounded-xl p-6 border border-[#494949]/10">
          <p className="text-sm text-[#6D7069] mb-1">Productive</p>
          <p className="text-3xl font-bold text-green-600">142</p>
        </div>
        <div className="bg-card rounded-xl p-6 border border-[#494949]/10">
          <p className="text-sm text-[#6D7069] mb-1">Non-Productive</p>
          <p className="text-3xl font-bold text-[#FD4E59]">87</p>
        </div>
        <div className="bg-card rounded-xl p-6 border border-[#494949]/10">
          <p className="text-sm text-[#6D7069] mb-1">Unclassified</p>
          <p className="text-3xl font-bold text-[#FFAB28]">27</p>
        </div>
      </div>

      {/* URL Rules Table */}
      <ChartCard 
        title="URL Classification Rules" 
        subtitle="Manage productivity categories for websites and applications"
        action={
          <div className="flex gap-2">
            <button className="flex items-center gap-2 px-4 py-2 bg-[#FDF8F4] text-[#161916] border border-[#494949]/20 rounded-lg hover:bg-[#FFF0DC] transition-colors">
              <span className="text-sm">Import Rules</span>
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-[#FD4E59] text-white rounded-lg hover:bg-[#FD4E59]/90 transition-colors">
              <Plus size={16} />
              <span className="text-sm">Add Rule</span>
            </button>
          </div>
        }
      >
        {/* Filter Controls */}
        <div className="flex gap-3 mb-6">
          <select className="px-4 py-2 bg-[#FDF8F4] border border-[#494949]/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FD4E59] text-sm">
            <option>All Categories</option>
            <option>Productive</option>
            <option>Non-Productive</option>
            <option>Communication</option>
            <option>Meeting</option>
          </select>
          <select className="px-4 py-2 bg-[#FDF8F4] border border-[#494949]/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FD4E59] text-sm">
            <option>All Status</option>
            <option>Active</option>
            <option>Inactive</option>
          </select>
          <input
            type="text"
            placeholder="Search URLs..."
            className="flex-1 px-4 py-2 bg-[#FDF8F4] border border-[#494949]/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FD4E59] text-sm"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#494949]/20">
                <th className="text-left py-3 px-4 text-sm text-[#6D7069]">URL / Domain</th>
                <th className="text-left py-3 px-4 text-sm text-[#6D7069]">Category</th>
                <th className="text-center py-3 px-4 text-sm text-[#6D7069]">Status</th>
                <th className="text-center py-3 px-4 text-sm text-[#6D7069]">Usage</th>
                <th className="text-right py-3 px-4 text-sm text-[#6D7069]">Actions</th>
              </tr>
            </thead>
            <tbody>
              {urlRules.map((rule, index) => (
                <tr key={index} className="border-b border-[#494949]/10 hover:bg-[#FFF0DC] transition-colors">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-[#FD4E59] rounded-full"></div>
                      <span className="text-sm font-mono text-[#161916]">{rule.url}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs ${
                        rule.category === "Productive"
                          ? "bg-green-100 text-green-700"
                          : rule.category === "Non-Productive"
                          ? "bg-red-100 text-red-700"
                          : rule.category === "Communication"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-purple-100 text-purple-700"
                      }`}
                    >
                      {rule.category}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    {rule.status === "Active" ? (
                      <CheckCircle size={18} className="text-green-600 mx-auto" />
                    ) : (
                      <XCircle size={18} className="text-[#6D7069] mx-auto" />
                    )}
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs ${
                        rule.usage === "High"
                          ? "bg-[#FD4E59]/20 text-[#FD4E59]"
                          : rule.usage === "Medium"
                          ? "bg-[#FFAB28]/20 text-[#FFAB28]"
                          : "bg-[#6D7069]/20 text-[#6D7069]"
                      }`}
                    >
                      {rule.usage}
                    </span>
                  </td>
                  <td className="py-3 px-4">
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
          <p className="text-sm text-[#6D7069]">Showing 15 of 256 rules</p>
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

      {/* Info Card */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
        <div className="flex items-start gap-3">
          <AlertCircle size={20} className="text-blue-600 mt-0.5" />
          <div>
            <h4 className="font-medium text-[#161916] mb-1">URL Classification Guidelines</h4>
            <p className="text-sm text-[#6D7069] mb-3">
              URLs are automatically categorized using pattern matching and ML. You can override any classification manually.
            </p>
            <ul className="text-sm text-[#6D7069] space-y-1">
              <li>• <strong>Productive:</strong> Work-related tools and applications</li>
              <li>• <strong>Non-Productive:</strong> Social media, entertainment, and personal sites</li>
              <li>• <strong>Communication:</strong> Messaging and collaboration tools</li>
              <li>• <strong>Meeting:</strong> Video conferencing platforms</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
