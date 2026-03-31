import { createBrowserRouter } from "react-router";
import { DashboardLayout } from "./components/DashboardLayout";
import { Dashboard } from "./pages/Dashboard";
import { AgentDashboard } from "./pages/AgentDashboard";
import { SupervisorDashboard } from "./pages/SupervisorDashboard";
import { AgentDrilldown } from "./pages/AgentDrilldown";
import { WorkforceDashboard } from "./pages/WorkforceDashboard";
import { ProductivityPrediction } from "./pages/ProductivityPrediction";
import { AdminConsole } from "./pages/AdminConsole";
import { URLRules } from "./pages/URLRules";
import { MeetingValidation } from "./pages/MeetingValidation";
import { InsightsChatbot } from "./pages/InsightsChatbot";
import { ExtensionLogin } from "./pages/extension/ExtensionLogin";
import { ExtensionIdentity } from "./pages/extension/ExtensionIdentity";
import { ExtensionTracking } from "./pages/extension/ExtensionTracking";
import { Navigate } from "react-router";

export const router = createBrowserRouter([
  {
    path: "/extension",
    children: [
      { path: "login", Component: ExtensionLogin },
      { path: "identity", Component: ExtensionIdentity },
      { path: "tracking", Component: ExtensionTracking },
    ],
  },
  {
    path: "/",
    Component: DashboardLayout,
    children: [
      { index: true, element: <Navigate to="/extension/login" replace /> },
      { path: "dashboard", Component: Dashboard },
      { path: "agent", Component: AgentDashboard },
      { path: "supervisor", Component: SupervisorDashboard },
      { path: "agent/:id", Component: AgentDrilldown },
      { path: "workforce", Component: WorkforceDashboard },
      { path: "insights", Component: InsightsChatbot },
      { path: "prediction", Component: ProductivityPrediction },
      { path: "admin", Component: AdminConsole },
      { path: "admin/urls", Component: URLRules },
      { path: "admin/meetings", Component: MeetingValidation },
    ],
  },
]);