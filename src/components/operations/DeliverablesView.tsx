import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  CheckSquare,
  Plus,
  Clock,
  AlertTriangle,
  CheckCircle2,
  Calendar,
  User,
  Sliders,
  X
} from 'lucide-react';
import { Deliverable } from '../../types';

export const DeliverablesView: React.FC = () => {
  const { deliverables, updateDeliverableProgress, departments } = useApp();
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [showAddModal, setShowAddModal] = useState(false);

  // New deliverable form
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [deptId, setDeptId] = useState(departments[0]?.id || '');
  const [owner, setOwner] = useState('Marcus Cole');
  const [dueDate, setDueDate] = useState(new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0]);
  const [dod, setDod] = useState('');

  const filtered = deliverables.filter(d => {
    if (filterStatus !== 'All' && d.status !== filterStatus) return false;
    return true;
  });

  const getStatusBadge = (status: Deliverable['status']) => {
    switch (status) {
      case 'Complete':
        return 'bg-emerald-100 text-emerald-800';
      case 'In Progress':
        return 'bg-blue-100 text-blue-800';
      case 'Due Soon':
        return 'bg-amber-100 text-amber-800';
      case 'Overdue':
        return 'bg-rose-100 text-rose-800';
      case 'Blocked':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-slate-900">
            Deliverables & Task Accountability ("My Work")
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Department milestones, progress tracking, and verifiable definition of done (DoD)
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-1.5 rounded-xl bg-[#15803D] px-4 py-2 text-xs font-bold text-white hover:bg-[#166534] shadow-xs"
        >
          <Plus className="h-4 w-4" />
          <span>New Deliverable</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-3 overflow-x-auto">
        {(['All', 'In Progress', 'Due Soon', 'Complete'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setFilterStatus(tab)}
            className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition-all shrink-0 ${
              filterStatus === tab
                ? 'bg-[#15803D] text-white shadow-xs'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Deliverables Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map(del => (
          <div
            key={del.id}
            className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-5 shadow-xs hover:border-emerald-300 transition-all"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${getStatusBadge(del.status)}`}>
                  {del.status}
                </span>
                <span className="text-[11px] font-mono font-bold text-slate-400">
                  Due: {del.dueDate}
                </span>
              </div>

              <h3 className="mt-2 text-sm font-extrabold text-slate-900">{del.title}</h3>
              <p className="mt-1 text-xs text-slate-500 leading-relaxed">{del.description}</p>

              {/* Definition of Done */}
              <div className="mt-3 rounded-xl bg-slate-50 p-3 border border-slate-100 text-xs">
                <span className="font-bold text-slate-700 text-[10px] uppercase">Definition of Done:</span>
                <p className="text-slate-600 mt-0.5">{del.definitionOfDone}</p>
              </div>

              {/* Progress Slider */}
              <div className="mt-4 space-y-1.5">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-slate-600">Completion</span>
                  <span className="text-[#15803D]">{del.progress}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  step="5"
                  value={del.progress}
                  onChange={e => updateDeliverableProgress(del.id, Number(e.target.value))}
                  className="w-full accent-[#15803D] cursor-pointer"
                />
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
              <span className="text-slate-500">
                Owner: <strong>{del.ownerName}</strong> ({del.departmentName})
              </span>
              <button
                onClick={() => updateDeliverableProgress(del.id, 100, 'Complete')}
                className="rounded-lg bg-emerald-50 px-2.5 py-1 font-bold text-[#15803D] hover:bg-emerald-100"
              >
                Mark 100% Done
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
