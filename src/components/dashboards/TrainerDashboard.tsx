import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Member } from '../../types';
import {
  ChevronRight,
  UserPlus,
  FileUp,
  QrCode,
  CheckCircle2,
  X,
  KeyRound,
  Paperclip,
  Send
} from 'lucide-react';

export const TrainerDashboard: React.FC = () => {
  const {
    currentUser,
    members,
    plans,
    reports,
    registerMember,
    submitDepartmentReport,
    setSelectedMemberId,
    setActiveView,
    setIsStaffQrModalOpen,
    switchRole
  } = useApp();

  const trainerClients = members.filter(
    m =>
      m.trainerName?.toLowerCase().includes(currentUser.name.split(' ')[0].toLowerCase()) ||
      m.trainerId === currentUser.id ||
      m.trainerId?.includes('trainer')
  );

  // Add Client Modal State (auto-creates Client Portal + QR + PIN)
  const [showAddClientModal, setShowAddClientModal] = useState(false);
  const [newClientForm, setNewClientForm] = useState({
    fullName: '',
    email: '',
    phone: '+234 803 000 0000',
    gender: 'Male' as 'Male' | 'Female' | 'Other',
    planId: plans[1]?.id || plans[0]?.id || 'plan-standard',
    fitnessGoal: 'Lean Muscle & Core Conditioning',
    height: '5ft 11in',
    currentWeight: 78,
    targetWeight: 72,
    bodyFat: 18.2,
    muscleMass: 36.8,
    bmi: 23.8,
    restingHeartRate: 64,
    pin: String(Math.floor(1000 + Math.random() * 8999))
  });
  const [createdClient, setCreatedClient] = useState<Member | null>(null);

  // Upload Report to Super Admin Modal State
  const [showUploadReportModal, setShowUploadReportModal] = useState(false);
  const [reportForm, setReportForm] = useState({
    reportType: 'Weekly' as 'Daily' | 'Weekly' | 'Monthly',
    period: 'Week 20, May 2025',
    highlights: '',
    challenges: '',
    attendanceOrUsageSummary: '94% scheduled PT client completion across 24 active slots',
    attachmentName: '',
    attachmentSize: ''
  });
  const [reportSuccessMsg, setReportSuccessMsg] = useState<string | null>(null);

  // Quick Session Logger State
  const [sessionClientId, setSessionClientId] = useState<string>(trainerClients[0]?.id || members[0]?.id || '');
  const [sessionSplit, setSessionSplit] = useState('Lower Body Power & Core');
  const [sessionNotes, setSessionNotes] = useState('');
  const [sessionSavedMsg, setSessionSavedMsg] = useState<string | null>(null);

  const scheduleToday = [
    { time: '08:00 AM', name: 'Victor Dan', workout: 'Upper Body Strength', status: 'Completed', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=128&q=80' },
    { time: '09:30 AM', name: 'Sarah John', workout: 'Weight Loss & Cardio Circuit', status: 'Completed', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=128&q=80' },
    { time: '11:00 AM', name: 'Michael Okafor', workout: 'Hypertrophy & Mobility', status: 'Upcoming', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=128&q=80' },
    { time: '02:00 PM', name: 'Esther Bassey', workout: 'Core & Glute Activation', status: 'Upcoming', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=128&q=80' },
    { time: '04:30 PM', name: 'Jane Eze', workout: 'Functional Resistance Split', status: 'Upcoming', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=128&q=80' },
    { time: '06:00 PM', name: 'David Mark', workout: 'Mobility & Rehab Recovery', status: 'Upcoming', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=128&q=80' }
  ];

  const handleCreateClient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newClientForm.fullName.trim() || !newClientForm.email.trim()) return;
    const member = registerMember({
      ...newClientForm,
      trainerId: currentUser.id,
      trainerName: currentUser.name
    });
    setCreatedClient(member);
    setNewClientForm(prev => ({
      ...prev,
      fullName: '',
      email: '',
      pin: String(Math.floor(1000 + Math.random() * 8999))
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const sizeKb = Math.max(1, Math.round(file.size / 1024));
    setReportForm(prev => ({
      ...prev,
      attachmentName: file.name,
      attachmentSize: sizeKb > 1024 ? `${(sizeKb / 1024).toFixed(1)} MB` : `${sizeKb} KB`
    }));
  };

  const handleUploadReport = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportForm.highlights.trim()) return;
    submitDepartmentReport({
      departmentId: currentUser.departmentId || 'dept-fitness',
      departmentName: currentUser.departmentName || 'Fitness & Coaching',
      reportType: reportForm.reportType,
      period: reportForm.period,
      submittedBy: currentUser.name,
      highlights: reportForm.highlights,
      challenges: reportForm.challenges || 'None reported',
      attendanceOrUsageSummary: reportForm.attendanceOrUsageSummary,
      metrics: [
        { label: 'Active PT Clients', value: String(trainerClients.length) },
        { label: 'Sessions Completed', value: '38' },
        { label: 'Avg Attendance', value: '89%' }
      ],
      attachmentName: reportForm.attachmentName || 'coach-progress-report.pdf',
      attachmentSize: reportForm.attachmentSize || '248 KB',
      recipientRole: 'super_admin'
    });
    setShowUploadReportModal(false);
    setReportForm(prev => ({ ...prev, highlights: '', challenges: '', attachmentName: '', attachmentSize: '' }));
    setReportSuccessMsg('Report uploaded and dispatched directly to the Super Admin Dashboard.');
    setTimeout(() => setReportSuccessMsg(null), 5000);
  };

  const handleSaveSession = () => {
    const c = members.find(m => m.id === sessionClientId);
    setSessionSavedMsg(`Saved "${sessionSplit}" workout record for ${c?.fullName || 'Client'}.`);
    setSessionNotes('');
    setTimeout(() => setSessionSavedMsg(null), 4000);
  };

  const myUploadedReports = reports.filter(
    r => r.submittedBy === currentUser.name || r.recipientRole === 'super_admin'
  );

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">
            Good Morning, {currentUser.name.split(' ')[0]} 👋
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Coach & Personal Trainer Hub • Add Clients (Auto-Provisions Client Portal & QR PIN), Log Workouts, & Send Reports to Super Admin
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setIsStaffQrModalOpen(true)}
            className="flex items-center gap-1.5 rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/60 px-3.5 py-2 text-xs font-bold text-[#086938] dark:text-[#82C326] hover:bg-emerald-100 transition-all cursor-pointer"
          >
            <QrCode className="h-4 w-4" />
            <span>My Staff QR & Clock ({currentUser.isCurrentlyClockedIn ? 'On Shift' : 'Clock In'})</span>
          </button>

          <button
            onClick={() => setShowUploadReportModal(true)}
            className="flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2 text-xs font-bold text-slate-700 dark:text-slate-200 hover:border-[#82C326] transition-all cursor-pointer"
          >
            <FileUp className="h-4 w-4 text-[#086938] dark:text-[#82C326]" />
            <span>Upload Report to Super Admin</span>
          </button>

          <button
            onClick={() => {
              setCreatedClient(null);
              setShowAddClientModal(true);
            }}
            className="flex items-center gap-1.5 rounded-xl bg-[#086938] hover:bg-[#064e29] px-4 py-2 text-xs font-black text-white shadow-sm transition-all cursor-pointer"
          >
            <UserPlus className="h-4 w-4 text-[#82C326]" />
            <span>+ Add Client & Create Portal</span>
          </button>
        </div>
      </div>

      {reportSuccessMsg && (
        <div className="rounded-2xl border border-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 p-3.5 text-xs font-bold text-emerald-900 dark:text-emerald-200 flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-[#086938] dark:text-[#82C326]" />
          <span>{reportSuccessMsg}</span>
        </div>
      )}

      {/* 4 Trainer KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-xs">
          <span className="text-xs font-bold text-slate-400">Your Assigned Clients</span>
          <p className="text-3xl font-black text-slate-900 dark:text-white mt-1">{trainerClients.length}</p>
          <p className="text-[11px] font-bold text-[#15803D] dark:text-[#82C326] mt-1">All with active Client Portals</p>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-xs">
          <span className="text-xs font-bold text-slate-400">Today's Sessions</span>
          <p className="text-3xl font-black text-indigo-600 dark:text-indigo-400 mt-1">6</p>
          <p className="text-[11px] font-medium text-slate-400 mt-1">2 completed, 4 upcoming</p>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-xs">
          <span className="text-xs font-bold text-slate-400">Reports Sent</span>
          <p className="text-3xl font-black text-slate-900 dark:text-white mt-1">{myUploadedReports.length}</p>
          <p className="text-[11px] font-bold text-blue-600 dark:text-blue-400 mt-1">Synced with Super Admin</p>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-xs">
          <span className="text-xs font-bold text-slate-400">Average Attendance</span>
          <p className="text-3xl font-black text-[#15803D] dark:text-[#82C326] mt-1">87%</p>
          <p className="text-[11px] font-bold text-[#15803D] dark:text-[#82C326] mt-1">Above gym benchmark</p>
        </div>
      </div>

      {/* Today's Schedule + Workout Logging */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
              Today's Personal Training Schedule
            </h3>
            <span className="text-xs font-semibold text-slate-400">Sunday, 18 May 2025</span>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {scheduleToday.map((sess, idx) => (
              <div key={idx} className="flex items-center justify-between py-3">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-bold text-slate-400 w-16">
                    {sess.time}
                  </span>
                  <img
                    src={sess.avatar}
                    alt={sess.name}
                    className="h-9 w-9 rounded-full object-cover ring-1 ring-slate-200 dark:ring-slate-700"
                  />
                  <div>
                    <p className="text-xs font-extrabold text-slate-900 dark:text-white">{sess.name}</p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">{sess.workout}</p>
                  </div>
                </div>

                <span
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                    sess.status === 'Completed'
                      ? 'bg-emerald-100 dark:bg-emerald-950 text-[#15803D] dark:text-[#82C326]'
                      : 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300'
                  }`}
                >
                  {sess.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Workout Logger */}
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xs flex flex-col justify-between">
          <div>
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white">Session Logger</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Record sets, weights, and performance notes directly into client profile
            </p>

            {sessionSavedMsg && (
              <div className="mt-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 p-2.5 text-[11px] font-bold text-emerald-800 dark:text-emerald-200">
                {sessionSavedMsg}
              </div>
            )}

            <div className="mt-4 space-y-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">Client</label>
                <select
                  value={sessionClientId}
                  onChange={e => setSessionClientId(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-2 text-xs font-semibold text-slate-900 dark:text-white"
                >
                  {trainerClients.map(c => (
                    <option key={c.id} value={c.id}>{c.fullName} ({c.memberNumber})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">Focus Split</label>
                <input
                  type="text"
                  value={sessionSplit}
                  onChange={e => setSessionSplit(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-2 text-xs font-semibold text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">Notes / PR</label>
                <textarea
                  rows={2}
                  value={sessionNotes}
                  onChange={e => setSessionNotes(e.target.value)}
                  placeholder="e.g. Squat +5kg personal best. Form was crisp."
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-2 text-xs font-semibold text-slate-900 dark:text-white"
                />
              </div>
            </div>
          </div>

          <button
            onClick={handleSaveSession}
            className="mt-4 rounded-xl bg-[#15803D] py-2.5 text-xs font-bold text-white hover:bg-[#166534] cursor-pointer"
          >
            Save Workout Record
          </button>
        </div>
      </div>

      {/* My Assigned Clients Cards */}
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-extrabold text-slate-900 dark:text-white">My Assigned Clients ({trainerClients.length})</h3>
          <button
            onClick={() => {
              setCreatedClient(null);
              setShowAddClientModal(true);
            }}
            className="text-xs font-bold text-[#086938] dark:text-[#82C326] hover:underline cursor-pointer"
          >
            + Enroll New Client
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {trainerClients.map(c => (
            <div
              key={c.id}
              onClick={() => {
                setSelectedMemberId(c.id);
                setActiveView('clients');
              }}
              className="cursor-pointer rounded-2xl border border-slate-200 dark:border-slate-800 p-4 hover:border-emerald-300 dark:hover:border-[#82C326] hover:shadow-md transition-all bg-slate-50/40 dark:bg-slate-800/40"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={c.profilePhoto}
                    alt={c.fullName}
                    className="h-12 w-12 rounded-xl object-cover ring-2 ring-emerald-500/20"
                  />
                  <div className="min-w-0">
                    <h4 className="text-xs font-extrabold text-slate-900 dark:text-white truncate">{c.fullName}</h4>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 font-semibold truncate">{c.fitnessGoal}</p>
                  </div>
                </div>
                {c.pin && (
                  <span className="rounded-lg bg-emerald-100 dark:bg-emerald-950 px-2 py-0.5 text-[10px] font-mono font-black text-[#086938] dark:text-[#82C326]">
                    PIN: {c.pin}
                  </span>
                )}
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2 text-xs bg-white dark:bg-slate-900 rounded-xl p-2.5 border border-slate-100 dark:border-slate-800">
                <div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase">Weight</span>
                  <p className="font-extrabold text-slate-800 dark:text-slate-200">{c.currentWeight} kg</p>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase">Body Fat</span>
                  <p className="font-extrabold text-slate-800 dark:text-slate-200">{c.bodyFat ?? 18.5}%</p>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase">Attend.</span>
                  <p className="font-extrabold text-[#15803D] dark:text-[#82C326]">{c.monthlyAttendanceRate}%</p>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between text-xs font-bold text-[#15803D] dark:text-[#82C326]">
                <span>View Profile & Journey</span>
                <ChevronRight className="h-4 w-4" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Client & Auto-Create Portal Modal */}
      {showAddClientModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 backdrop-blur-xs">
          <div className="w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3 mb-4">
              <div>
                <h3 className="text-base font-black text-slate-900 dark:text-white">
                  Add Client & Provision Account Portal
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Creates client profile, body composition record, personalised QR + PIN, and active Client Portal login
                </p>
              </div>
              <button
                onClick={() => setShowAddClientModal(false)}
                className="rounded-full bg-slate-100 dark:bg-slate-800 p-2 text-slate-500 hover:bg-slate-200 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {createdClient ? (
              <div className="space-y-4">
                <div className="rounded-2xl border border-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 p-5 space-y-3">
                  <div className="flex items-center gap-2 text-[#086938] dark:text-[#82C326] font-black text-sm">
                    <CheckCircle2 className="h-5 w-5" />
                    <span>Client Account Portal & Personalised QR Created!</span>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="rounded-xl bg-white dark:bg-slate-900 p-3 border border-emerald-200 dark:border-emerald-800">
                      <span className="text-[10px] uppercase text-slate-400 font-bold">Client Name & ID</span>
                      <p className="font-black text-slate-900 dark:text-white mt-0.5">{createdClient.fullName}</p>
                      <p className="font-mono text-[#086938] dark:text-[#82C326] font-bold">{createdClient.memberNumber}</p>
                    </div>
                    <div className="rounded-xl bg-white dark:bg-slate-900 p-3 border border-emerald-200 dark:border-emerald-800">
                      <span className="text-[10px] uppercase text-slate-400 font-bold">Portal Email & Clock PIN</span>
                      <p className="font-bold text-slate-800 dark:text-slate-200 mt-0.5 truncate">{createdClient.email}</p>
                      <p className="font-mono text-amber-600 dark:text-amber-400 font-black flex items-center gap-1 mt-0.5">
                        <KeyRound className="h-3.5 w-3.5" /> PIN: {createdClient.pin}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap justify-end gap-2">
                  <button
                    onClick={() => {
                      setShowAddClientModal(false);
                      setSelectedMemberId(createdClient.id);
                      setActiveView('clients');
                    }}
                    className="rounded-xl border border-slate-200 dark:border-slate-700 px-4 py-2 text-xs font-bold text-slate-700 dark:text-slate-300 cursor-pointer"
                  >
                    View Client Profile
                  </button>
                  <button
                    onClick={() => {
                      setShowAddClientModal(false);
                      setSelectedMemberId(createdClient.id);
                      switchRole('member');
                      setActiveView('client-portal');
                    }}
                    className="rounded-xl bg-[#086938] px-4 py-2 text-xs font-black text-white cursor-pointer"
                  >
                    Open Created Client Portal →
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleCreateClient} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Full Name</label>
                    <input
                      type="text"
                      required
                      value={newClientForm.fullName}
                      onChange={e => setNewClientForm({ ...newClientForm, fullName: e.target.value })}
                      placeholder="e.g. Chinedu Okonkwo"
                      className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 font-semibold text-slate-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Email Address (Client Login)</label>
                    <input
                      type="email"
                      required
                      value={newClientForm.email}
                      onChange={e => setNewClientForm({ ...newClientForm, email: e.target.value })}
                      placeholder="chinedu@client.takehealth.ng"
                      className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 font-semibold text-slate-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Phone</label>
                    <input
                      type="text"
                      value={newClientForm.phone}
                      onChange={e => setNewClientForm({ ...newClientForm, phone: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 font-semibold text-slate-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Membership Plan</label>
                    <select
                      value={newClientForm.planId}
                      onChange={e => setNewClientForm({ ...newClientForm, planId: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 font-semibold text-slate-900 dark:text-white"
                    >
                      {plans.map(p => (
                        <option key={p.id} value={p.id}>{p.name} (₦{p.price.toLocaleString()})</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Journey & Fitness Goal</label>
                  <input
                    type="text"
                    value={newClientForm.fitnessGoal}
                    onChange={e => setNewClientForm({ ...newClientForm, fitnessGoal: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 font-semibold text-slate-900 dark:text-white"
                  />
                </div>

                {/* Body Composition Inputs */}
                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/50 p-3.5 space-y-3">
                  <p className="text-[11px] font-black uppercase tracking-wider text-[#086938] dark:text-[#82C326]">
                    Initial Body Composition & QR Clock PIN
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 mb-1">Height</label>
                      <input
                        type="text"
                        value={newClientForm.height}
                        onChange={e => setNewClientForm({ ...newClientForm, height: e.target.value })}
                        className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1.5 font-bold"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 mb-1">Current Wt (kg)</label>
                      <input
                        type="number"
                        step="0.1"
                        value={newClientForm.currentWeight}
                        onChange={e => setNewClientForm({ ...newClientForm, currentWeight: Number(e.target.value) })}
                        className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1.5 font-bold"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 mb-1">Target Wt (kg)</label>
                      <input
                        type="number"
                        step="0.1"
                        value={newClientForm.targetWeight}
                        onChange={e => setNewClientForm({ ...newClientForm, targetWeight: Number(e.target.value) })}
                        className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1.5 font-bold"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 mb-1">Body Fat (%)</label>
                      <input
                        type="number"
                        step="0.1"
                        value={newClientForm.bodyFat}
                        onChange={e => setNewClientForm({ ...newClientForm, bodyFat: Number(e.target.value) })}
                        className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1.5 font-bold"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 mb-1">Muscle Mass (kg)</label>
                      <input
                        type="number"
                        step="0.1"
                        value={newClientForm.muscleMass}
                        onChange={e => setNewClientForm({ ...newClientForm, muscleMass: Number(e.target.value) })}
                        className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1.5 font-bold"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 mb-1">BMI</label>
                      <input
                        type="number"
                        step="0.1"
                        value={newClientForm.bmi}
                        onChange={e => setNewClientForm({ ...newClientForm, bmi: Number(e.target.value) })}
                        className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1.5 font-bold"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 mb-1">Resting HR (bpm)</label>
                      <input
                        type="number"
                        value={newClientForm.restingHeartRate}
                        onChange={e => setNewClientForm({ ...newClientForm, restingHeartRate: Number(e.target.value) })}
                        className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1.5 font-bold"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-emerald-700 dark:text-[#82C326] mb-1">4-Digit Clock PIN</label>
                      <input
                        type="text"
                        maxLength={4}
                        required
                        value={newClientForm.pin}
                        onChange={e => setNewClientForm({ ...newClientForm, pin: e.target.value.replace(/\D/g, '') })}
                        className="w-full rounded-lg border-2 border-emerald-300 dark:border-emerald-700 bg-white dark:bg-slate-900 px-2.5 py-1.5 font-mono font-black text-[#086938] dark:text-[#82C326]"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowAddClientModal(false)}
                    className="rounded-xl border border-slate-200 dark:border-slate-700 px-4 py-2 font-bold text-slate-600 dark:text-slate-300"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-xl bg-[#086938] hover:bg-[#064e29] px-5 py-2 font-black text-white cursor-pointer"
                  >
                    Create Client Portal & QR Pass
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Upload Report to Super Admin Modal */}
      {showUploadReportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 backdrop-blur-xs">
          <div className="w-full max-w-xl rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3 mb-4">
              <div>
                <h3 className="text-base font-black text-slate-900 dark:text-white">
                  Upload Performance Report to Super Admin
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Attach training logs, client body comp progress PDF/CSV, and operational notes
                </p>
              </div>
              <button
                onClick={() => setShowUploadReportModal(false)}
                className="rounded-full bg-slate-100 dark:bg-slate-800 p-2 text-slate-500 hover:bg-slate-200 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleUploadReport} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Report Frequency</label>
                  <select
                    value={reportForm.reportType}
                    onChange={e => setReportForm({ ...reportForm, reportType: e.target.value as 'Daily' | 'Weekly' | 'Monthly' })}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 font-semibold"
                  >
                    <option value="Daily">Daily Summary</option>
                    <option value="Weekly">Weekly Coaching Report</option>
                    <option value="Monthly">Monthly Transformation Review</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Period</label>
                  <input
                    type="text"
                    required
                    value={reportForm.period}
                    onChange={e => setReportForm({ ...reportForm, period: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 font-semibold"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Key Highlights & Client Progress</label>
                <textarea
                  rows={3}
                  required
                  value={reportForm.highlights}
                  onChange={e => setReportForm({ ...reportForm, highlights: e.target.value })}
                  placeholder="Summarize client milestones, body composition changes, and coaching wins..."
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 font-semibold"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Challenges / Equipment Needs</label>
                <input
                  type="text"
                  value={reportForm.challenges}
                  onChange={e => setReportForm({ ...reportForm, challenges: e.target.value })}
                  placeholder="Optional floor or schedule notes for Super Admin"
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 font-semibold"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Attach Report File (PDF, CSV, XLSX, DOCX)</label>
                <label className="flex items-center justify-between rounded-xl border-2 border-dashed border-emerald-300 dark:border-emerald-700 bg-emerald-50/40 dark:bg-emerald-950/20 px-4 py-3 cursor-pointer hover:border-[#086938]">
                  <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300 font-semibold">
                    <Paperclip className="h-4 w-4 text-[#086938] dark:text-[#82C326]" />
                    <span>
                      {reportForm.attachmentName
                        ? `${reportForm.attachmentName} (${reportForm.attachmentSize})`
                        : 'Choose report document to upload...'}
                    </span>
                  </div>
                  <input type="file" onChange={handleFileChange} className="hidden" />
                  <span className="rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-2.5 py-1 text-[10px] font-bold">
                    Browse
                  </span>
                </label>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowUploadReportModal(false)}
                  className="rounded-xl border border-slate-200 dark:border-slate-700 px-4 py-2 font-bold text-slate-600 dark:text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex items-center gap-1.5 rounded-xl bg-[#086938] hover:bg-[#064e29] px-5 py-2 font-black text-white cursor-pointer"
                >
                  <Send className="h-3.5 w-3.5 text-[#82C326]" />
                  <span>Send Report to Super Admin</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
