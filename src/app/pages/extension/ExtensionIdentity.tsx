import { useState } from "react";
import { useNavigate } from "react-router";
import { Clock, User, Briefcase, UserCheck } from "lucide-react";
import { JourneyProgress } from "../../components/JourneyProgress";

export function ExtensionIdentity() {
  const navigate = useNavigate();
  const [showAwayModal, setShowAwayModal] = useState(false);

  const employeeData = {
    name: "Michael Rodriguez",
    employeeId: "EMP-2847",
    department: "Ad Operations",
    supervisor: "Jennifer Walsh",
  };

  const handleConfirm = () => {
    navigate("/extension/tracking");
  };

  const awayReasons = [
    "Break",
    "Lunch",
    "Coaching",
    "Huddle",
    "Meeting",
    "Restroom",
  ];

  return (
    <>
      <JourneyProgress />
      <div className="min-h-screen bg-[#FFFDFF] flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="bg-card rounded-2xl shadow-lg p-8 border border-[#494949]/10">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-[#FD4E59] rounded-full mb-4">
                <Clock size={32} className="text-white" />
              </div>
              <h1 className="text-2xl font-bold text-[#161916] mb-2">Confirm Identity</h1>
              <p className="text-[#6D7069]">Please verify your details</p>
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3 p-4 bg-[#FFF0DC] rounded-lg">
                <User size={20} className="text-[#FD4E59]" />
                <div className="flex-1">
                  <p className="text-xs text-[#6D7069]">Name</p>
                  <p className="font-medium text-[#161916]">{employeeData.name}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-[#FFF0DC] rounded-lg">
                <Briefcase size={20} className="text-[#FD4E59]" />
                <div className="flex-1">
                  <p className="text-xs text-[#6D7069]">Department</p>
                  <p className="font-medium text-[#161916]">{employeeData.department}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-[#FFF0DC] rounded-lg">
                <UserCheck size={20} className="text-[#FD4E59]" />
                <div className="flex-1">
                  <p className="text-xs text-[#6D7069]">Supervisor</p>
                  <p className="font-medium text-[#161916]">{employeeData.supervisor}</p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <button
                onClick={handleConfirm}
                className="w-full bg-[#FD4E59] text-white py-3 rounded-lg hover:bg-[#FD4E59]/90 transition-colors"
              >
                Confirm & Start Tracking
              </button>
              <button
                onClick={() => navigate("/extension/login")}
                className="w-full bg-[#FDF8F4] text-[#161916] py-3 rounded-lg border border-[#494949]/20 hover:bg-[#FFF0DC] transition-colors"
              >
                Cancel
              </button>
            </div>

            <div className="mt-6">
              <button
                onClick={() => setShowAwayModal(true)}
                className="w-full text-sm text-[#FD4E59] hover:underline"
              >
                Test Away From Browser Popup
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Away From Browser Modal */}
      {showAwayModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full">
            <h2 className="text-xl font-bold text-[#161916] mb-4">Away From Browser</h2>
            <p className="text-[#6D7069] mb-6">
              You were away from the browser. Please select a reason:
            </p>

            <div className="grid grid-cols-2 gap-3 mb-6">
              {awayReasons.map((reason) => (
                <button
                  key={reason}
                  onClick={() => setShowAwayModal(false)}
                  className="px-4 py-3 bg-[#FDF8F4] text-[#161916] rounded-lg border border-[#494949]/20 hover:bg-[#FD4E59] hover:text-white transition-colors"
                >
                  {reason}
                </button>
              ))}
            </div>

            <button
              onClick={() => setShowAwayModal(false)}
              className="w-full bg-[#FD4E59] text-white py-3 rounded-lg hover:bg-[#FD4E59]/90 transition-colors"
            >
              Submit
            </button>
          </div>
        </div>
      )}
    </>
  );
}