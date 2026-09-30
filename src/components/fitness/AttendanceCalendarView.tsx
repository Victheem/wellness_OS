import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Filter,
  CheckCircle2,
  XCircle,
  Clock,
  Dumbbell,
  Flame,
  User,
  X
} from 'lucide-react';
import { AttendanceRecord } from '../../types';

export const AttendanceCalendarView: React.FC = () => {
  const { members, attendance, setIsCheckInOutModalOpen } = useApp();

  const [selectedMemberId, setSelectedMemberId] = useState('mem-victor');
  const [selectedDay, setSelectedDay] = useState<number | null>(18);
  const [calendarMonth, setCalendarMonth] = useState('May 2025');

  const member = members.find(m => m.id === selectedMemberId) || members[0];

  // Days in May 2025: May starts on Thursday (index 3 if Mon=0)
  // Mon Tue Wed Thu Fri Sat Sun
  //              1   2   3   4
  //  5   6   7   8   9  10  11
  // 12  13  14  15  16  17  18 (Today!)
  // 19  20  21  22  23  24  25
  // 26  27  28  29  30  31

  // Present days for Victor: 1, 2, 3, 5, 6, 8, 9, 10, 12, 13, 14, 15, 16, 17, 18
  // Absent days: 4, 7, 11
  // Holiday days: 1 (May Day was holiday)
  const getDayStatus = (day: number): 'present' | 'absent' | 'holiday' | 'future' => {
    if (day > 18) return 'future';
    if (day === 1) return 'holiday';
    if ([4, 7, 11].includes(day)) return 'absent';
    return 'present';
  };

  const getDayDetails = (day: number) => {
    const status = getDayStatus(day);
    if (status === 'future') return null;

    if (day === 18) {
      return {
        date: 'Sunday, 18 May 2025',
        checkIn: '10:15:30 AM',
        checkOut: member.isCurrentlyCheckedIn ? 'In Progress' : '11:45:00 AM',
        workout: 'Upper Body Strength & Hypertrophy',
        trainer: 'John Doe',
        duration: '75 mins',
        calories: 420,
        status: 'present'
      };
    }

    if (status === 'absent') {
      return {
        date: `${day} May 2025`,
        checkIn: '--:--',
        checkOut: '--:--',
        workout: 'Rest / Missed Session',
        trainer: 'None',
        duration: '0 mins',
        calories: 0,
        status: 'absent'
      };
    }

    if (status === 'holiday') {
      return {
        date: `1 May 2025 (Worker's Day)`,
        checkIn: '--:--',
        checkOut: '--:--',
        workout: 'Gym Closed (Public Holiday)',
        trainer: 'None',
        duration: '0 mins',
        calories: 0,
        status: 'holiday'
      };
    }

    return {
      date: `${day} May 2025`,
      checkIn: '08:30:15 AM',
      checkOut: '09:45:00 AM',
      workout: day % 2 === 0 ? 'Cardio Intervals & Abs' : 'Lower Body Strength',
      trainer: 'John Doe',
      duration: '75 mins',
      calories: 480,
      status: 'present'
    };
  };

  const activeDayDetails = selectedDay ? getDayDetails(selectedDay) : null;

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-slate-900">
            Attendance Contribution Calendar
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            GitHub-style attendance matrix with check-in/out timestamps and workout logs
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Member Filter Dropdown */}
          <select
            value={selectedMemberId}
            onChange={e => setSelectedMemberId(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-800 focus:outline-none"
          >
            {members.map(m => (
              <option key={m.id} value={m.id}>
                {m.fullName} ({m.memberNumber})
              </option>
            ))}
          </select>

          <button
            onClick={() => setIsCheckInOutModalOpen(true)}
            className="flex items-center gap-1.5 rounded-xl bg-[#15803D] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#166534]"
          >
            <span>Scan Punch</span>
          </button>
        </div>
      </div>

      {/* Main Calendar Card matching fitdesk 2.png bottom-left */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs">
        {/* Calendar Nav */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-5">
          <div className="flex items-center gap-3">
            <button className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100">
              <ChevronLeft className="h-4 w-4" />
            </button>
            <h3 className="text-base font-extrabold text-slate-900">May 2025</h3>
            <button className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100">
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <div className="flex items-center gap-2">
            <span className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">
              Month View
            </span>
            <button className="rounded-lg border border-slate-200 p-1.5 text-slate-500 hover:bg-slate-50">
              <Filter className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Days of Week */}
        <div className="grid grid-cols-7 gap-2 text-center text-xs font-bold text-slate-400 mb-2">
          <span>Mon</span>
          <span>Tue</span>
          <span>Wed</span>
          <span>Thu</span>
          <span>Fri</span>
          <span>Sat</span>
          <span>Sun</span>
        </div>

        {/* Calendar Grid (May 2025 starts Thursday, padding 3 empty slots) */}
        <div className="grid grid-cols-7 gap-2">
          {/* Empty pre-month days: 28, 29, 30 April */}
          <div className="h-14 sm:h-16 rounded-xl border border-slate-100 bg-slate-50/50 p-2 text-slate-300 font-bold text-xs flex flex-col justify-between">
            <span>28</span>
          </div>
          <div className="h-14 sm:h-16 rounded-xl border border-slate-100 bg-slate-50/50 p-2 text-slate-300 font-bold text-xs flex flex-col justify-between">
            <span>29</span>
          </div>
          <div className="h-14 sm:h-16 rounded-xl border border-slate-100 bg-slate-50/50 p-2 text-slate-300 font-bold text-xs flex flex-col justify-between">
            <span>30</span>
          </div>

          {/* Days 1 to 31 */}
          {Array.from({ length: 31 }).map((_, i) => {
            const day = i + 1;
            const status = getDayStatus(day);
            const isSelected = selectedDay === day;

            let badgeColor = 'bg-slate-100 text-slate-400';
            if (status === 'present') badgeColor = 'bg-[#15803D] text-white';
            if (status === 'absent') badgeColor = 'bg-rose-500 text-white';
            if (status === 'holiday') badgeColor = 'bg-blue-500 text-white';
            if (status === 'future') badgeColor = 'bg-slate-50 text-slate-300';

            return (
              <div
                key={day}
                onClick={() => setSelectedDay(day)}
                className={`group relative h-14 sm:h-16 cursor-pointer rounded-2xl border p-2 flex flex-col justify-between transition-all hover:scale-105 ${
                  isSelected
                    ? 'border-[#15803D] ring-2 ring-[#8CE024]/50 shadow-md bg-emerald-50/30'
                    : 'border-slate-200 bg-white hover:border-emerald-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`text-xs font-bold ${
                      day === 18 ? 'text-[#15803D] font-black' : 'text-slate-700'
                    }`}
                  >
                    {day}
                  </span>
                  {day === 18 && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#8CE024]" title="Today" />
                  )}
                </div>

                <div className="flex items-center justify-between">
                  <span
                    className={`h-6 w-6 rounded-full flex items-center justify-center text-[10px] font-extrabold ${badgeColor}`}
                  >
                    {status === 'present' ? '✓' : status === 'absent' ? '✕' : status === 'holiday' ? '★' : ''}
                  </span>
                  {status === 'present' && (
                    <span className="hidden sm:inline text-[9px] font-bold text-emerald-800">
                      Attended
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Legend from fitdesk 2.png */}
        <div className="mt-6 flex flex-wrap items-center justify-between border-t border-slate-100 pt-4 text-xs font-semibold text-slate-600 gap-4">
          <div className="flex items-center gap-5">
            <span className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-full bg-[#15803D]" /> Present (22 days)
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-full bg-rose-500" /> Absent (4 days)
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-full bg-blue-500" /> Holiday (1 day)
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-full bg-slate-200" /> Future
            </span>
          </div>

          <div className="text-xs text-slate-500">
            Selected Day: <strong>{selectedDay} May 2025</strong>
          </div>
        </div>
      </div>

      {/* Selected Day Detail Drawer / Box */}
      {activeDayDetails && (
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-3">
              <div
                className={`rounded-xl p-2 text-white ${
                  activeDayDetails.status === 'present'
                    ? 'bg-[#15803D]'
                    : activeDayDetails.status === 'holiday'
                    ? 'bg-blue-600'
                    : 'bg-rose-600'
                }`}
              >
                <CalendarIcon className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-base font-extrabold text-slate-900">
                  {activeDayDetails.date}
                </h4>
                <p className="text-xs text-slate-500">
                  Member: {member.fullName} ({member.memberNumber})
                </p>
              </div>
            </div>

            <span
              className={`rounded-full px-3 py-1 text-xs font-bold capitalize ${
                activeDayDetails.status === 'present'
                  ? 'bg-emerald-100 text-[#15803D]'
                  : activeDayDetails.status === 'holiday'
                  ? 'bg-blue-100 text-blue-800'
                  : 'bg-rose-100 text-rose-800'
              }`}
            >
              {activeDayDetails.status}
            </span>
          </div>

          <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
            <div className="rounded-xl bg-slate-50 p-3">
              <span className="text-slate-400 font-semibold">Check-in:</span>
              <p className="mt-1 text-sm font-bold text-slate-800">{activeDayDetails.checkIn}</p>
            </div>
            <div className="rounded-xl bg-slate-50 p-3">
              <span className="text-slate-400 font-semibold">Check-out:</span>
              <p className="mt-1 text-sm font-bold text-slate-800">{activeDayDetails.checkOut}</p>
            </div>
            <div className="rounded-xl bg-slate-50 p-3">
              <span className="text-slate-400 font-semibold">Duration:</span>
              <p className="mt-1 text-sm font-bold text-slate-800">{activeDayDetails.duration}</p>
            </div>
            <div className="rounded-xl bg-slate-50 p-3">
              <span className="text-slate-400 font-semibold">Calories Burned:</span>
              <p className="mt-1 text-sm font-bold text-slate-800">{activeDayDetails.calories} kcal</p>
            </div>
          </div>

          <div className="mt-4 rounded-xl border border-slate-100 bg-slate-50/60 p-3 text-xs">
            <span className="font-bold text-slate-700">Workout:</span>{' '}
            <span className="text-slate-900 font-semibold">{activeDayDetails.workout}</span>
            <span className="mx-2 text-slate-300">•</span>
            <span className="font-bold text-slate-700">Trainer:</span>{' '}
            <span className="text-slate-900 font-semibold">{activeDayDetails.trainer}</span>
          </div>
        </div>
      )}
    </div>
  );
};
