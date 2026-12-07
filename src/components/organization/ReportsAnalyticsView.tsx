import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  TrendingUp,
  Calendar,
  ChevronDown,
  Paperclip,
  CheckCircle2,
  FileText
} from 'lucide-react';

export const ReportsAnalyticsView: React.FC = () => {
  const { currentUser, reports, reviewDepartmentReport } = useApp();

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">
            Reports & Organizational Analytics
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Executive performance analytics and uploaded staff/coach reports across Fitness, Spa, Dental Clinic & Shared Services
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-bold text-slate-700 dark:text-slate-200">
            <Calendar className="h-3.5 w-3.5 text-[#15803D] dark:text-[#82C326]" />
            <span>This Month (May 2025)</span>
            <ChevronDown className="h-3 w-3 text-slate-400" />
          </div>
        </div>
      </div>

      {/* 4 Analytics KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs">
          <span className="text-xs font-bold text-slate-400 uppercase">Total Revenue</span>
          <p className="text-3xl font-black text-slate-900 dark:text-white mt-1">₦3,800,000</p>
          <div className="mt-1 flex items-center gap-1 text-[11px] font-bold text-[#15803D] dark:text-[#82C326]">
            <TrendingUp className="h-3 w-3" />
            <span>+18%</span>
            <span className="text-slate-400 font-normal">vs target</span>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs">
          <span className="text-xs font-bold text-slate-400 uppercase">New Members</span>
          <p className="text-3xl font-black text-slate-900 dark:text-white mt-1">42</p>
          <div className="mt-1 flex items-center gap-1 text-[11px] font-bold text-[#15803D] dark:text-[#82C326]">
            <TrendingUp className="h-3 w-3" />
            <span>+12%</span>
            <span className="text-slate-400 font-normal">acquisition rate</span>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs">
          <span className="text-xs font-bold text-slate-400 uppercase">Retention Rate</span>
          <p className="text-3xl font-black text-slate-900 dark:text-white mt-1">78%</p>
          <div className="mt-1 flex items-center gap-1 text-[11px] font-bold text-[#15803D] dark:text-[#82C326]">
            <TrendingUp className="h-3 w-3" />
            <span>+8%</span>
            <span className="text-slate-400 font-normal">vs prior quarter</span>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs">
          <span className="text-xs font-bold text-slate-400 uppercase">Uploaded Reports</span>
          <p className="text-3xl font-black text-slate-900 dark:text-white mt-1">{reports.length}</p>
          <div className="mt-1 flex items-center gap-1 text-[11px] font-bold text-[#15803D] dark:text-[#82C326]">
            <CheckCircle2 className="h-3 w-3" />
            <span>{reports.filter(r => r.status === 'Submitted').length} awaiting review</span>
          </div>
        </div>
      </div>

      {/* Uploaded Reports Archive */}
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-x-auto shadow-xs">
        <div className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 px-6 py-4 flex items-center gap-2">
          <FileText className="h-4 w-4 text-[#15803D] dark:text-[#82C326]" />
          <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
            Staff & Department Uploaded Reports ({reports.length})
          </h3>
        </div>
        <table className="w-full text-left text-xs">
          <thead className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            <tr>
              <th className="py-3 pl-6 pr-3">Department & Period</th>
              <th className="px-3 py-3">Submitted By</th>
              <th className="px-3 py-3">Highlights</th>
              <th className="px-3 py-3">Attachment</th>
              <th className="px-3 py-3">Status</th>
              <th className="py-3 pl-3 pr-6 text-right">Review Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {reports.map(r => (
              <tr key={r.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                <td className="py-3 pl-6 pr-3">
                  <p className="font-extrabold text-slate-900 dark:text-white">{r.departmentName}</p>
                  <p className="text-[11px] text-slate-400">{r.reportType} • {r.period}</p>
                </td>
                <td className="px-3 py-3 font-semibold text-slate-800 dark:text-slate-200">{r.submittedBy}</td>
                <td className="px-3 py-3 text-slate-600 dark:text-slate-300 max-w-xs">{r.highlights}</td>
                <td className="px-3 py-3">
                  {r.attachmentName ? (
                    <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 dark:bg-slate-800 px-2 py-1 text-[10px] font-mono font-bold">
                      <Paperclip className="h-3 w-3 text-[#086938] dark:text-[#82C326]" />
                      {r.attachmentName}
                    </span>
                  ) : (
                    <span className="text-slate-400">—</span>
                  )}
                </td>
                <td className="px-3 py-3">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-black ${
                      r.status === 'Approved'
                        ? 'bg-emerald-100 dark:bg-emerald-950 text-[#15803D] dark:text-[#82C326]'
                        : r.status === 'Returned'
                        ? 'bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300'
                        : 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300'
                    }`}
                  >
                    {r.status}
                  </span>
                </td>
                <td className="py-3 pl-3 pr-6 text-right">
                  {(currentUser.role === 'super_admin' || currentUser.role === 'org_admin') && r.status === 'Submitted' ? (
                    <div className="flex justify-end gap-1.5">
                      <button
                        onClick={() => reviewDepartmentReport(r.id, 'Approved', 'Approved by Super Admin')}
                        className="rounded-lg bg-[#086938] px-2.5 py-1 text-[10px] font-bold text-white cursor-pointer"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => reviewDepartmentReport(r.id, 'Returned', 'Needs clarification')}
                        className="rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1 text-[10px] font-bold cursor-pointer"
                      >
                        Return
                      </button>
                    </div>
                  ) : (
                    <span className="text-[11px] text-slate-400">{r.reviewedBy || 'Logged'}</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white">Revenue Trend (Q2)</h3>
            <span className="text-xs font-bold text-[#15803D] dark:text-[#82C326]">Target: ₦5,000,000</span>
          </div>

          <div className="my-6 h-48 w-full">
            <svg viewBox="0 0 400 150" className="h-full w-full overflow-visible">
              <defs>
                <linearGradient id="q2Grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#15803D" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#15803D" stopOpacity="0.0" />
                </linearGradient>
              </defs>
              <path
                d="M 0 130 Q 50 120, 100 100 T 200 80 T 300 45 T 400 25 L 400 150 L 0 150 Z"
                fill="url(#q2Grad)"
              />
              <path
                d="M 0 130 Q 50 120, 100 100 T 200 80 T 300 45 T 400 25"
                fill="none"
                stroke="#15803D"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <circle cx="400" cy="25" r="5" fill="#8CE024" stroke="#15803D" strokeWidth="3" />
            </svg>
          </div>

          <div className="flex justify-between text-xs font-semibold text-slate-400 border-t border-slate-100 dark:border-slate-800 pt-3">
            <span>1 May</span>
            <span>8 May</span>
            <span>15 May</span>
            <span>22 May</span>
            <span>31 May</span>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white">Top Performing Plans</h3>
            <span className="text-xs font-semibold text-slate-500">Subscription share</span>
          </div>

          <div className="my-4 flex items-center justify-center">
            <div className="relative flex items-center justify-center">
              <svg width="150" height="150" viewBox="0 0 100 100" className="-rotate-90">
                <circle cx="50" cy="50" r="38" stroke="#E2E8F0" strokeWidth="14" fill="none" />
                <circle cx="50" cy="50" r="38" stroke="#15803D" strokeWidth="14" strokeDasharray="238.7" strokeDashoffset="128" fill="none" />
                <circle cx="50" cy="50" r="38" stroke="#3B82F6" strokeWidth="14" strokeDasharray="238.7" strokeDashoffset="160" fill="none" />
                <circle cx="50" cy="50" r="38" stroke="#6366F1" strokeWidth="14" strokeDasharray="238.7" strokeDashoffset="205" fill="none" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-xl font-black text-slate-900 dark:text-white">418</span>
                <span className="text-[10px] font-bold text-slate-400">Total Enrolled</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs border-t border-slate-100 dark:border-slate-800 pt-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#15803D]" />
                <span>Premium</span>
              </div>
              <strong className="text-slate-900 dark:text-white">46%</strong>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />
                <span>Standard</span>
              </div>
              <strong className="text-slate-900 dark:text-white">34%</strong>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-indigo-500" />
                <span>Basic</span>
              </div>
              <strong className="text-slate-900 dark:text-white">15%</strong>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-pink-500" />
                <span>Student</span>
              </div>
              <strong className="text-slate-900 dark:text-white">5%</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
