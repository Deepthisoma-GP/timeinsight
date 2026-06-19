import { createBrowserRouter } from "react-router";
import { DashboardLayout } from "./components/DashboardLayout";
import { Dashboard } from "./pages/Dashboard";
import { AgentDashboard } from "./pages/AgentDashboard";
import { SupervisorDashboard } from "./pages/SupervisorDashboard";
import { AgentDrilldown } from "./pages/AgentDrilldown";
import { WorkforceDashboard } from "./pages/WorkforceDashboard";
import { ProductivityPrediction } from "./pages/ProductivityPrediction";
import { AdminConsole } from "./pages/AdminConsole";
import { AuditLogs } from "./pages/AuditLogs";
import { Notifications } from "./pages/Notifications";
import { ProfileDetails } from "./pages/ProfileDetails";
import { URLRules } from "./pages/URLRules";
import { MeetingValidation } from "./pages/MeetingValidation";
import { InsightsChatbot } from "./pages/InsightsChatbot";
import { LiveProductivityTracking } from "./pages/LiveProductivityTracking";
import { PersonaSelect } from "./pages/PersonaSelect";
import { ExtensionLogin } from "./pages/extension/ExtensionLogin";
import { ExtensionIdentity } from "./pages/extension/ExtensionIdentity";
import { ExtensionMeetingSchedule } from "./pages/extension/ExtensionMeetingSchedule";
import { ExtensionTracking } from "./pages/extension/ExtensionTracking";
import { Navigate } from "react-router";

export const router = createBrowserRouter([
  {
    path: "/extension",
    children: [
      { path: "login", Component: ExtensionLogin },
      { path: "identity", Component: ExtensionIdentity },
      { path: "meetings", Component: ExtensionMeetingSchedule },
      { path: "tracking", Component: ExtensionTracking },
    ],
  },
  {
    path: "/personas",
    Component: PersonaSelect,
  },
  {
    path: "/",
    Component: DashboardLayout,
    children: [
      { index: true, element: <Navigate to="/extension/login" replace /> },
      { path: "notifications", Component: Notifications },
      { path: "profile", Component: ProfileDetails },
      { path: "dashboard", Component: Dashboard },
      { path: "agent", Component: AgentDashboard },
      { path: "supervisor", Component: SupervisorDashboard },
      { path: "live-productivity", Component: LiveProductivityTracking },
      { path: "agent/:id", Component: AgentDrilldown },
      { path: "workforce", Component: WorkforceDashboard },
      { path: "insights", Component: InsightsChatbot },
      { path: "prediction", Component: ProductivityPrediction },
      { path: "admin", Component: AdminConsole },
      { path: "admin/urls", Component: URLRules },
      { path: "admin/meetings", Component: MeetingValidation },
      { path: "admin/audit-logs", Component: AuditLogs },
    ],
  },
]);
