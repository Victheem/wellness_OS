import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  CreditCard,
  Plus,
  Check,
  Crown,
  Users,
  Calendar,
  Sparkles,
  Edit2,
  X
} from 'lucide-react';
import { MembershipPlan } from '../../types';

export const MembershipPlansView: React.FC = () => {
  const { plans } = useApp();
  const [plansList, setPlansList] = useState<MembershipPlan[]>(plans);
  const [showAddModal, setShowAddModal] = useState(false);

  // New plan form
  const [name, setName] = useState('');
  const [price, setPrice] = useState(25000);
  const [cycleDays, setCycleDays] = useState(28);
  const [description, setDescription] = useState('');
  const [features, setFeatures] = useState('Full Gym Access, Free Locker, Spa Pass');

  const handleAddPlan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;
    const newPlan: MembershipPlan = {
      id: `plan-${Date.now()}`,
      name,
      price: Number(price),
      cycleDays: Number(cycleDays),
      description,
      features: features.split(',').map(f => f.trim()),
      isActive: true,
      memberCount: 0,
      color: '#15803D'
    };
    setPlansList([newPlan, ...plansList]);
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-slate-900">
            Membership Plans & Subscriptions
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Configurable cycle durations, pricing, privileges, and automated renewal triggers
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-1.5 rounded-xl bg-[#15803D] px-4 py-2 text-xs font-bold text-white hover:bg-[#166534] shadow-xs"
        >
          <Plus className="h-4 w-4" />
          <span>Add Plan</span>
        </button>
      </div>

      {/* Plans Grid matching fitdesk 2.png */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {plansList.map(plan => (
          <div
            key={plan.id}
            className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-xs hover:border-emerald-300 hover:shadow-md transition-all"
          >
            <div>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-xs"
                    style={{ backgroundColor: plan.color || '#15803D' }}
                  >
                    <Crown className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-slate-900">{plan.name}</h3>
                    <p className="text-xs text-slate-500 font-semibold">
                      {plan.cycleDays} Days Cycle • {plan.memberCount} active members
                    </p>
                  </div>
                </div>

                <span className="text-xl font-black text-slate-900">
                  ₦{plan.price.toLocaleString()}
                </span>
              </div>

              <p className="mt-4 text-xs font-medium text-slate-600 leading-relaxed">
                {plan.description}
              </p>

              {/* Feature Checklist */}
              <div className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                {plan.features.map((feat, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-slate-700">
                    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-100 text-[#15803D]">
                      <Check className="h-2.5 w-2.5" />
                    </span>
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
              <span className="flex items-center gap-1.5 text-xs font-bold text-[#15803D]">
                <span className="h-2 w-2 rounded-full bg-[#8CE024]" /> Active in Reception Kiosk
              </span>
              <button className="rounded-lg border border-slate-200 px-3 py-1 text-xs font-bold text-slate-600 hover:bg-slate-50">
                Edit Plan
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add Plan Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <h3 className="text-base font-bold text-slate-900">Add New Membership Plan</h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleAddPlan} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Plan Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Elite Executive Pass"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 p-2 text-xs font-semibold text-slate-800"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Price (₦)</label>
                  <input
                    type="number"
                    value={price}
                    onChange={e => setPrice(Number(e.target.value))}
                    className="w-full rounded-xl border border-slate-300 p-2 text-xs font-semibold text-slate-800"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Duration (Days)</label>
                  <input
                    type="number"
                    value={cycleDays}
                    onChange={e => setCycleDays(Number(e.target.value))}
                    className="w-full rounded-xl border border-slate-300 p-2 text-xs font-semibold text-slate-800"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Description</label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  placeholder="Summary of plan coverage..."
                  className="w-full rounded-xl border border-slate-300 p-2 text-xs font-semibold text-slate-800"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Features (comma separated)
                </label>
                <input
                  type="text"
                  value={features}
                  onChange={e => setFeatures(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 p-2 text-xs font-semibold text-slate-800"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="rounded-xl px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-[#15803D] px-5 py-2 text-xs font-bold text-white hover:bg-[#166534]"
                >
                  Create Plan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
