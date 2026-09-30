import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Users,
  Dumbbell,
  CalendarCheck,
  TrendingUp,
  Clock,
  Plus,
  Flame,
  CheckCircle2,
  ChevronRight,
  Scale
} from 'lucide-react';

export const TrainerDashboard: React.FC = () => {
  const { members, workouts, setSelectedMemberId, setActiveView } = useApp();

  const trainerClients = members.filter(m => m.trainerName?.includes('John') || m.trainerId?.includes('trainer'));

  const scheduleToday = [
    { time: '08:00 AM', name: 'Victor Dan', workout: 'Upper Body Strength', status: 'Completed', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=128&q=80' },
    { time: '09:30 AM', name: 'Sarah John', workout: 'Weight Loss & Cardio Circuit', status: 'Completed', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=128&q=80' },
    { time: '11:00 AM', name: 'Michael Okafor', workout: 'Hypertrophy & Mobility', status: 'Upcoming', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=128&q=80' },
    { time: '02:00 PM', name: 'Esther Bassey', workout: 'Core & Glute Activation', status: 'Upcoming', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=128&q=80' },
    { time: '04:30 PM', name: 'Jane Eze', workout: 'Functional Resistance Split', status: 'Upcoming', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=128&q=80' },
    { time: '06:00 PM', name: 'David Mark', workout: 'Mobility & Rehab Recovery', status: 'Upcoming', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=128&q=80' }
  ];

  return (
    <div className="space-y-6 pb-12">
      {/* Header matching Prompt #26 */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-slate-900">
            Good Morning, John 👋
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Personal Trainer Hub • Assigned Client Roster & Workout Management
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-bold text-[#15803D]">
            Floor Shift: 07:00 AM - 04:00 PM
          </span>
        </div>
      </div>

      {/* 4 Trainer KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <span className="text-xs font-bold text-slate-400">Your Clients</span>
          <p className="text-3xl font-black text-slate-900 mt-1">24</p>
          <p className="text-[11px] font-bold text-[#15803D] mt-1">100% assigned</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <span className="text-xs font-bold text-slate-400">Today's Sessions</span>
          <p className="text-3xl font-black text-indigo-600 mt-1">6</p>
          <p className="text-[11px] font-medium text-slate-400 mt-1">2 completed, 4 upcoming</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <span className="text-xs font-bold text-slate-400">Clients Training Today</span>
          <p className="text-3xl font-black text-slate-900 mt-1">12</p>
          <p className="text-[11px] font-bold text-blue-600 mt-1">High workout intensity</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <span className="text-xs font-bold text-slate-400">Average Attendance</span>
          <p className="text-3xl font-black text-[#15803D] mt-1">87%</p>
          <p className="text-[11px] font-bold text-[#15803D] mt-1">Above gym benchmark</p>
        </div>
      </div>

      {/* Today's Schedule + Workout Logging */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's Schedule (2 cols) */}
        <div className="lg:col-span-2 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-extrabold text-slate-900">
              Today's Personal Training Schedule
            </h3>
            <span className="text-xs font-semibold text-slate-400">Sunday, 18 May 2025</span>
          </div>

          <div className="divide-y divide-slate-100">
            {scheduleToday.map((sess, idx) => (
              <div key={idx} className="flex items-center justify-between py-3">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-bold text-slate-400 w-16">
                    {sess.time}
                  </span>
                  <img
                    src={sess.avatar}
                    alt={sess.name}
                    className="h-9 w-9 rounded-full object-cover ring-1 ring-slate-200"
                  />
                  <div>
                    <p className="text-xs font-extrabold text-slate-900">{sess.name}</p>
                    <p className="text-[11px] text-slate-500">{sess.workout}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                      sess.status === 'Completed'
                        ? 'bg-emerald-100 text-[#15803D]'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {sess.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Workout Logger */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs flex flex-col justify-between">
          <div>
            <h3 className="text-base font-extrabold text-slate-900">Session Logger</h3>
            <p className="text-xs text-slate-500 mt-1">
              Record sets, weights, and performance notes directly into client profile
            </p>

            <div className="mt-4 space-y-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">Client</label>
                <select className="w-full rounded-xl border border-slate-200 p-2 text-xs font-semibold">
                  {trainerClients.map(c => (
                    <option key={c.id} value={c.id}>{c.fullName} ({c.memberNumber})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">Focus Split</label>
                <input
                  type="text"
                  defaultValue="Lower Body Power & Core"
                  className="w-full rounded-xl border border-slate-200 p-2 text-xs font-semibold"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">Notes / PR</label>
                <textarea
                  rows={2}
                  placeholder="e.g. Squat +5kg personal best. Form was crisp."
                  className="w-full rounded-xl border border-slate-200 p-2 text-xs font-semibold"
                />
              </div>
            </div>
          </div>

          <button className="mt-4 rounded-xl bg-[#15803D] py-2.5 text-xs font-bold text-white hover:bg-[#166534]">
            Save Workout Record
          </button>
        </div>
      </div>

      {/* My Clients Cards */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
        <h3 className="text-base font-extrabold text-slate-900">My Assigned Clients</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {trainerClients.map(c => (
            <div
              key={c.id}
              onClick={() => {
                setSelectedMemberId(c.id);
                setActiveView('clients');
              }}
              className="cursor-pointer rounded-2xl border border-slate-200 p-4 hover:border-emerald-300 hover:shadow-md transition-all"
            >
              <div className="flex items-center gap-3">
                <img
                  src={c.profilePhoto}
                  alt={c.fullName}
                  className="h-12 w-12 rounded-xl object-cover ring-2 ring-emerald-500/20"
                />
                <div>
                  <h4 className="text-xs font-extrabold text-slate-900">{c.fullName}</h4>
                  <p className="text-[11px] text-slate-500 font-semibold">{c.fitnessGoal}</p>
                </div>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2 text-xs bg-slate-50 rounded-xl p-2.5">
                <div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase">Weight</span>
                  <p className="font-extrabold text-slate-800">{c.currentWeight} kg</p>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase">Attendance</span>
                  <p className="font-extrabold text-[#15803D]">{c.monthlyAttendanceRate}%</p>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between text-xs font-bold text-[#15803D]">
                <span>View Fitness Profile</span>
                <ChevronRight className="h-4 w-4" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
