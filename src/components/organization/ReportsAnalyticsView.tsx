import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  TrendingUp,
  BarChart3,
  Calendar,
  CreditCard,
  Users,
  Award,
  ChevronDown
} from 'lucide-react';

export const ReportsAnalyticsView: React.FC = () => {
  const { departments, plans, members } = useApp();

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-slate-900">
            Reports & Organizational Analytics
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Executive performance analytics across Fitness, Spa, Dental Clinic, Nutrition & Shared Services
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700">
            <Calendar className="h-3.5 w-3.5 text-[#15803D]" />
            <span>This Month (May 2025)</span>
            <ChevronDown className="h-3 w-3 text-slate-400" />
          </div>
        </div>
      </div>

      {/* 4 Analytics KPI Cards matching fitdesk 2.png */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <span className="text-xs font-bold text-slate-400 uppercase">Total Revenue</span>
          <p className="text-3xl font-black text-slate-900 mt-1">₦3,800,000</p>
          <div className="mt-1 flex items-center gap-1 text-[11px] font-bold text-[#15803D]">
            <TrendingUp className="h-3 w-3" />
            <span>+18%</span>
            <span className="text-slate-400 font-normal">vs target</span>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <span className="text-xs font-bold text-slate-400 uppercase">New Members</span>
          <p className="text-3xl font-black text-slate-900 mt-1">42</p>
          <div className="mt-1 flex items-center gap-1 text-[11px] font-bold text-[#15803D]">
            <TrendingUp className="h-3 w-3" />
            <span>+12%</span>
            <span className="text-slate-400 font-normal">acquisition rate</span>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <span className="text-xs font-bold text-slate-400 uppercase">Retention Rate</span>
          <p className="text-3xl font-black text-slate-900 mt-1">78%</p>
          <div className="mt-1 flex items-center gap-1 text-[11px] font-bold text-[#15803D]">
            <TrendingUp className="h-3 w-3" />
            <span>+8%</span>
            <span className="text-slate-400 font-normal">vs prior quarter</span>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <span className="text-xs font-bold text-slate-400 uppercase">Active Members</span>
          <p className="text-3xl font-black text-slate-900 mt-1">418</p>
          <div className="mt-1 flex items-center gap-1 text-[11px] font-bold text-[#15803D]">
            <TrendingUp className="h-3 w-3" />
            <span>+15%</span>
            <span className="text-slate-400 font-normal">net growth</span>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Trend Area Chart */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-extrabold text-slate-900">Revenue Trend (Q2)</h3>
            <span className="text-xs font-bold text-[#15803D]">Target: ₦5,000,000</span>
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

          <div className="flex justify-between text-xs font-semibold text-slate-400 border-t border-slate-100 pt-3">
            <span>1 May</span>
            <span>8 May</span>
            <span>15 May</span>
            <span>22 May</span>
            <span>31 May</span>
          </div>
        </div>

        {/* Top Performing Plans */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-extrabold text-slate-900">Top Performing Plans</h3>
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
                <span className="text-xl font-black text-slate-900">418</span>
                <span className="text-[10px] font-bold text-slate-400">Total Enrolled</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs border-t border-slate-100 pt-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#15803D]" />
                <span>Premium</span>
              </div>
              <strong className="text-slate-900">46%</strong>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />
                <span>Standard</span>
              </div>
              <strong className="text-slate-900">34%</strong>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-indigo-500" />
                <span>Basic</span>
              </div>
              <strong className="text-slate-900">15%</strong>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-pink-500" />
                <span>Student</span>
              </div>
              <strong className="text-slate-900">5%</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
