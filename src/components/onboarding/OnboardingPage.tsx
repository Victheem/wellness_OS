import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Role } from '../../types';
import { TakeHealthLogo } from '../common/TakeHealthLogo';
import { generateQrSvgString } from '../../utils/qrSecurity';
import {
  QrCode,
  LogIn,
  Sun,
  Moon,
  CheckCircle2,
  XCircle,
  Clock,
  Fingerprint,
  ScanLine,
  ArrowRight,
  KeyRound,
  UserCheck
} from 'lucide-react';

interface OnboardingPageProps {
  onGoToLogin?: (role?: Role) => void;
  onEnterApp?: () => void;
}

export const OnboardingPage: React.FC<OnboardingPageProps> = ({
  onGoToLogin
}) => {
  const {
    clockInOutByPinOrQr,
    setActiveView,
    isDarkMode,
    toggleDarkMode
  } = useApp();

  const [kioskInput, setKioskInput] = useState('');
  const [qrSvg, setQrSvg] = useState<string>('');
  const [kioskCode, setKioskCode] = useState('TH-GATE-1:FITDESK-CHECKIN');
  const [isProcessing, setIsProcessing] = useState(false);
  const [clockFeedback, setClockFeedback] = useState<{
    success: boolean;
    title: string;
    message: string;
    entityType?: 'client' | 'staff';
    action?: 'clock-in' | 'clock-out';
  } | null>(null);

  useEffect(() => {
    const refreshQr = () => {
      const stamp = Math.floor(Date.now() / 60000);
      const val = `https://fitdesk.takehealth.ng/gate-checkin?station=GATE1&ts=${stamp}`;
      setKioskCode(val);
      generateQrSvgString(val, { darkColor: '#086938' })
        .then(svg => setQrSvg(svg))
        .catch(() => {});
    };
    refreshQr();
    const timer = setInterval(refreshQr, 60000);
    return () => clearInterval(timer);
  }, []);

  const handleClockInOut = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const trimmed = kioskInput.trim();
    if (!trimmed) {
      // Open full QR scanner route if no manual ID/PIN typed
      setActiveView('qr-checkin');
      return;
    }

    setIsProcessing(true);
    setTimeout(() => {
      const result = clockInOutByPinOrQr(trimmed);
      setIsProcessing(false);
      setClockFeedback({
        success: result.success,
        entityType: result.entityType,
        action: result.action,
        title: result.success
          ? result.action === 'clock-out'
            ? `${result.entityType === 'staff' ? 'Staff' : 'Client'} Clocked Out`
            : `${result.entityType === 'staff' ? 'Staff' : 'Client'} Clocked In`
          : 'Unrecognized ID or PIN',
        message: result.message
      });
      if (result.success) {
        setKioskInput('');
      }
      setTimeout(() => setClockFeedback(null), 6000);
    }, 250);
  };

  const handleLoginClick = () => {
    if (onGoToLogin) {
      onGoToLogin();
    } else {
      setActiveView('login');
    }
  };

  return (
    <div
      className={`min-h-screen w-full ${
        isDarkMode ? 'dark bg-slate-950 text-slate-100' : 'bg-[#F8FAFC] text-slate-900'
      } flex flex-col justify-between transition-colors duration-200 selection:bg-[#82C326]/30`}
    >
      {/* Minimal Top Bar */}
      <header className="w-full border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md px-4 py-3.5 sm:px-8">
        <div className="flex w-full items-center justify-between">
          <TakeHealthLogo variant={isDarkMode ? 'light' : 'dark'} size="sm" showSlogan={true} />

          <div className="flex items-center gap-3">
            <button
              onClick={toggleDarkMode}
              className="flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2 text-xs font-bold text-slate-700 dark:text-slate-200 hover:border-[#82C326] transition-all shadow-xs cursor-pointer"
              title="Toggle Dark / Light Theme"
            >
              {isDarkMode ? (
                <>
                  <Sun className="h-4 w-4 text-amber-400" />
                  <span>Light Mode</span>
                </>
              ) : (
                <>
                  <Moon className="h-4 w-4 text-slate-600" />
                  <span>Dark Mode</span>
                </>
              )}
            </button>

            <button
              onClick={handleLoginClick}
              className="flex items-center gap-2 rounded-xl bg-[#086938] hover:bg-[#064e29] px-5 py-2 text-xs sm:text-sm font-black text-white shadow-md shadow-emerald-900/20 transition-all cursor-pointer active:scale-95"
            >
              <LogIn className="h-4 w-4 text-[#82C326]" />
              <span>Login</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Full-Screen Centered QR + Clock In + Login Terminal */}
      <main className="flex-1 w-full flex items-center justify-center px-4 py-8 sm:px-8">
        <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Live QR Code Pass Terminal */}
          <div className="lg:col-span-6 rounded-3xl border border-emerald-200 dark:border-emerald-800/80 bg-gradient-to-br from-[#0B2A20] via-[#0E3D2E] to-[#086938] p-6 sm:p-10 text-white shadow-2xl flex flex-col items-center justify-between text-center">
            <div className="w-full flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-950/70 border border-emerald-500/40 px-3 py-1 font-bold text-[#82C326]">
                <span className="h-2 w-2 rounded-full bg-[#82C326] animate-pulse" />
                Gate Turnstile Ready
              </span>
              <span className="font-mono text-[11px] text-emerald-200/80">
                Clients & Staff
              </span>
            </div>

            <div className="my-6 flex flex-col items-center">
              <div className="relative rounded-3xl bg-white p-5 shadow-2xl ring-4 ring-[#82C326]/60">
                {qrSvg ? (
                  <div
                    className="h-52 w-52 sm:h-60 sm:w-60 [&>svg]:h-full [&>svg]:w-full"
                    dangerouslySetInnerHTML={{ __html: qrSvg }}
                  />
                ) : (
                  <div className="h-52 w-52 sm:h-60 sm:w-60 flex items-center justify-center">
                    <QrCode className="h-28 w-28 text-[#086938]" />
                  </div>
                )}
              </div>
              <p className="mt-4 text-sm sm:text-base font-black text-white">
                Scan QR Code to Clock In / Out
              </p>
              <p className="mt-1 text-xs text-emerald-100/80 max-w-sm">
                Works with both Client Membership QR Passes and Staff Attendance QR Badges.
              </p>
              <span className="mt-2 font-mono text-[10px] text-emerald-300/80 bg-emerald-950/60 px-2.5 py-1 rounded-lg border border-emerald-700/40">
                {kioskCode.slice(0, 46)}...
              </span>
            </div>

            <button
              onClick={() => setActiveView('qr-checkin')}
              className="w-full flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 hover:bg-white/20 px-4 py-2.5 text-xs font-bold text-white transition-all cursor-pointer"
            >
              <ScanLine className="h-4 w-4 text-[#82C326]" />
              <span>Open Camera Scanner Station</span>
            </button>
          </div>

          {/* Right: Clock In/Out Button + Login Button */}
          <div className="lg:col-span-6 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-10 shadow-xl flex flex-col justify-between space-y-6">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 px-3 py-1 text-[11px] font-black uppercase tracking-wider text-[#086938] dark:text-[#82C326]">
                <Clock className="h-3.5 w-3.5" />
                <span>TakeHealth FitDesk Gate</span>
              </span>
              <h1 className="mt-3 text-2xl sm:text-3xl font-black tracking-tight text-slate-900 dark:text-white">
                Clock In & Member Access
              </h1>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                Enter your 4-digit PIN, Member ID, or Staff Code to clock in/out instantly, or sign in to your assigned workspace.
              </p>
            </div>

            {/* Clock In Form */}
            <form onSubmit={handleClockInOut} className="space-y-4">
              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                  Client / Staff ID or 4-Digit PIN
                </label>
                <div className="relative">
                  <KeyRound className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    value={kioskInput}
                    onChange={e => setKioskInput(e.target.value)}
                    placeholder="e.g. 4829, THF10023, THS-104, or 1040..."
                    className="w-full rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 py-3.5 pl-10 pr-4 text-sm font-bold text-slate-900 dark:text-white placeholder-slate-400 focus:border-[#086938] dark:focus:border-[#82C326] focus:bg-white dark:focus:bg-slate-800 focus:outline-none"
                  />
                </div>
                <p className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                  Leave blank & click Clock In to launch the live QR scan camera.
                </p>
              </div>

              {clockFeedback && (
                <div
                  className={`rounded-2xl border p-3.5 text-xs flex items-start gap-2.5 ${
                    clockFeedback.success
                      ? 'border-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200'
                      : 'border-rose-300 bg-rose-50 dark:bg-rose-950/60 text-rose-900 dark:text-rose-200'
                  }`}
                >
                  {clockFeedback.success ? (
                    <CheckCircle2 className="h-4 w-4 text-[#086938] dark:text-[#82C326] shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <p className="font-black">{clockFeedback.title}</p>
                    <p className="mt-0.5 opacity-90">{clockFeedback.message}</p>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <button
                  type="submit"
                  disabled={isProcessing}
                  className="flex items-center justify-center gap-2 rounded-2xl bg-[#82C326] hover:bg-[#91d42f] px-5 py-4 text-sm font-black text-[#086938] shadow-lg shadow-lime-500/20 transition-all cursor-pointer active:scale-95"
                >
                  {isProcessing ? (
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-[#086938] border-t-transparent" />
                  ) : (
                    <Fingerprint className="h-5 w-5" />
                  )}
                  <span>Clock In / Out</span>
                </button>

                <button
                  type="button"
                  onClick={handleLoginClick}
                  className="flex items-center justify-center gap-2 rounded-2xl bg-[#086938] hover:bg-[#064e29] px-5 py-4 text-sm font-black text-white shadow-lg shadow-emerald-900/20 transition-all cursor-pointer active:scale-95"
                >
                  <LogIn className="h-5 w-5 text-[#82C326]" />
                  <span>Login</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </form>

            {/* Quick Sample PIN Hints for Easy Testing */}
            <div className="rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 p-3.5 text-[11px] text-slate-600 dark:text-slate-400 flex flex-wrap items-center justify-between gap-2">
              <span className="flex items-center gap-1.5 font-bold text-slate-700 dark:text-slate-300">
                <UserCheck className="h-3.5 w-3.5 text-[#086938] dark:text-[#82C326]" />
                Quick PINs:
              </span>
              <div className="flex flex-wrap gap-1.5 font-mono">
                <button
                  type="button"
                  onClick={() => setKioskInput('4829')}
                  className="rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-2 py-0.5 font-bold hover:border-[#82C326] cursor-pointer"
                >
                  Client: 4829
                </button>
                <button
                  type="button"
                  onClick={() => setKioskInput('1040')}
                  className="rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-2 py-0.5 font-bold hover:border-[#82C326] cursor-pointer"
                >
                  Coach: 1040
                </button>
                <button
                  type="button"
                  onClick={() => setKioskInput('1030')}
                  className="rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-2 py-0.5 font-bold hover:border-[#82C326] cursor-pointer"
                >
                  Reception: 1030
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Clean Minimal Footer */}
      <footer className="w-full border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3 sm:px-8 text-center text-xs text-slate-500 dark:text-slate-400">
        TakeHealth FitDesk • <em>Move Better. Feel Better. Live Fully.</em>
      </footer>
    </div>
  );
};
