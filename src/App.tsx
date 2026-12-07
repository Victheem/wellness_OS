import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { RoleSwitcherModal } from './components/common/RoleSwitcherModal';
import { NotificationDrawer } from './components/common/NotificationDrawer';
import { MobileAppSimulator } from './components/common/MobileAppSimulator';
import { QuickActionModal } from './components/common/QuickActionModal';
import { CheckInOutStation } from './components/fitness/CheckInOutStation';
import { StaffQrPassModal } from './components/fitness/StaffQrPassModal';

import { Role } from './types';
import { OnboardingPage } from './components/onboarding/OnboardingPage';
import { LoginPage } from './components/auth/LoginPage';

// Views
import { SuperAdminDashboard } from './components/dashboards/SuperAdminDashboard';
import { ClientDashboard } from './components/dashboards/ClientDashboard';
import { TrainerDashboard } from './components/dashboards/TrainerDashboard';
import { ReceptionistDashboard } from './components/dashboards/ReceptionistDashboard';
import { QrCheckInView } from './components/fitness/QrCheckInView';
import { MembersView } from './components/fitness/MembersView';
import { MemberProfileView } from './components/fitness/MemberProfileView';
import { MembershipPlansView } from './components/fitness/MembershipPlansView';
import { AttendanceCalendarView } from './components/fitness/AttendanceCalendarView';
import { OperationsOverview } from './components/operations/OperationsOverview';
import { RequestsServiceDesk } from './components/operations/RequestsServiceDesk';
import { ApprovalCenterView } from './components/operations/ApprovalCenterView';
import { DeliverablesView } from './components/operations/DeliverablesView';
import { InventoryView } from './components/operations/InventoryView';
import { ExpensesView } from './components/operations/ExpensesView';
import { DepartmentsView } from './components/operations/DepartmentsView';
import { ReportsAnalyticsView } from './components/organization/ReportsAnalyticsView';
import { SettingsView } from './components/organization/SettingsView';

import {
  Sparkles,
  Shield,
  Zap,
  Lock,
  Layers,
  Smartphone,
  ShieldAlert
} from 'lucide-react';

const MainAppContent: React.FC = () => {
  const {
    currentUser,
    activeView,
    setActiveView,
    hasPageAccess,
    selectedMemberId,
    setSelectedMemberId,
    isQuickActionModalOpen,
    setIsQuickActionModalOpen,
    isCheckInOutModalOpen,
    setIsCheckInOutModalOpen,
    isStaffQrModalOpen,
    setIsStaffQrModalOpen,
    isMobileAppSimulatorOpen,
    setIsMobileAppSimulatorOpen
  } = useApp();

  const [selectedLoginRole, setSelectedLoginRole] = useState<Role>('super_admin');
  const [isRoleSwitcherOpen, setIsRoleSwitcherOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  // Full-screen Front QR Gate & Clock-In Page
  if (activeView === 'onboarding') {
    return (
      <OnboardingPage
        onGoToLogin={(role) => {
          if (role) setSelectedLoginRole(role);
          setActiveView('login');
        }}
        onEnterApp={() => {
          setActiveView('dashboard');
        }}
      />
    );
  }

  // Full-screen Login page with Name, Email, Role dropdown, Password
  if (activeView === 'login') {
    return (
      <LoginPage
        initialRole={selectedLoginRole}
        onLoginSuccess={(role, landingView) => {
          if (landingView) {
            setActiveView(landingView);
            return;
          }
          if (role === 'member') {
            setActiveView('client-portal');
          } else if (role === 'trainer') {
            setActiveView('trainers');
          } else if (role === 'receptionist') {
            setActiveView('reception');
          } else if (role === 'finance_reviewer') {
            setActiveView('expenses');
          } else if (role === 'procurement_reviewer' || role === 'facilities_reviewer') {
            setActiveView('requests');
          } else if (role === 'dept_lead') {
            setActiveView('departments');
          } else if (role === 'dept_staff') {
            setActiveView('deliverables');
          } else {
            setActiveView('dashboard');
          }
        }}
        onBackToOnboarding={() => {
          setActiveView('onboarding');
        }}
      />
    );
  }

  // Standalone full-screen QR Check-In Route if user came directly from Front Gate
  if (activeView === 'qr-checkin' || activeView === 'checkin') {
    return (
      <div className="min-h-screen w-full bg-[#F8FAFC] dark:bg-slate-950 text-slate-900 dark:text-slate-100 p-4 sm:p-6">
        <QrCheckInView
          onBack={() =>
            setActiveView(
              currentUser.role === 'member'
                ? 'client-portal'
                : currentUser.role === 'trainer'
                ? 'trainers'
                : 'onboarding'
            )
          }
        />
        <StaffQrPassModal
          isOpen={isStaffQrModalOpen}
          onClose={() => setIsStaffQrModalOpen(false)}
        />
      </div>
    );
  }

  // Enforce Super Admin Dynamic Page Access Control
  const normalizedViewKey =
    activeView === 'client-qr'
      ? 'client-portal'
      : activeView === 'messages'
      ? 'settings'
      : activeView;

  const isViewAuthorized =
    currentUser.role === 'super_admin' || hasPageAccess(normalizedViewKey);

  // Router for views
  const renderCurrentView = () => {
    if (!isViewAuthorized) {
      return (
        <div className="rounded-3xl border border-amber-200 dark:border-amber-800/60 bg-white dark:bg-slate-900 p-8 text-center shadow-sm space-y-4">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400">
            <ShieldAlert className="h-7 w-7" />
          </div>
          <h2 className="text-xl font-black text-slate-900 dark:text-white">
            Page Access Not Assigned
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-lg mx-auto">
            Your current role (<strong>{currentUser.role.replace('_', ' ')}</strong>) has not been assigned access to this page by the Super Admin.
          </p>
          <div className="flex justify-center gap-3 pt-2">
            <button
              onClick={() =>
                setActiveView(currentUser.assignedPages?.[0] || 'onboarding')
              }
              className="rounded-xl bg-[#086938] px-5 py-2.5 text-xs font-black text-white cursor-pointer"
            >
              Return to Assigned Workspace
            </button>
          </div>
        </div>
      );
    }

    switch (activeView) {
      case 'dashboard':
        return <SuperAdminDashboard />;

      case 'client-portal':
      case 'client-qr':
        return <ClientDashboard />;

      case 'clients':
        if (selectedMemberId) {
          return (
            <MemberProfileView
              memberId={selectedMemberId}
              onBack={() => setSelectedMemberId(null)}
            />
          );
        }
        return <MembersView onSelectMember={id => setSelectedMemberId(id)} />;

      case 'memberships':
        return <MembershipPlansView />;

      case 'attendance':
        return <AttendanceCalendarView />;

      case 'workouts':
      case 'trainers':
        return <TrainerDashboard />;

      case 'reception':
        return <ReceptionistDashboard />;

      case 'operations':
        return <OperationsOverview />;

      case 'requests':
        return <RequestsServiceDesk />;

      case 'approvals':
        return <ApprovalCenterView />;

      case 'deliverables':
        return <DeliverablesView />;

      case 'inventory':
        return <InventoryView />;

      case 'expenses':
      case 'billing':
        return <ExpensesView />;

      case 'departments':
        return <DepartmentsView />;

      case 'reports-analytics':
        return <ReportsAnalyticsView />;

      case 'settings':
      case 'messages':
        return <SettingsView />;

      default:
        return <SuperAdminDashboard />;
    }
  };

  return (
    <div className="flex min-h-screen w-full bg-[#F8FAFC] dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-200">
      {/* 1. Role-aware Dark Evergreen Sidebar */}
      <Sidebar onOpenRoleSwitcher={() => setIsRoleSwitcherOpen(true)} />

      {/* 2. Main Content Canvas */}
      <div className="flex flex-1 min-w-0 flex-col overflow-hidden bg-[#F8FAFC] dark:bg-slate-950">
        {/* Top Header */}
        <Header
          onOpenRoleSwitcher={() => setIsRoleSwitcherOpen(true)}
          onOpenNotifications={() => setIsNotificationsOpen(true)}
        />

        {/* Scrollable Full-Screen Viewport */}
        <main className="flex-1 w-full overflow-y-auto px-4 py-6 sm:px-6 lg:px-8">
          <div className="w-full">
            {renderCurrentView()}
          </div>
        </main>

        {/* Bottom Feature Strip */}
        <footer className="border-t border-slate-200/80 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 px-4 py-3 sm:px-6 lg:px-8 backdrop-blur-xs transition-colors duration-200">
          <div className="flex w-full flex-wrap items-center justify-between gap-4 text-xs font-semibold text-slate-500 dark:text-slate-400">
            <div className="flex flex-wrap items-center gap-6">
              <span className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300">
                <Sparkles className="h-4 w-4 text-[#8CE024]" />
                <span>Modern & Intuitive UI</span>
              </span>
              <span className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300">
                <Shield className="h-4 w-4 text-[#15803D] dark:text-[#82C326]" />
                <span>Role-based Access Control</span>
              </span>
              <span className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300">
                <Zap className="h-4 w-4 text-amber-500" />
                <span>Real-time Updates</span>
              </span>
              <span className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300">
                <Lock className="h-4 w-4 text-blue-500" />
                <span>Secure & Scalable</span>
              </span>
              <span className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300">
                <Layers className="h-4 w-4 text-emerald-500" />
                <span>InFit Integration Ready</span>
              </span>
              <span className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300">
                <Smartphone className="h-4 w-4 text-indigo-400" />
                <span>Responsive Design</span>
              </span>
            </div>

            <div className="text-[11px] text-slate-400 dark:text-slate-500">
              TakeHealth FitDesk • <em>Move Better. Feel Better. Live Fully.</em>
            </div>
          </div>
        </footer>
      </div>

      {/* Global Modals & Drawers */}
      <RoleSwitcherModal
        isOpen={isRoleSwitcherOpen}
        onClose={() => setIsRoleSwitcherOpen(false)}
        onGoToOnboarding={() => {
          setIsRoleSwitcherOpen(false);
          setActiveView('onboarding');
        }}
        onGoToLogin={(role) => {
          setIsRoleSwitcherOpen(false);
          if (role) setSelectedLoginRole(role);
          setActiveView('login');
        }}
      />

      <NotificationDrawer
        isOpen={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
      />

      <CheckInOutStation
        isOpen={isCheckInOutModalOpen}
        onClose={() => setIsCheckInOutModalOpen(false)}
      />

      <StaffQrPassModal
        isOpen={isStaffQrModalOpen}
        onClose={() => setIsStaffQrModalOpen(false)}
      />

      <QuickActionModal
        isOpen={isQuickActionModalOpen}
        onClose={() => setIsQuickActionModalOpen(false)}
      />

      <MobileAppSimulator
        isOpen={isMobileAppSimulatorOpen}
        onClose={() => setIsMobileAppSimulatorOpen(false)}
      />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainAppContent />
    </AppProvider>
  );
}
