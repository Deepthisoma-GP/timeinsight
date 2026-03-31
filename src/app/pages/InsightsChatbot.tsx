import { useState } from "react";
import { Send, Bot, User, Sparkles, TrendingDown, Users, AlertCircle } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

interface Message {
  id: number;
  type: "user" | "bot";
  content: string;
  chart?: {
    type: string;
    data: any[];
  };
}

const suggestedQuestions = [
  "Why did productivity drop yesterday?",
  "Which team has highest idle time?",
  "Show agents with meeting mismatches",
  "What's the average productivity by shift?",
  "Who are the top 5 performers this week?",
  "Show productivity trend for Ad Operations",
];

export function InsightsChatbot() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      type: "bot",
      content: "Hello! I'm your TimeInsight AI assistant. I can help you analyze workforce productivity data, identify trends, and answer questions about your team's performance. What would you like to know?",
    },
  ]);
  const [input, setInput] = useState("");

  const handleSendMessage = (question?: string) => {
    const messageText = question || input;
    if (!messageText.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      type: "user",
      content: messageText,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");

    // Simulate AI response
    setTimeout(() => {
      let botResponse: Message;

      if (messageText.toLowerCase().includes("productivity drop") || messageText.toLowerCase().includes("drop yesterday")) {
        botResponse = {
          id: messages.length + 2,
          type: "bot",
          content: "I analyzed yesterday's productivity data and found a 4.2% drop from the previous day. Here are the key contributing factors:\n\n• **Meeting Overload**: Team meetings increased by 35% (2.8h avg vs 1.9h normal)\n• **System Downtime**: Salesforce was down for 42 minutes during peak hours\n• **Staffing**: 12 employees were out sick, increasing workload for others\n• **Idle Time**: Afternoon idle time spiked to 15.3% vs 9.2% average\n\nThe good news: Morning productivity remained strong at 88%. I recommend reviewing the meeting schedule and ensuring adequate coverage.",
          chart: {
            type: "bar",
            data: [
              { factor: "Meeting Time", impact: -35 },
              { factor: "System Down", impact: -28 },
              { factor: "Staffing", impact: -22 },
              { factor: "Idle Time", impact: -15 },
            ],
          },
        };
      } else if (messageText.toLowerCase().includes("highest idle time")) {
        botResponse = {
          id: messages.length + 2,
          type: "bot",
          content: "Based on this week's data, here are the teams with the highest idle time:\n\n**1. Customer Service Team** - 14.2% idle time\n• 23 members averaging 1.14h idle per day\n• Primary cause: Long wait times between customer interactions\n\n**2. Sales Team** - 12.8% idle time\n• 18 members averaging 1.02h idle per day\n• Primary cause: Travel time between client meetings\n\n**3. Marketing Team** - 10.5% idle time\n• 15 members averaging 0.84h idle per day\n• Primary cause: Waiting for approval processes\n\nRecommendation: Implement task batching for Customer Service during low-volume periods.",
          chart: {
            type: "bar",
            data: [
              { team: "Customer Service", idle: 14.2 },
              { team: "Sales", idle: 12.8 },
              { team: "Marketing", idle: 10.5 },
              { team: "Ad Operations", idle: 8.3 },
            ],
          },
        };
      } else if (messageText.toLowerCase().includes("meeting mismatch")) {
        botResponse = {
          id: messages.length + 2,
          type: "bot",
          content: "I found 12 employees with meeting time mismatches this week (declared time vs calendar data):\n\n**High Priority (>30min difference):**\n• Alex Kumar: -42 minutes (declared 2.5h, actual 1.8h)\n• David Lee: -38 minutes (declared 2.8h, actual 2.1h)\n• Nina Patel: -35 minutes (declared 2.0h, actual 1.5h)\n\n**Medium Priority (15-30min difference):**\n• Lisa Anderson: -28 minutes\n• Tom Wilson: -22 minutes\n• Sarah Parker: -18 minutes\n\n**Recommendation:** Schedule 1-on-1s with high-priority cases to understand discrepancies and ensure accurate time reporting.",
        };
      } else if (messageText.toLowerCase().includes("top 5 performers") || messageText.toLowerCase().includes("top performers")) {
        botResponse = {
          id: messages.length + 2,
          type: "bot",
          content: "Here are your top 5 performers this week based on productivity score:\n\n**🏆 1. Sarah Johnson** - 94.2%\n• Ad Operations • 7.2h productive time • 98% attendance\n• Strengths: Consistent morning performance, efficient tool usage\n\n**🥈 2. Maria Garcia** - 92.8%\n• Customer Service • 7.1h productive time • 100% attendance\n• Strengths: Low idle time, excellent customer engagement\n\n**🥉 3. Emily Chen** - 91.5%\n• Ad Operations • 6.9h productive time • 100% attendance\n• Strengths: Meeting efficiency, strong collaboration\n\n**4. Lisa Anderson** - 90.3%\n• Marketing • 6.8h productive time • 95% attendance\n\n**5. Michael Rodriguez** - 89.7%\n• Ad Operations • 6.4h productive time • 100% attendance\n\nConsider recognizing these team members publicly to maintain motivation!",
          chart: {
            type: "bar",
            data: [
              { name: "Sarah J.", score: 94.2 },
              { name: "Maria G.", score: 92.8 },
              { name: "Emily C.", score: 91.5 },
              { name: "Lisa A.", score: 90.3 },
              { name: "Michael R.", score: 89.7 },
            ],
          },
        };
      } else {
        botResponse = {
          id: messages.length + 2,
          type: "bot",
          content: "I understand you're asking about workforce insights. Let me help you with that. Could you be more specific? For example:\n\n• Ask about specific teams or employees\n• Inquire about productivity trends over time\n• Request information about idle time or meeting patterns\n• Compare departments or shifts\n\nYou can also try one of the suggested questions below!",
        };
      }

      setMessages((prev) => [...prev, botResponse]);
    }, 1000);
  };

  return (
    <div className="p-8 h-[calc(100vh-8rem)] flex flex-col">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-[#161916]">Workforce Insights Chatbot</h1>
        <p className="text-[#6D7069] mt-1">Ask questions about your team's productivity and performance</p>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-4 gap-6 overflow-hidden">
        {/* Chat Area */}
        <div className="lg:col-span-3 bg-card rounded-xl border border-[#494949]/10 flex flex-col">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 ${message.type === "user" ? "justify-end" : "justify-start"}`}
              >
                {message.type === "bot" && (
                  <div className="w-8 h-8 bg-gradient-to-br from-[#FD4E59] to-[#FFAB28] rounded-full flex items-center justify-center flex-shrink-0">
                    <Bot size={18} className="text-white" />
                  </div>
                )}
                <div
                  className={`max-w-2xl ${
                    message.type === "user"
                      ? "bg-[#FD4E59] text-white"
                      : "bg-[#FFF0DC]"
                  } rounded-xl p-4`}
                >
                  <p className={`text-sm whitespace-pre-line ${message.type === "user" ? "text-white" : "text-[#161916]"}`}>
                    {message.content}
                  </p>
                  {message.chart && (
                    <div className="mt-4 bg-white rounded-lg p-4">
                      <ResponsiveContainer width="100%" height={200}>
                        <BarChart data={message.chart.data}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#494949" opacity={0.1} />
                          <XAxis 
                            dataKey={message.chart.data[0].factor ? "factor" : message.chart.data[0].team ? "team" : "name"} 
                            stroke="#6D7069" 
                            tick={{ fontSize: 12 }}
                          />
                          <YAxis stroke="#6D7069" />
                          <Tooltip 
                            contentStyle={{ 
                              backgroundColor: "#FDF8F4", 
                              border: "1px solid #494949",
                              borderRadius: "8px" 
                            }} 
                          />
                          <Bar 
                            dataKey={message.chart.data[0].impact !== undefined ? "impact" : message.chart.data[0].idle !== undefined ? "idle" : "score"} 
                            fill="#FD4E59" 
                            radius={[8, 8, 0, 0]} 
                          />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  )}
                </div>
                {message.type === "user" && (
                  <div className="w-8 h-8 bg-[#6D7069] rounded-full flex items-center justify-center flex-shrink-0">
                    <User size={18} className="text-white" />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Input Area */}
          <div className="p-4 border-t border-[#494949]/20">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                placeholder="Ask me anything about your workforce..."
                className="flex-1 px-4 py-3 bg-[#FDF8F4] border border-[#494949]/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FD4E59]"
              />
              <button
                onClick={() => handleSendMessage()}
                className="px-6 py-3 bg-[#FD4E59] text-white rounded-lg hover:bg-[#FD4E59]/90 transition-colors flex items-center gap-2"
              >
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6 overflow-y-auto">
          {/* AI Info */}
          <div className="bg-gradient-to-br from-[#FD4E59] to-[#FFAB28] rounded-xl p-6 text-white">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles size={20} />
              <h3 className="font-semibold">AI-Powered Insights</h3>
            </div>
            <p className="text-sm text-white/90">
              Ask natural language questions and get instant analytics powered by machine learning.
            </p>
          </div>

          {/* Suggested Questions */}
          <div className="bg-card rounded-xl p-6 border border-[#494949]/10">
            <h3 className="font-semibold text-[#161916] mb-4">Suggested Questions</h3>
            <div className="space-y-2">
              {suggestedQuestions.map((question, index) => (
                <button
                  key={index}
                  onClick={() => handleSendMessage(question)}
                  className="w-full text-left px-4 py-3 bg-[#FFF0DC] text-[#161916] rounded-lg hover:bg-[#FFAB28]/30 transition-colors text-sm"
                >
                  {question}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Stats */}
          <div className="bg-card rounded-xl p-6 border border-[#494949]/10">
            <h3 className="font-semibold text-[#161916] mb-4">Quick Stats</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <TrendingDown size={16} className="text-[#FD4E59]" />
                  <span className="text-sm text-[#6D7069]">Productivity</span>
                </div>
                <span className="text-sm font-medium text-[#161916]">84.2%</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Users size={16} className="text-[#FFAB28]" />
                  <span className="text-sm text-[#6D7069]">Active Users</span>
                </div>
                <span className="text-sm font-medium text-[#161916]">342</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <AlertCircle size={16} className="text-[#6D7069]" />
                  <span className="text-sm text-[#6D7069]">Alerts</span>
                </div>
                <span className="text-sm font-medium text-[#161916]">12</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
