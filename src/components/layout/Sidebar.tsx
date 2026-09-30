import React from 'react';
import { useApp } from '../../context/AppContext';
import { TakeHealthLogo } from '../common/TakeHealthLogo';
import {
  LayoutDashboard,
  Users,
  CreditCard,
  CalendarCheck,
  Dumbbell,
  UserCheck,
  Receipt,
  BarChart3,
  MessageSquare,
  Bell,
  Settings,
  HelpCircle,
  Briefcase,
  Smartphone,
  ChevronDown,
  ShieldCheck,
  QrCode,
  CheckCircle2,
  Package,
  Layers,
  Compass,
  LogOut,
  Sun,
  Moon
} from 'lucide-react';

interface SidebarProps {
  onOpenRoleSwitcher?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ onOpenRoleSwitcher }) => {
  const {
    currentUser,
    activeView,
    setActiveView,
    notifications,
    setIsCheckInOutModalOpen,
    setIsMobileAppSimulatorOpen,
    isMobileNavOpen,
    setIsMobileNavOpen,
    isDarkMode,
    toggleDarkMode
  } = useApp();

  const unreadNotifs = notifications.filter(n => !n.read).length;

  const role = currentUser.role;

  // Role-specific navigation items
  const getNavItems = () => {
    if (role === 'member') {
      return [
        { id: 'client-portal', label: 'My Dashboard', icon: LayoutDashboard },
        { id: 'qr-checkin', label: 'QR Check-In Station', icon: QrCode },
        { id: 'client-qr', label: 'My QR Code Pass', icon: QrCode },
        { id: 'attendance', label: 'My Attendance', icon: CalendarCheck },
        { id: 'workouts', label: 'My Workouts', icon: Dumbbell },
        { id: 'memberships', label: 'My Membership', icon: CreditCard },
        { id: 'trainers', label: 'My Trainer', icon: UserCheck }
      ];
    }

    if (role === 'trainer') {
      return [
        { id: 'trainers', label: 'Trainer Hub', icon: Dumbbell },
        { id: 'clients', label: 'Assigned Clients', icon: Users },
        { id: 'workouts', label: 'Workout Plans', icon: Dumbbell },
        { id: 'attendance', label: 'Client Attendance', icon: CalendarCheck },
        { id: 'notifications', label: 'Notifications', icon: Bell, badge: unreadNotifs }
      ];
    }

    if (role === 'receptionist') {
      return [
        { id: 'reception', label: 'Reception Desk', icon: LayoutDashboard },
        { id: 'qr-checkin', label: 'QR Check-In Station', icon: QrCode },
        { id: 'clients', label: 'Members Directory', icon: Users },
        { id: 'attendance', label: 'Daily Attendance', icon: CalendarCheck },
        { id: 'memberships', label: 'Renewals & Plans', icon: CreditCard },
        { id: 'notifications', label: 'Notifications', icon: Bell, badge: unreadNotifs }
      ];
    }

    if (role === 'finance_reviewer') {
      return [
        { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
        { id: 'expenses', label: 'Expenses & Reviews', icon: Receipt },
        { id: 'approvals', label: 'Approval Center', icon: CheckCircle2 },
        { id: 'billing', label: 'Billing & Settlement', icon: CreditCard },
        { id: 'reports-analytics', label: 'Financial Analytics', icon: BarChart3 },
        { id: 'notifications', label: 'Notifications', icon: Bell, badge: unreadNotifs }
      ];
    }

    if (role === 'procurement_reviewer') {
      return [
        { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
        { id: 'requests', label: 'Procurement Requests', icon: Briefcase },
        { id: 'inventory', label: 'Inventory & Stock', icon: Package },
        { id: 'approvals', label: 'Approvals', icon: CheckCircle2 },
        { id: 'departments', label: 'Departments', icon: Layers },
        { id: 'notifications', label: 'Notifications', icon: Bell, badge: unreadNotifs }
      ];
    }

    if (role === 'facilities_reviewer') {
      return [
        { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
        { id: 'requests', label: 'Facility Tickets', icon: Briefcase },
        { id: 'inventory', label: 'Maintenance Spares', icon: Package },
        { id: 'deliverables', label: 'Facility Work', icon: CheckCircle2 },
        { id: 'notifications', label: 'Notifications', icon: Bell, badge: unreadNotifs }
      ];
    }

    // Default Super Admin & Org Admin & Gym Admin
    return [
      { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { id: 'qr-checkin', label: 'QR Check-In Station', icon: QrCode },
      { id: 'clients', label: 'Clients', icon: Users },
      { id: 'memberships', label: 'Memberships', icon: CreditCard },
      { id: 'attendance', label: 'Attendance', icon: CalendarCheck },
      { id: 'workouts', label: 'Workouts', icon: Dumbbell },
      { id: 'trainers', label: 'Trainers', icon: UserCheck },
      { id: 'billing', label: 'Billing & Payments', icon: Receipt },
      { id: 'reports-analytics', label: 'Reports & Analytics', icon: BarChart3 },
      { id: 'operations', label: 'Operations OS', icon: Briefcase },
      { id: 'requests', label: 'Service Requests', icon: Layers },
      { id: 'inventory', label: 'Inventory Store', icon: Package },
      { id: 'messages', label: 'Messages', icon: MessageSquare, badge: 6 },
      { id: 'notifications', label: 'Notifications', icon: Bell, badge: 12 },
      { id: 'settings', label: 'Settings', icon: Settings }
    ];
  };

  const navItems = getNavItems();

  const handleNavClick = (item: any) => {
    if (item.isAction) {
      setIsCheckInOutModalOpen(true);
    } else {
      setActiveView(item.id);
    }
    setIsMobileNavOpen(false);
  };

  const roleLabelMap: Record<string, string> = {
    super_admin: 'Super Admin',
    org_admin: 'Org Admin',
    gym_admin: 'Gym Admin',
    receptionist: 'Receptionist',
    trainer: 'Personal Trainer',
    dept_lead: 'Department Lead',
    dept_staff: 'Department Staff',
    finance_reviewer: 'Finance Reviewer',
    procurement_reviewer: 'Procurement Reviewer',
    facilities_reviewer: 'Facilities Reviewer',
    member: 'Member / Client'
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileNavOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-xs lg:hidden"
          onClick={() => setIsMobileNavOpen(false)}
        />
      )}

      {/* Main Sidebar Container */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col justify-between bg-[#0B2A20] text-slate-200 transition-transform duration-300 ease-in-out lg:static lg:translate-x-0 ${
          isMobileNavOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Top: Logo & Brand */}
        <div className="flex flex-col border-b border-emerald-900/40 px-5 py-5">
          <div className="flex items-center justify-between">
            <TakeHealthLogo variant="light" size="md" showSlogan={true} />
          </div>
          <div className="mt-2.5 flex items-center gap-1.5 text-[11px] font-medium text-emerald-400/90">
            <span className="inline-block h-2 w-2 rounded-full bg-[#8CE024] animate-pulse"></span>
            <span>FitDesk Operating System</span>
          </div>
        </div>

        {/* Middle: Navigation Links */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item)}
                className={`group flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-all duration-150 ${
                  isActive
                    ? 'bg-[#15803D] text-white shadow-sm shadow-emerald-950/30'
                    : 'text-slate-300 hover:bg-emerald-900/30 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={`h-4.5 w-4.5 transition-colors ${
                      isActive ? 'text-[#8CE024]' : 'text-slate-400 group-hover:text-emerald-300'
                    }`}
                  />
                  <span>{item.label}</span>
                </div>
                {item.badge !== undefined && item.badge > 0 && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-bold ${
                      isActive
                        ? 'bg-[#8CE024] text-[#0B2A20]'
                        : 'bg-emerald-800/80 text-emerald-200 group-hover:bg-emerald-700'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}

          {/* Quick interactive phone app launcher & Onboarding page link */}
          <div className="pt-3 space-y-2">
            <button
              onClick={() => setActiveView('onboarding')}
              className="flex w-full items-center justify-between rounded-xl border border-emerald-500/30 bg-emerald-900/30 px-3.5 py-2 text-xs font-semibold text-emerald-200 hover:border-[#82C326] hover:bg-emerald-900/50 hover:text-white transition-all"
            >
              <div className="flex items-center gap-2">
                <Compass className="h-4 w-4 text-[#82C326]" />
                <span>Onboarding Hub</span>
              </div>
              <span className="rounded bg-[#82C326]/20 px-1.5 py-0.5 text-[10px] text-[#82C326] font-extrabold">
                11 Roles
              </span>
            </button>

            <button
              onClick={() => setIsMobileAppSimulatorOpen(true)}
              className="flex w-full items-center justify-between rounded-xl border border-emerald-700/40 bg-emerald-950/40 px-3.5 py-2 text-xs font-medium text-emerald-300 hover:border-emerald-500 hover:bg-emerald-900/40 transition-all"
            >
              <div className="flex items-center gap-2">
                <Smartphone className="h-4 w-4 text-[#8CE024]" />
                <span>Mobile App View</span>
              </div>
              <span className="rounded bg-[#8CE024]/20 px-1.5 py-0.5 text-[10px] text-[#8CE024] font-semibold">
                Preview
              </span>
            </button>
          </div>
        </div>

        {/* Bottom: Current User Profile Pill with Role Switcher */}
        <div className="border-t border-emerald-900/40 p-3">
          <div
            onClick={onOpenRoleSwitcher}
            className="flex cursor-pointer items-center justify-between rounded-xl bg-emerald-950/60 p-2.5 transition-colors hover:bg-emerald-900/50"
            title="Click to switch role preview"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="relative">
                <img
                  src={
                    currentUser.avatarUrl ||
                    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=128&q=80'
                  }
                  alt={currentUser.name}
                  className="h-9 w-9 rounded-full object-cover ring-2 ring-emerald-500/50"
                />
                <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-[#8CE024] ring-2 ring-[#0B2A20]" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-bold text-white">{currentUser.name}</p>
                <div className="flex items-center gap-1">
                  <ShieldCheck className="h-3 w-3 text-[#8CE024] shrink-0" />
                  <p className="truncate text-[11px] font-medium text-emerald-300">
                    {roleLabelMap[currentUser.role] || currentUser.role}
                  </p>
                </div>
              </div>
            </div>
            <ChevronDown className="h-4 w-4 text-emerald-400 shrink-0" />
          </div>

          <div className="mt-2 flex items-center justify-between px-1 text-[11px] text-slate-400">
            <button
              onClick={toggleDarkMode}
              className="flex items-center gap-1 text-slate-400 hover:text-[#8CE024] transition-colors"
              title="Toggle Dark / Light Theme"
            >
              {isDarkMode ? <Sun className="h-3.5 w-3.5 text-amber-400" /> : <Moon className="h-3.5 w-3.5" />}
              <span>{isDarkMode ? 'Light' : 'Dark'}</span>
            </button>
            <button
              onClick={() => setActiveView('login')}
              className="flex items-center gap-1 text-slate-400 hover:text-rose-300 transition-colors"
              title="Sign Out to Login Page"
            >
              <LogOut className="h-3 w-3" />
              <span>Sign Out</span>
            </button>
            <button
              onClick={onOpenRoleSwitcher}
              className="text-[#8CE024] font-semibold hover:underline"
            >
              Switch Role
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};
