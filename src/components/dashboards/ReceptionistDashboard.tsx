import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  ScanLine,
  UserPlus,
  Users,
  Search,
  CheckCircle2,
  XCircle,
  RefreshCw,
  QrCode,
  Clock,
  AlertCircle
} from 'lucide-react';

export const ReceptionistDashboard: React.FC = () => {
  const {
    members,
    checkInMember,
    checkOutMember,
    setIsCheckInOutModalOpen,
    setIsQuickActionModalOpen,
    setSelectedMemberId,
    setActiveView
  } = useApp();

  const [inputCode, setInputCode] = useState('');
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const handleManualScan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputCode.trim()) return;

    // Search by member number or name
    const match = members.find(
      m =>
        m.memberNumber.toLowerCase() === inputCode.trim().toLowerCase() ||
        m.fullName.toLowerCase().includes(inputCode.trim().toLowerCase())
    );

    if (!match) {
      setFeedback({ type: 'error', message: `No member found matching "${inputCode}".` });
      return;
    }

    if (match.isCurrentlyCheckedIn) {
      const res = checkOutMember(match.id);
      setFeedback({ type: 'success', message: `Checked OUT ${match.fullName}. Session duration recorded.` });
    } else {
      const res = checkInMember(match.id);
      if (res.success) {
        setFeedback({ type: 'success', message: `Checked IN ${match.fullName} (${match.memberNumber}). Validated active subscription!` });
      } else {
        setFeedback({ type: 'error', message: res.message });
      }
    }
    setInputCode('');
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-slate-900">
            Front Desk & Reception Command Station
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Rapid contactless QR check-ins, subscription validation, duplicate prevention & new walk-ins
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsCheckInOutModalOpen(true)}
            className="flex items-center gap-2 rounded-xl bg-[#0B2A20] px-4 py-2 text-xs font-bold text-white hover:bg-[#124233]"
          >
            <QrCode className="h-4 w-4 text-[#8CE024]" />
            <span>Interactive Scanner UI</span>
          </button>

          <button
            onClick={() => setIsQuickActionModalOpen(true)}
            className="flex items-center gap-2 rounded-xl bg-[#15803D] px-4 py-2 text-xs font-bold text-white hover:bg-[#166534]"
          >
            <UserPlus className="h-4 w-4" />
            <span>Register Walk-in</span>
          </button>
        </div>
      </div>

      {/* 4 Reception KPIs from Prompt #28 */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <span className="text-xs font-bold text-slate-400">Today's Check-ins</span>
          <p className="text-3xl font-black text-slate-900 mt-1">126</p>
          <p className="text-[11px] font-bold text-[#15803D] mt-1">+8% vs yesterday</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <span className="text-xs font-bold text-slate-400">Currently Inside</span>
          <p className="text-3xl font-black text-blue-600 mt-1">62</p>
          <p className="text-[11px] font-medium text-slate-400 mt-1">Floor capacity: 52%</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <span className="text-xs font-bold text-slate-400">Expected Arrivals</span>
          <p className="text-3xl font-black text-slate-900 mt-1">42</p>
          <p className="text-[11px] font-medium text-slate-400 mt-1">Afternoon & evening bookings</p>
        </div>

        <div className="rounded-2xl border border-rose-200 bg-rose-50/50 p-4 shadow-xs">
          <span className="text-xs font-bold text-rose-700">Expiring Today</span>
          <p className="text-3xl font-black text-rose-900 mt-1">5</p>
          <p className="text-[11px] font-bold text-rose-600 mt-1">Requires renewal follow-up</p>
        </div>
      </div>

      {/* Fast Barcode/QR Punch Bar */}
      <div className="rounded-3xl border-2 border-emerald-500/40 bg-emerald-50/30 dark:bg-emerald-950/20 p-6 shadow-sm">
        <div className="w-full max-w-4xl mx-auto text-center space-y-3">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#15803D] text-white">
            <ScanLine className="h-6 w-6 text-[#8CE024] animate-pulse" />
          </div>
          <h3 className="text-base font-black text-slate-900 dark:text-slate-100">
            Instant Barcode / QR Scanner Input
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Scan physical member card, phone screen, or type Member ID (e.g. <strong>THF10023</strong>)
          </p>

          <form onSubmit={handleManualScan} className="flex gap-2 pt-2">
            <input
              type="text"
              placeholder="Scan or enter Member ID (e.g. THF10023, THF10024...)"
              value={inputCode}
              onChange={e => setInputCode(e.target.value)}
              className="flex-1 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-100 shadow-xs focus:border-[#15803D] focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-xl bg-[#15803D] px-6 py-2.5 text-xs sm:text-sm font-extrabold text-white hover:bg-[#166534] shadow-sm"
            >
              Punch In/Out
            </button>
          </form>

          {feedback && (
            <div
              className={`rounded-xl p-3 text-xs font-bold ${
                feedback.type === 'success'
                  ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800'
                  : 'bg-rose-100 dark:bg-rose-950/60 text-rose-800 dark:text-rose-300 border border-rose-300 dark:border-rose-800'
              }`}
            >
              {feedback.message}
            </div>
          )}
        </div>
      </div>

      {/* Desk Queue List: Currently inside & recent arrivals */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-extrabold text-slate-900">
            Currently Working Out (Active Sessions)
          </h3>
          <span className="text-xs font-bold text-[#15803D]">
            {members.filter(m => m.isCurrentlyCheckedIn).length} active
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {members.map(m => (
            <div
              key={m.id}
              className={`flex items-center justify-between rounded-2xl border p-3 transition-all ${
                m.isCurrentlyCheckedIn
                  ? 'border-emerald-200 bg-emerald-50/30'
                  : 'border-slate-200 bg-slate-50/50 opacity-75'
              }`}
            >
              <div className="flex items-center gap-3">
                <img
                  src={m.profilePhoto}
                  alt={m.fullName}
                  className="h-10 w-10 rounded-full object-cover ring-2 ring-emerald-500/30"
                />
                <div>
                  <p className="text-xs font-bold text-slate-900">{m.fullName}</p>
                  <p className="font-mono text-[10px] text-slate-400">
                    {m.memberNumber} • {m.currentPlanName}
                  </p>
                  <span className="text-[10px] text-slate-500 font-semibold">
                    {m.isCurrentlyCheckedIn ? `Since ${m.lastCheckInTime}` : 'Away'}
                  </span>
                </div>
              </div>

              <div>
                {m.isCurrentlyCheckedIn ? (
                  <button
                    onClick={() => checkOutMember(m.id)}
                    className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-rose-700 shadow-xs"
                  >
                    Check Out
                  </button>
                ) : (
                  <button
                    onClick={() => checkInMember(m.id)}
                    className="rounded-lg bg-[#15803D] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#166534] shadow-xs"
                  >
                    Check In
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
