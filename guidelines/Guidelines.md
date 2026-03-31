# TimeInsight - Interactive Demo Journey Guide

## 🎯 Overview
This prototype demonstrates the complete TimeInsight Workforce Time Tracking & Productivity Intelligence Platform through an interactive user journey that takes approximately 2 minutes to complete.

## 🚀 User Journey Flow

The journey is designed to showcase different user personas and their workflows:

### Step 1: Extension Login (`/extension/login`)
- **Persona**: New Agent
- **Purpose**: Browser extension onboarding
- **Features**:
  - Employee ID input
  - Demo journey introduction banner
  - Visual progress tracker at top
- **Next Action**: Enter any Employee ID → Click "Start Tracking"

### Step 2: Identity Verification (`/extension/identity`)
- **Persona**: Agent (Michael Rodriguez)
- **Purpose**: Verify employee details before tracking begins
- **Features**:
  - Display employee information (Name, Department, Supervisor)
  - Confirm or cancel workflow
  - "Away From Browser" modal demo
- **Next Action**: Click "Confirm & Start Tracking"

### Step 3: Active Tracking (`/extension/tracking`)
- **Persona**: Active Agent
- **Purpose**: Real-time productivity tracking view
- **Features**:
  - Live session timer
  - Today's productivity metrics
  - Productivity score with visual progress
  - Link to full dashboard
- **Next Action**: Click "Open Full Dashboard"

### Step 4: Agent Dashboard (`/agent`)
- **Persona**: Individual Contributor
- **Purpose**: Personal productivity insights and self-monitoring
- **Features**:
  - KPI cards (Hours Tracked, Productive Time, Productivity Score, Meetings)
  - Daily productivity timeline chart
  - Tool usage breakdown (Salesforce, Google Ads, Slack, etc.)
  - Detailed activity log table
  - Weekly trends
  - AI insights card
- **Next Action**: Click "Next: 5. Supervisor View" in journey progress bar

### Step 5: Supervisor Dashboard (`/supervisor`)
- **Persona**: Team Manager (Jennifer Walsh)
- **Purpose**: Team performance monitoring and workforce management
- **Features**:
  - Team-level KPI cards
  - Team productivity comparison charts
  - Individual agent performance table
  - Real-time activity monitoring
  - Top/bottom performers identification
  - Shift and attendance tracking
- **Next Action**: Click "Next: 6. Admin Console" in journey progress bar

### Step 6: Admin Console (`/admin`)
- **Persona**: System Administrator
- **Purpose**: Platform configuration and employee management
- **Features**:
  - System-wide KPI overview
  - Employee data management table (373 employees)
  - Bulk operations (Import/Export CSV)
  - Quick action cards for configuration
  - Links to URL Rules and Meeting Validation
  - **Journey Completion Banner** with restart option
- **Journey Complete**: 🎉 Celebration banner displayed

## 🎨 Design System

### Color Palette
- **Primary**: Coral Red (`#FD4E59`) - Primary actions, active states
- **Secondary**: Warm Orange (`#FFAB28`) - Accent elements, charts
- **Background**: White/Cream (`#FFFDFF`, `#FDF8F4`, `#FFF0DC`)
- **Text**: Dark Gray (`#161916`, `#6D7069`)
- **Border**: Medium Gray (`#494949`)

### Typography
- **Font Family**: Funnel Sans
- **Hierarchy**: Clear distinction between headers (h1-h4), body text, and labels

### Components
- KPI Cards with icon, value, and trend indicators
- Chart Cards using Recharts library
- Data tables with hover states
- Modal dialogs for interactions
- Progress indicators and badges

## 🧭 Navigation Components

### Journey Progress Bar
- **Location**: Fixed at top of screen
- **Features**:
  - 6-step visual progress indicator
  - Current step highlighted in coral red
  - Completed steps shown with green checkmark
  - Clickable to jump to any step
  - "Next" button for linear progression
  - Responsive design (collapses on mobile)
  - "Journey Complete!" badge on final step

### Screen Navigator (QuickNav)
- **Location**: Fixed bottom-right corner
- **Features**:
  - Highlighted "USER JOURNEY" section with 6 main steps
  - Additional screens organized by category
  - Direct navigation to any screen
  - Always accessible throughout app

### Left Sidebar Navigation (Dashboard Layout)
- **Available on**: All dashboard pages (after extension flow)
- **Sections**:
  - Dashboard (Overview)
  - Productivity (Agent view)
  - Workforce (Supervisor view)
  - Insights (AI Chatbot)
  - Admin (Configuration)

## 📊 Additional Screens

Beyond the main journey, the platform includes:

### Other Dashboards
- **Overview Dashboard** (`/dashboard`) - High-level company metrics
- **Agent Drilldown** (`/agent/2847`) - Detailed individual agent analytics
- **Workforce Dashboard** (`/workforce`) - WFM scheduling and capacity planning
- **Prediction Tool** (`/prediction`) - AI-powered productivity forecasting
- **Insights Chatbot** (`/insights`) - Conversational AI analytics

### Admin Tools
- **URL Rules** (`/admin/urls`) - Configure website categorization
- **Meeting Validation** (`/admin/meetings`) - Verify meeting authenticity

## 🎬 Getting Started

1. **Start the Journey**: Load the app → automatically redirects to `/extension/login`
2. **Follow the Progress Bar**: Use the visual progress indicator at the top
3. **Click "Next" buttons**: Guided progression through each step
4. **Explore Freely**: Use the Screen Navigator to jump to any screen
5. **Restart Anytime**: Click "Restart Journey" button on Admin Console or navigate to extension login

## 💡 Key Features Demonstrated

### Browser Extension Flow
- Agent onboarding and identity verification
- Real-time activity tracking
- Break/away time logging

### Personal Productivity (Agent View)
- Self-service analytics
- Time tracking visualization
- Tool usage insights
- Activity logs

### Team Management (Supervisor View)
- Multi-agent monitoring
- Performance comparisons
- Attendance tracking
- Productivity trends

### System Administration
- Employee data management
- Configuration tools
- System-wide reporting
- Bulk operations

## 🔄 Restart Options

- **From Admin Console**: Click "Restart Journey" button in completion banner
- **From Anywhere**: Use Screen Navigator → Click "1. Extension Login"
- **Direct URL**: Navigate to `/extension/login`

## 📱 Responsive Design

The interface adapts to different screen sizes:
- **Desktop**: Full journey progress bar with detailed labels
- **Tablet**: Condensed progress indicators
- **Mobile**: Numbered steps with collapsible details

---

**Built with**: React, React Router, Recharts, Tailwind CSS v4, Lucide Icons, Radix UI
**Last Updated**: March 10, 2026
