import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  Briefcase,
  AlertTriangle,
  Clock,
  CheckCircle2,
  Package,
  FileText,
  DollarSign,
  TrendingUp,
  ArrowRight,
  Building2,
  ShieldAlert
} from 'lucide-react';

export const OperationsOverview: React.FC = () => {
  const {
    requests,
    expenses,
    deliverables,
    inventory,
    reports,
    departments,
    setActiveView
  } = useApp();

  const openRequestsCount = requests.filter(r => r.status !== 'Complete' && r.status !== 'Rejected').length;
  const pendingApprovalsCount = requests.filter(r => r.status === 'In Review' || r.status === 'Submitted').length +
    expenses.filter(e => e.status === 'Pending Review').length;
  const expensesAwaitingReview = expenses.filter(e => e.status === 'Pending Review').length;
  const overdueDeliverables = deliverables.filter(d => d.status === 'Overdue' || d.status === 'Due Soon').length;
  const lowStockCount = inventory.filter(i => i.quantity <= i.minLevel).length;
  const reportsDueCount = reports.filter(r => r.status === 'Submitted').length;

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-slate-900">
            Domain B — Organization Operations OS
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Service desk, multi-department requests, expenditure audits, deliverables & supply logistics
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveView('requests')}
            className="rounded-xl bg-[#15803D] px-4 py-2 text-xs font-bold text-white hover:bg-[#166534] shadow-xs"
          >
            Open Service Desk
          </button>
        </div>
      </div>

      {/* 6 Executive Operations KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xs">
          <span className="text-[11px] font-bold text-slate-400 uppercase">Open Requests</span>
          <p className="text-2xl font-black text-slate-900 mt-1">{openRequestsCount}</p>
          <span className="text-[10px] text-blue-600 font-bold">Active tickets</span>
        </div>

        <div className="rounded-2xl border border-amber-200 bg-amber-50/40 p-3.5 shadow-xs">
          <span className="text-[11px] font-bold text-amber-800 uppercase">Pending Approvals</span>
          <p className="text-2xl font-black text-amber-900 mt-1">{pendingApprovalsCount}</p>
          <span className="text-[10px] text-amber-700 font-bold">Needs review</span>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xs">
          <span className="text-[11px] font-bold text-slate-400 uppercase">Expenses Awaiting</span>
          <p className="text-2xl font-black text-slate-900 mt-1">{expensesAwaitingReview}</p>
          <span className="text-[10px] text-purple-600 font-bold">Finance queue</span>
        </div>

        <div className="rounded-2xl border border-rose-200 bg-rose-50/40 p-3.5 shadow-xs">
          <span className="text-[11px] font-bold text-rose-800 uppercase">Overdue / Due Soon</span>
          <p className="text-2xl font-black text-rose-900 mt-1">{overdueDeliverables}</p>
          <span className="text-[10px] text-rose-600 font-bold">Deliverables</span>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xs">
          <span className="text-[11px] font-bold text-slate-400 uppercase">Low Stock Alerts</span>
          <p className="text-2xl font-black text-slate-900 mt-1">{lowStockCount}</p>
          <span className="text-[10px] text-orange-600 font-bold">Below reorder point</span>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xs">
          <span className="text-[11px] font-bold text-slate-400 uppercase">Reports Due</span>
          <p className="text-2xl font-black text-slate-900 mt-1">{reportsDueCount}</p>
          <span className="text-[10px] text-[#15803D] font-bold">Department sign-off</span>
        </div>
      </div>

      {/* ATTENTION REQUIRED Section (Prompt #33) */}
      <div className="rounded-3xl border-2 border-rose-200 bg-linear-to-r from-rose-50/40 to-amber-50/30 p-6 shadow-xs">
        <div className="flex items-center gap-2 mb-4">
          <ShieldAlert className="h-5 w-5 text-rose-600" />
          <h3 className="text-base font-black text-slate-900">
            Attention Required (Operational Escalations)
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Card 1: Pending Approval */}
          <div className="rounded-2xl border border-rose-200 bg-white p-4 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-bold text-amber-800">
                  Pending Approval
                </span>
                <span className="text-xs font-black text-slate-900">₦125,000</span>
              </div>
              <h4 className="mt-2 text-xs font-bold text-slate-900">
                Fitness & Wellness Equipment Request
              </h4>
              <p className="mt-1 text-[11px] text-slate-500">
                REQ-2025-084: Replacement Cable Crossover Pulleys & Grips (Station 3).
              </p>
            </div>
            <button
              onClick={() => setActiveView('approvals')}
              className="mt-3 flex items-center justify-between text-xs font-bold text-[#15803D] hover:underline pt-2 border-t border-slate-100"
            >
              <span>Review in Approval Center</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Card 2: Overdue */}
          <div className="rounded-2xl border border-rose-200 bg-white p-4 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-rose-100 px-2.5 py-0.5 text-[10px] font-bold text-rose-800">
                  Overdue (3 Days)
                </span>
                <span className="text-xs font-bold text-slate-400">REQ-2025-082</span>
              </div>
              <h4 className="mt-2 text-xs font-bold text-slate-900">
                Spa Supply Replenishment
              </h4>
              <p className="mt-1 text-[11px] text-slate-500">
                Pure French Lavender Essential Oils & Hydro Massage Lotions stock depleted.
              </p>
            </div>
            <button
              onClick={() => setActiveView('requests')}
              className="mt-3 flex items-center justify-between text-xs font-bold text-rose-600 hover:underline pt-2 border-t border-slate-100"
            >
              <span>Expedite Procurement</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Card 3: Low Stock */}
          <div className="rounded-2xl border border-amber-200 bg-white p-4 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-bold text-amber-800">
                  Low Stock Alert
                </span>
                <span className="text-xs font-mono font-bold text-slate-500">NUT-ELEC-PADS</span>
              </div>
              <h4 className="mt-2 text-xs font-bold text-slate-900">
                Nutrition Diagnostic Supplies
              </h4>
              <p className="mt-1 text-[11px] text-slate-500">
                InFit Body Composition Sensor Electrodes down to 4 boxes (Below min level of 5).
              </p>
            </div>
            <button
              onClick={() => setActiveView('inventory')}
              className="mt-3 flex items-center justify-between text-xs font-bold text-amber-700 hover:underline pt-2 border-t border-slate-100"
            >
              <span>View Stock Ledger</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Departments Grid */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-extrabold text-slate-900">
              Department Operations & Shared Services
            </h3>
            <p className="text-xs text-slate-500">
              Configurable departmental entities with operational budgets and lead custodians
            </p>
          </div>
          <button
            onClick={() => setActiveView('departments')}
            className="text-xs font-bold text-[#15803D] hover:underline"
          >
            View All ({departments.length})
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {departments.slice(0, 4).map(d => (
            <div
              key={d.id}
              className="rounded-2xl border border-slate-200 bg-slate-50/50 p-4 hover:border-emerald-300 hover:bg-white transition-all"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-md bg-white border border-slate-200 px-2 py-0.5 text-[10px] font-extrabold uppercase text-slate-600">
                  {d.isSharedService ? 'Shared Service' : 'Service Dept'}
                </span>
                <span className="text-xs font-bold text-slate-500">{d.staffCount} Staff</span>
              </div>

              <h4 className="mt-2 text-sm font-extrabold text-slate-900">{d.name}</h4>
              <p className="mt-1 text-[11px] text-slate-500 line-clamp-2">{d.description}</p>

              <div className="mt-3 border-t border-slate-200 pt-2 text-[11px] text-slate-600 flex justify-between">
                <span>Lead: <strong>{d.leadName}</strong></span>
                <span className="text-emerald-700 font-bold">{d.openRequestsCount} Requests</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
