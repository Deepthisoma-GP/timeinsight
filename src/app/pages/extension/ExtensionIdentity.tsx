import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowRight, Briefcase, ShieldCheck, User, UserCheck } from "lucide-react";
import { ExtensionBrowserShell } from "./ExtensionBrowserShell";
import { employeeData } from "./extensionData";
import { AwayReasonModal } from "./AwayReasonModal";

export function ExtensionIdentity() {
  const navigate = useNavigate();
  const [showAwayModal, setShowAwayModal] = useState(false);

  const handleConfirm = () => {
    navigate("/extension/meetings");
  };

  return (
    <>
      <ExtensionBrowserShell
        currentStep="identity"
        title="Validation Confirmation"
        description="Confirm that the employee profile matched by the extension belongs to the active TikTok session."
        compactPopup
      >
        <div className="space-y-5">
          <div className="rounded-3xl border border-[#22c55e]/15 bg-[#22c55e]/10 p-4">
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#161916] text-white">
                <ShieldCheck size={20} />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#161916]">Validation details</p>
                <p className="mt-1 text-sm leading-6 text-[#6D7069]">
                  Confirm the matched employee profile before live tracking starts.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-3 rounded-2xl border border-[#161916]/10 bg-white px-4 py-4">
              <User size={18} className="text-[#FD4E59]" />
              <div className="flex-1">
                <p className="text-xs uppercase tracking-[0.18em] text-[#6D7069]">Name</p>
                <p className="text-sm font-semibold text-[#161916]">{employeeData.name}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-[#161916]/10 bg-white px-4 py-4">
              <ShieldCheck size={18} className="text-[#FD4E59]" />
              <div className="flex-1">
                <p className="text-xs uppercase tracking-[0.18em] text-[#6D7069]">Employee ID</p>
                <p className="text-sm font-semibold text-[#161916]">{employeeData.employeeId}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-[#161916]/10 bg-white px-4 py-4">
              <Briefcase size={18} className="text-[#FD4E59]" />
              <div className="flex-1">
                <p className="text-xs uppercase tracking-[0.18em] text-[#6D7069]">Department</p>
                <p className="text-sm font-semibold text-[#161916]">{employeeData.department}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-[#161916]/10 bg-white px-4 py-4">
              <UserCheck size={18} className="text-[#FD4E59]" />
              <div className="flex-1">
                <p className="text-xs uppercase tracking-[0.18em] text-[#6D7069]">Supervisor</p>
                <p className="text-sm font-semibold text-[#161916]">{employeeData.supervisor}</p>
              </div>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <button
              onClick={handleConfirm}
              className="flex items-center justify-center gap-2 rounded-2xl bg-[#FD4E59] px-4 py-3 text-white transition hover:bg-[#E54551]"
            >
              <span>Confirm and declare meetings</span>
              <ArrowRight size={16} />
            </button>
            <button
              onClick={() => navigate("/extension/login")}
              className="rounded-2xl border border-[#161916]/15 bg-white px-4 py-3 text-[#161916] transition hover:bg-[#FFF2E4]"
            >
              Return to login
            </button>
          </div>

          <button
            onClick={() => setShowAwayModal(true)}
            className="w-full rounded-2xl border border-dashed border-[#161916]/20 px-4 py-3 text-sm text-[#6D7069] transition hover:border-[#FD4E59]/40 hover:text-[#FD4E59]"
          >
            Preview away-from-browser prompt
          </button>
        </div>
      </ExtensionBrowserShell>

      <AwayReasonModal
        open={showAwayModal}
        title="Away From Browser"
        description="You were away from the browser. Please select a reason so the extension can categorize the time correctly."
        onClose={() => setShowAwayModal(false)}
        onSubmit={() => setShowAwayModal(false)}
      />
    </>
  );
}
