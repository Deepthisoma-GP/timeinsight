import { useState } from "react";
import { useNavigate } from "react-router";
import { Clock } from "lucide-react";
import { JourneyProgress } from "../../components/JourneyProgress";

export function ExtensionLogin() {
  const [employeeId, setEmployeeId] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (employeeId) {
      navigate("/extension/identity");
    }
  };

  return (
    <>
      <JourneyProgress />
      <div className="min-h-screen bg-[#FFFDFF] flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          {/* Demo Journey Banner */}
          <div className="bg-gradient-to-r from-[#FD4E59] to-[#FFAB28] text-white rounded-2xl p-6 mb-6 shadow-lg">
            <div className="flex items-start gap-3">
              <div className="bg-white/20 rounded-full p-2 mt-1">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M10 2L12.5 7.5L18 8.5L14 12.5L15 18L10 15.5L5 18L6 12.5L2 8.5L7.5 7.5L10 2Z" fill="currentColor"/>
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-lg mb-2">🎯 Interactive Demo Journey</h3>
                <p className="text-sm text-white/90 leading-relaxed">
                  Experience the complete TimeInsight platform! Follow the guided path from agent onboarding → personal dashboard → supervisor tools → admin configuration.
                </p>
                <div className="mt-3 flex items-center gap-2 text-xs bg-white/10 rounded-lg px-3 py-2 w-fit">
                  <Clock size={14} />
                  <span>~2 minutes to complete</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-card rounded-2xl shadow-lg p-8 border border-[#494949]/10">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-[#FD4E59] rounded-full mb-4">
                <Clock size={32} className="text-white" />
              </div>
              <h1 className="text-2xl font-bold text-[#161916] mb-2">TimeInsight</h1>
              <p className="text-[#6D7069]">Browser Extension Setup</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm mb-2 text-[#161916]">
                  Employee ID
                </label>
                <input
                  type="text"
                  value={employeeId}
                  onChange={(e) => setEmployeeId(e.target.value)}
                  placeholder="Enter your employee ID"
                  className="w-full px-4 py-3 bg-[#FDF8F4] rounded-lg border border-[#494949]/20 focus:outline-none focus:ring-2 focus:ring-[#FD4E59]"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#FD4E59] text-white py-3 rounded-lg hover:bg-[#FD4E59]/90 transition-colors"
              >
                Start Tracking
              </button>
            </form>

            <div className="mt-6 pt-6 border-t border-[#494949]/10">
              <p className="text-xs text-[#6D7069] text-center">
                Your activity will be tracked for productivity insights
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}