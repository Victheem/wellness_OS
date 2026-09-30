import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Settings,
  Building2,
  Users,
  ShieldCheck,
  CreditCard,
  Bell,
  RefreshCw,
  Sliders,
  CheckCircle2,
  Lock,
  Database
} from 'lucide-react';

export const SettingsView: React.FC = () => {
  const { resetDemoData, auditLogs } = useApp();
  const [activeTab, setActiveTab] = useState<'general' | 'roles' | 'security' | 'audit'>('general');
  const [resetSuccess, setResetSuccess] = useState(false);

  const handleReset = () => {
    if (window.confirm('Reset all members, requests, expenses and attendance back to default seed data?')) {
      resetDemoData();
      setResetSuccess(true);
      setTimeout(() => setResetSuccess(false), 3000);
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-slate-900">
            Platform Settings & Governance
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            System configuration, location nodes, security policies, and immutable audit trails
          </p>
        </div>

        <button
          onClick={handleReset}
          className="flex items-center gap-1.5 rounded-xl border border-rose-300 bg-rose-50 px-3.5 py-2 text-xs font-bold text-rose-700 hover:bg-rose-100 transition-all shadow-xs"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          <span>Reset Demo Data</span>
        </button>
      </div>

      {resetSuccess && (
        <div className="rounded-2xl bg-emerald-100 p-3 text-center text-xs font-bold text-emerald-800">
          Demo data reset successfully to clean initial state.
        </div>
      )}

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
        <button
          onClick={() => setActiveTab('general')}
          className={`rounded-xl px-4 py-2 text-xs font-bold transition-all ${
            activeTab === 'general'
              ? 'bg-[#15803D] text-white shadow-xs'
              : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
          }`}
        >
          Organization & Locations
        </button>
        <button
          onClick={() => setActiveTab('roles')}
          className={`rounded-xl px-4 py-2 text-xs font-bold transition-all ${
            activeTab === 'roles'
              ? 'bg-[#15803D] text-white shadow-xs'
              : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
          }`}
        >
          Role & Access Control (RBAC)
        </button>
        <button
          onClick={() => setActiveTab('security')}
          className={`rounded-xl px-4 py-2 text-xs font-bold transition-all ${
            activeTab === 'security'
              ? 'bg-[#15803D] text-white shadow-xs'
              : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
          }`}
        >
          Clinical Boundary & Policies
        </button>
        <button
          onClick={() => setActiveTab('audit')}
          className={`rounded-xl px-4 py-2 text-xs font-bold transition-all ${
            activeTab === 'audit'
              ? 'bg-[#15803D] text-white shadow-xs'
              : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
          }`}
        >
          Immutable Audit Log ({auditLogs.length})
        </button>
      </div>

      {/* Tab: General */}
      {activeTab === 'general' && (
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs space-y-6">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-emerald-100 p-3 text-[#15803D]">
              <Building2 className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-slate-900">
                TakeHealth Organization Profile
              </h3>
              <p className="text-xs text-slate-500">
                Move Better. Feel Better. Live Fully.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="rounded-2xl border border-slate-200 p-4 bg-slate-50">
              <span className="font-bold text-slate-400 uppercase text-[10px]">Headquarters Location</span>
              <p className="font-extrabold text-slate-900 text-sm mt-1">TakeHealth Wellness Center, Lekki</p>
              <p className="text-slate-500 mt-0.5">Plot 14 Admiralty Way, Lekki Phase 1, Lagos, Nigeria</p>
            </div>

            <div className="rounded-2xl border border-slate-200 p-4 bg-slate-50">
              <span className="font-bold text-slate-400 uppercase text-[10px]">Operating Hours</span>
              <p className="font-extrabold text-slate-900 text-sm mt-1">Monday – Saturday: 6:00 AM – 10:00 PM</p>
              <p className="text-slate-500 mt-0.5">Sunday: 8:00 AM – 8:00 PM</p>
            </div>
          </div>
        </div>
      )}

      {/* Tab: Security / Clinical Boundary (Prompt #46) */}
      {activeTab === 'security' && (
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
          <div className="flex items-center gap-2 text-emerald-800">
            <Lock className="h-5 w-5 text-[#15803D]" />
            <h3 className="text-base font-extrabold text-slate-900">
              Health / Clinical Data Boundary Policy (HIPAA / NDPR)
            </h3>
          </div>
          <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-4 text-xs text-amber-900 leading-relaxed">
            <p className="font-bold mb-1">Strict Architectural Boundary Enforcement:</p>
            Detailed clinical diagnosis records, private dental treatment notes, and invasive medical charts are strictly isolated from the general operational database. The Dental Clinic department manages equipment calibration (autoclaves, chairs), safety consumables (PPE, indicator strips), and administrative scheduling only.
          </div>
        </div>
      )}

      {/* Tab: Audit Log */}
      {activeTab === 'audit' && (
        <div className="rounded-3xl border border-slate-200 bg-white overflow-hidden shadow-xs">
          <div className="border-b border-slate-200 bg-slate-50 px-6 py-4">
            <h3 className="text-sm font-extrabold text-slate-900">
              System Audit Event Stream (Append-Only)
            </h3>
            <p className="text-xs text-slate-500">
              Every check-in, status change, and approval is immutably timestamped
            </p>
          </div>
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200 bg-slate-50 text-[10px] font-bold uppercase tracking-wider text-slate-400">
              <tr>
                <th className="py-3 pl-6 pr-3">Timestamp</th>
                <th className="px-3 py-3">Actor & Role</th>
                <th className="px-3 py-3">Domain</th>
                <th className="px-3 py-3">Action</th>
                <th className="py-3 pl-3 pr-6">Details / Comments</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
              {auditLogs.map(a => (
                <tr key={a.id} className="hover:bg-slate-50">
                  <td className="py-3 pl-6 pr-3 font-mono text-[11px] text-slate-400">
                    {a.timestamp}
                  </td>
                  <td className="px-3 py-3">
                    <span className="font-bold text-slate-900">{a.actor}</span>
                    <span className="text-[10px] text-slate-400 ml-1.5 capitalize">({a.role.replace('_', ' ')})</span>
                  </td>
                  <td className="px-3 py-3">
                    <span className="rounded bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-700">
                      {a.recordType}
                    </span>
                  </td>
                  <td className="px-3 py-3 font-bold text-[#15803D]">{a.action}</td>
                  <td className="py-3 pl-3 pr-6 text-slate-500">{a.comment}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
