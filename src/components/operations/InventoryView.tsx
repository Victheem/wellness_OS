import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Package,
  Plus,
  ArrowDownRight,
  ArrowUpRight,
  AlertTriangle,
  History,
  Layers,
  MapPin,
  User,
  X
} from 'lucide-react';
import { InventoryMovement } from '../../types';

export const InventoryView: React.FC = () => {
  const { inventory, movements, recordInventoryMovement } = useApp();

  const [activeTab, setActiveTab] = useState<'items' | 'movements'>('items');
  const [showMovementModal, setShowMovementModal] = useState(false);

  // Movement Form
  const [selectedItemId, setSelectedItemId] = useState(inventory[0]?.id || '');
  const [movType, setMovType] = useState<InventoryMovement['type']>('Usage');
  const [quantity, setQuantity] = useState(2);
  const [reason, setReason] = useState('');

  const handleRecordMovement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedItemId || quantity <= 0) return;

    // If usage or wastage, change is negative
    const delta = movType === 'Usage' || movType === 'Wastage' ? -quantity : quantity;
    recordInventoryMovement(selectedItemId, movType, delta, reason || `Operational ${movType.toLowerCase()}`);
    setShowMovementModal(false);
    setReason('');
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-slate-900">
            Inventory & Supply Movement Ledger
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Transaction-driven stock calculation • Auditable usage, receipt, transfer & wastage records
          </p>
        </div>

        <button
          onClick={() => setShowMovementModal(true)}
          className="flex items-center gap-1.5 rounded-xl bg-[#15803D] px-4 py-2 text-xs font-bold text-white hover:bg-[#166534] shadow-xs"
        >
          <Plus className="h-4 w-4" />
          <span>Record Stock Movement</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
        <button
          onClick={() => setActiveTab('items')}
          className={`rounded-xl px-4 py-2 text-xs font-bold transition-all ${
            activeTab === 'items'
              ? 'bg-[#15803D] text-white shadow-xs'
              : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
          }`}
        >
          Stock Items Catalog ({inventory.length})
        </button>
        <button
          onClick={() => setActiveTab('movements')}
          className={`rounded-xl px-4 py-2 text-xs font-bold transition-all ${
            activeTab === 'movements'
              ? 'bg-[#15803D] text-white shadow-xs'
              : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
          }`}
        >
          Movement History Ledger ({movements.length})
        </button>
      </div>

      {/* Tab: Items */}
      {activeTab === 'items' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {inventory.map(item => {
            const isLow = item.quantity <= item.minLevel;
            return (
              <div
                key={item.id}
                className={`flex flex-col justify-between rounded-3xl border bg-white p-5 shadow-xs transition-all ${
                  isLow ? 'border-amber-300 ring-2 ring-amber-300/40' : 'border-slate-200 hover:border-emerald-300'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="font-mono text-[10px] font-bold text-slate-400">
                        {item.sku}
                      </span>
                      <h4 className="text-sm font-extrabold text-slate-900 mt-0.5">{item.name}</h4>
                      <p className="text-[11px] text-slate-500 font-semibold">{item.departmentName}</p>
                    </div>
                    {isLow && (
                      <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800 flex items-center gap-1">
                        <AlertTriangle className="h-3 w-3" /> Low Stock
                      </span>
                    )}
                  </div>

                  {/* Big Quantity */}
                  <div className="my-4 rounded-2xl bg-slate-50 p-4 text-center">
                    <span className="text-3xl font-black text-slate-900">{item.quantity}</span>
                    <span className="text-xs font-bold text-slate-500 ml-1.5">{item.unit}</span>
                    <div className="mt-2 flex justify-center gap-4 text-[10px] font-semibold text-slate-400">
                      <span>Min: {item.minLevel}</span>
                      <span>•</span>
                      <span>Reorder: {item.reorderLevel}</span>
                    </div>
                  </div>

                  <div className="space-y-1 text-xs text-slate-600">
                    <p className="flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-slate-400" />
                      <span>{item.location}</span>
                    </p>
                    <p className="flex items-center gap-1.5">
                      <User className="h-3.5 w-3.5 text-slate-400" />
                      <span>Custodian: <strong>{item.custodian}</strong></span>
                    </p>
                  </div>
                </div>

                <div className="mt-4 border-t border-slate-100 pt-3 flex justify-between items-center">
                  <span className="text-[10px] text-slate-400">Updated: {item.lastUpdated}</span>
                  <button
                    onClick={() => {
                      setSelectedItemId(item.id);
                      setShowMovementModal(true);
                    }}
                    className="text-xs font-bold text-[#15803D] hover:underline"
                  >
                    + Log Movement
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Tab: Movements */}
      {activeTab === 'movements' && (
        <div className="rounded-3xl border border-slate-200 bg-white overflow-hidden shadow-xs">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200 bg-slate-50 text-[10px] font-bold uppercase tracking-wider text-slate-400">
              <tr>
                <th className="py-3 pl-6 pr-3">Timestamp</th>
                <th className="px-3 py-3">Item / SKU</th>
                <th className="px-3 py-3">Movement Type</th>
                <th className="px-3 py-3">Change</th>
                <th className="px-3 py-3">New Balance</th>
                <th className="px-3 py-3">Reason / Context</th>
                <th className="py-3 pl-3 pr-6 text-right">Actor</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
              {movements.map(m => (
                <tr key={m.id} className="hover:bg-slate-50">
                  <td className="py-3 pl-6 pr-3 font-mono text-[11px] text-slate-400">
                    {m.timestamp}
                  </td>
                  <td className="px-3 py-3 font-bold text-slate-900">{m.itemName}</td>
                  <td className="px-3 py-3">
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        m.type === 'Receipt'
                          ? 'bg-emerald-100 text-emerald-800'
                          : m.type === 'Wastage'
                          ? 'bg-rose-100 text-rose-800'
                          : 'bg-blue-100 text-blue-800'
                      }`}
                    >
                      {m.type}
                    </span>
                  </td>
                  <td className="px-3 py-3 font-black text-slate-800">
                    {m.quantityChange > 0 ? `+${m.quantityChange}` : m.quantityChange}
                  </td>
                  <td className="px-3 py-3 font-bold text-[#15803D]">{m.newQuantity}</td>
                  <td className="px-3 py-3 text-slate-500">{m.reason}</td>
                  <td className="py-3 pl-3 pr-6 text-right font-semibold text-slate-800">
                    {m.performedBy}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Log Movement Modal */}
      {showMovementModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <h3 className="text-base font-bold text-slate-900">Record Stock Movement</h3>
              <button onClick={() => setShowMovementModal(false)} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100">
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleRecordMovement} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Stock Item</label>
                <select
                  value={selectedItemId}
                  onChange={e => setSelectedItemId(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 p-2 text-xs font-semibold text-slate-800"
                >
                  {inventory.map(i => (
                    <option key={i.id} value={i.id}>
                      {i.name} ({i.quantity} {i.unit} in stock)
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Action Type</label>
                  <select
                    value={movType}
                    onChange={e => setMovType(e.target.value as any)}
                    className="w-full rounded-xl border border-slate-300 p-2 text-xs font-semibold text-slate-800"
                  >
                    <option value="Usage">Usage (Dispense)</option>
                    <option value="Receipt">Receipt (Restock)</option>
                    <option value="Transfer">Transfer</option>
                    <option value="Wastage">Wastage / Damaged</option>
                    <option value="Correction">Audit Correction</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Quantity</label>
                  <input
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={e => setQuantity(Number(e.target.value))}
                    className="w-full rounded-xl border border-slate-300 p-2 text-xs font-semibold text-slate-800"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Reason / Notes</label>
                <textarea
                  rows={2}
                  value={reason}
                  onChange={e => setReason(e.target.value)}
                  placeholder="e.g. Dispensed to gym cardio floor dispensers..."
                  className="w-full rounded-xl border border-slate-300 p-2 text-xs font-semibold text-slate-800"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setShowMovementModal(false)}
                  className="rounded-xl px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-[#15803D] px-5 py-2 text-xs font-bold text-white hover:bg-[#166534]"
                >
                  Commit Movement
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
