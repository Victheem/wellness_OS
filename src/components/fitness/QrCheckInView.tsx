import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Member } from '../../types';
import { TakeHealthLogo } from '../common/TakeHealthLogo';
import { ClientQrGenerator } from './ClientQrGenerator';
import { verifyAndDecryptToken } from '../../utils/qrSecurity';
import {
  QrCode,
  ArrowLeft,
  CheckCircle2,
  XCircle,
  ScanLine,
  User,
  Zap,
  Flame,
  Clock,
  Sparkles,
  RefreshCw,
  Search,
  Check,
  ShieldCheck,
  Compass,
  Sun,
  Moon,
  ExternalLink,
  ChevronRight,
  Smartphone,
  Radio,
  LogOut
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface QrCheckInViewProps {
  onBack?: () => void;
}

export const QrCheckInView: React.FC<QrCheckInViewProps> = ({ onBack }) => {
  const {
    currentUser,
    members,
    checkInMember,
    checkOutMember,
    attendance,
    setActiveView,
    setIsCheckInOutModalOpen,
    isDarkMode,
    toggleDarkMode
  } = useApp();

  // Active member for scanning or digital pass view
  const [selectedMemberId, setSelectedMemberId] = useState<string>(
    currentUser.memberId
      ? (members.find(m => m.memberNumber === currentUser.memberId)?.id || members[0]?.id)
      : members[0]?.id
  );

  const [activeTab, setActiveTab] = useState<'station' | 'digital-pass'>('station');
  const [inputCode, setInputCode] = useState('');
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    title: string;
    message: string;
    streak?: number;
  } | null>(null);
  const [isScanningActive, setIsScanningActive] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);

  const selectedMember = members.find(m => m.id === selectedMemberId) || members[0];
  const isCheckedIn = selectedMember?.isCurrentlyCheckedIn;

  // Handle direct punch in/out
  const handlePunchMember = (memberToPunch: Member) => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      if (memberToPunch.isCurrentlyCheckedIn) {
        const res = checkOutMember(memberToPunch.id);
        setFeedback({
          type: 'success',
          title: 'Checked Out Successfully',
          message: `${memberToPunch.fullName} (${memberToPunch.memberNumber}) has checked out. Session duration recorded.`
        });
      } else {
        const res = checkInMember(memberToPunch.id);
        try {
          confetti({
            particleCount: 70,
            spread: 60,
            origin: { y: 0.7 },
            colors: ['#8CE024', '#086938', '#3B82F6']
          });
        } catch {
          // ignore
        }
        setFeedback({
          type: 'success',
          title: 'Checked In Successfully!',
          message: `${memberToPunch.fullName} (${memberToPunch.memberNumber}) turnstile gate unlocked. Active plan: ${memberToPunch.currentPlanName}.`,
          streak: 9
        });
      }
      setTimeout(() => setFeedback(null), 6000);
    }, 350);
  };

  // Handle manual code entry or token decryption
  const handleCodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const query = inputCode.trim();
    if (!query) return;

    // Check if token was provided
    let token = query;
    if (token.includes('token=')) {
      const match = token.match(/token=([a-zA-Z0-9_-]+)/);
      if (match && match[1]) token = match[1];
    }

    const decrypted = verifyAndDecryptToken(token);
    if (decrypted.valid && decrypted.payload) {
      const match = members.find(
        m => m.id === decrypted.payload?.memberId || m.memberNumber === decrypted.payload?.memberNumber
      );
      if (match) {
        setSelectedMemberId(match.id);
        handlePunchMember(match);
        setInputCode('');
        return;
      }
    }

    // Match by code or name
    const match = members.find(
      m =>
        m.memberNumber.toLowerCase() === query.toLowerCase() ||
        m.fullName.toLowerCase().includes(query.toLowerCase())
    );

    if (match) {
      setSelectedMemberId(match.id);
      handlePunchMember(match);
      setInputCode('');
    } else {
      setFeedback({
        type: 'error',
        title: 'Member Not Found',
        message: `No active member match found for "${query}". Check membership number or scan QR code.`
      });
      setTimeout(() => setFeedback(null), 5000);
    }
  };

  const handleBackNavigation = () => {
    if (onBack) {
      onBack();
    } else if (currentUser.role === 'member') {
      setActiveView('client-portal');
    } else {
      setActiveView('dashboard');
    }
  };

  return (
    <div className={`min-h-full ${isDarkMode ? 'text-slate-100' : 'text-slate-900'} space-y-5 pb-12`}>
      {/* 1. STICKY ALWAYS-VISIBLE TOP NAVIGATION & BACK BAR */}
      <div className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 p-3.5 shadow-sm backdrop-blur-md">
        <div className="flex items-center gap-2">
          {/* Prominent Back Button */}
          <button
            onClick={handleBackNavigation}
            className="flex items-center gap-2 rounded-xl bg-[#086938] hover:bg-[#06502a] text-white px-4 py-2 text-xs font-black transition-all shadow-md active:scale-95 ring-2 ring-[#82C326]/40"
            title="Return to Main Workspace"
          >
            <ArrowLeft className="h-4 w-4 text-[#82C326]" />
            <span>← Back to Dashboard</span>
          </button>

          <button
            onClick={() => setActiveView('onboarding')}
            className="hidden sm:flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-xs font-bold text-slate-700 dark:text-slate-300 hover:border-emerald-300 transition-all"
            title="Go to Onboarding Page"
          >
            <Compass className="h-3.5 w-3.5 text-[#086938] dark:text-[#82C326]" />
            <span>Onboarding</span>
          </button>

          <button
            onClick={() => setActiveView('login')}
            className="hidden md:flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-2.5 py-2 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:border-rose-300 hover:text-rose-600 transition-all"
            title="Sign Out / Change Role at Login"
          >
            <LogOut className="h-3.5 w-3.5 text-slate-400" />
            <span>Sign Out</span>
          </button>
        </div>

        {/* Center: Live Station Status */}
        <div className="flex items-center gap-2 rounded-full border border-emerald-200 dark:border-emerald-800/80 bg-emerald-50 dark:bg-emerald-950/60 px-3 py-1 text-xs font-bold text-[#086938] dark:text-[#82C326]">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#82C326] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#086938] dark:bg-[#82C326]" />
          </span>
          <span className="hidden md:inline">Turnstile Gate 1:</span>
          <span>Station Active & Synced</span>
          <span className="font-mono text-[10px] bg-white dark:bg-slate-900 px-1.5 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800">
            99.98%
          </span>
        </div>

        {/* Right: Theme Toggle & Tabs */}
        <div className="flex items-center gap-2">
          {/* View Mode Switcher */}
          <div className="flex items-center rounded-xl bg-slate-100 dark:bg-slate-800 p-1 text-xs font-bold">
            <button
              onClick={() => setActiveTab('station')}
              className={`rounded-lg px-3 py-1.5 transition-all ${
                activeTab === 'station'
                  ? 'bg-white dark:bg-slate-900 text-[#086938] dark:text-[#82C326] shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Scanner Station
            </button>
            <button
              onClick={() => setActiveTab('digital-pass')}
              className={`rounded-lg px-3 py-1.5 transition-all ${
                activeTab === 'digital-pass'
                  ? 'bg-white dark:bg-slate-900 text-[#086938] dark:text-[#82C326] shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              My QR Pass
            </button>
          </div>

          <button
            onClick={toggleDarkMode}
            className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-2 text-slate-700 dark:text-slate-300 hover:border-[#82C326] transition-all"
            title="Toggle Dark / Light Theme"
          >
            {isDarkMode ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Feedback Banner */}
      {feedback && (
        <div
          className={`rounded-2xl border p-4 shadow-md transition-all animate-fadeIn ${
            feedback.type === 'success'
              ? 'border-emerald-200 bg-emerald-50 dark:bg-emerald-950/60 text-[#086938] dark:text-emerald-200'
              : 'border-rose-200 bg-rose-50 dark:bg-rose-950/60 text-rose-800 dark:text-rose-200'
          }`}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              {feedback.type === 'success' ? (
                <div className="rounded-xl bg-[#82C326] p-2 text-[#086938]">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
              ) : (
                <div className="rounded-xl bg-rose-200 text-rose-800 p-2">
                  <XCircle className="h-5 w-5" />
                </div>
              )}
              <div>
                <p className="text-sm font-extrabold">{feedback.title}</p>
                <p className="text-xs opacity-90 mt-0.5">{feedback.message}</p>
              </div>
            </div>

            {feedback.streak && (
              <span className="flex items-center gap-1 rounded-full bg-[#82C326] px-3 py-1 text-xs font-black text-[#086938] shadow-xs">
                <Flame className="h-4 w-4 text-[#086938]" />
                <span>Streak: {feedback.streak} Days</span>
              </span>
            )}
          </div>
        </div>
      )}

      {/* Main Tab Content */}
      {activeTab === 'digital-pass' ? (
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
            <div>
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                Member Digital Pass & Cryptographic Key
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Encrypted QR code generated for authorized front desk scanning.
              </p>
            </div>
            <button
              onClick={() => setActiveTab('station')}
              className="text-xs font-bold text-[#086938] dark:text-[#82C326] hover:underline flex items-center gap-1"
            >
              <span>Go to Scan Terminal</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
          <ClientQrGenerator initialMemberId={selectedMember.id} />
        </div>
      ) : (
        /* Tab: Scanner Station */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left Column (Col 1-7): Live Scanner Camera Simulator & Fast Punch Panel */}
          <div className="lg:col-span-7 space-y-4">
            {/* Camera Viewfinder Simulator Box */}
            <div className="relative overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-950 p-6 text-white shadow-xl">
              {/* Top viewfinder status bar */}
              <div className="flex items-center justify-between text-xs text-slate-400 mb-4">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#82C326] opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#82C326]" />
                  </span>
                  <span className="font-bold text-white font-mono uppercase tracking-wider">
                    Optical Scanner • InFit Gate 1
                  </span>
                </div>
                <span className="font-mono text-emerald-400 text-[11px] bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-800/40">
                  Ready: 60 FPS
                </span>
              </div>

              {/* Viewfinder Target Area */}
              <div className="relative mx-auto my-3 flex h-64 sm:h-72 w-full max-w-md items-center justify-center rounded-2xl border-2 border-dashed border-emerald-500/40 bg-emerald-950/20 overflow-hidden">
                {/* Scanning Laser Line Animation */}
                {isScanningActive && (
                  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#82C326] to-transparent shadow-[0_0_15px_#82C326] animate-[bounce_2.5s_infinite]" />
                )}

                {/* Viewfinder Corner Brackets */}
                <div className="absolute left-4 top-4 h-6 w-6 border-l-2 border-t-2 border-[#82C326]" />
                <div className="absolute right-4 top-4 h-6 w-6 border-r-2 border-t-2 border-[#82C326]" />
                <div className="absolute bottom-4 left-4 h-6 w-6 border-b-2 border-l-2 border-[#82C326]" />
                <div className="absolute bottom-4 right-4 h-6 w-6 border-b-2 border-r-2 border-[#82C326]" />

                {/* Center QR Graphic preview */}
                <div className="text-center p-4">
                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-white/10 text-white backdrop-blur-xs border border-white/20 mb-2">
                    <QrCode className="h-10 w-10 text-[#82C326]" />
                  </div>
                  <p className="text-xs font-bold text-emerald-200">
                    Align Member QR Pass within frame
                  </p>
                  <p className="text-[10px] text-slate-400 mt-0.5">
                    Or select client below for immediate automated validation
                  </p>
                </div>
              </div>

              {/* Quick One-Tap Punch Action for Target Client */}
              <div className="mt-4 rounded-2xl bg-white/5 border border-white/10 p-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={selectedMember.profilePhoto}
                      alt={selectedMember.fullName}
                      className="h-11 w-11 rounded-full object-cover ring-2 ring-[#82C326]"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm font-extrabold text-white">
                          {selectedMember.fullName}
                        </h4>
                        <span className="rounded bg-[#82C326] px-1.5 py-0.2 text-[9px] font-black text-[#086938]">
                          {selectedMember.currentPlanName}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400">
                        {selectedMember.memberNumber} • Status:{' '}
                        <strong className={isCheckedIn ? 'text-emerald-400 font-bold' : 'text-amber-400 font-bold'}>
                          {isCheckedIn ? 'Currently Inside' : 'Checked Out'}
                        </strong>
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => handlePunchMember(selectedMember)}
                    disabled={isProcessing}
                    className={`flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-xs font-black text-white shadow-lg transition-all active:scale-95 cursor-pointer ${
                      isCheckedIn
                        ? 'bg-rose-600 hover:bg-rose-700 shadow-rose-900/30'
                        : 'bg-[#086938] hover:bg-[#064e29] shadow-emerald-950/40 ring-1 ring-[#82C326]'
                    }`}
                  >
                    {isProcessing ? (
                      <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    ) : (
                      <Flame className="h-4 w-4 text-[#82C326]" />
                    )}
                    <span>{isCheckedIn ? 'Punch Check-Out' : 'One-Tap Punch In'}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Manual Code / Token Entry Form */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm">
              <form onSubmit={handleCodeSubmit} className="space-y-2">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                  Manual Member Code or Decrypt Token
                </label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <input
                      type="text"
                      value={inputCode}
                      onChange={e => setInputCode(e.target.value)}
                      placeholder="Enter THF10023, member name, or paste token..."
                      className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 py-2.5 pl-10 pr-4 text-xs font-bold text-slate-900 dark:text-white focus:border-[#086938] focus:outline-none focus:ring-2 focus:ring-[#82C326]/30"
                    />
                  </div>
                  <button
                    type="submit"
                    className="rounded-xl bg-[#086938] px-4 py-2.5 text-xs font-extrabold text-white hover:bg-[#064e29] transition-all shadow-xs"
                  >
                    Validate
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Right Column (Col 8-12): Member Selector & Live Arrival Feed */}
          <div className="lg:col-span-5 space-y-4">
            {/* Member Quick-Picker Card */}
            <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Quick Member Selection ({members.length})
                </h4>
                <span className="text-[10px] font-extrabold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded-full">
                  Click to Load
                </span>
              </div>

              <div className="max-h-60 overflow-y-auto space-y-2 pr-1">
                {members.slice(0, 7).map(m => {
                  const isCur = m.id === selectedMemberId;
                  return (
                    <div
                      key={m.id}
                      onClick={() => setSelectedMemberId(m.id)}
                      className={`flex cursor-pointer items-center justify-between rounded-xl border p-2.5 transition-all ${
                        isCur
                          ? 'border-[#086938] dark:border-[#82C326] bg-emerald-50/60 dark:bg-emerald-950/40 ring-1 ring-[#82C326]/40'
                          : 'border-slate-100 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-slate-50/50 dark:bg-slate-800/40'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <img
                          src={m.profilePhoto}
                          alt={m.fullName}
                          className="h-8 w-8 rounded-full object-cover"
                        />
                        <div>
                          <p className="text-xs font-extrabold text-slate-900 dark:text-white">
                            {m.fullName}
                          </p>
                          <p className="text-[10px] text-slate-500 dark:text-slate-400">
                            {m.memberNumber} • {m.currentPlanName}
                          </p>
                        </div>
                      </div>

                      <div className="text-right">
                        <span
                          className={`rounded px-1.5 py-0.5 text-[9px] font-black uppercase ${
                            m.isCurrentlyCheckedIn
                              ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200'
                              : 'bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-300'
                          }`}
                        >
                          {m.isCurrentlyCheckedIn ? 'Inside' : 'Out'}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Live Today's Check-in Log */}
            <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Live Attendance Feed (Today)
                </h4>
                <span className="text-xs font-bold text-[#086938] dark:text-[#82C326]">
                  126 Total Scans
                </span>
              </div>

              <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-56 overflow-y-auto pr-1">
                {attendance.slice(0, 5).map(record => (
                  <div key={record.id} className="py-2.5 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <div className="h-7 w-7 rounded-lg bg-emerald-100 dark:bg-emerald-900/60 text-[#086938] dark:text-[#82C326] flex items-center justify-center font-bold text-[10px]">
                        IN
                      </div>
                      <div>
                        <p className="font-bold text-slate-800 dark:text-slate-200">
                          {record.memberName}
                        </p>
                        <p className="text-[10px] text-slate-500 dark:text-slate-400">
                          {record.memberNumber} • {record.workoutType || 'Workout Session'}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="font-mono font-bold text-slate-700 dark:text-slate-300 text-[11px]">
                        {record.checkInTime}
                      </span>
                      <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold">
                        Verified
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Floating Always-Visible Return Button ensuring the user is never stuck on any scroll height */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={handleBackNavigation}
          className="flex items-center gap-2 rounded-2xl bg-[#086938] hover:bg-[#06502a] text-white px-4 py-2.5 text-xs font-black shadow-xl shadow-emerald-950/40 border border-[#82C326]/60 active:scale-95 transition-all"
        >
          <ArrowLeft className="h-4 w-4 text-[#82C326]" />
          <span>← Back to Dashboard</span>
        </button>
      </div>
    </div>
  );
};
