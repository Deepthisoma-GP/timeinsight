import { Link, useLocation } from "react-router";
import { Check, Circle } from "lucide-react";

interface JourneyStep {
  path: string;
  label: string;
  description: string;
}

const journeySteps: JourneyStep[] = [
  { path: "/extension/login", label: "1. Extension Login", description: "Open TikTok extension" },
  { path: "/extension/identity", label: "2. Identity Verification", description: "Confirm operator profile" },
  { path: "/extension/tracking", label: "3. Active Tracking", description: "Monitor TikTok web activity" },
  { path: "/agent", label: "4. Agent Dashboard", description: "Personal productivity" },
  { path: "/supervisor", label: "5. Supervisor View", description: "Team management" },
  { path: "/admin", label: "6. Admin Console", description: "System configuration" },
];

export function JourneyProgress() {
  const location = useLocation();
  
  const currentStepIndex = journeySteps.findIndex(step => step.path === location.pathname);
  const nextStep = currentStepIndex >= 0 && currentStepIndex < journeySteps.length - 1 
    ? journeySteps[currentStepIndex + 1] 
    : null;
  
  const isComplete = currentStepIndex === journeySteps.length - 1;

  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 z-40 w-full max-w-6xl px-4">
      <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-lg border border-[#494949]/20 p-3 md:p-4">
        <div className="flex items-center justify-between gap-2 md:gap-4">
          {/* Progress Steps */}
          <div className="flex items-center gap-1 md:gap-3 flex-1 overflow-x-auto scrollbar-hide">
            {journeySteps.map((step, index) => {
              const isCompleted = index < currentStepIndex;
              const isCurrent = index === currentStepIndex;
              
              return (
                <div key={step.path} className="flex items-center gap-1 md:gap-2 flex-shrink-0">
                  <Link
                    to={step.path}
                    className={`flex items-center gap-2 px-2 md:px-3 py-1.5 md:py-2 rounded-lg transition-all text-xs md:text-sm ${
                      isCurrent
                        ? "bg-[#FD4E59] text-white shadow-md scale-105"
                        : isCompleted
                        ? "bg-green-100 text-green-700 hover:bg-green-200"
                        : "bg-[#FDF8F4] text-[#6D7069] hover:bg-[#FFF0DC]"
                    }`}
                  >
                    <div className="flex items-center justify-center w-4 h-4 md:w-5 md:h-5 flex-shrink-0">
                      {isCompleted ? (
                        <Check size={14} className="md:w-4 md:h-4" />
                      ) : (
                        <Circle size={14} className="md:w-4 md:h-4" fill={isCurrent ? "currentColor" : "none"} />
                      )}
                    </div>
                    <div className="hidden md:block">
                      <p className="text-xs font-semibold leading-tight whitespace-nowrap">{step.label}</p>
                      <p className="text-xs opacity-80 leading-tight">{step.description}</p>
                    </div>
                    <span className="md:hidden font-semibold">{index + 1}</span>
                  </Link>
                  {index < journeySteps.length - 1 && (
                    <div className={`w-2 md:w-6 h-0.5 flex-shrink-0 ${isCompleted ? "bg-green-400" : "bg-[#494949]/20"}`}></div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Next Button or Completion */}
          {isComplete ? (
            <div className="flex items-center gap-2 px-3 md:px-4 py-2 bg-green-500 text-white rounded-lg shadow-md whitespace-nowrap">
              <Check size={16} />
              <span className="text-xs md:text-sm font-semibold hidden md:inline">Journey Complete!</span>
              <span className="text-xs md:text-sm font-semibold md:hidden">Done!</span>
            </div>
          ) : nextStep && (
            <Link
              to={nextStep.path}
              className="flex items-center gap-1 md:gap-2 px-3 md:px-4 py-2 bg-[#FD4E59] text-white rounded-lg hover:bg-[#FD4E59]/90 transition-colors whitespace-nowrap shadow-md flex-shrink-0"
            >
              <span className="text-xs md:text-sm font-semibold hidden lg:inline">Next: {nextStep.label}</span>
              <span className="text-xs md:text-sm font-semibold lg:hidden">Next</span>
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="flex-shrink-0 md:w-4 md:h-4">
                <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
