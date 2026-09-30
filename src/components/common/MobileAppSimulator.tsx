import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { TakeHealthLogo } from './TakeHealthLogo';
import {
  Bell,
  Flame,
  QrCode,
  CalendarCheck,
  Dumbbell,
  User,
  Home,
  CheckCircle,
  X,
  Sparkles,
  ArrowRight,
  TrendingUp,
  Award
} from 'lucide-react';

interface MobileAppSimulatorProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileAppSimulator: React.FC<MobileAppSimulatorProps> = ({ isOpen, onClose }) => {
  const {
    members,
    checkInMember,
    checkOutMember,
    attendance,
    workouts
  } = useApp();

  const [activeTab, setActiveTab] = useState<'home' | 'attendance' | 'workouts' | 'profile'>('home');
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  // Let's use Victor Dan (member THF10023)
  const victor = members.find(m => m.memberNumber === 'THF10023') || members[0];
  const isCheckedIn = victor?.isCurrentlyCheckedIn;

  const handleToggleCheckIn = () => {
    if (isCheckedIn) {
      const res = checkOutMember(victor.id);
      setFeedbackMsg(res.message);
    } else {
      const res = checkInMember(victor.id);
      setFeedbackMsg(res.message);
    }
    setTimeout(() => setFeedbackMsg(null), 4000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
      <div className="relative flex flex-col items-center">
        {/* Close Button top-right */}
        <button
          onClick={onClose}
          className="absolute -top-10 right-0 flex items-center gap-1 text-xs font-semibold text-white/80 hover:text-white"
        >
          <X className="h-5 w-5" />
          <span>Close Simulator</span>
        </button>

        {/* iPhone Outer Frame */}
        <div className="relative w-[340px] sm:w-[360px] h-[720px] rounded-[48px] bg-slate-900 p-3 shadow-2xl ring-8 ring-slate-800 flex flex-col overflow-hidden">
          {/* Top Speaker / Dynamic Island */}
          <div className="absolute top-4 left-1/2 -translate-x-1/2 h-5 w-28 rounded-full bg-black z-30 flex items-center justify-end px-3">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-900 border border-slate-800"></span>
          </div>

          {/* Screen Container */}
          <div className="relative flex-1 w-full h-full rounded-[40px] bg-white overflow-hidden flex flex-col font-sans select-none">
            {/* Status bar */}
            <div className="flex items-center justify-between px-7 pt-3 text-[11px] font-bold text-slate-800 shrink-0">
              <span>9:41</span>
              <div className="flex items-center gap-1.5">
                <span className="text-[10px]">5G</span>
                <span className="h-2 w-4 rounded-xs border border-slate-700 bg-slate-700"></span>
              </div>
            </div>

            {/* In-App Header */}
            <div className="flex items-center justify-between px-5 pt-3 pb-2 shrink-0 border-b border-slate-100">
              <TakeHealthLogo variant="dark" size="sm" showSlogan={false} />
              <div className="relative">
                <div className="rounded-full bg-slate-100 p-1.5 text-slate-700">
                  <Bell className="h-4 w-4" />
                </div>
                <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white"></span>
              </div>
            </div>

            {/* Mobile Body Content */}
            <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
              {feedbackMsg && (
                <div className="rounded-xl bg-emerald-600 p-2.5 text-center text-xs font-bold text-white shadow-md animate-bounce">
                  {feedbackMsg}
                </div>
              )}

              {activeTab === 'home' && (
                <>
                  {/* Greeting & Status */}
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-base font-extrabold text-slate-900">
                        Hello, {victor?.fullName.split(' ')[0]} 👋
                      </h2>
                      <span className="inline-block rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800 mt-0.5">
                        {victor?.currentPlanName}
                      </span>
                    </div>
                    <img
                      src={victor?.profilePhoto}
                      alt={victor?.fullName}
                      className="h-10 w-10 rounded-full object-cover ring-2 ring-[#8CE024]"
                    />
                  </div>

                  {/* Membership Progress Card */}
                  <div className="rounded-2xl border border-slate-100 bg-linear-to-br from-slate-50 to-emerald-50/40 p-3.5 shadow-xs">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-500">Membership Cycle</span>
                      <span className="font-extrabold text-slate-900">18 / 28 Days</span>
                    </div>
                    {/* Progress Bar */}
                    <div className="mt-2 h-2.5 w-full rounded-full bg-slate-200 overflow-hidden">
                      <div className="h-full rounded-full bg-[#15803D] w-[64%]"></div>
                    </div>
                    <div className="mt-2 flex items-center justify-between text-[11px]">
                      <span className="font-bold text-[#15803D]">
                        {victor?.daysRemaining} Days Remaining
                      </span>
                      <span className="text-slate-400">Renews May 28</span>
                    </div>
                  </div>

                  {/* Two Stats Columns: Streak + Attendance */}
                  <div className="grid grid-cols-2 gap-2.5">
                    {/* Streak */}
                    <div className="rounded-2xl border border-orange-100 bg-orange-50/60 p-3 flex flex-col justify-between">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-semibold text-orange-800">Streak</span>
                        <div className="rounded-full bg-orange-500 p-1 text-white">
                          <Flame className="h-3 w-3 animate-pulse" />
                        </div>
                      </div>
                      <div className="mt-2">
                        <p className="text-xl font-black text-orange-950">
                          {victor?.workoutStreak} Days
                        </p>
                        <p className="text-[10px] font-medium text-orange-700">Keep it up! 🔥</p>
                      </div>
                    </div>

                    {/* Attendance */}
                    <div className="rounded-2xl border border-emerald-100 bg-emerald-50/60 p-3 flex flex-col justify-between">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-semibold text-emerald-800">Attendance</span>
                        <span className="rounded-full bg-[#15803D] px-1.5 py-0.2 text-[9px] font-bold text-white">
                          May
                        </span>
                      </div>
                      <div className="mt-2">
                        <p className="text-xl font-black text-emerald-950">
                          {victor?.monthlyAttendanceRate}%
                        </p>
                        <p className="text-[10px] font-medium text-emerald-700">22 / 27 Days</p>
                      </div>
                    </div>
                  </div>

                  {/* QR Fast Punch Card */}
                  <div className="rounded-2xl bg-[#0B2A20] p-4 text-white shadow-md">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[10px] uppercase font-bold text-[#8CE024] tracking-wider">
                          Front Desk Pass
                        </p>
                        <p className="text-sm font-bold text-white mt-0.5">
                          {isCheckedIn ? 'Currently in Gym 🏋️' : 'Scan to Check In'}
                        </p>
                      </div>
                      <div className="rounded-xl bg-white/10 p-2 text-[#8CE024]">
                        <QrCode className="h-6 w-6" />
                      </div>
                    </div>

                    <div className="mt-3 flex items-center justify-between border-t border-emerald-800/60 pt-3">
                      <span className="text-xs text-slate-300 font-mono">
                        {victor?.memberNumber}
                      </span>
                      <button
                        onClick={handleToggleCheckIn}
                        className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition-all shadow-sm ${
                          isCheckedIn
                            ? 'bg-rose-500 hover:bg-rose-600 text-white'
                            : 'bg-[#8CE024] hover:bg-[#A3E635] text-[#0B2A20]'
                        }`}
                      >
                        {isCheckedIn ? 'Check Out Now' : 'Check In Now'}
                      </button>
                    </div>
                  </div>

                  {/* Next Workout */}
                  <div className="rounded-2xl border border-slate-100 bg-white p-3 shadow-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                        Next Workout
                      </span>
                      <span className="rounded bg-blue-50 px-2 py-0.5 text-[10px] font-bold text-blue-700">
                        Tomorrow 7:00 AM
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-bold text-slate-800">
                      Lower Body & Posterior Chain
                    </p>
                    <p className="text-[11px] text-slate-500">
                      Trainer: {victor?.trainerName} • 5 Exercises
                    </p>
                  </div>
                </>
              )}

              {activeTab === 'attendance' && (
                <div className="space-y-3">
                  <h3 className="text-sm font-bold text-slate-900">Attendance Log</h3>
                  <div className="rounded-2xl border border-slate-200 p-3 bg-slate-50 text-xs">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-bold text-slate-700">May 2025</span>
                      <span className="text-[#15803D] font-bold">81% Rate</span>
                    </div>
                    <div className="grid grid-cols-7 gap-1 text-center font-mono text-[10px]">
                      {['M','T','W','T','F','S','S'].map((d, i) => (
                        <span key={i} className="text-slate-400 font-bold">{d}</span>
                      ))}
                      {Array.from({ length: 28 }).map((_, i) => {
                        const day = i + 1;
                        const isPresent = [1,2,3,5,6,8,9,10,12,13,14,15,16,17,18].includes(day);
                        return (
                          <div
                            key={i}
                            className={`h-6 rounded-md flex items-center justify-center font-bold ${
                              isPresent
                                ? 'bg-emerald-500 text-white'
                                : day > 18
                                ? 'bg-slate-200 text-slate-400'
                                : 'bg-rose-100 text-rose-700'
                            }`}
                          >
                            {day}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'workouts' && (
                <div className="space-y-2">
                  <h3 className="text-sm font-bold text-slate-900">Today's Split</h3>
                  {workouts.slice(0, 2).map(w => (
                    <div key={w.id} className="rounded-xl border border-slate-200 p-2.5 bg-white text-xs">
                      <div className="flex items-center justify-between">
                        <p className="font-bold text-slate-800">{w.title}</p>
                        <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${w.completed ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                          {w.completed ? 'Done' : 'Upcoming'}
                        </span>
                      </div>
                      <div className="mt-2 space-y-1">
                        {w.exercises.slice(0, 3).map((e, idx) => (
                          <div key={idx} className="flex justify-between text-[11px] text-slate-600">
                            <span>{e.name}</span>
                            <span className="font-bold">{e.sets} sets • {e.reps}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'profile' && (
                <div className="space-y-3 text-xs">
                  <div className="text-center p-3">
                    <img
                      src={victor?.profilePhoto}
                      alt={victor?.fullName}
                      className="mx-auto h-16 w-16 rounded-full object-cover ring-4 ring-emerald-500"
                    />
                    <h4 className="mt-2 font-bold text-slate-900">{victor?.fullName}</h4>
                    <p className="text-[11px] text-slate-500">{victor?.memberNumber}</p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-white p-3 space-y-2">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Weight:</span>
                      <span className="font-bold text-slate-800">{victor?.currentWeight} kg (Target: {victor?.targetWeight} kg)</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Trainer:</span>
                      <span className="font-bold text-slate-800">{victor?.trainerName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Goal:</span>
                      <span className="font-bold text-slate-800">{victor?.fitnessGoal}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Tab Bar */}
            <div className="flex items-center justify-around border-t border-slate-100 bg-white py-2 shrink-0">
              <button
                onClick={() => setActiveTab('home')}
                className={`flex flex-col items-center gap-0.5 text-[10px] font-bold ${
                  activeTab === 'home' ? 'text-[#15803D]' : 'text-slate-400'
                }`}
              >
                <Home className="h-4.5 w-4.5" />
                <span>Home</span>
              </button>
              <button
                onClick={() => setActiveTab('attendance')}
                className={`flex flex-col items-center gap-0.5 text-[10px] font-bold ${
                  activeTab === 'attendance' ? 'text-[#15803D]' : 'text-slate-400'
                }`}
              >
                <CalendarCheck className="h-4.5 w-4.5" />
                <span>Attendance</span>
              </button>
              <button
                onClick={() => setActiveTab('workouts')}
                className={`flex flex-col items-center gap-0.5 text-[10px] font-bold ${
                  activeTab === 'workouts' ? 'text-[#15803D]' : 'text-slate-400'
                }`}
              >
                <Dumbbell className="h-4.5 w-4.5" />
                <span>Workouts</span>
              </button>
              <button
                onClick={() => setActiveTab('profile')}
                className={`flex flex-col items-center gap-0.5 text-[10px] font-bold ${
                  activeTab === 'profile' ? 'text-[#15803D]' : 'text-slate-400'
                }`}
              >
                <User className="h-4.5 w-4.5" />
                <span>Profile</span>
              </button>
            </div>

            {/* Home indicator bar */}
            <div className="flex justify-center pb-1 pt-0.5">
              <div className="h-1 w-28 rounded-full bg-slate-300"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
