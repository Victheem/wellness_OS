import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Receipt,
  Plus,
  CheckCircle2,
  Clock,
  Check,
  CreditCard,
  DollarSign,
  AlertCircle,
  FileText
} from 'lucide-react';

export const ExpensesView: React.FC = () => {
  const { expenses, approveExpense, settleExpense, setIsQuickActionModalOpen } = useApp();
  const [filterCategory, setFilterCategory] = useState<string>('All');

  const totalSpent = expenses
    .filter(e => e.status === 'Approved' || e.status === 'Settled')
    .reduce((sum, e) => sum + e.amount, 0);

  const pendingAmount = expenses
    .filter(e => e.status === 'Pending Review')
    .reduce((sum, e) => sum + e.amount, 0);

  const filtered = expenses.filter(e => {
    if (filterCategory !== 'All' && e.category !== filterCategory) return false;
    return true;
  });

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-slate-900">
            Expenses & Financial Disbursals
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Departmental spending governance, receipt audit trails, and settlement processing
          </p>
        </div>

        <button
          onClick={() => setIsQuickActionModalOpen(true)}
          className="flex items-center gap-1.5 rounded-xl bg-[#15803D] px-4 py-2 text-xs font-bold text-white hover:bg-[#166534] shadow-xs"
        >
          <Plus className="h-4 w-4" />
          <span>Submit Expense Claim</span>
        </button>
      </div>

      {/* Financial KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <span className="text-xs font-bold text-slate-400 uppercase">Total Settled / Approved</span>
          <p className="text-3xl font-black text-slate-900 mt-1">₦{totalSpent.toLocaleString()}</p>
          <span className="text-[11px] text-emerald-700 font-bold">Q2 Operational Spend</span>
        </div>

        <div className="rounded-2xl border border-amber-200 bg-amber-50/40 p-5 shadow-xs">
          <span className="text-xs font-bold text-amber-800 uppercase">Pending Review</span>
          <p className="text-3xl font-black text-amber-900 mt-1">₦{pendingAmount.toLocaleString()}</p>
          <span className="text-[11px] text-amber-700 font-bold">Awaiting Finance Sign-off</span>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <span className="text-xs font-bold text-slate-400 uppercase">Monthly Fitness Revenue</span>
          <p className="text-3xl font-black text-[#15803D] mt-1">₦3,800,000</p>
          <span className="text-[11px] text-[#15803D] font-bold">Operating Margin: 79%</span>
        </div>
      </div>

      {/* Expenses Table */}
      <div className="rounded-3xl border border-slate-200 bg-white overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200 bg-slate-50 text-[10px] font-bold uppercase tracking-wider text-slate-400">
              <tr>
                <th className="py-3.5 pl-6 pr-3">Expense ID</th>
                <th className="px-3 py-3.5">Department</th>
                <th className="px-3 py-3.5">Purpose & Supplier</th>
                <th className="px-3 py-3.5">Amount</th>
                <th className="px-3 py-3.5">Category</th>
                <th className="px-3 py-3.5">Status</th>
                <th className="py-3.5 pl-3 pr-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
              {filtered.map(exp => (
                <tr key={exp.id} className="hover:bg-slate-50">
                  <td className="py-3.5 pl-6 pr-3 font-mono font-bold text-slate-500">
                    {exp.id}
                  </td>
                  <td className="px-3 py-3.5 font-bold text-slate-900">{exp.departmentName}</td>
                  <td className="px-3 py-3.5">
                    <p className="font-extrabold text-slate-800">{exp.purpose}</p>
                    <p className="text-[11px] text-slate-400">Vendor: {exp.supplier}</p>
                  </td>
                  <td className="px-3 py-3.5 text-sm font-black text-slate-900">
                    ₦{exp.amount.toLocaleString()}
                  </td>
                  <td className="px-3 py-3.5">
                    <span className="rounded bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-700">
                      {exp.category}
                    </span>
                  </td>
                  <td className="px-3 py-3.5">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                        exp.status === 'Settled'
                          ? 'bg-emerald-100 text-emerald-800'
                          : exp.status === 'Approved'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {exp.status}
                    </span>
                  </td>
                  <td className="py-3.5 pl-3 pr-6 text-right">
                    {exp.status === 'Pending Review' ? (
                      <button
                        onClick={() => approveExpense(exp.id)}
                        className="rounded-lg bg-[#15803D] px-2.5 py-1 text-[11px] font-bold text-white hover:bg-[#166534]"
                      >
                        Approve
                      </button>
                    ) : exp.status === 'Approved' ? (
                      <button
                        onClick={() => settleExpense(exp.id)}
                        className="rounded-lg bg-indigo-600 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-indigo-700"
                      >
                        Disburse & Settle
                      </button>
                    ) : (
                      <span className="text-[11px] text-emerald-600 font-bold">Settled ✓</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
