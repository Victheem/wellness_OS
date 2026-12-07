import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Users,
  Dumbbell,
  CreditCard,
  QrCode,
  Calendar,
  Clock,
  TrendingUp,
  ChevronDown,
  ArrowUpRight,
  Flame,
  CheckCircle2,
  ChevronRight,
  Sparkles,
  ExternalLink,
  ShieldCheck,
  RefreshCw,
  Lock,
  Shield,
  Server,
  Radio,
  Activity,
  Crown,
  Building2,
  Receipt,
  Truck,
  Wrench,
  FileText,
  Paperclip,
  SlidersHorizontal
} from 'lucide-react';

export const SuperAdminDashboard: React.FC = () => {
  const {
    members,
    attendance,
    requests,
    reports,
    reviewDepartmentReport,
    setActiveView,
    setSelectedMemberId,
    setIsCheckInOutModalOpen,
    setIsQuickActionModalOpen,
    setIsMobileAppSimulatorOpen
  } = useApp();

  const [revenueRange, setRevenueRange] = useState<'This Month' | 'Last Month' | 'Year to Date'>('This Month');
  const [activeTabSection, setActiveTabSection] = useState<'overview' | 'traffic-heatmap' | 'trainers'>('overview');

  // Stats calculation
  const totalActiveMembers = members.length > 0 ? 418 : 0;
  const currentlyWorkingOut = members.filter(m => m.isCurrentlyCheckedIn).length + 61; // 62
  const checkInsToday = 126;
  const checkOutsToday = 79;
  const renewalsDue = 18;

  // Renewals list
  const upcomingRenewals = [
    {
      id: 'mem-esther',
      name: 'Esther Bassey',
      plan: 'Premium Plan',
      timeLeft: '1 day left',
      urgent: true,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=128&q=80'
    },
    {
      id: 'mem-michael',
      name: 'Michael Okafor',
      plan: 'Standard Plan',
      timeLeft: '2 days left',
      urgent: true,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=128&q=80'
    },
    {
      id: 'mem-sarah',
      name: 'Sarah John',
      plan: 'Premium Plan',
      timeLeft: '3 days left',
      urgent: false,
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=128&q=80'
    },
    {
      id: 'mem-david',
      name: 'David Mark',
      plan: 'Basic Plan',
      timeLeft: '4 days left',
      urgent: false,
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=128&q=80'
    }
  ];

  // Live Activity Feed
  const recentActivities = [
    {
      id: 'act-1',
      actor: 'Victor Dan',
      action: 'Checked in',
      time: '10:15 AM',
      type: 'checkin',
      icon: Users,
      iconColor: 'bg-emerald-100 text-emerald-700'
    },
    {
      id: 'act-2',
      actor: 'Jane Eze',
      action: 'Renewed membership',
      time: '09:45 AM',
      type: 'renewal',
      icon: RefreshCw,
      iconColor: 'bg-blue-100 text-blue-700'
    },
    {
      id: 'act-3',
      actor: 'John Doe',
      action: 'Checked out',
      time: '09:30 AM',
      type: 'checkout',
      icon: Clock,
      iconColor: 'bg-rose-100 text-rose-700'
    },
    {
      id: 'act-4',
      actor: 'Sara Bright',
      action: 'Payment received',
      time: '09:20 AM',
      type: 'payment',
      icon: CreditCard,
      iconColor: 'bg-purple-100 text-purple-700'
    }
  ];

  const handleOpenClient = (memberId: string) => {
    setSelectedMemberId(memberId);
    setActiveView('clients');
  };

  return (
    <div className="space-y-6 pb-12">
      {/* 1. Header Banner matching prototype */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Good Morning, Victor! 👋
          </h1>
          <p className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400 mt-1">
            Here's what's happening at TakeHealth FitDesk today.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setActiveView('settings')}
            className="flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2 text-xs font-bold text-slate-700 dark:text-slate-200 hover:border-[#82C326] transition-all shadow-xs cursor-pointer"
          >
            <SlidersHorizontal className="h-4 w-4 text-[#15803D] dark:text-[#82C326]" />
            <span>Assign Roles & Pages</span>
          </button>

          <button
            onClick={() => setIsCheckInOutModalOpen(true)}
            className="flex items-center gap-1.5 rounded-xl bg-[#15803D] px-3.5 py-2 text-xs font-bold text-white shadow-xs hover:bg-[#166534] transition-all cursor-pointer"
          >
            <QrCode className="h-4 w-4 text-[#8CE024]" />
            <span>Scan Station</span>
          </button>
        </div>
      </div>

      {/* Incoming Uploaded Staff & Coach Reports Panel */}
      {reports.length > 0 && (
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <div className="rounded-xl bg-emerald-100 dark:bg-emerald-950 p-2 text-[#15803D] dark:text-[#82C326]">
                <FileText className="h-4 w-4" />
              </div>
              <div>
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                  Incoming Staff & Coach Reports ({reports.length})
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Uploaded reports dispatched directly to Super Admin for review
                </p>
              </div>
            </div>
            <button
              onClick={() => setActiveView('reports-analytics')}
              className="text-xs font-bold text-[#15803D] dark:text-[#82C326] hover:underline cursor-pointer"
            >
              View All Reports →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {reports.slice(0, 4).map(rep => (
              <div
                key={rep.id}
                className="rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/50 p-4 flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-black text-slate-900 dark:text-white">
                      {rep.departmentName} • {rep.reportType}
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-black ${
                        rep.status === 'Approved'
                          ? 'bg-emerald-100 dark:bg-emerald-950 text-[#15803D] dark:text-[#82C326]'
                          : rep.status === 'Returned'
                          ? 'bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300'
                          : 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300'
                      }`}
                    >
                      {rep.status}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    Submitted by <strong className="text-slate-800 dark:text-slate-200">{rep.submittedBy}</strong> • {rep.period}
                  </p>
                  <p className="text-xs text-slate-700 dark:text-slate-300 mt-2 line-clamp-2">
                    {rep.highlights}
                  </p>
                  {rep.attachmentName && (
                    <span className="mt-2 inline-flex items-center gap-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-2 py-1 text-[10px] font-mono font-bold text-slate-700 dark:text-slate-300">
                      <Paperclip className="h-3 w-3 text-[#086938] dark:text-[#82C326]" />
                      {rep.attachmentName} {rep.attachmentSize ? `(${rep.attachmentSize})` : ''}
                    </span>
                  )}
                </div>

                {rep.status === 'Submitted' && (
                  <div className="flex items-center gap-2 pt-1">
                    <button
                      onClick={() => reviewDepartmentReport(rep.id, 'Approved', 'Reviewed & acknowledged by Super Admin.')}
                      className="rounded-lg bg-[#086938] hover:bg-[#064e29] px-3 py-1.5 text-[11px] font-bold text-white cursor-pointer"
                    >
                      Approve Report
                    </button>
                    <button
                      onClick={() => reviewDepartmentReport(rep.id, 'Returned', 'Please add updated breakdown.')}
                      className="rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-[11px] font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                    >
                      Return
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Global Enterprise Systems & Consolidated Stats (Moved from Onboarding per user request) */}
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-gradient-to-r from-[#0B2A20] via-[#0E3D2E] to-[#086938] p-5 text-white shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-emerald-800/80 pb-3 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="rounded-xl bg-[#82C326] p-2 text-[#086938]">
              <Crown className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-extrabold text-white">
                  Super Admin Enterprise Operations Center
                </h3>
                <span className="rounded-full bg-emerald-950/80 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-[#82C326] border border-emerald-600/40">
                  Global Root Console
                </span>
              </div>
              <p className="text-xs text-emerald-100/80">
                Consolidated cross-organization health, multi-role security clearances, and settlement ledgers.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1.5 rounded-full bg-emerald-950/60 px-3 py-1 text-xs font-bold text-emerald-200 border border-emerald-700/50">
              <span className="h-2 w-2 rounded-full bg-[#82C326] animate-pulse" />
              <span>99.98% Core Platform Uptime</span>
            </span>
            <span className="rounded-full bg-white/10 px-2.5 py-1 text-xs font-mono text-emerald-200">
              Latency: 24ms
            </span>
          </div>
        </div>

        {/* 4 Core Consolidated Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {/* Stat 1: 11 Active Roles */}
          <div className="rounded-2xl border border-emerald-800/60 bg-emerald-950/40 p-3.5 backdrop-blur-xs">
            <div className="flex items-center justify-between text-xs text-emerald-300">
              <span className="font-bold flex items-center gap-1.5">
                <Users className="h-3.5 w-3.5 text-[#82C326]" />
                Configured Roles
              </span>
              <span className="rounded bg-emerald-900/80 px-1.5 py-0.2 text-[10px] text-emerald-200 font-mono">
                100% OK
              </span>
            </div>
            <p className="mt-2 text-xl font-black text-white">11 Active</p>
            <p className="text-[11px] text-emerald-200/80 mt-0.5">
              1 Master • 1 Org • 9 Operational
            </p>
          </div>

          {/* Stat 2: Total Fiscal Revenue MTD */}
          <div className="rounded-2xl border border-emerald-800/60 bg-emerald-950/40 p-3.5 backdrop-blur-xs">
            <div className="flex items-center justify-between text-xs text-emerald-300">
              <span className="font-bold flex items-center gap-1.5">
                <Receipt className="h-3.5 w-3.5 text-[#82C326]" />
                Fiscal Revenue MTD
              </span>
              <span className="rounded bg-emerald-900/80 px-1.5 py-0.2 text-[10px] text-[#82C326] font-mono">
                +18.4%
              </span>
            </div>
            <p className="mt-2 text-xl font-black text-white">₦4,850,000</p>
            <p className="text-[11px] text-emerald-200/80 mt-0.5">
              Settled & Reconciled with Ledger
            </p>
          </div>

          {/* Stat 3: Security Clearance */}
          <div className="rounded-2xl border border-emerald-800/60 bg-emerald-950/40 p-3.5 backdrop-blur-xs">
            <div className="flex items-center justify-between text-xs text-emerald-300">
              <span className="font-bold flex items-center gap-1.5">
                <Lock className="h-3.5 w-3.5 text-[#82C326]" />
                Security Cryptography
              </span>
              <span className="rounded bg-emerald-900/80 px-1.5 py-0.2 text-[10px] text-emerald-200 font-mono">
                Tier-1
              </span>
            </div>
            <p className="mt-2 text-xl font-black text-white">AES-256 GCM</p>
            <p className="text-[11px] text-emerald-200/80 mt-0.5">
              Anti-Replay Tokens • TLS 1.3 Active
            </p>
          </div>

          {/* Stat 4: InFit Sync Status */}
          <div className="rounded-2xl border border-emerald-800/60 bg-emerald-950/40 p-3.5 backdrop-blur-xs">
            <div className="flex items-center justify-between text-xs text-emerald-300">
              <span className="font-bold flex items-center gap-1.5">
                <Activity className="h-3.5 w-3.5 text-[#82C326]" />
                InFit Turnstile Sync
              </span>
              <span className="rounded bg-emerald-900/80 px-1.5 py-0.2 text-[10px] text-[#82C326] font-mono">
                Live
              </span>
            </div>
            <p className="mt-2 text-xl font-black text-white">Gate 1 & 2 Online</p>
            <p className="text-[11px] text-emerald-200/80 mt-0.5">
              142 QR Scans Processed Today
            </p>
          </div>
        </div>

        {/* Operational Staff Reviewer Dispatch Bar */}
        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-emerald-950/60 px-4 py-2.5 text-xs border border-emerald-700/40">
          <div className="flex items-center gap-2 text-emerald-200">
            <Building2 className="h-4 w-4 text-[#82C326]" />
            <span className="font-bold text-white">Staff Reviewer Dispatch Matrix:</span>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-[11px]">
            <span className="flex items-center gap-1 text-emerald-200">
              <Receipt className="h-3 w-3 text-emerald-400" />
              <strong>Finance Reviewer:</strong> Kelechi Eze (₦340k In Review)
            </span>
            <span className="flex items-center gap-1 text-emerald-200">
              <Truck className="h-3 w-3 text-sky-400" />
              <strong>Procurement Reviewer:</strong> Zainab Aliyu (2 Reorder Triggers)
            </span>
            <span className="flex items-center gap-1 text-emerald-200">
              <Wrench className="h-3 w-3 text-amber-400" />
              <strong>Facilities Reviewer:</strong> Tunde Bakare (0 Critical Faults)
            </span>
          </div>
        </div>
      </div>

      {/* 2. Top 5 Key Metric Cards with animated counters & sparklines */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4">
        {/* Card 1: Active Members */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs hover:shadow-md transition-all">
          <div className="flex items-center justify-between">
            <div className="rounded-xl bg-emerald-100/80 p-2.5 text-[#15803D]">
              <Users className="h-5 w-5" />
            </div>
            {/* Sparkline mini graphic */}
            <svg width="48" height="24" viewBox="0 0 48 24" className="stroke-[#15803D] fill-none">
              <path d="M0 18 Q 12 12, 24 16 T 48 4" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </div>
          <div className="mt-3">
            <p className="text-xs font-semibold text-slate-500">Active Members</p>
            <p className="text-2xl font-black text-slate-900 mt-0.5">418</p>
            <div className="mt-1 flex items-center gap-1 text-[11px] font-bold text-[#15803D]">
              <TrendingUp className="h-3 w-3" />
              <span>+12%</span>
              <span className="font-normal text-slate-400">from last month</span>
            </div>
          </div>
        </div>

        {/* Card 2: Members Working Out */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs hover:shadow-md transition-all">
          <div className="flex items-center justify-between">
            <div className="rounded-xl bg-blue-100/80 p-2.5 text-blue-600">
              <Dumbbell className="h-5 w-5" />
            </div>
            {/* Live pulsating dot */}
            <div className="flex items-center gap-1 rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-bold text-blue-700">
              <span className="h-2 w-2 rounded-full bg-blue-500 animate-ping"></span>
              <span>Live</span>
            </div>
          </div>
          <div className="mt-3">
            <p className="text-xs font-semibold text-slate-500">Members Working Out</p>
            <p className="text-2xl font-black text-slate-900 mt-0.5">62</p>
            <p className="mt-1 text-[11px] font-medium text-slate-400">
              Floor capacity: <strong className="text-slate-700 font-bold">52%</strong>
            </p>
          </div>
        </div>

        {/* Card 3: Monthly Revenue */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs hover:shadow-md transition-all">
          <div className="flex items-center justify-between">
            <div className="rounded-xl bg-purple-100/80 p-2.5 text-purple-700">
              <CreditCard className="h-5 w-5" />
            </div>
            <svg width="48" height="24" viewBox="0 0 48 24" className="stroke-purple-600 fill-none">
              <path d="M0 20 Q 14 16, 28 8 T 48 2" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </div>
          <div className="mt-3">
            <p className="text-xs font-semibold text-slate-500">Monthly Revenue</p>
            <p className="text-2xl font-black text-slate-900 mt-0.5">₦3.8M</p>
            <div className="mt-1 flex items-center gap-1 text-[11px] font-bold text-purple-700">
              <TrendingUp className="h-3 w-3" />
              <span>+18%</span>
              <span className="font-normal text-slate-400">vs target</span>
            </div>
          </div>
        </div>

        {/* Card 4: Check-ins Today */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs hover:shadow-md transition-all">
          <div className="flex items-center justify-between">
            <div className="rounded-xl bg-amber-100/80 p-2.5 text-amber-700">
              <QrCode className="h-5 w-5" />
            </div>
            <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-bold text-amber-800">
              Peak Hours
            </span>
          </div>
          <div className="mt-3">
            <p className="text-xs font-semibold text-slate-500">Check-ins Today</p>
            <p className="text-2xl font-black text-slate-900 mt-0.5">126</p>
            <div className="mt-1 flex items-center gap-1 text-[11px] font-bold text-amber-700">
              <TrendingUp className="h-3 w-3" />
              <span>+8%</span>
              <span className="font-normal text-slate-400">from yesterday</span>
            </div>
          </div>
        </div>

        {/* Card 5: Expiring Soon */}
        <div className="col-span-2 sm:col-span-1 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs hover:shadow-md transition-all">
          <div className="flex items-center justify-between">
            <div className="rounded-xl bg-rose-100/80 p-2.5 text-rose-600">
              <Calendar className="h-5 w-5" />
            </div>
            <span className="rounded-full bg-rose-50 px-2 py-0.5 text-[10px] font-bold text-rose-700">
              Next 7 days
            </span>
          </div>
          <div className="mt-3">
            <p className="text-xs font-semibold text-slate-500">Expiring Soon</p>
            <p className="text-2xl font-black text-slate-900 mt-0.5">18</p>
            <p className="mt-1 text-[11px] font-bold text-rose-600">
              5 expiring tomorrow
            </p>
          </div>
        </div>
      </div>

      {/* 3. Middle Row: Attendance Donut + Checkins vs Checkouts + Upcoming Renewals */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Visual 1: Attendance Overview (Today) */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-extrabold text-slate-900">
              Attendance Overview (Today)
            </h3>
            <span className="rounded-lg bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-[#15803D]">
              92% Rate
            </span>
          </div>

          {/* Donut Chart representation */}
          <div className="my-4 flex items-center justify-center">
            <div className="relative flex items-center justify-center">
              <svg width="150" height="150" viewBox="0 0 100 100" className="-rotate-90">
                <circle cx="50" cy="50" r="40" stroke="#E2E8F0" strokeWidth="12" fill="none" />
                {/* Present arc (92%) */}
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke="#15803D"
                  strokeWidth="12"
                  strokeDasharray="251.2"
                  strokeDashoffset="20"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-2xl font-black text-slate-900">92%</span>
                <span className="text-[10px] font-semibold text-slate-400">Attendance Rate</span>
              </div>
            </div>
          </div>

          {/* Legend */}
          <div className="grid grid-cols-2 gap-2 text-xs border-t border-slate-100 pt-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#15803D]" />
                <span className="text-slate-600 font-medium">Present</span>
              </div>
              <span className="font-bold text-slate-900">115</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
                <span className="text-slate-600 font-medium">Absent</span>
              </div>
              <span className="font-bold text-slate-900">10</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />
                <span className="text-slate-600 font-medium">Holiday</span>
              </div>
              <span className="font-bold text-slate-900">1</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                <span className="text-slate-600 font-medium">Pending</span>
              </div>
              <span className="font-bold text-slate-900">0</span>
            </div>
          </div>
          <div className="mt-3 text-center text-[11px] font-semibold text-slate-400">
            Total Members Expected: 126
          </div>
        </div>

        {/* Visual 2: Check-ins vs Check-outs */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-extrabold text-slate-900">
              Check-ins vs Check-outs
            </h3>
            <span className="text-xs font-semibold text-slate-400">Today</span>
          </div>

          {/* Bar Chart comparing 126 vs 79 */}
          <div className="my-4 flex items-end justify-center gap-10 h-44 px-6">
            {/* Green Check-ins Bar */}
            <div className="flex flex-col items-center gap-2">
              <span className="text-xs font-extrabold text-slate-800">126</span>
              <div className="w-14 rounded-t-xl bg-[#15803D] h-36 transition-all duration-500 shadow-sm shadow-emerald-700/20" />
              <span className="text-xs font-bold text-slate-600">Check-ins</span>
            </div>

            {/* Blue Check-outs Bar */}
            <div className="flex flex-col items-center gap-2">
              <span className="text-xs font-extrabold text-slate-800">79</span>
              <div className="w-14 rounded-t-xl bg-indigo-600 h-24 transition-all duration-500 shadow-sm shadow-indigo-700/20" />
              <span className="text-xs font-bold text-slate-600">Check-outs</span>
            </div>
          </div>

          <div className="rounded-xl bg-slate-50 p-3 text-center text-xs text-slate-600 flex justify-between items-center">
            <span>Currently Active On Floor:</span>
            <span className="font-black text-[#15803D] text-sm">47 in gym</span>
          </div>
        </div>

        {/* Visual 3: Upcoming Renewals List */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-extrabold text-slate-900">
              Upcoming Renewals
            </h3>
            <button
              onClick={() => setActiveView('clients')}
              className="text-xs font-bold text-[#15803D] hover:underline"
            >
              View all ({renewalsDue})
            </button>
          </div>

          <div className="divide-y divide-slate-100 my-2">
            {upcomingRenewals.map(member => (
              <div
                key={member.id}
                onClick={() => handleOpenClient(member.id)}
                className="flex cursor-pointer items-center justify-between py-2.5 hover:bg-slate-50 rounded-xl px-1.5 transition-colors"
              >
                <div className="flex items-center gap-2.5">
                  <img
                    src={member.avatar}
                    alt={member.name}
                    className="h-8 w-8 rounded-full object-cover ring-1 ring-slate-200"
                  />
                  <div>
                    <p className="text-xs font-bold text-slate-800 hover:text-[#15803D]">
                      {member.name}
                    </p>
                    <p className="text-[11px] text-slate-500">{member.plan}</p>
                  </div>
                </div>

                <span
                  className={`text-xs font-extrabold ${
                    member.urgent ? 'text-rose-600' : 'text-amber-600'
                  }`}
                >
                  {member.timeLeft}
                </span>
              </div>
            ))}
          </div>

          <button
            onClick={() => setActiveView('clients')}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 transition-colors"
          >
            Review All Expiring Memberships →
          </button>
        </div>
      </div>

      {/* 4. Bottom Row: Revenue Overview + Top Membership Plans + Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Visual 4: Revenue Overview Area Chart */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-500">Revenue Overview</p>
              <div className="flex items-baseline gap-2 mt-0.5">
                <span className="text-2xl font-black text-slate-900">₦3,800,000</span>
                <span className="text-xs font-bold text-[#15803D] flex items-center">
                  <TrendingUp className="h-3 w-3 mr-0.5" /> +18%
                </span>
              </div>
            </div>

            <select
              value={revenueRange}
              onChange={e => setRevenueRange(e.target.value as any)}
              className="rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-bold text-slate-700 focus:outline-none"
            >
              <option value="This Month">This Month</option>
              <option value="Last Month">Last Month</option>
              <option value="Year to Date">Year to Date</option>
            </select>
          </div>

          {/* Area Chart Graphic */}
          <div className="my-3 h-36 w-full">
            <svg viewBox="0 0 320 120" className="h-full w-full overflow-visible">
              <defs>
                <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#15803D" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#15803D" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Grid lines */}
              <line x1="0" y1="30" x2="320" y2="30" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="0" y1="60" x2="320" y2="60" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="0" y1="90" x2="320" y2="90" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="3 3" />

              {/* Area path */}
              <path
                d="M 0 100 Q 40 95, 80 85 T 160 65 T 240 40 T 320 25 L 320 120 L 0 120 Z"
                fill="url(#revenueGrad)"
              />
              {/* Line path */}
              <path
                d="M 0 100 Q 40 95, 80 85 T 160 65 T 240 40 T 320 25"
                fill="none"
                stroke="#15803D"
                strokeWidth="3"
                strokeLinecap="round"
              />
              {/* Endpoint highlight */}
              <circle cx="320" cy="25" r="4.5" fill="#8CE024" stroke="#15803D" strokeWidth="2.5" />
            </svg>
          </div>

          {/* X Axis Dates */}
          <div className="flex justify-between text-[10px] font-semibold text-slate-400 border-t border-slate-100 pt-2">
            <span>1 May</span>
            <span>6 May</span>
            <span>11 May</span>
            <span>16 May</span>
            <span>21 May</span>
            <span>26 May</span>
            <span>31 May</span>
          </div>
        </div>

        {/* Visual 5: Top Membership Plans */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-extrabold text-slate-900">
              Top Membership Plans
            </h3>
            <span className="text-xs font-semibold text-slate-500">418 Total</span>
          </div>

          {/* Donut representation */}
          <div className="my-2 flex items-center justify-center">
            <div className="relative flex items-center justify-center">
              <svg width="130" height="130" viewBox="0 0 100 100" className="-rotate-90">
                <circle cx="50" cy="50" r="38" stroke="#E2E8F0" strokeWidth="14" fill="none" />
                {/* Premium 46% */}
                <circle
                  cx="50"
                  cy="50"
                  r="38"
                  stroke="#15803D"
                  strokeWidth="14"
                  strokeDasharray="238.7"
                  strokeDashoffset="128"
                  fill="none"
                />
                {/* Standard 34% */}
                <circle
                  cx="50"
                  cy="50"
                  r="38"
                  stroke="#3B82F6"
                  strokeWidth="14"
                  strokeDasharray="238.7"
                  strokeDashoffset="160"
                  fill="none"
                />
                {/* Basic 15% */}
                <circle
                  cx="50"
                  cy="50"
                  r="38"
                  stroke="#6366F1"
                  strokeWidth="14"
                  strokeDasharray="238.7"
                  strokeDashoffset="205"
                  fill="none"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-xl font-black text-slate-900">418</span>
                <span className="text-[10px] font-semibold text-slate-400">Total Members</span>
              </div>
            </div>
          </div>

          {/* Breakdown legend */}
          <div className="space-y-1.5 text-xs border-t border-slate-100 pt-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#15803D]" />
                <span className="text-slate-700 font-medium">Premium</span>
              </div>
              <span className="font-extrabold text-slate-900">192 (46%)</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />
                <span className="text-slate-700 font-medium">Standard</span>
              </div>
              <span className="font-extrabold text-slate-900">142 (34%)</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-indigo-500" />
                <span className="text-slate-700 font-medium">Basic</span>
              </div>
              <span className="font-extrabold text-slate-900">64 (15%)</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-pink-500" />
                <span className="text-slate-700 font-medium">Student</span>
              </div>
              <span className="font-extrabold text-slate-900">20 (5%)</span>
            </div>
          </div>
        </div>

        {/* Visual 6: Live Activity Stream */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-extrabold text-slate-900">Recent Activity</h3>
              <span className="h-2 w-2 rounded-full bg-[#8CE024] animate-pulse"></span>
            </div>
            <button
              onClick={() => setActiveView('settings')}
              className="text-xs font-bold text-[#15803D] hover:underline"
            >
              View all activity
            </button>
          </div>

          <div className="divide-y divide-slate-100 my-2 space-y-1">
            {recentActivities.map(act => {
              const Icon = act.icon;
              return (
                <div key={act.id} className="flex items-center justify-between py-2 text-xs">
                  <div className="flex items-center gap-2.5">
                    <div className={`rounded-lg p-1.5 ${act.iconColor}`}>
                      <Icon className="h-3.5 w-3.5" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-800">{act.actor}</p>
                      <p className="text-[11px] text-slate-500">{act.action}</p>
                    </div>
                  </div>
                  <span className="font-mono text-[11px] font-medium text-slate-400">
                    {act.time}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="rounded-xl border border-emerald-100 bg-emerald-50/50 p-2.5 text-center text-xs font-semibold text-[#15803D]">
            Live event bus synchronized with Supabase RLS
          </div>
        </div>
      </div>

      {/* 5. Gym Peak Hours Heatmap Section (Prompt requirement #16) */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <h3 className="text-base font-extrabold text-slate-900">
              Gym Traffic & Peak Hours Heatmap
            </h3>
            <p className="text-xs text-slate-500">
              Average floor occupancy across operating schedule (6:00 AM – 10:00 PM)
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold">
            <span className="flex items-center gap-1">
              <span className="h-3 w-3 rounded-xs bg-emerald-100 border border-emerald-200" /> Low
            </span>
            <span className="flex items-center gap-1">
              <span className="h-3 w-3 rounded-xs bg-emerald-400" /> Moderate
            </span>
            <span className="flex items-center gap-1">
              <span className="h-3 w-3 rounded-xs bg-[#15803D]" /> Peak
            </span>
            <span className="flex items-center gap-1">
              <span className="h-3 w-3 rounded-xs bg-rose-600" /> Maximum
            </span>
          </div>
        </div>

        {/* Heatmap Grid */}
        <div className="overflow-x-auto">
          <div className="min-w-[600px] space-y-2">
            {[
              { day: 'Mon', hours: [45, 82, 94, 60, 48, 70, 96, 68] },
              { day: 'Tue', hours: [40, 78, 88, 55, 42, 65, 92, 60] },
              { day: 'Wed', hours: [48, 85, 95, 62, 50, 75, 98, 72] },
              { day: 'Thu', hours: [42, 80, 90, 58, 45, 68, 90, 65] },
              { day: 'Fri', hours: [50, 88, 92, 65, 55, 80, 85, 58] },
              { day: 'Sat', hours: [70, 98, 96, 85, 75, 60, 45, 30] },
              { day: 'Sun', hours: [30, 60, 75, 65, 50, 40, 30, 20] }
            ].map(row => (
              <div key={row.day} className="flex items-center gap-3">
                <span className="w-10 text-xs font-extrabold text-slate-500">{row.day}</span>
                <div className="flex-1 grid grid-cols-8 gap-2">
                  {row.hours.map((val, idx) => {
                    const color =
                      val > 92
                        ? 'bg-rose-600 text-white'
                        : val > 75
                        ? 'bg-[#15803D] text-white'
                        : val > 55
                        ? 'bg-emerald-400 text-slate-900'
                        : 'bg-emerald-100 text-emerald-800';
                    return (
                      <div
                        key={idx}
                        className={`h-9 rounded-xl flex items-center justify-center text-xs font-bold transition-transform hover:scale-105 ${color}`}
                        title={`${row.day} at ${['6 AM','8 AM','10 AM','12 PM','2 PM','4 PM','6 PM','8 PM'][idx]}: ${val}% capacity`}
                      >
                        {val}%
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}

            {/* Time labels below */}
            <div className="flex items-center gap-3 pt-2">
              <span className="w-10"></span>
              <div className="flex-1 grid grid-cols-8 gap-2 text-center text-xs font-bold text-slate-400">
                <span>6 AM</span>
                <span>8 AM</span>
                <span>10 AM</span>
                <span>12 PM</span>
                <span>2 PM</span>
                <span>4 PM</span>
                <span>6 PM</span>
                <span>8 PM</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
