import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { TakeHealthLogo } from '../common/TakeHealthLogo';
import { ClientQrGenerator } from '../fitness/ClientQrGenerator';
import {
  Flame,
  Award,
  CalendarCheck,
  Dumbbell,
  Scale,
  QrCode,
  CheckCircle2,
  TrendingUp,
  Clock,
  ChevronRight,
  Sparkles,
  Zap,
  Smartphone,
  Shield,
  ShieldCheck,
  Key,
  X,
  ArrowLeft
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const ClientDashboard: React.FC = () => {
  const {
    activeView,
    members,
    checkInMember,
    checkOutMember,
    achievements,
    workouts,
    setIsMobileAppSimulatorOpen
  } = useApp();

  // Active client: Victor Dan (THF10023)
  const member = members.find(m => m.memberNumber === 'THF10023') || members[0];
  const [activeTab, setActiveTab] = useState<'overview' | 'qr-generator'>(
    activeView === 'client-qr' ? 'qr-generator' : 'overview'
  );
  const [showQrModal, setShowQrModal] = useState(false);
  const [justChecked, setJustChecked] = useState(false);

  useEffect(() => {
    if (activeView === 'client-qr') {
      setActiveTab('qr-generator');
    }
  }, [activeView]);

  const isCheckedIn = member?.isCurrentlyCheckedIn;

  const handlePunch = () => {
    if (isCheckedIn) {
      checkOutMember(member.id);
    } else {
      checkInMember(member.id);
      try {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.8 },
          colors: ['#8CE024', '#15803D', '#3B82F6']
        });
      } catch {}
    }
    setJustChecked(true);
    setTimeout(() => setJustChecked(false), 3000);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* 1. Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 dark:text-slate-100">
            Welcome back, Victor 👋
          </h1>
          <p className="text-xs sm:text-sm font-semibold text-slate-500 dark:text-slate-400 mt-1">
            "Move Better. Feel Better. Live Fully." Your journey is on track.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* QR Code Generator Utility Tab Switcher */}
          <button
            onClick={() => setActiveTab('qr-generator')}
            className="flex items-center gap-2 rounded-xl bg-[#0B2A20] px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-[#124233] transition-all ring-1 ring-emerald-500/40"
          >
            <QrCode className="h-4 w-4 text-[#8CE024]" />
            <span>QR Code Generator</span>
          </button>

          <button
            onClick={() => setIsMobileAppSimulatorOpen(true)}
            className="flex items-center gap-1.5 rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/60 px-3.5 py-2 text-xs font-bold text-[#15803D] dark:text-[#82C326] hover:bg-emerald-100 dark:hover:bg-emerald-900/60 transition-all"
          >
            <Smartphone className="h-4 w-4 text-[#8CE024]" />
            <span className="hidden sm:inline">Mobile View</span>
          </button>
        </div>
      </div>

      {/* Navigation View Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800">
        <button
          onClick={() => setActiveTab('overview')}
          className={`flex items-center gap-2 border-b-2 px-4 py-2.5 text-xs font-bold transition-all ${
            activeTab === 'overview'
              ? 'border-[#15803D] dark:border-[#82C326] text-[#15803D] dark:text-[#82C326]'
              : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          <Sparkles className="h-4 w-4" />
          <span>Overview & Progress</span>
        </button>

        <button
          onClick={() => setActiveTab('qr-generator')}
          className={`flex items-center gap-2 border-b-2 px-4 py-2.5 text-xs font-bold transition-all ${
            activeTab === 'qr-generator'
              ? 'border-[#15803D] dark:border-[#82C326] text-[#15803D] dark:text-[#82C326]'
              : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          <QrCode className="h-4 w-4" />
          <span>QR Code Generator & Security Key</span>
          <span className="rounded-full bg-emerald-100 dark:bg-emerald-950/80 px-2 py-0.5 text-[10px] text-[#15803D] dark:text-[#82C326] font-black">
            AES-GCM
          </span>
        </button>
      </div>

      {/* Conditionally Render Active Tab */}
      {activeTab === 'qr-generator' ? (
        <div className="space-y-4">
          <div className="flex items-center justify-between rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3.5 shadow-sm">
            <button
              onClick={() => setActiveTab('overview')}
              className="flex items-center gap-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-[#086938] hover:text-white px-4 py-2 text-xs font-black text-slate-800 dark:text-slate-200 transition-all shadow-xs active:scale-95"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>← Back to Overview & Progress</span>
            </button>
            <span className="text-xs font-bold text-slate-500">
              Active Member: {member.fullName} ({member.memberNumber})
            </span>
          </div>
          <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xs">
            <ClientQrGenerator initialMemberId={member.id} onBack={() => setActiveTab('overview')} />
          </div>
        </div>
      ) : (
        <>
          {/* Quick QR Security Key Banner in Overview */}
          <div className="rounded-2xl border border-emerald-200/90 bg-linear-to-r from-emerald-950 via-[#0D382A] to-[#082219] p-4 text-white shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-[#8CE024]/20 p-2.5 text-[#8CE024]">
                <QrCode className="h-6 w-6" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-black text-white">
                    Unique Check-In Security Key Active
                  </h3>
                  <span className="rounded-full bg-[#8CE024] px-2 py-0.2 text-[10px] font-black text-[#0B2A20]">
                    Live Anti-Spoof
                  </span>
                </div>
                <p className="text-xs text-emerald-200/80 mt-0.5">
                  Your encrypted check-in URL is signed with HMAC-SHA256 for authorized front desk punch-in.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handlePunch}
                className="rounded-xl bg-[#15803D] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#166534] transition-all"
              >
                {isCheckedIn ? 'Fast Check-Out' : 'Instant Punch-In'}
              </button>
              <button
                onClick={() => setActiveTab('qr-generator')}
                className="rounded-xl border border-emerald-500/40 bg-emerald-900/40 px-3.5 py-2 text-xs font-bold text-[#8CE024] hover:bg-emerald-800/40 transition-all"
              >
                Open QR Utility →
              </button>
            </div>
          </div>

          {/* 2. Top Row: Membership Cycle & Workout Streak & Attendance */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card A: Membership Progress */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Current Membership
            </span>
            <span className="rounded-full bg-emerald-100 dark:bg-emerald-950/80 px-2.5 py-0.5 text-xs font-bold text-[#15803D] dark:text-[#82C326]">
              {member.currentPlanName}
            </span>
          </div>

          <div className="my-3">
            <div className="flex items-baseline justify-between">
              <span className="text-2xl font-black text-slate-900 dark:text-slate-100">18 / 28 Days</span>
              <span className="text-xs font-bold text-[#15803D] dark:text-[#82C326]">
                {member.daysRemaining} Days Remaining
              </span>
            </div>

            {/* Visual Bar */}
            <div className="mt-2 h-3 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <div className="h-full rounded-full bg-[#15803D] dark:bg-[#82C326] w-[64%]"></div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] text-slate-400 dark:text-slate-500 border-t border-slate-100 dark:border-slate-800 pt-3">
            <span>Cycle #3</span>
            <span>Next renewal: <strong className="text-slate-700 dark:text-slate-300">28 May 2025</strong></span>
          </div>
        </div>

        {/* Card B: Workout Streak */}
        <div className="rounded-2xl border border-orange-200/60 dark:border-orange-800/40 bg-linear-to-br from-white to-orange-50/30 dark:from-slate-900 dark:to-orange-950/20 p-5 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Workout Streak
            </span>
            <div className="rounded-full bg-orange-500 p-1.5 text-white shadow-xs">
              <Flame className="h-4 w-4 animate-bounce" />
            </div>
          </div>

          <div className="my-3 text-center">
            <p className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-slate-100">
              🔥 {member.workoutStreak} Days
            </p>
            <p className="text-xs font-bold text-orange-600 dark:text-orange-400 mt-1">
              Consistency Champion! You're crushing Q2 goals.
            </p>
          </div>

          <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 border-t border-orange-100 dark:border-orange-900/40 pt-3">
            <span>Last 8 days: 100% active</span>
            <span className="font-bold text-orange-700 dark:text-orange-300">Next milestone: 10 Days</span>
          </div>
        </div>

        {/* Card C: Attendance Gauge */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Attendance (May)
            </span>
            <span className="rounded bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 text-xs font-bold text-[#15803D] dark:text-[#82C326]">
              {member.monthlyAttendanceRate}%
            </span>
          </div>

          <div className="my-2 flex items-center justify-center">
            <div className="relative flex items-center justify-center">
              <svg width="110" height="110" viewBox="0 0 100 100" className="-rotate-90">
                <circle cx="50" cy="50" r="38" stroke="#334155" strokeWidth="10" fill="none" opacity="0.4" />
                <circle
                  cx="50"
                  cy="50"
                  r="38"
                  stroke="#15803D"
                  strokeWidth="10"
                  strokeDasharray="238.7"
                  strokeDashoffset="45"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-xl font-black text-slate-900 dark:text-slate-100">81%</span>
                <span className="text-[9px] font-bold text-slate-400 dark:text-slate-500">Monthly</span>
              </div>
            </div>
          </div>

          <div className="flex justify-around text-xs border-t border-slate-100 dark:border-slate-800 pt-2 font-medium text-slate-600 dark:text-slate-300">
            <span>Present: <strong className="text-[#15803D] dark:text-[#82C326]">22</strong></span>
            <span>Absent: <strong className="text-rose-600 dark:text-rose-400">4</strong></span>
            <span>Holiday: <strong className="text-blue-600 dark:text-blue-400">1</strong></span>
          </div>
        </div>
      </div>

      {/* 3. Middle Strip: Quick Punch Simulator & Next Scheduled Workout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Next Workout */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Dumbbell className="h-5 w-5 text-[#15803D] dark:text-[#82C326]" />
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-slate-100">Next Workout Session</h3>
            </div>
            <span className="rounded-full bg-blue-100 dark:bg-blue-950/60 px-2.5 py-0.5 text-xs font-bold text-blue-700 dark:text-blue-300">
              Tomorrow 7:00 AM
            </span>
          </div>

          <div className="mt-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 p-4">
            <p className="text-sm font-bold text-slate-900 dark:text-slate-100">Lower Body Strength & Posterior Chain</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Personal Trainer: <strong className="text-slate-800 dark:text-slate-200">{member.trainerName}</strong> • Studio A (60 mins)
            </p>
            <div className="mt-3 flex flex-wrap gap-2 text-[11px] font-semibold text-slate-600 dark:text-slate-300">
              <span className="rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-2 py-1">Squats 4×8</span>
              <span className="rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-2 py-1">RDLs 4×10</span>
              <span className="rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-2 py-1">Bulgarian Splits 3×10</span>
              <span className="rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-2 py-1">Calf Raises 4×15</span>
            </div>
          </div>
        </div>

        {/* Quick Punch / Floor Status */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <QrCode className="h-5 w-5 text-[#15803D] dark:text-[#82C326]" />
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-slate-100">Gym Floor Presence</h3>
            </div>
            <span
              className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                isCheckedIn
                  ? 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
              }`}
            >
              {isCheckedIn ? 'Currently Checked In 🏋️' : 'Not Checked In'}
            </span>
          </div>

          <div className="my-2 p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl text-xs">
            <div className="flex justify-between items-center">
              <span className="text-slate-500 dark:text-slate-400">Today's Check-in:</span>
              <strong className="text-slate-800 dark:text-slate-200 font-mono">
                {isCheckedIn ? member.lastCheckInTime : 'None yet'}
              </strong>
            </div>
            <div className="flex justify-between items-center mt-1">
              <span className="text-slate-500 dark:text-slate-400">Member ID:</span>
              <strong className="text-slate-800 dark:text-slate-200 font-mono">{member.memberNumber}</strong>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handlePunch}
              className={`flex-1 rounded-xl py-2.5 px-4 text-xs font-bold transition-all shadow-xs ${
                isCheckedIn
                  ? 'bg-rose-600 hover:bg-rose-700 text-white'
                  : 'bg-[#15803D] hover:bg-[#166534] text-white'
              }`}
            >
              {isCheckedIn ? 'Complete & Check Out' : 'Quick Check In (Simulate Scan)'}
            </button>
            <button
              onClick={() => setShowQrModal(true)}
              className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-2.5 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300"
              title="Show QR Code"
            >
              <QrCode className="h-4.5 w-4.5" />
            </button>
          </div>
        </div>
      </div>

      {/* 4. Client Achievements Wall (Prompt requirement #19) */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
              Unlocked Achievements & Badges
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Celebrate consistency, personal records, and physical wellness milestones
            </p>
          </div>
          <span className="rounded-full bg-amber-100 dark:bg-amber-950/60 px-3 py-1 text-xs font-bold text-amber-800 dark:text-amber-300 flex items-center gap-1">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{achievements.length} Unlocked</span>
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
          {achievements.map(ach => (
            <div
              key={ach.id}
              className="group flex flex-col items-center text-center rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/50 p-4 hover:border-emerald-300 dark:hover:border-emerald-700 hover:bg-white dark:hover:bg-slate-800 hover:shadow-md transition-all"
            >
              <span className="text-3xl mb-2 transition-transform group-hover:scale-125">
                {ach.icon}
              </span>
              <h4 className="text-xs font-extrabold text-slate-900 dark:text-slate-100">{ach.title}</h4>
              <p className="mt-1 text-[11px] leading-tight text-slate-500 dark:text-slate-400 line-clamp-2">
                {ach.description}
              </p>
              <span className="mt-2 text-[10px] font-bold text-emerald-700 dark:text-emerald-400 font-mono">
                {ach.earnedDate}
              </span>
            </div>
          ))}
        </div>
      </div>
      </>
      )}

      {/* QR Pass Modal with Full Generator Utility */}
      {showQrModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs">
          <div className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3 mb-4">
              <TakeHealthLogo variant="light" size="sm" showSlogan={false} />
              <button
                onClick={() => setShowQrModal(false)}
                className="rounded-full bg-slate-100 dark:bg-slate-800 p-2 text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <ClientQrGenerator
              initialMemberId={member.id}
              isModal={true}
              onClose={() => setShowQrModal(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
};
