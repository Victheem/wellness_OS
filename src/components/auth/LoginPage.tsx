import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { TakeHealthLogo } from '../common/TakeHealthLogo';
import { ClientSelfSignupModal } from '../fitness/ClientSelfSignupModal';
import { InfoTooltip } from '../common/InfoTooltip';
import { PitchGuideOverlay } from '../common/PitchGuideOverlay';
import {
  KeyRound,
  ArrowRight,
  ShieldCheck,
  ArrowLeft,
  Sun,
  Moon,
  Users,
  UserCheck,
  Building2,
  AlertCircle,
  RotateCcw,
  CheckCircle2,
  Sparkles,
  QrCode,
  UserPlus
} from 'lucide-react';

interface LoginPageProps {
  onBackToOnboarding: () => void;
}

const ROLE_BADGE_MAP: Record<string, string> = {
  super_admin: 'bg-[#086938] text-[#82C326]',
  trainer: 'bg-blue-600 text-white',
  dental_doctor: 'bg-teal-600 text-white',
  spa_specialist: 'bg-purple-600 text-white',
  nutritionist: 'bg-emerald-600 text-white',
  finance_reviewer: 'bg-amber-600 text-white',
  procurement_reviewer: 'bg-indigo-600 text-white',
  facilities_reviewer: 'bg-orange-600 text-white',
  receptionist: 'bg-cyan-600 text-white',
  ordinary_staff: 'bg-slate-600 text-white',
  member: 'bg-[#82C326] text-[#082418]'
};

export const LoginPage: React.FC<LoginPageProps> = ({ onBackToOnboarding }) => {
  const {
    users,
    members,
    loginWithPin,
    quickLoginAs,
    resetDemoData,
    authError,
    isDarkMode,
    toggleDarkMode,
    setActiveView
  } = useApp();

  const [pinInput, setPinInput] = useState('');
  const [resetBanner, setResetBanner] = useState(false);
  const [showClientSignup, setShowClientSignup] = useState(false);

  const staffHeads = users.filter(u => u.role !== 'member');
  const registeredClients = members;

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginWithPin(pinInput);
  };

  const handleResetDemo = () => {
    resetDemoData();
    setPinInput('');
    setResetBanner(true);
    setTimeout(() => setResetBanner(false), 4000);
  };

  return (
    <div
      className={`min-h-screen w-full ${
        isDarkMode ? 'dark bg-slate-950 text-slate-100' : 'bg-[#F8FAFC] text-slate-900'
      } flex flex-col transition-colors duration-200 selection:bg-[#82C326]/30`}
    >
      {/* Top Header */}
      <header className="w-full border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md px-4 py-3 sm:px-8">
        <div className="flex w-full items-center justify-between gap-2">
          <button
            onClick={onBackToOnboarding}
            className="flex items-center gap-2 text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-[#086938] dark:hover:text-[#82C326] transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to QR Gate</span>
          </button>

          <TakeHealthLogo variant={isDarkMode ? 'light' : 'dark'} size="sm" showSlogan={false} />

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowClientSignup(true)}
              className="flex items-center gap-1.5 rounded-full border border-[#82C326] bg-emerald-50 dark:bg-emerald-950/60 px-3 py-1 text-xs font-black text-[#086938] dark:text-[#82C326] hover:bg-emerald-100 transition-all shadow-xs cursor-pointer"
            >
              <UserPlus className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Create Client Account</span>
              <span className="sm:hidden">New Client</span>
            </button>

            <button
              type="button"
              onClick={handleResetDemo}
              className="flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-1 text-xs font-bold text-slate-700 dark:text-slate-200 hover:border-[#82C326] transition-all shadow-xs cursor-pointer"
              title="Clear created clients/logs and restore clean staff head setup"
            >
              <RotateCcw className="h-3.5 w-3.5 text-[#086938] dark:text-[#82C326]" />
              <span className="hidden sm:inline">Reset Clean Slate</span>
            </button>

            <button
              onClick={toggleDarkMode}
              className="flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-1 text-xs font-bold text-slate-700 dark:text-slate-200 hover:border-[#82C326] transition-all shadow-xs cursor-pointer"
              title="Toggle Dark / Light Mode"
            >
              {isDarkMode ? (
                <>
                  <Sun className="h-3.5 w-3.5 text-amber-400" />
                  <span className="hidden sm:inline">Light</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5 text-slate-600" />
                  <span className="hidden sm:inline">Dark</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Split Canvas */}
      <div className="flex-1 w-full grid grid-cols-1 lg:grid-cols-12">
        {/* Left Brand Showcase */}
        <div className="lg:col-span-5 xl:col-span-5 bg-gradient-to-br from-[#0B2A20] via-[#0E3D2E] to-[#086938] p-6 sm:p-10 lg:p-12 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#82C326]/10 blur-3xl" />
          <div className="pointer-events-none absolute -left-24 -bottom-24 h-72 w-72 rounded-full bg-emerald-400/10 blur-3xl" />

          <div className="relative space-y-5">
            <TakeHealthLogo variant="light" size="md" showSlogan={true} />

            <div className="pt-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#82C326]/20 border border-[#82C326]/40 px-3 py-1 text-[11px] font-black uppercase tracking-wider text-[#82C326]">
                <Sparkles className="h-3 w-3" />
                <span>Clean Clinic Workspace • PIN Access</span>
              </span>
              <h1 className="mt-3 text-2xl sm:text-4xl font-black tracking-tight text-white leading-tight">
                TakeHealth Staff Heads &amp; Client Portal
              </h1>
              <p className="text-sm text-emerald-100/85 mt-2 max-w-xl leading-relaxed">
                Start with your clean organizational structure—Super Admin and each Department Staff Head (Head Coach, Dental Doctor, Spa, Nutrition, Finance, Procurement, Facilities)—then register real clients and operational records live.
              </p>
            </div>
          </div>

          <div className="relative my-6 space-y-3">
            <div className="rounded-2xl border border-emerald-400/30 bg-emerald-950/50 p-4 backdrop-blur-xs flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#82C326]/20 text-[#82C326]">
                <Building2 className="h-4.5 w-4.5" />
              </div>
              <div>
                <p className="text-xs font-extrabold text-white">Super Admin &amp; Department Heads</p>
                <p className="text-xs text-emerald-100/80 mt-0.5">
                  Sign in as Super Admin (<span className="font-mono font-black text-[#82C326]">0001</span>) to manage staff heads, create Ordinary Staff, assign roles &amp; pages, and broadcast circulars.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-emerald-400/30 bg-emerald-950/50 p-4 backdrop-blur-xs flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#82C326]/20 text-[#82C326]">
                <UserCheck className="h-4.5 w-4.5" />
              </div>
              <div>
                <p className="text-xs font-extrabold text-white">Assigned Coaches &amp; Specialists</p>
                <p className="text-xs text-emerald-100/80 mt-0.5">
                  Head Coach (<span className="font-mono font-black text-[#82C326]">2222</span>), Dental Doctor (<span className="font-mono font-black text-[#82C326]">3333</span>), Spa Head (<span className="font-mono font-black text-[#82C326]">4444</span>), and Nutritionist (<span className="font-mono font-black text-[#82C326]">5555</span>) each open their assigned workspace.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-emerald-400/30 bg-emerald-950/50 p-4 backdrop-blur-xs flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#82C326]/20 text-[#82C326]">
                <Users className="h-4.5 w-4.5" />
              </div>
              <div>
                <p className="text-xs font-extrabold text-white">Client Account Creation</p>
                <p className="text-xs text-emerald-100/80 mt-0.5">
                  Click <strong>Create Client Account</strong> to walk through how a client registers, picks a package, receives their QR Pass &amp; PIN, and links their AFit Profile ID.
                </p>
              </div>
            </div>
          </div>

          <div className="relative flex flex-wrap items-center justify-between gap-3 text-xs text-emerald-200/80 border-t border-emerald-700/50 pt-4">
            <span className="flex items-center gap-1.5 font-semibold">
              <ShieldCheck className="h-4 w-4 text-[#82C326]" />
              <span>Zero Dummy Records • Ready for Live Enrollment &amp; Pitching</span>
            </span>
          </div>
        </div>

        {/* Right PIN & Staff Head Switcher Panel */}
        <div className="lg:col-span-7 xl:col-span-7 bg-white dark:bg-slate-900 p-6 sm:p-10 lg:p-12 flex flex-col justify-center">
          <div className="w-full max-w-2xl mx-auto space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 px-3 py-1 text-[11px] font-black uppercase tracking-wider text-[#086938] dark:text-[#82C326] border border-emerald-200 dark:border-emerald-800">
                  <KeyRound className="h-3 w-3" />
                  <span>4-Digit PIN Portal Sign In</span>
                </span>
                <div className="flex items-center gap-2 mt-3">
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
                    Enter PIN or Select Staff Head
                  </h2>
                  <InfoTooltip
                    title="PIN Login & Quick Role Switching"
                    text="Enter any 4-digit PIN, Staff Code (THS-001), or Client ID (THF10001), or click a Staff Head card below to inspect their exact assigned dashboard and permissions."
                  />
                </div>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                  Sign in with your 4-digit PIN, Staff Code, or newly created Client Member ID.
                </p>
              </div>
            </div>

            {resetBanner && (
              <div className="rounded-xl border border-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 p-3 text-xs font-bold text-emerald-800 dark:text-emerald-200 flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#086938] dark:text-[#82C326]" />
                <span>Clean baseline restored with Super Admin and Department Staff Heads only.</span>
              </div>
            )}

            {authError && (
              <div className="rounded-xl border border-rose-300 bg-rose-50 dark:bg-rose-950/60 p-3.5 text-xs font-semibold text-rose-700 dark:text-rose-300 flex items-start gap-2.5">
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                <span>{authError}</span>
              </div>
            )}

            {/* PIN Input Form */}
            <form onSubmit={handlePinSubmit} className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <KeyRound className="absolute left-4 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-slate-400" />
                <input
                  type="text"
                  value={pinInput}
                  onChange={e => setPinInput(e.target.value)}
                  placeholder="Enter 4-digit PIN (e.g. 0001, 2222, 3333) or Staff/Client ID..."
                  autoFocus
                  className="w-full rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 py-3.5 pl-11 pr-4 text-sm font-bold text-slate-900 dark:text-white placeholder-slate-400 focus:border-[#086938] dark:focus:border-[#82C326] focus:bg-white dark:focus:bg-slate-800 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="rounded-2xl bg-[#086938] hover:bg-[#064e29] py-3.5 px-6 text-sm font-black text-white shadow-lg shadow-emerald-900/20 focus:outline-none focus:ring-2 focus:ring-[#82C326] transition-all flex items-center justify-center gap-2 cursor-pointer shrink-0 active:scale-95"
              >
                <span>Unlock Portal</span>
                <ArrowRight className="h-4 w-4 text-[#82C326]" />
              </button>
            </form>

            {/* Super Admin & Department Staff Heads */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                  <span>Super Admin &amp; Department Staff Heads ({staffHeads.length})</span>
                  <InfoTooltip
                    title="Pre-Configured Department Staff Heads"
                    text="Every department head is linked to their department with a dedicated role (e.g., Head Coach, Dental Doctor, Spa Head, Nutritionist). Super Admin can add or edit any staff head inside Settings & RBAC."
                  />
                </p>
                <button
                  type="button"
                  onClick={onBackToOnboarding}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#086938] dark:text-[#82C326] hover:underline cursor-pointer"
                >
                  <QrCode className="h-3.5 w-3.5" />
                  <span>Open Front Gate Kiosk</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {staffHeads.map(staff => (
                  <button
                    key={staff.id}
                    type="button"
                    onClick={() => quickLoginAs(staff.id)}
                    className="group text-left rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/50 hover:border-[#086938] dark:hover:border-[#82C326] hover:bg-emerald-50/50 dark:hover:bg-emerald-950/30 p-3 transition-all cursor-pointer flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <span
                        className={`inline-block rounded-md px-2 py-0.5 text-[9px] font-black uppercase ${
                          ROLE_BADGE_MAP[staff.role] || 'bg-slate-600 text-white'
                        }`}
                      >
                        {staff.jobTitle || staff.role.replace('_', ' ')}
                      </span>
                      <p className="text-xs font-black text-slate-900 dark:text-white mt-1.5 truncate">
                        {staff.name}
                      </p>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                        {staff.departmentName || 'Operations'} • {staff.staffCode}
                      </p>
                    </div>
                    <span className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2 py-1 font-mono text-xs font-black text-[#086938] dark:text-[#82C326] group-hover:border-[#82C326] shrink-0">
                      {staff.pin || '—'}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Client Account Creation & Live Registered Clients */}
            <div className="rounded-2xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/50 dark:bg-emerald-950/20 p-4 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-black text-slate-900 dark:text-white">
                    Client Accounts ({registeredClients.length})
                  </p>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300">
                    {registeredClients.length === 0
                      ? 'No clients created yet. Demonstrate live client registration to issue an ID, 4-digit PIN, and QR Pass.'
                      : 'Select any registered client below to preview their Client Portal, or create another client account.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowClientSignup(true)}
                  className="flex items-center justify-center gap-1.5 rounded-xl bg-[#82C326] hover:bg-[#91d42f] px-4 py-2 text-xs font-black text-[#082418] shadow-xs cursor-pointer shrink-0"
                >
                  <UserPlus className="h-3.5 w-3.5" />
                  <span>Create Client Account</span>
                </button>
              </div>

              {registeredClients.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                  {registeredClients.map(c => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => quickLoginAs(c.id)}
                      className="text-left rounded-xl border border-emerald-200 dark:border-emerald-800 bg-white dark:bg-slate-900 hover:border-[#086938] p-2.5 flex items-center justify-between gap-2 cursor-pointer"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-black text-slate-900 dark:text-white truncate">{c.fullName}</p>
                        <p className="text-[10px] text-slate-500 font-mono truncate">
                          {c.memberNumber} • {c.currentPlanName}
                        </p>
                      </div>
                      <span className="rounded-md bg-emerald-100 dark:bg-emerald-950 px-2 py-0.5 font-mono text-[11px] font-black text-[#086938] dark:text-[#82C326] shrink-0">
                        PIN {c.pin}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Footer Strip */}
      <footer className="w-full border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3 sm:px-8 text-center text-xs text-slate-500 dark:text-slate-400">
        TakeHealth Global Ltd • B02-B09 Premium Plaza, Plot 759, Akpabuyo Street, Off Bwari Expressway, FCT Nigeria
      </footer>

      {/* Client Self-Registration Modal */}
      <ClientSelfSignupModal
        isOpen={showClientSignup}
        onClose={() => setShowClientSignup(false)}
        onOpenClientPortal={memberId => {
          quickLoginAs(memberId);
          setActiveView('client-portal');
        }}
        onGoToGateWithPin={() => {
          onBackToOnboarding();
        }}
      />

      {/* Interactive Presentation Tooltip Guide */}
      <PitchGuideOverlay onOpenClientSignup={() => setShowClientSignup(true)} />
    </div>
  );
};
