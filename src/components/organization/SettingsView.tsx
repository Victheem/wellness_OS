import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { ALL_PLATFORM_PAGES, ROLE_DEFAULT_PAGES } from '../../data/seedData';
import { Role, NotificationItem } from '../../types';
import {
  Building2,
  Users,
  ShieldCheck,
  RefreshCw,
  CheckCircle2,
  Lock,
  UserPlus,
  Megaphone,
  Check,
  X,
  Send
} from 'lucide-react';

const ROLE_OPTIONS: { value: Role; label: string }[] = [
  { value: 'super_admin', label: 'Super Admin' },
  { value: 'org_admin', label: 'Organization Admin' },
  { value: 'gym_admin', label: 'Gym / Department Admin' },
  { value: 'receptionist', label: 'Receptionist' },
  { value: 'trainer', label: 'Coach / Personal Trainer' },
  { value: 'member', label: 'Member / Client Portal' },
  { value: 'dept_lead', label: 'Department Lead' },
  { value: 'dept_staff', label: 'Department Staff' },
  { value: 'finance_reviewer', label: 'Finance Reviewer' },
  { value: 'procurement_reviewer', label: 'Procurement Reviewer' },
  { value: 'facilities_reviewer', label: 'Facilities Reviewer' }
];

export const SettingsView: React.FC = () => {
  const {
    currentUser,
    users,
    updateUserRoleAndPages,
    createStaffUser,
    publishOfficialCircular,
    notifications,
    resetDemoData,
    auditLogs
  } = useApp();

  const [activeTab, setActiveTab] = useState<'roles' | 'circulars' | 'general' | 'security' | 'audit'>(
    currentUser.role === 'super_admin' ? 'roles' : 'general'
  );
  const [resetSuccess, setResetSuccess] = useState(false);

  // RBAC Editor State
  const [selectedUserId, setSelectedUserId] = useState<string>(users[1]?.id || users[0]?.id || '');
  const selectedUser = users.find(u => u.id === selectedUserId) || users[0];

  const [draftRole, setDraftRole] = useState<Role>(selectedUser?.role || 'trainer');
  const [draftPages, setDraftPages] = useState<string[]>(
    selectedUser?.assignedPages || ROLE_DEFAULT_PAGES[selectedUser?.role || 'trainer'] || []
  );
  const [rbacFeedback, setRbacFeedback] = useState<string | null>(null);

  // Add New Staff Form
  const [showAddStaff, setShowAddStaff] = useState(false);
  const [newStaffName, setNewStaffName] = useState('');
  const [newStaffEmail, setNewStaffEmail] = useState('');
  const [newStaffRole, setNewStaffRole] = useState<Role>('trainer');
  const [newStaffDept, setNewStaffDept] = useState('Fitness & Wellness');

  // Official Circular Publisher State
  const [circularTitle, setCircularTitle] = useState('');
  const [circularMessage, setCircularMessage] = useState('');
  const [circularType, setCircularType] = useState<NotificationItem['type']>('info');
  const [circularSentMsg, setCircularSentMsg] = useState<string | null>(null);

  useEffect(() => {
    if (selectedUser) {
      setDraftRole(selectedUser.role);
      setDraftPages(selectedUser.assignedPages || ROLE_DEFAULT_PAGES[selectedUser.role] || []);
    }
  }, [selectedUserId, selectedUser?.id]);

  const handleTogglePage = (pageId: string) => {
    setDraftPages(prev =>
      prev.includes(pageId) ? prev.filter(p => p !== pageId) : [...prev, pageId]
    );
  };

  const handleRolePresetSelect = (newRole: Role) => {
    setDraftRole(newRole);
    setDraftPages(ROLE_DEFAULT_PAGES[newRole] || []);
  };

  const handleSavePermissions = () => {
    if (!selectedUser) return;
    updateUserRoleAndPages(selectedUser.id, draftRole, draftPages);
    setRbacFeedback(
      `Saved role (${draftRole.replace('_', ' ')}) and ${draftPages.length} assigned pages for ${selectedUser.name}.`
    );
    setTimeout(() => setRbacFeedback(null), 5000);
  };

  const handleCreateStaff = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStaffName.trim() || !newStaffEmail.trim()) return;
    const created = createStaffUser({
      name: newStaffName.trim(),
      email: newStaffEmail.trim(),
      role: newStaffRole,
      departmentName: newStaffDept,
      assignedPages: ROLE_DEFAULT_PAGES[newStaffRole]
    });
    setSelectedUserId(created.id);
    setNewStaffName('');
    setNewStaffEmail('');
    setShowAddStaff(false);
    setRbacFeedback(
      `Created ${created.name} (${created.staffCode}, PIN: ${created.pin}). You can customize their assigned pages below.`
    );
    setTimeout(() => setRbacFeedback(null), 6000);
  };

  const handlePublishCircular = (e: React.FormEvent) => {
    e.preventDefault();
    if (!circularTitle.trim() || !circularMessage.trim()) return;
    publishOfficialCircular(circularTitle.trim(), circularMessage.trim(), circularType);
    setCircularSentMsg(`Official Circular "${circularTitle.trim()}" broadcast to all Client & Staff portals.`);
    setCircularTitle('');
    setCircularMessage('');
    setTimeout(() => setCircularSentMsg(null), 5000);
  };

  const handleReset = () => {
    if (window.confirm('Reset all members, requests, expenses, roles, and attendance back to default seed data?')) {
      resetDemoData();
      setResetSuccess(true);
      setTimeout(() => setResetSuccess(false), 3000);
    }
  };

  const circularList = notifications.filter(n => n.category === 'official_circular');
  const pageCategories: ('Core' | 'Fitness & Clients' | 'Operations & Finance' | 'Admin')[] = [
    'Core',
    'Fitness & Clients',
    'Operations & Finance',
    'Admin'
  ];

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">
            Platform Settings, Role Assignment & Governance
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Assign user roles, grant or revoke page access dynamically, broadcast official circulars, and review audit logs
          </p>
        </div>

        <button
          onClick={handleReset}
          className="flex items-center gap-1.5 rounded-xl border border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 px-3.5 py-2 text-xs font-bold text-rose-700 dark:text-rose-300 hover:bg-rose-100 dark:hover:bg-rose-900/50 transition-all shadow-xs cursor-pointer"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          <span>Reset Demo Data</span>
        </button>
      </div>

      {resetSuccess && (
        <div className="rounded-2xl bg-emerald-100 dark:bg-emerald-950 p-3 text-center text-xs font-bold text-emerald-800 dark:text-emerald-200">
          Demo data reset successfully to clean initial state.
        </div>
      )}

      {/* Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
        <button
          onClick={() => setActiveTab('roles')}
          className={`rounded-xl px-4 py-2 text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'roles'
              ? 'bg-[#15803D] text-white shadow-xs'
              : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <Users className="h-3.5 w-3.5" />
          <span>Role & Page Access Control (RBAC)</span>
        </button>

        <button
          onClick={() => setActiveTab('circulars')}
          className={`rounded-xl px-4 py-2 text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'circulars'
              ? 'bg-[#15803D] text-white shadow-xs'
              : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <Megaphone className="h-3.5 w-3.5" />
          <span>Official Circulars ({circularList.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('general')}
          className={`rounded-xl px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'general'
              ? 'bg-[#15803D] text-white shadow-xs'
              : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          Organization & Locations
        </button>

        <button
          onClick={() => setActiveTab('security')}
          className={`rounded-xl px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'security'
              ? 'bg-[#15803D] text-white shadow-xs'
              : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          Clinical Boundary & Policies
        </button>

        <button
          onClick={() => setActiveTab('audit')}
          className={`rounded-xl px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'audit'
              ? 'bg-[#15803D] text-white shadow-xs'
              : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          Immutable Audit Log ({auditLogs.length})
        </button>
      </div>

      {/* Tab: Role & Page Access Control (Super Admin Assignment) */}
      {activeTab === 'roles' && (
        <div className="space-y-5">
          {rbacFeedback && (
            <div className="rounded-2xl border border-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 p-3.5 text-xs font-bold text-emerald-900 dark:text-emerald-200 flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-[#086938] dark:text-[#82C326] shrink-0" />
              <span>{rbacFeedback}</span>
            </div>
          )}

          {/* Top Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-emerald-200 dark:border-emerald-800/60 bg-emerald-50/60 dark:bg-emerald-950/20 p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-[#086938] p-2.5 text-[#82C326]">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-black text-slate-900 dark:text-white">
                  Super Admin Role & Page Access Matrix
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Select any user below to assign their role and check/uncheck which pages they can access and control.
                </p>
              </div>
            </div>

            <button
              onClick={() => setShowAddStaff(s => !s)}
              className="flex items-center gap-1.5 rounded-xl bg-[#086938] hover:bg-[#064e29] px-4 py-2 text-xs font-extrabold text-white shadow-xs cursor-pointer shrink-0"
            >
              <UserPlus className="h-4 w-4 text-[#82C326]" />
              <span>{showAddStaff ? 'Close Form' : '+ Add Staff / User'}</span>
            </button>
          </div>

          {/* Add Staff Inline Card */}
          {showAddStaff && (
            <form
              onSubmit={handleCreateStaff}
              className="rounded-3xl border border-emerald-300 dark:border-emerald-700 bg-white dark:bg-slate-900 p-5 shadow-md space-y-4"
            >
              <h4 className="text-sm font-black text-slate-900 dark:text-white">
                Provision New Staff Account (Auto-generates Staff QR & 4-Digit PIN)
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={newStaffName}
                    onChange={e => setNewStaffName(e.target.value)}
                    placeholder="e.g. Samuel Okafor"
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 font-semibold text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={newStaffEmail}
                    onChange={e => setNewStaffEmail(e.target.value)}
                    placeholder="samuel@takehealth.ng"
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 font-semibold text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Assign Role</label>
                  <select
                    value={newStaffRole}
                    onChange={e => setNewStaffRole(e.target.value as Role)}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 font-semibold text-slate-900 dark:text-white"
                  >
                    {ROLE_OPTIONS.map(r => (
                      <option key={r.value} value={r.value}>{r.label}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Department</label>
                  <input
                    type="text"
                    value={newStaffDept}
                    onChange={e => setNewStaffDept(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 font-semibold text-slate-900 dark:text-white"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddStaff(false)}
                  className="rounded-xl border border-slate-200 dark:border-slate-700 px-4 py-2 text-xs font-bold text-slate-600 dark:text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-[#086938] px-5 py-2 text-xs font-black text-white hover:bg-[#064e29] cursor-pointer"
                >
                  Create & Generate QR/PIN
                </button>
              </div>
            </form>
          )}

          {/* Split User Directory & Page Assignment Controls */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left: Users List */}
            <div className="lg:col-span-5 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-xs space-y-2 max-h-[640px] overflow-y-auto">
              <p className="px-2 py-1 text-[11px] font-black uppercase tracking-wider text-slate-400">
                Platform Users ({users.length})
              </p>
              {users.map(u => {
                const isSelected = selectedUser?.id === u.id;
                const pageCount = (u.assignedPages || ROLE_DEFAULT_PAGES[u.role] || []).length;
                return (
                  <button
                    key={u.id}
                    type="button"
                    onClick={() => setSelectedUserId(u.id)}
                    className={`w-full text-left rounded-2xl border p-3 transition-all flex items-center justify-between gap-3 cursor-pointer ${
                      isSelected
                        ? 'border-[#086938] dark:border-[#82C326] bg-emerald-50/70 dark:bg-emerald-950/40 ring-2 ring-[#82C326]/30'
                        : 'border-slate-100 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-slate-50/50 dark:bg-slate-800/40'
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <p className="text-xs font-extrabold text-slate-900 dark:text-white truncate">
                          {u.name}
                        </p>
                        {u.staffCode && (
                          <span className="rounded bg-slate-200 dark:bg-slate-700 px-1.5 py-0.2 text-[9px] font-mono font-bold text-slate-700 dark:text-slate-200">
                            {u.staffCode}
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">{u.email}</p>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="inline-block rounded-full bg-emerald-100 dark:bg-emerald-950 px-2 py-0.5 text-[10px] font-black uppercase text-[#086938] dark:text-[#82C326]">
                        {u.role.replace('_', ' ')}
                      </span>
                      <p className="text-[10px] font-semibold text-slate-400 mt-0.5">
                        {u.role === 'super_admin' ? 'All Pages' : `${pageCount} pages`}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right: Role Selector & Page Checkboxes */}
            {selectedUser && (
              <div className="lg:col-span-7 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xs space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
                  <div>
                    <h4 className="text-base font-black text-slate-900 dark:text-white">
                      {selectedUser.name}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {selectedUser.email} {selectedUser.pin ? `• Clock PIN: ${selectedUser.pin}` : ''}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setDraftPages(ROLE_DEFAULT_PAGES[draftRole] || [])}
                      className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-1.5 text-[11px] font-bold text-slate-700 dark:text-slate-300 hover:border-[#82C326] cursor-pointer"
                    >
                      Load Role Defaults
                    </button>
                    <button
                      type="button"
                      onClick={() => setDraftPages(ALL_PLATFORM_PAGES.map(p => p.id))}
                      className="rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/50 px-3 py-1.5 text-[11px] font-bold text-[#086938] dark:text-[#82C326] cursor-pointer"
                    >
                      Assign All
                    </button>
                    <button
                      type="button"
                      onClick={() => setDraftPages([])}
                      className="rounded-xl border border-rose-200 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 px-3 py-1.5 text-[11px] font-bold text-rose-700 dark:text-rose-300 cursor-pointer"
                    >
                      Unassign All
                    </button>
                  </div>
                </div>

                {/* Role Dropdown */}
                <div>
                  <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">
                    Assigned Role
                  </label>
                  <select
                    value={draftRole}
                    onChange={e => handleRolePresetSelect(e.target.value as Role)}
                    className="w-full rounded-xl border-2 border-emerald-200 dark:border-emerald-800 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-xs sm:text-sm font-bold text-slate-900 dark:text-white focus:border-[#086938] focus:outline-none"
                  >
                    {ROLE_OPTIONS.map(r => (
                      <option key={r.value} value={r.value}>{r.label}</option>
                    ))}
                  </select>
                </div>

                {/* Page Assignment Checkboxes */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                      Assigned Platform Pages ({draftPages.length} / {ALL_PLATFORM_PAGES.length} Active)
                    </p>
                    {draftRole === 'super_admin' && (
                      <span className="text-[11px] font-bold text-amber-600 dark:text-amber-400">
                        Super Admin retains root access to all pages
                      </span>
                    )}
                  </div>

                  {pageCategories.map(cat => {
                    const catPages = ALL_PLATFORM_PAGES.filter(p => p.category === cat);
                    return (
                      <div key={cat} className="space-y-2">
                        <p className="text-[11px] font-black uppercase tracking-wider text-[#086938] dark:text-[#82C326]">
                          {cat}
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {catPages.map(page => {
                            const isAssigned = draftPages.includes(page.id);
                            return (
                              <button
                                key={page.id}
                                type="button"
                                onClick={() => handleTogglePage(page.id)}
                                className={`flex items-start justify-between gap-2 rounded-xl border p-2.5 text-left transition-all cursor-pointer ${
                                  isAssigned
                                    ? 'border-[#086938] dark:border-[#82C326] bg-emerald-50/60 dark:bg-emerald-950/40'
                                    : 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 opacity-75 hover:opacity-100'
                                }`}
                              >
                                <div className="min-w-0">
                                  <p className="text-xs font-extrabold text-slate-900 dark:text-white">
                                    {page.label}
                                  </p>
                                  <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                                    {page.description}
                                  </p>
                                </div>
                                <span
                                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-white ${
                                    isAssigned ? 'bg-[#086938] dark:bg-[#82C326] dark:text-[#086938]' : 'bg-slate-300 dark:bg-slate-700'
                                  }`}
                                >
                                  {isAssigned ? <Check className="h-3.5 w-3.5" /> : <X className="h-3 w-3" />}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="flex justify-end border-t border-slate-100 dark:border-slate-800 pt-4">
                  <button
                    type="button"
                    onClick={handleSavePermissions}
                    className="flex items-center gap-2 rounded-xl bg-[#086938] hover:bg-[#064e29] px-6 py-3 text-xs font-black text-white shadow-md cursor-pointer active:scale-95"
                  >
                    <CheckCircle2 className="h-4 w-4 text-[#82C326]" />
                    <span>Save Role & Page Permissions</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab: Official Circulars */}
      {activeTab === 'circulars' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handlePublishCircular}
            className="lg:col-span-5 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xs space-y-4"
          >
            <div className="flex items-center gap-2.5">
              <div className="rounded-xl bg-amber-100 dark:bg-amber-950/60 p-2.5 text-amber-700 dark:text-amber-400">
                <Megaphone className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-black text-slate-900 dark:text-white">
                  Broadcast Official Circular
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Delivered immediately to all Clients & Staff notification feeds
                </p>
              </div>
            </div>

            {circularSentMsg && (
              <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 p-3 text-xs font-bold text-emerald-800 dark:text-emerald-200">
                {circularSentMsg}
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Circular Subject / Title
              </label>
              <input
                type="text"
                required
                value={circularTitle}
                onChange={e => setCircularTitle(e.target.value)}
                placeholder="e.g. Updated Weekend Turnstile Hours"
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-xs font-semibold text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Circular Priority
              </label>
              <select
                value={circularType}
                onChange={e => setCircularType(e.target.value as NotificationItem['type'])}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-xs font-semibold text-slate-900 dark:text-white"
              >
                <option value="info">Standard Official Notice</option>
                <option value="warning">Important Operational Advisory</option>
                <option value="success">Facility Upgrade / Good News</option>
                <option value="alert">Urgent Policy Directive</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Circular Body Message
              </label>
              <textarea
                rows={4}
                required
                value={circularMessage}
                onChange={e => setCircularMessage(e.target.value)}
                placeholder="Write official circular instructions for members and staff..."
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 text-xs font-semibold text-slate-900 dark:text-white"
              />
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#086938] hover:bg-[#064e29] py-3 text-xs font-black text-white shadow-md cursor-pointer"
            >
              <Send className="h-4 w-4 text-[#82C326]" />
              <span>Publish Official Circular</span>
            </button>
          </form>

          <div className="lg:col-span-7 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xs space-y-4">
            <h3 className="text-base font-black text-slate-900 dark:text-white">
              Published Official Circulars ({circularList.length})
            </h3>
            <div className="space-y-3 max-h-[440px] overflow-y-auto">
              {circularList.map(c => (
                <div
                  key={c.id}
                  className="rounded-2xl border border-amber-200 dark:border-amber-800/50 bg-amber-50/40 dark:bg-amber-950/20 p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-black text-slate-900 dark:text-white">
                      {c.title}
                    </span>
                    <span className="rounded-full bg-amber-100 dark:bg-amber-900/60 px-2 py-0.5 text-[10px] font-black uppercase text-amber-800 dark:text-amber-300">
                      Circular
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                    {c.message}
                  </p>
                  <div className="mt-2 flex items-center justify-between text-[10px] text-slate-400">
                    <span>From: {c.senderName || 'Super Admin Office'}</span>
                    <span>{c.timestamp}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab: General */}
      {activeTab === 'general' && (
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xs space-y-6">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-emerald-100 dark:bg-emerald-950 p-3 text-[#15803D] dark:text-[#82C326]">
              <Building2 className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                TakeHealth Organization Profile
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Move Better. Feel Better. Live Fully.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-4 bg-slate-50 dark:bg-slate-800/60">
              <span className="font-bold text-slate-400 uppercase text-[10px]">Headquarters Location</span>
              <p className="font-extrabold text-slate-900 dark:text-white text-sm mt-1">TakeHealth Wellness Center, Lekki</p>
              <p className="text-slate-500 dark:text-slate-400 mt-0.5">Plot 14 Admiralty Way, Lekki Phase 1, Lagos, Nigeria</p>
            </div>

            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-4 bg-slate-50 dark:bg-slate-800/60">
              <span className="font-bold text-slate-400 uppercase text-[10px]">Operating Hours</span>
              <p className="font-extrabold text-slate-900 dark:text-white text-sm mt-1">Monday – Saturday: 6:00 AM – 10:00 PM</p>
              <p className="text-slate-500 dark:text-slate-400 mt-0.5">Sunday: 8:00 AM – 8:00 PM</p>
            </div>
          </div>
        </div>
      )}

      {/* Tab: Security / Clinical Boundary */}
      {activeTab === 'security' && (
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xs space-y-4">
          <div className="flex items-center gap-2 text-emerald-800 dark:text-[#82C326]">
            <Lock className="h-5 w-5 text-[#15803D] dark:text-[#82C326]" />
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
              Health / Clinical Data Boundary Policy (HIPAA / NDPR)
            </h3>
          </div>
          <div className="rounded-2xl border border-amber-200 dark:border-amber-800/50 bg-amber-50/50 dark:bg-amber-950/20 p-4 text-xs text-amber-900 dark:text-amber-200 leading-relaxed">
            <p className="font-bold mb-1">Strict Architectural Boundary Enforcement:</p>
            Detailed clinical diagnosis records, private dental treatment notes, and invasive medical charts are strictly isolated from the general operational database. The Dental Clinic department manages equipment calibration (autoclaves, chairs), safety consumables (PPE, indicator strips), and administrative scheduling only.
          </div>
        </div>
      )}

      {/* Tab: Audit Log */}
      {activeTab === 'audit' && (
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-x-auto shadow-xs">
          <div className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 px-6 py-4">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
              System Audit Event Stream (Append-Only)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Every check-in, role assignment, status change, and approval is immutably timestamped
            </p>
          </div>
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 text-[10px] font-bold uppercase tracking-wider text-slate-400">
              <tr>
                <th className="py-3 pl-6 pr-3">Timestamp</th>
                <th className="px-3 py-3">Actor & Role</th>
                <th className="px-3 py-3">Domain</th>
                <th className="px-3 py-3">Action</th>
                <th className="py-3 pl-3 pr-6">Details / Comments</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-medium text-slate-700 dark:text-slate-300">
              {auditLogs.map(a => (
                <tr key={a.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                  <td className="py-3 pl-6 pr-3 font-mono text-[11px] text-slate-400">
                    {a.timestamp}
                  </td>
                  <td className="px-3 py-3">
                    <span className="font-bold text-slate-900 dark:text-white">{a.actor}</span>
                    <span className="text-[10px] text-slate-400 ml-1.5 capitalize">({a.role.replace('_', ' ')})</span>
                  </td>
                  <td className="px-3 py-3">
                    <span className="rounded bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-[10px] font-bold text-slate-700 dark:text-slate-300">
                      {a.recordType}
                    </span>
                  </td>
                  <td className="px-3 py-3 font-bold text-[#15803D] dark:text-[#82C326]">{a.action}</td>
                  <td className="py-3 pl-3 pr-6 text-slate-500 dark:text-slate-400">{a.comment}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
