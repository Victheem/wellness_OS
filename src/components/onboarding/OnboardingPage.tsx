import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Role } from '../../types';
import { TakeHealthLogo } from '../common/TakeHealthLogo';
import {
  Crown,
  Building2,
  Dumbbell,
  ScanLine,
  UserCheck,
  User,
  Briefcase,
  Users,
  Receipt,
  Truck,
  Wrench,
  Check,
  ArrowRight,
  ShieldCheck,
  Activity,
  Zap,
  Lock,
  Sparkles,
  LogIn,
  ChevronRight,
  Radio,
  CheckCircle2,
  Clock,
  QrCode,
  Flame,
  Sun,
  Moon,
  ExternalLink,
  ChevronDown,
  Layers
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface OnboardingPageProps {
  onGoToLogin?: (role?: Role) => void;
  onEnterApp?: () => void;
}

export const OnboardingPage: React.FC<OnboardingPageProps> = ({
  onGoToLogin,
  onEnterApp
}) => {
  const {
    currentUser,
    switchRole,
    setActiveView,
    setIsCheckInOutModalOpen,
    checkInMember,
    members,
    isDarkMode,
    toggleDarkMode
  } = useApp();

  const [activeCheckInFeedback, setActiveCheckInFeedback] = useState<string | null>(null);
  const [selectedQuickMember, setSelectedQuickMember] = useState<string>('mem-victor');
  const [isCheckInLoading, setIsCheckInLoading] = useState(false);
  const [expandedStaffReviews, setExpandedStaffReviews] = useState(true);

  // Navigate to login page with specific role
  const handleGoToLogin = (preferredRole: Role = 'super_admin') => {
    switchRole(preferredRole);
    if (onGoToLogin) {
      onGoToLogin(preferredRole);
    } else {
      setActiveView('login');
    }
  };

  // Perform quick QR Check-in right from the onboarding page
  const handleQuickCheckIn = () => {
    setIsCheckInLoading(true);
    setTimeout(() => {
      const res = checkInMember(selectedQuickMember);
      setIsCheckInLoading(false);
      if (res.success) {
        setActiveCheckInFeedback(`Checked in successfully: ${res.member?.fullName || 'Victor Dan'}! 🔥 Streak updated.`);
        try {
          confetti({
            particleCount: 60,
            spread: 60,
            origin: { y: 0.7 }
          });
        } catch {
          // ignore
        }
      } else {
        setActiveCheckInFeedback(res.message);
      }
      setTimeout(() => setActiveCheckInFeedback(null), 5000);
    }, 400);
  };

  // Roles to display on Onboarding page per prompt:
  // "leave gym/department admin, receptionist, organization admin, memeber/client experince, personal trainer, department lead and department staff.
  // finance reviewer, procuremnt reviwer, facility reviwer should be under separment staff"
  const onboardingRoles: {
    role: Role;
    title: string;
    person: string;
    domain: 'Management' | 'Fitness' | 'Operations' | 'Member';
    description: string;
    icon: any;
    color: string;
    borderAccent: string;
    statusText: string;
    statusPulse: string;
    liveMetric: string;
  }[] = [
    {
      role: 'org_admin',
      title: 'Organization Admin',
      person: 'Amaka Obi',
      domain: 'Management',
      description: 'Cross-department operations, executive reviews, workflow tracking, reports & analytics.',
      icon: Building2,
      color: 'bg-emerald-500/10 text-[#086938] dark:text-[#82C326] border-emerald-200 dark:border-emerald-800',
      borderAccent: 'hover:border-[#086938] dark:hover:border-[#82C326]',
      statusText: 'Active • Executive Session',
      statusPulse: 'bg-emerald-500',
      liveMetric: '6 Executive Dashboards • 14 SLA Alerts'
    },
    {
      role: 'gym_admin',
      title: 'Gym / Department Admin',
      person: 'Marcus Cole',
      domain: 'Fitness',
      description: 'Gym floor operations, member attendance, peak traffic, trainer leaderboards, renewals.',
      icon: Dumbbell,
      color: 'bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800',
      borderAccent: 'hover:border-blue-400',
      statusText: 'Online • Turnstile Synced',
      statusPulse: 'bg-blue-500',
      liveMetric: '42 Peak Capacity • 94% Retention'
    },
    {
      role: 'receptionist',
      title: 'Receptionist',
      person: 'Blessing Adeyemi',
      domain: 'Fitness',
      description: 'Rapid front-desk: QR scan check-in/out, member registration, renewal payments, arrival log.',
      icon: ScanLine,
      color: 'bg-orange-500/10 text-orange-700 dark:text-orange-400 border-orange-200 dark:border-orange-800',
      borderAccent: 'hover:border-orange-400',
      statusText: 'Ready • Fast-Pass Station',
      statusPulse: 'bg-emerald-500',
      liveMetric: '24 Check-ins Today • Station 1 Ready'
    },
    {
      role: 'trainer',
      title: 'Personal Trainer',
      person: 'John Doe',
      domain: 'Fitness',
      description: 'Assigned clients, workout session logging, schedule, body measurement tracking (no billing access).',
      icon: UserCheck,
      color: 'bg-indigo-500/10 text-indigo-700 dark:text-indigo-400 border-indigo-200 dark:border-indigo-800',
      borderAccent: 'hover:border-indigo-400',
      statusText: 'On-Duty • 12 Active Clients',
      statusPulse: 'bg-indigo-500',
      liveMetric: '3 Sessions Today • Next at 11:30 AM'
    },
    {
      role: 'member',
      title: 'Member / Client Experience',
      person: 'Victor Dan (Client View)',
      domain: 'Member',
      description: 'Emotional fitness app: 8-day streak flame, attendance calendar, 18/28 day progress, QR code pass, achievements.',
      icon: User,
      color: 'bg-lime-500/15 text-[#086938] dark:text-[#82C326] border-lime-300 dark:border-lime-700',
      borderAccent: 'hover:border-[#82C326]',
      statusText: 'In-Session • 8-Day Streak Active 🔥',
      statusPulse: 'bg-emerald-500',
      liveMetric: '18/28 Days Done • Silver VIP Tier'
    },
    {
      role: 'dept_lead',
      title: 'Department Lead (Spa/Nutrition)',
      person: 'Dr. Fatima Bello',
      domain: 'Operations',
      description: 'Spa operations, stock management, staff deliverables, service requests, operational reports.',
      icon: Briefcase,
      color: 'bg-purple-500/10 text-purple-700 dark:text-purple-400 border-purple-200 dark:border-purple-800',
      borderAccent: 'hover:border-purple-400',
      statusText: 'Operational • 4 Staff Online',
      statusPulse: 'bg-emerald-500',
      liveMetric: '2 New Stock Requests • 98% Dispensary Level'
    }
  ];

  // The 3 reviewers nested under Department Staff as requested
  const departmentStaffReviewers: {
    role: Role;
    title: string;
    person: string;
    division: string;
    description: string;
    icon: any;
    color: string;
    statusIndicator: string;
    metric: string;
  }[] = [
    {
      role: 'finance_reviewer',
      title: 'Finance Reviewer',
      person: 'Kelechi Eze',
      division: 'Finance & Audits',
      description: 'Authorized expense audits, approval limits, disbursements, settlement records, revenue tracking.',
      icon: Receipt,
      color: 'bg-emerald-500/10 text-[#086938] dark:text-emerald-400 border-emerald-300',
      statusIndicator: 'Audit Active • 3 In Review',
      metric: '₦340k In Review • Disbursed ₦4.2M'
    },
    {
      role: 'procurement_reviewer',
      title: 'Procurement Reviewer',
      person: 'Zainab Aliyu',
      division: 'Procurement & Stocks',
      description: 'Replenishment requests, vendor quotes, purchase fulfillment, reorder point monitoring.',
      icon: Truck,
      color: 'bg-sky-500/10 text-sky-700 dark:text-sky-400 border-sky-300',
      statusIndicator: 'Monitoring • 2 Reorder Points',
      metric: '3 Vendor Quotes In • Restock Ready'
    },
    {
      role: 'facilities_reviewer',
      title: 'Facilities Reviewer',
      person: 'Tunde Bakare',
      division: 'Facilities & Upkeep',
      description: 'Machine maintenance, HVAC repairs, safety recertifications, equipment upkeep logs.',
      icon: Wrench,
      color: 'bg-stone-500/10 text-stone-700 dark:text-stone-300 border-stone-300',
      statusIndicator: 'Inspected • Systems Normal',
      metric: '0 Critical Faults • Inspection: Friday'
    }
  ];

  return (
    <div className={`min-h-screen ${isDarkMode ? 'dark bg-slate-950 text-slate-100' : 'bg-[#F8FAFC] text-slate-900'} flex flex-col transition-colors duration-200 selection:bg-[#82C326]/30`}>
      {/* Top Header Bar */}
      <header className="sticky top-0 z-40 border-b border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <TakeHealthLogo variant={isDarkMode ? 'light' : 'dark'} size="sm" showSlogan={true} />
            <span className="hidden sm:inline-block h-4 w-px bg-slate-200 dark:bg-slate-700" />
            <span className="hidden sm:inline-block text-xs font-semibold text-slate-500 dark:text-slate-400">
              Role Onboarding & Access Portal
            </span>
          </div>

          <div className="flex items-center gap-3">
            {/* Dark Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              className="flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-1.5 text-xs font-bold text-slate-700 dark:text-slate-200 hover:border-[#82C326] transition-all shadow-xs"
              title="Toggle Dark / Light Mode"
            >
              {isDarkMode ? (
                <>
                  <Sun className="h-4 w-4 text-amber-400" />
                  <span className="hidden sm:inline">Light Mode</span>
                </>
              ) : (
                <>
                  <Moon className="h-4 w-4 text-slate-600" />
                  <span className="hidden sm:inline">Dark Mode</span>
                </>
              )}
            </button>

            {/* Direct Super Admin Console Quick Link */}
            <button
              onClick={() => {
                switchRole('super_admin');
                setActiveView('dashboard');
              }}
              className="hidden md:flex items-center gap-1.5 rounded-full border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/40 px-3 py-1 text-xs font-bold text-amber-800 dark:text-amber-300 hover:bg-amber-100 transition-all shadow-xs"
              title="Global Stats have been moved to the Super Admin Dashboard"
            >
              <Crown className="h-3.5 w-3.5 text-amber-600" />
              <span>Super Admin Portal & Stats</span>
            </button>

            {/* Go to Login */}
            <button
              onClick={() => handleGoToLogin('super_admin')}
              className="flex items-center gap-1.5 rounded-xl bg-[#086938] px-3.5 py-1.5 text-xs font-bold text-white shadow-xs hover:bg-[#064e29] transition-all"
            >
              <LogIn className="h-3.5 w-3.5 text-[#82C326]" />
              <span>Login Gateway</span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Header & Quick QR Check-In Station */}
      <section className="border-b border-slate-200 dark:border-slate-800 bg-gradient-to-b from-white dark:from-slate-900 via-slate-50 dark:via-slate-900/60 to-[#F8FAFC] dark:to-slate-950 py-8 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/60 px-3.5 py-1 text-xs font-bold text-[#086938] dark:text-[#82C326] mb-3">
              <Sparkles className="h-3.5 w-3.5 text-[#82C326]" />
              <span>Unified TakeHealth Operations OS — Active Role Gateway</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-900 dark:text-white leading-tight">
              Welcome to <span className="text-[#086938] dark:text-[#82C326]">TakeHealth</span> FitDesk
            </h1>
            <p className="mt-2.5 max-w-2xl mx-auto text-sm sm:text-base text-slate-600 dark:text-slate-300 font-medium">
              Select your team role below to authenticate. Global enterprise financial & security analytics have been moved to the Super Admin Dashboard.
            </p>
          </div>

          {/* 1. Dedicated Interactive QR Check-In Station */}
          <div className="mt-8 overflow-hidden rounded-3xl border border-emerald-200 dark:border-emerald-800/80 bg-gradient-to-r from-emerald-900 via-[#0E3D2E] to-[#086938] p-5 sm:p-6 text-white shadow-xl">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-1.5 max-w-lg">
                <div className="flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#82C326] text-[#086938]">
                    <QrCode className="h-4 w-4" />
                  </span>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#82C326]">
                    Instant Attendance Station
                  </span>
                  <span className="flex items-center gap-1 rounded-full bg-emerald-950/80 px-2 py-0.5 text-[10px] font-bold text-emerald-300 border border-emerald-600/40">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#82C326] animate-pulse" />
                    Turnstile 1 Ready
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-white">
                  Fast QR Check-In & Attendance Punch
                </h3>
                <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed">
                  Perform rapid QR gate entry, punch client attendance, or launch the camera scan station directly from this terminal.
                </p>
              </div>

              {/* Action Controls */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <div className="flex items-center gap-2 rounded-xl bg-emerald-950/60 p-1.5 border border-emerald-600/40">
                  <select
                    value={selectedQuickMember}
                    onChange={e => setSelectedQuickMember(e.target.value)}
                    className="rounded-lg bg-emerald-900/80 px-3 py-2 text-xs font-bold text-white focus:outline-none focus:ring-1 focus:ring-[#82C326] border-none"
                  >
                    {members.slice(0, 6).map(m => (
                      <option key={m.id} value={m.id} className="bg-slate-900 text-white">
                        {m.fullName} ({m.memberNumber})
                      </option>
                    ))}
                  </select>

                  <button
                    onClick={handleQuickCheckIn}
                    disabled={isCheckInLoading}
                    className="flex items-center gap-1.5 rounded-lg bg-[#82C326] px-3.5 py-2 text-xs font-black text-[#086938] hover:bg-[#92da2b] transition-all shadow-md active:scale-95"
                  >
                    {isCheckInLoading ? (
                      <div className="h-4 w-4 animate-spin rounded-full border-2 border-[#086938] border-t-transparent" />
                    ) : (
                      <Flame className="h-4 w-4 text-[#086938]" />
                    )}
                    <span>One-Tap Punch</span>
                  </button>
                </div>

                <button
                  onClick={() => setActiveView('qr-checkin')}
                  className="flex items-center justify-center gap-2 rounded-xl border border-white/40 bg-white/10 px-4 py-2 text-xs font-bold text-white hover:bg-white/20 transition-all backdrop-blur-xs"
                  title="Navigate to dedicated QR Check-In Route"
                >
                  <ScanLine className="h-4 w-4 text-[#82C326]" />
                  <span>Open Full QR Check-In Station →</span>
                </button>
              </div>
            </div>

            {/* Check-In Toast Feedback */}
            {activeCheckInFeedback && (
              <div className="mt-4 rounded-xl bg-[#82C326] p-2.5 text-xs font-bold text-[#086938] flex items-center justify-between shadow-md animate-fade-in">
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#086938]" />
                  {activeCheckInFeedback}
                </span>
                <span className="text-[10px] uppercase tracking-wider bg-white/40 px-2 py-0.5 rounded font-mono">
                  Turnstile Unlocked
                </span>
              </div>
            )}
          </div>

          {/* Super Admin Notice Card — indicating stats are moved to Super Admin page */}
          <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-3 rounded-2xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/80 dark:bg-amber-950/20 p-4 text-xs">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-amber-100 dark:bg-amber-900/50 p-2 text-amber-700 dark:text-amber-400 shrink-0">
                <Crown className="h-5 w-5" />
              </div>
              <div>
                <p className="font-extrabold text-amber-900 dark:text-amber-200">
                  Global Enterprise Stats & Ledger Consolidated to Super Admin Page
                </p>
                <p className="text-amber-700 dark:text-amber-400 mt-0.5">
                  Platform uptime, total revenue ledger (₦4.85M MTD), and AES-256 security controls are exclusively managed on the Super Admin Dashboard.
                </p>
              </div>
            </div>

            <button
              onClick={() => {
                switchRole('super_admin');
                setActiveView('dashboard');
              }}
              className="flex shrink-0 items-center gap-1.5 rounded-xl bg-amber-600 dark:bg-amber-500 px-4 py-2 font-black text-white hover:bg-amber-700 transition-all shadow-xs"
            >
              <span>Access Super Admin Dashboard</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* Main Roles Section */}
      <main className="flex-1 py-10 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6">
            <h2 className="text-xl font-black text-slate-900 dark:text-white">
              Enterprise Operations & Member Roles
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Select any role to open the Login Gateway with that role pre-configured. Finance, Procurement, and Facilities Reviewers are grouped under Department Staff.
            </p>
          </div>

          {/* 6 Primary Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {onboardingRoles.map(item => {
              const Icon = item.icon;
              const isSelected = currentUser.role === item.role;
              return (
                <div
                  key={item.role}
                  onClick={() => handleGoToLogin(item.role)}
                  className={`group relative flex cursor-pointer flex-col justify-between rounded-2xl border bg-white dark:bg-slate-900 p-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg ${
                    isSelected
                      ? 'border-[#086938] dark:border-[#82C326] ring-2 ring-[#82C326]/50 shadow-md bg-emerald-50/20 dark:bg-emerald-950/20'
                      : `border-slate-200 dark:border-slate-800 ${item.borderAccent}`
                  }`}
                >
                  <div>
                    {/* Top: Icon, Title, Domain */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className={`rounded-xl border p-2.5 ${item.color} shadow-xs`}>
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="text-sm font-extrabold text-slate-900 dark:text-white group-hover:text-[#086938] dark:group-hover:text-[#82C326] transition-colors">
                            {item.title}
                          </h3>
                          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                            {item.person}
                          </p>
                        </div>
                      </div>

                      <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-300 border border-slate-200/60 dark:border-slate-700">
                        {item.domain}
                      </span>
                    </div>

                    {/* Live Status Indicator */}
                    <div className="mt-3.5 flex items-center justify-between rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-800/60 p-2 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="relative flex h-2.5 w-2.5">
                          <span className={`absolute inline-flex h-full w-full animate-ping rounded-full ${item.statusPulse} opacity-75`} />
                          <span className={`relative inline-flex h-2.5 w-2.5 rounded-full ${item.statusPulse}`} />
                        </span>
                        <span className="font-bold text-slate-800 dark:text-slate-200 text-[11px]">
                          {item.statusText}
                        </span>
                      </div>
                      <span className="text-[10px] font-semibold text-emerald-700 dark:text-emerald-300 bg-emerald-100/60 dark:bg-emerald-950/60 px-1.5 py-0.2 rounded font-mono">
                        ONLINE
                      </span>
                    </div>

                    {/* Description */}
                    <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {item.description}
                    </p>

                    {/* Live Metric */}
                    <div className="mt-3 flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      <Activity className="h-3 w-3 text-slate-400" />
                      <span>{item.liveMetric}</span>
                    </div>
                  </div>

                  {/* Card Bottom CTA */}
                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 dark:border-slate-800 pt-3 text-xs">
                    <span className="font-semibold text-slate-400 group-hover:text-slate-700 dark:group-hover:text-slate-200 transition-colors">
                      {isSelected ? 'Active Role' : 'Click to preview'}
                    </span>

                    <button
                      onClick={e => {
                        e.stopPropagation();
                        handleGoToLogin(item.role);
                      }}
                      className="flex items-center gap-1 rounded-lg bg-slate-100 dark:bg-slate-800 group-hover:bg-[#086938] group-hover:text-white px-2.5 py-1 text-xs font-bold text-slate-700 dark:text-slate-300 transition-all shadow-xs"
                    >
                      <span>Select & Login →</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* 7. Comprehensive "Department Staff" Card with Nested Reviewers (Finance, Procurement, Facilities) */}
          <div className="mt-6 rounded-3xl border border-teal-200 dark:border-teal-900/60 bg-gradient-to-br from-white dark:from-slate-900 to-teal-50/40 dark:to-slate-900 p-6 shadow-md">
            {/* Header of Department Staff */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-teal-100 dark:border-teal-950">
              <div className="flex items-center gap-3">
                <div className="rounded-2xl border border-teal-300 dark:border-teal-800 bg-teal-50 dark:bg-teal-950/60 p-3 text-teal-700 dark:text-teal-400">
                  <Users className="h-6 w-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
                      Department Staff (Chidi Nwosu)
                    </h3>
                    <span className="rounded-full bg-teal-100 dark:bg-teal-950 px-2.5 py-0.5 text-[10px] font-black uppercase text-teal-800 dark:text-teal-300">
                      Operations Hub
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                    Floor staff task execution ("My Work"), expense submission, and stock usage logging.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleGoToLogin('dept_staff')}
                  className="rounded-xl bg-teal-700 hover:bg-teal-800 px-4 py-2 text-xs font-extrabold text-white shadow-xs transition-all flex items-center gap-1.5"
                >
                  <span>Login as Floor Staff</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Prompt Requirement: "finance reviewer, procuremnt reviwer, facility reviwer should be under separment staff" */}
            <div className="mt-4">
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs font-extrabold uppercase tracking-wider text-teal-800 dark:text-teal-300 flex items-center gap-1.5">
                  <Layers className="h-3.5 w-3.5" />
                  Staff Reviewer Divisions (3 Specialized Roles)
                </p>
                <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  Click any division reviewer to authenticate
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                {departmentStaffReviewers.map(reviewer => {
                  const RevIcon = reviewer.icon;
                  const isCurrentReviewer = currentUser.role === reviewer.role;
                  return (
                    <div
                      key={reviewer.role}
                      onClick={() => handleGoToLogin(reviewer.role)}
                      className={`cursor-pointer rounded-2xl border p-4 bg-white dark:bg-slate-800/80 transition-all hover:shadow-md hover:-translate-y-0.5 ${
                        isCurrentReviewer
                          ? 'border-[#086938] dark:border-[#82C326] ring-2 ring-[#82C326]/40'
                          : 'border-slate-200 dark:border-slate-700 hover:border-teal-400'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className={`rounded-xl border p-2 ${reviewer.color}`}>
                            <RevIcon className="h-4 w-4" />
                          </div>
                          <div>
                            <h4 className="text-xs font-black text-slate-900 dark:text-white">
                              {reviewer.title}
                            </h4>
                            <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                              {reviewer.person}
                            </p>
                          </div>
                        </div>

                        <span className="text-[9px] font-extrabold text-teal-700 dark:text-teal-300 bg-teal-50 dark:bg-teal-950 px-2 py-0.5 rounded-full border border-teal-200 dark:border-teal-800 uppercase">
                          {reviewer.division}
                        </span>
                      </div>

                      {/* Status Indicator */}
                      <div className="mt-2.5 flex items-center justify-between rounded-lg bg-slate-50 dark:bg-slate-900/60 px-2 py-1 border border-slate-100 dark:border-slate-800 text-[10px]">
                        <span className="flex items-center gap-1.5 font-bold text-slate-700 dark:text-slate-300">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          {reviewer.statusIndicator}
                        </span>
                        <span className="font-mono text-emerald-600 dark:text-emerald-400 font-bold">LIVE</span>
                      </div>

                      <p className="mt-2 text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                        {reviewer.description}
                      </p>

                      <div className="mt-3 flex items-center justify-between border-t border-slate-100 dark:border-slate-700/60 pt-2 text-[10px]">
                        <span className="font-semibold text-slate-500 dark:text-slate-400">
                          {reviewer.metric}
                        </span>
                        <span className="font-bold text-[#086938] dark:text-[#82C326] flex items-center gap-0.5">
                          Select →
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer Info Strip with Active User */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-4 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-600 dark:text-slate-400">
          <div className="flex items-center gap-3">
            <span className="relative flex h-2.5 w-2.5">
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#82C326]" />
            </span>
            <span>
              Active user: <strong className="text-slate-900 dark:text-white font-bold">{currentUser.name}</strong> ({currentUser.email})
            </span>
            <span className="rounded bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 text-[10px] font-extrabold text-[#086938] dark:text-[#82C326] uppercase border border-emerald-200 dark:border-emerald-800">
              {currentUser.role.replace('_', ' ')}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => handleGoToLogin(currentUser.role)}
              className="font-bold text-[#086938] dark:text-[#82C326] hover:underline flex items-center gap-1"
            >
              <span>Login to Current Session</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
            <span className="h-3.5 w-px bg-slate-200 dark:bg-slate-700" />
            {onEnterApp && (
              <button
                onClick={onEnterApp}
                className="rounded-lg bg-[#086938] px-4 py-1.5 font-bold text-white hover:bg-[#064e29] transition-colors"
              >
                Open FitDesk Workspace
              </button>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
};
