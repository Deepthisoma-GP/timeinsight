import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowRight } from "lucide-react";
import { ExtensionBrowserShell } from "./ExtensionBrowserShell";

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
    <ExtensionBrowserShell
      currentStep="login"
      title="Employee Login"
      description="Open the toolbar extension and enter the employee details to start the verification flow."
      defaultOpen={false}
      compactPopup
    >
      <div className="space-y-4">
        <div>
          <h1 className="text-xl font-semibold text-[#161916]">Enter employee details</h1>
          <p className="mt-1 text-sm text-[#6D7069]">Continue to validation.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-2 block text-sm text-[#161916]">Employee ID</label>
            <input
              type="text"
              value={employeeId}
              onChange={(e) => setEmployeeId(e.target.value)}
              placeholder="Enter your employee ID"
              className="w-full rounded-2xl border border-[#161916]/15 bg-white px-4 py-3 text-[#161916] outline-none transition focus:border-[#FD4E59] focus:ring-2 focus:ring-[#FD4E59]/20"
              required
            />
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#FD4E59] px-4 py-3 text-white transition hover:bg-[#E54551]"
          >
            <span>Continue to validation</span>
            <ArrowRight size={16} />
          </button>
        </form>
      </div>
    </ExtensionBrowserShell>
  );
}
