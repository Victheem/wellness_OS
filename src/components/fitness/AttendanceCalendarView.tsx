import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  formatDurationCompact,
  formatHoursDecimal,
  getLocalDateStr
} from '../../utils/attendanceUtils';
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Filter
} from 'lucide-react';

export const AttendanceCalendarView: React.FC = () => {
  const { members, attendance, setIsCheckInOutModalOpen } = useApp();

  const now = new Date();
  const [viewYear, setViewYear] = useState(now.getFullYear());
  const [viewMonth, setViewMonth] = useState(now.getMonth()); // 0-indexed
  const [selectedMemberId, setSelectedMemberId] = useState<string>(members[0]?.id || '');
  const [selectedDay, setSelectedDay] = useState<number | null>(now.getDate());

  const member = members.find(m => m.id === selectedMemberId) || members[0];

  if (!member) {
    return (
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-10 text-center space-y-2">
        <h2 className="text-xl font-black text-slate-900 dark:text-white">
          Attendance Contribution Calendar
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          No clients onboarded yet. Once a coach adds a client and they clock in/out, daily presence, timestamps, and hours logged appear here in real time.
        </p>
      </div>
    );
  }

  const monthLabel = new Date(viewYear, viewMonth, 1).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric'
  });

  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const firstWeekday = new Date(viewYear, viewMonth, 1).getDay(); // 0=Sun..6=Sat
  const leadingEmptySlots = (firstWeekday + 6) % 7; // Convert to Mon=0..Sun=6
  const todayStr = getLocalDateStr(now);

  const memberAttendance = attendance.filter(
    a => a.memberId === member.id || a.memberNumber === member.memberNumber
  );

  const getDateStrForDay = (day: number) => {
    const m = String(viewMonth + 1).padStart(2, '0');
    const d = String(day).padStart(2, '0');
    return `${viewYear}-${m}-${d}`;
  };

  const getRecordsForDay = (day: number) => {
    const dateKey = getDateStrForDay(day);
    return memberAttendance.filter(a => a.date === dateKey);
  };

  const getDayStatus = (day: number): 'present' | 'absent' | 'holiday' | 'future' => {
    const dateKey = getDateStrForDay(day);
    const recs = getRecordsForDay(day);
    if (recs.some(r => r.status === 'present')) return 'present';
    if (recs.some(r => r.status === 'holiday')) return 'holiday';
    if (dateKey > todayStr) return 'future';
    if (dateKey < member.joinedDate) return 'future';
    return 'absent';
  };

  const presentCount = Array.from({ length: daysInMonth }).filter(
    (_, i) => getDayStatus(i + 1) === 'present'
  ).length;
  const absentCount = Array.from({ length: daysInMonth }).filter(
    (_, i) => getDayStatus(i + 1) === 'absent'
  ).length;

  const prevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear(y => y - 1);
    } else {
      setViewMonth(m => m - 1);
    }
    setSelectedDay(null);
  };

  const nextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear(y => y + 1);
    } else {
      setViewMonth(m => m + 1);
    }
    setSelectedDay(null);
  };

  const selectedRecords = selectedDay ? getRecordsForDay(selectedDay) : [];
  const selectedStatus = selectedDay ? getDayStatus(selectedDay) : null;
  const totalDaySeconds = selectedRecords.reduce((acc, r) => acc + (r.durationSeconds || (r.durationMinutes || 0) * 60), 0);
  const totalDayHours = selectedRecords.reduce((acc, r) => acc + (r.hoursLogged || (r.durationMinutes || 0) / 60), 0);
  const totalDayCalories = selectedRecords.reduce((acc, r) => acc + (r.caloriesBurned || 0), 0);

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">
            Attendance Contribution Calendar
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Live attendance matrix with exact clock-in/out timestamps and hours done per day
          </p>
        </div>

        <div className="flex items-center gap-3">
          <select
            value={member.id}
            onChange={e => setSelectedMemberId(e.target.value)}
            className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-1.5 text-xs font-bold text-slate-800 dark:text-slate-200 focus:outline-none"
          >
            {members.map(m => (
              <option key={m.id} value={m.id}>
                {m.fullName} ({m.memberNumber})
              </option>
            ))}
          </select>

          <button
            onClick={() => setIsCheckInOutModalOpen(true)}
            className="flex items-center gap-1.5 rounded-xl bg-[#15803D] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#166534] cursor-pointer"
          >
            <span>Scan Punch</span>
          </button>
        </div>
      </div>

      {/* Main Calendar Card */}
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xs">
        {/* Calendar Nav */}
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4 mb-5">
          <div className="flex items-center gap-3">
            <button
              onClick={prevMonth}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white">{monthLabel}</h3>
            <button
              onClick={nextMonth}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <div className="flex items-center gap-2">
            <span className="rounded-lg bg-slate-100 dark:bg-slate-800 px-3 py-1 text-xs font-bold text-slate-700 dark:text-slate-200">
              Month View
            </span>
            <button className="rounded-lg border border-slate-200 dark:border-slate-700 p-1.5 text-slate-500">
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

        {/* Dynamic Calendar Grid */}
        <div className="grid grid-cols-7 gap-2">
          {Array.from({ length: leadingEmptySlots }).map((_, i) => (
            <div
              key={`empty-${i}`}
              className="h-14 sm:h-16 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 p-2"
            />
          ))}

          {Array.from({ length: daysInMonth }).map((_, i) => {
            const day = i + 1;
            const dateKey = getDateStrForDay(day);
            const isToday = dateKey === todayStr;
            const status = getDayStatus(day);
            const isSelected = selectedDay === day;
            const recs = getRecordsForDay(day);
            const daySeconds = recs.reduce(
              (s, r) => s + (r.durationSeconds ?? Math.round((r.durationMinutes || 0) * 60)),
              0
            );

            let badgeColor = 'bg-slate-100 dark:bg-slate-800 text-slate-400';
            if (status === 'present') badgeColor = 'bg-[#15803D] text-white';
            if (status === 'absent') badgeColor = 'bg-rose-500 text-white';
            if (status === 'holiday') badgeColor = 'bg-blue-500 text-white';
            if (status === 'future') badgeColor = 'bg-slate-50 dark:bg-slate-800/40 text-slate-300';

            return (
              <div
                key={day}
                onClick={() => setSelectedDay(day)}
                className={`group relative h-14 sm:h-16 cursor-pointer rounded-2xl border p-2 flex flex-col justify-between transition-all hover:scale-105 ${
                  isSelected
                    ? 'border-[#15803D] ring-2 ring-[#8CE024]/50 shadow-md bg-emerald-50/30 dark:bg-emerald-950/30'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-emerald-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`text-xs font-bold ${
                      isToday ? 'text-[#15803D] dark:text-[#82C326] font-black' : 'text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    {day}
                  </span>
                  {isToday && (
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
                    <span className="hidden sm:inline text-[9px] font-bold text-emerald-800 dark:text-[#82C326]">
                      {daySeconds > 0 ? formatHoursDecimal(daySeconds) : 'Present'}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Legend */}
        <div className="mt-6 flex flex-wrap items-center justify-between border-t border-slate-100 dark:border-slate-800 pt-4 text-xs font-semibold text-slate-600 dark:text-slate-300 gap-4">
          <div className="flex items-center gap-5">
            <span className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-full bg-[#15803D]" /> Present ({presentCount} days)
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-full bg-rose-500" /> Absent ({absentCount} days)
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-full bg-slate-200 dark:bg-slate-700" /> Upcoming / Pre-Join
            </span>
          </div>

          <div className="text-xs text-slate-500 dark:text-slate-400">
            Selected: <strong>{selectedDay ? `${selectedDay} ${monthLabel}` : 'Click any day'}</strong>
          </div>
        </div>
      </div>

      {/* Selected Day Detail Drawer */}
      {selectedDay && selectedStatus && selectedStatus !== 'future' && (
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xs">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <div className="flex items-center gap-3">
              <div
                className={`rounded-xl p-2 text-white ${
                  selectedStatus === 'present'
                    ? 'bg-[#15803D]'
                    : selectedStatus === 'holiday'
                    ? 'bg-blue-600'
                    : 'bg-rose-600'
                }`}
              >
                <CalendarIcon className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-base font-extrabold text-slate-900 dark:text-white">
                  {selectedDay} {monthLabel}
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Client: {member.fullName} ({member.memberNumber})
                </p>
              </div>
            </div>

            <span
              className={`rounded-full px-3 py-1 text-xs font-bold capitalize ${
                selectedStatus === 'present'
                  ? 'bg-emerald-100 text-[#15803D]'
                  : selectedStatus === 'holiday'
                  ? 'bg-blue-100 text-blue-800'
                  : 'bg-rose-100 text-rose-800'
              }`}
            >
              {selectedStatus}
            </span>
          </div>

          <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3">
              <span className="text-slate-400 font-semibold">Time In:</span>
              <p className="mt-1 text-sm font-bold font-mono text-slate-800 dark:text-slate-100">
                {selectedRecords[selectedRecords.length - 1]?.checkInTime || '--:--'}
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3">
              <span className="text-slate-400 font-semibold">Time Out:</span>
              <p className="mt-1 text-sm font-bold font-mono text-slate-800 dark:text-slate-100">
                {selectedRecords[0]?.checkOutTime || (selectedRecords.length > 0 ? 'In Progress' : '--:--')}
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3">
              <span className="text-slate-400 font-semibold">Hours Done Today:</span>
              <p className="mt-1 text-sm font-bold font-mono text-slate-800 dark:text-slate-100">
                {totalDaySeconds > 0
                  ? `${formatDurationCompact(totalDaySeconds)} (${formatHoursDecimal(totalDaySeconds)})`
                  : '0 hrs'}
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3">
              <span className="text-slate-400 font-semibold">Est. Calories:</span>
              <p className="mt-1 text-sm font-bold text-slate-800 dark:text-slate-100">
                {totalDayCalories} kcal
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
