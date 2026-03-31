import { useState, useEffect } from "react";
import { Clock, CheckCircle, TrendingUp, ExternalLink } from "lucide-react";
import { Link } from "react-router";
import { JourneyProgress } from "../../components/JourneyProgress";

export function ExtensionTracking() {
  const [sessionTime, setSessionTime] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSessionTime((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, "0")}:${minutes
      .toString()
      .padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <>
      <JourneyProgress />
      <div className="min-h-screen bg-[#FFFDFF] flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="bg-card rounded-2xl shadow-lg p-8 border border-[#494949]/10">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-[#FD4E59] rounded-full mb-4 relative">
                <Clock size={32} className="text-white" />
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white animate-pulse"></div>
              </div>
              <h1 className="text-2xl font-bold text-[#161916] mb-2">TimeInsight</h1>
              <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-4 py-2 rounded-full">
                <CheckCircle size={16} />
                <span className="text-sm">Tracking Active</span>
              </div>
            </div>

            <div className="space-y-6">
              {/* Session Timer */}
              <div className="bg-gradient-to-br from-[#FD4E59] to-[#FFAB28] rounded-xl p-6 text-white text-center">
                <p className="text-sm opacity-90 mb-2">Session Time</p>
                <p className="text-4xl font-bold font-mono">{formatTime(sessionTime)}</p>
              </div>

              {/* Productivity Summary */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#FFF0DC] rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp size={16} className="text-[#FD4E59]" />
                    <p className="text-xs text-[#6D7069]">Productive Time</p>
                  </div>
                  <p className="text-2xl font-bold text-[#161916]">4h 23m</p>
                </div>

                <div className="bg-[#FFF0DC] rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock size={16} className="text-[#FFAB28]" />
                    <p className="text-xs text-[#6D7069]">Break Time</p>
                  </div>
                  <p className="text-2xl font-bold text-[#161916]">42m</p>
                </div>
              </div>

              {/* Productivity Score */}
              <div className="bg-[#FDF8F4] rounded-lg p-4 border border-[#494949]/10">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-sm text-[#6D7069]">Today's Productivity Score</p>
                  <p className="text-2xl font-bold text-[#FD4E59]">87%</p>
                </div>
                <div className="w-full bg-[#FFF0DC] rounded-full h-3 overflow-hidden">
                  <div className="bg-gradient-to-r from-[#FD4E59] to-[#FFAB28] h-full rounded-full" style={{ width: "87%" }}></div>
                </div>
              </div>

              {/* Open Dashboard Link */}
              <Link
                to="/agent"
                className="flex items-center justify-center gap-2 w-full bg-[#161916] text-white py-3 rounded-lg hover:bg-[#494949] transition-colors"
              >
                <span>Open Full Dashboard</span>
                <ExternalLink size={16} />
              </Link>
            </div>

            <div className="mt-6 pt-6 border-t border-[#494949]/10">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#6D7069]">Employee: Michael Rodriguez</span>
                <span className="text-[#6D7069]">EMP-2847</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}