import { ChartCard } from "../components/ChartCard";
import { KPICard } from "../components/KPICard";
import { TrendingUp, Brain, AlertCircle, Sparkles } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from "recharts";

const historicalData = [
  { date: "Mar 1", actual: 84 },
  { date: "Mar 2", actual: 86 },
  { date: "Mar 3", actual: 83 },
  { date: "Mar 4", actual: 87 },
  { date: "Mar 5", actual: 89 },
  { date: "Mar 6", actual: 85 },
  { date: "Mar 7", actual: 88 },
  { date: "Mar 8", actual: 87 },
  { date: "Mar 9", actual: 85 },
];

const predictionData = [
  { date: "Mar 9", actual: 85, predicted: 85 },
  { date: "Mar 10", actual: null, predicted: 86 },
  { date: "Mar 11", actual: null, predicted: 88 },
  { date: "Mar 12", actual: null, predicted: 87 },
  { date: "Mar 13", actual: null, predicted: 89 },
  { date: "Mar 14", actual: null, predicted: 91 },
  { date: "Mar 15", actual: null, predicted: 90 },
  { date: "Mar 16", actual: null, predicted: 92 },
];

const factors = [
  { factor: "Team Size", impact: "+2.3%", trend: "positive" },
  { factor: "Meeting Load", impact: "-1.8%", trend: "negative" },
  { factor: "Tool Adoption", impact: "+3.1%", trend: "positive" },
  { factor: "Training Hours", impact: "+1.5%", trend: "positive" },
  { factor: "Weekend Effect", impact: "-2.0%", trend: "negative" },
];

const aiRecommendations = [
  {
    title: "Optimize Meeting Schedule",
    description: "Reduce meeting overlap during peak productivity hours (10am-12pm) to increase productivity by estimated 3-4%.",
    priority: "high",
  },
  {
    title: "Team Training Investment",
    description: "Increase Salesforce training by 15% to improve tool efficiency. Expected ROI: 2.5% productivity gain.",
    priority: "medium",
  },
  {
    title: "Shift Distribution",
    description: "Consider redistributing 8 employees from evening to morning shift based on historical performance patterns.",
    priority: "medium",
  },
  {
    title: "Break Time Optimization",
    description: "Current break patterns show opportunity to implement structured break times for 5% improvement.",
    priority: "low",
  },
];

export function ProductivityPrediction() {
  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[#161916]">AI Productivity Prediction</h1>
          <p className="text-[#6D7069] mt-1">Machine learning forecasts and insights</p>
        </div>
        <div className="flex items-center gap-3 px-4 py-2 bg-gradient-to-r from-[#FD4E59] to-[#FFAB28] rounded-lg text-white">
          <Sparkles size={20} />
          <span className="font-medium">AI Powered</span>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard
          title="Current Productivity"
          value="85.2%"
          change="As of today"
          changeType="neutral"
          icon={TrendingUp}
          color="#FD4E59"
        />
        <KPICard
          title="7-Day Forecast"
          value="88.4%"
          change="+3.2% predicted increase"
          changeType="positive"
          icon={Brain}
          color="#FFAB28"
        />
        <KPICard
          title="Prediction Accuracy"
          value="94.6%"
          change="Model confidence"
          changeType="positive"
          icon={Sparkles}
          color="#6D7069"
        />
        <KPICard
          title="Risk Factors"
          value="2"
          change="Requires attention"
          changeType="negative"
          icon={AlertCircle}
          color="#FD4E59"
        />
      </div>

      {/* Main Prediction Chart */}
      <ChartCard 
        title="Productivity Forecast" 
        subtitle="AI-predicted productivity trend for the next 7 days"
        action={
          <div className="flex items-center gap-2 text-xs">
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-[#FD4E59] rounded"></div>
              <span className="text-[#6D7069]">Actual</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-[#FFAB28] rounded"></div>
              <span className="text-[#6D7069]">Predicted</span>
            </div>
          </div>
        }
      >
        <ResponsiveContainer width="100%" height={400}>
          <AreaChart data={predictionData}>
            <defs>
              <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#FD4E59" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#FD4E59" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#FFAB28" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#FFAB28" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#494949" opacity={0.1} />
            <XAxis dataKey="date" stroke="#6D7069" />
            <YAxis stroke="#6D7069" domain={[80, 95]} />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: "#FDF8F4", 
                border: "1px solid #494949",
                borderRadius: "8px" 
              }} 
            />
            <Area 
              type="monotone" 
              dataKey="actual" 
              stroke="#FD4E59" 
              strokeWidth={3}
              fill="url(#colorActual)"
            />
            <Area 
              type="monotone" 
              dataKey="predicted" 
              stroke="#FFAB28" 
              strokeWidth={3}
              strokeDasharray="5 5"
              fill="url(#colorPredicted)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </ChartCard>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Contributing Factors */}
        <ChartCard title="Contributing Factors" subtitle="Key factors influencing predictions">
          <div className="space-y-3">
            {factors.map((item, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 bg-[#FFF0DC] rounded-lg"
              >
                <div className="flex items-center gap-3">
                  {item.trend === "positive" ? (
                    <TrendingUp size={20} className="text-green-600" />
                  ) : (
                    <AlertCircle size={20} className="text-[#FD4E59]" />
                  )}
                  <span className="text-sm font-medium text-[#161916]">{item.factor}</span>
                </div>
                <span
                  className={`text-sm font-bold ${
                    item.trend === "positive" ? "text-green-600" : "text-[#FD4E59]"
                  }`}
                >
                  {item.impact}
                </span>
              </div>
            ))}
          </div>
        </ChartCard>

        {/* Historical Performance */}
        <ChartCard title="Historical Performance" subtitle="Last 9 days actual productivity">
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={historicalData}>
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
                dataKey="actual" 
                stroke="#6D7069" 
                strokeWidth={3}
                dot={{ fill: "#6D7069", r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* AI Recommendations */}
      <ChartCard 
        title="AI-Generated Recommendations" 
        subtitle="Actionable insights to improve productivity"
        action={
          <div className="flex items-center gap-2 px-3 py-1 bg-[#FFF0DC] rounded-full">
            <Brain size={14} className="text-[#FD4E59]" />
            <span className="text-xs text-[#6D7069]">ML Powered</span>
          </div>
        }
      >
        <div className="space-y-4">
          {aiRecommendations.map((rec, index) => (
            <div
              key={index}
              className="p-4 border border-[#494949]/10 rounded-lg hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between mb-2">
                <h4 className="font-medium text-[#161916]">{rec.title}</h4>
                <span
                  className={`px-3 py-1 rounded-full text-xs ${
                    rec.priority === "high"
                      ? "bg-[#FD4E59]/20 text-[#FD4E59]"
                      : rec.priority === "medium"
                      ? "bg-[#FFAB28]/20 text-[#FFAB28]"
                      : "bg-[#6D7069]/20 text-[#6D7069]"
                  }`}
                >
                  {rec.priority.toUpperCase()}
                </span>
              </div>
              <p className="text-sm text-[#6D7069]">{rec.description}</p>
              <button className="mt-3 text-sm text-[#FD4E59] hover:underline">
                View Details →
              </button>
            </div>
          ))}
        </div>
      </ChartCard>
    </div>
  );
}
