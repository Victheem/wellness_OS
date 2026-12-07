import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Role } from '../../types';
import { TakeHealthLogo } from '../common/TakeHealthLogo';
import {
  Lock,
  Mail,
  KeyRound,
  ArrowRight,
  ShieldCheck,
  ArrowLeft,
  CheckCircle2,
  Eye,
  EyeOff,
  ChevronDown,
  Sun,
  Moon,
  User
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface LoginPageProps {
  initialRole?: Role;
  onLoginSuccess: (role: Role, landingView?: string) => void;
  onBackToOnboarding: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({
  initialRole = 'super_admin',
  onLoginSuccess,
  onBackToOnboarding
}) => {
  const { users, loginUser, isDarkMode, toggleDarkMode } = useApp();

  const [selectedRole, setSelectedRole] = useState<Role>(initialRole || 'super_admin');
  const defaultTemplate = users.find(u => u.role === (initialRole || 'super_admin'));

  const [fullName, setFullName] = useState<string>(defaultTemplate?.name || 'Victor Dan');
  const [email, setEmail] = useState<string>(defaultTemplate?.email || 'victor.dan@takehealth.ng');
  const [password, setPassword] = useState<string>('TakeHealth2025!');
  const [hasManuallyEditedIdentity, setHasManuallyEditedIdentity] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (!hasManuallyEditedIdentity) {
      const match = users.find(u => u.role === selectedRole);
      if (match) {
        setFullName(match.name);
        setEmail(match.email);
      }
    }
  }, [selectedRole, users, hasManuallyEditedIdentity]);

  const roleDestinationMap: Record<Role, { name: string; desc: string }> = {
    super_admin: {
      name: 'Super Admin Overview & Role Assignment',
      desc: 'Platform health, global stats, staff/client oversight, role & page assignment settings, and circulars'
    },
    org_admin: {
      name: 'Organization Admin Dashboard',
      desc: 'Cross-department operations, executive reviews, workflow tracking, reports & analytics'
    },
    gym_admin: {
      name: 'Gym / Department Admin Dashboard',
      desc: 'Floor operations, live turnstile attendance, peak traffic, trainer leaderboards & renewals'
    },
    receptionist: {
      name: 'Reception Desk & Fast Check-In',
      desc: 'Fast QR gate check-ins, member lookups, renewal payment collection & arrivals log'
    },
    trainer: {
      name: 'Coach / Personal Trainer Hub',
      desc: 'Add clients (auto-creates client portal + QR/PIN), manage workouts, and upload reports to Super Admin'
    },
    member: {
      name: 'Client Portal & Journey Tracking',
      desc: 'Body composition, journey tracking, clock-in/out history, personalised QR + PIN, and official circulars'
    },
    dept_lead: {
      name: 'Department Lead Dashboard',
      desc: 'Spa/Nutrition operations, stock management, staff deliverables & service requests'
    },
    dept_staff: {
      name: 'Department Staff Hub ("My Work")',
      desc: 'Floor staff task execution, expense submission, stock logging, and staff QR clock-in'
    },
    finance_reviewer: {
      name: 'Finance Reviewer Portal',
      desc: 'Authorized expense audits, approval limits, disbursements, and settlement records'
    },
    procurement_reviewer: {
      name: 'Procurement Reviewer Portal',
      desc: 'Replenishment requests, vendor quotes, purchase fulfillment, and reorder point alerts'
    },
    facilities_reviewer: {
      name: 'Facilities Reviewer Portal',
      desc: 'Machine maintenance, HVAC repairs, safety recertifications, and equipment logs'
    }
  };

  const handleRoleChange = (role: Role) => {
    setSelectedRole(role);
    const match = users.find(u => u.role === role);
    if (match && !hasManuallyEditedIdentity) {
      setFullName(match.name);
      setEmail(match.email);
    }
  };

  const handleSampleAutofill = (role: Role) => {
    setHasManuallyEditedIdentity(false);
    setSelectedRole(role);
    const match = users.find(u => u.role === role);
    if (match) {
      setFullName(match.name);
      setEmail(match.email);
    }
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !password.trim()) {
      setFormError('Please enter your Name, Email Address, Role, and Password.');
      return;
    }
    setFormError(null);
    setIsLoading(true);

    setTimeout(() => {
      const { user, landingView } = loginUser({
        name: fullName.trim(),
        email: email.trim(),
        role: selectedRole,
        password
      });
      setIsLoading(false);
      try {
        confetti({
          particleCount: 70,
          spread: 65,
          origin: { y: 0.6 }
        });
      } catch {
        // ignore
      }
      onLoginSuccess(user.role, landingView);
    }, 350);
  };

  return (
    <div
      className={`min-h-screen w-full ${
        isDarkMode ? 'dark bg-slate-950 text-slate-100' : 'bg-[#F8FAFC] text-slate-900'
      } flex flex-col transition-colors duration-200 selection:bg-[#82C326]/30`}
    >
      {/* Top Header */}
      <header className="w-full border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md px-4 py-3 sm:px-8">
        <div className="flex w-full items-center justify-between">
          <button
            onClick={onBackToOnboarding}
            className="flex items-center gap-2 text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-[#086938] dark:hover:text-[#82C326] transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Front Page</span>
          </button>

          <TakeHealthLogo variant={isDarkMode ? 'light' : 'dark'} size="sm" showSlogan={false} />

          <div className="flex items-center gap-3">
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

            <div className="flex items-center gap-2 text-xs font-bold text-[#086938] dark:text-[#82C326] bg-emerald-50 dark:bg-emerald-950/60 px-3 py-1 rounded-full border border-emerald-200 dark:border-emerald-800">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#82C326] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#086938]" />
              </span>
              <span className="hidden sm:inline">Auth Gateway Online</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Full-Screen Split Canvas */}
      <div className="flex-1 w-full grid grid-cols-1 lg:grid-cols-12">
        {/* Left Brand Showcase */}
        <div className="lg:col-span-5 xl:col-span-6 bg-gradient-to-br from-[#0B2A20] via-[#0E3D2E] to-[#086938] p-6 sm:p-10 lg:p-14 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#82C326]/10 blur-3xl" />
          <div className="pointer-events-none absolute -left-24 -bottom-24 h-72 w-72 rounded-full bg-emerald-400/10 blur-3xl" />

          <div className="relative space-y-5">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <TakeHealthLogo variant="light" size="md" showSlogan={true} />
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-950/60 border border-emerald-500/40 px-3 py-1 text-xs text-emerald-200">
                <span className="h-2 w-2 rounded-full bg-[#82C326]" />
                <span>Role-Assigned Access Control</span>
              </div>
            </div>

            <div className="pt-2">
              <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white leading-tight">
                Sign In to TakeHealth FitDesk
              </h1>
              <p className="text-sm text-emerald-100/85 mt-2 max-w-xl leading-relaxed">
                Enter your full name, email address, assigned role, and password. Your page access and operational controls follow the permissions assigned by the Super Admin.
              </p>
            </div>
          </div>

          {/* Active Sign-In Preview Card */}
          <div className="relative my-6">
            <div className="rounded-2xl border border-emerald-400/30 bg-emerald-950/50 p-5 backdrop-blur-xs shadow-lg space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-base font-extrabold text-white">
                      {fullName || 'TakeHealth Member'}
                    </p>
                    <span className="rounded bg-[#82C326] px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-[#086938]">
                      {selectedRole.replace('_', ' ')}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-emerald-200/80 mt-0.5">
                    {email || 'user@takehealth.ng'}
                  </p>
                </div>

                <span className="flex items-center gap-1.5 rounded-full bg-emerald-900/80 px-3 py-1 text-[11px] font-bold text-[#82C326] border border-emerald-500/40">
                  <span className="h-2 w-2 rounded-full bg-[#82C326] animate-pulse" />
                  <span>Workspace Ready</span>
                </span>
              </div>

              <div className="rounded-xl border border-emerald-500/30 bg-white/10 p-3.5 text-xs">
                <div className="flex items-start gap-2.5">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#82C326] text-[#086938] mt-0.5">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="font-extrabold text-[#82C326] text-xs">
                      Destination: {roleDestinationMap[selectedRole]?.name}
                    </p>
                    <p className="text-xs text-emerald-100/85 mt-0.5 leading-relaxed">
                      {roleDestinationMap[selectedRole]?.desc}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative flex flex-wrap items-center justify-between gap-3 text-xs text-emerald-200/80 border-t border-emerald-700/50 pt-4">
            <span className="flex items-center gap-1.5 font-semibold">
              <ShieldCheck className="h-4 w-4 text-[#82C326]" />
              <span>Super Admin Dynamic Page Assignment Enabled</span>
            </span>
            <span className="font-mono text-[11px] bg-emerald-950/60 px-2.5 py-1 rounded-lg border border-emerald-700/40">
              TLS 1.3 • RBAC
            </span>
          </div>
        </div>

        {/* Right Full-Height Auth Form Canvas */}
        <div className="lg:col-span-7 xl:col-span-6 bg-white dark:bg-slate-900 p-6 sm:p-10 lg:p-14 flex flex-col justify-center">
          <div className="w-full space-y-5">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 px-3 py-1 text-[11px] font-black uppercase tracking-wider text-[#086938] dark:text-[#82C326] border border-emerald-200 dark:border-emerald-800">
                <Lock className="h-3 w-3" />
                <span>Account Sign In</span>
              </span>
              <h2 className="mt-2.5 text-2xl font-black text-slate-900 dark:text-white">
                Enter Your Credentials & Role
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Sign in with your Name, Email Address, Role dropdown selection, and Password.
              </p>
            </div>

            {formError && (
              <div className="rounded-xl border border-rose-300 bg-rose-50 dark:bg-rose-950/60 p-3 text-xs font-bold text-rose-700 dark:text-rose-300">
                {formError}
              </div>
            )}

            <form onSubmit={handleLoginSubmit} className="space-y-4">
              {/* Name & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={e => {
                        setHasManuallyEditedIdentity(true);
                        setFullName(e.target.value);
                      }}
                      placeholder="Enter your full name"
                      className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 py-2.5 pl-10 pr-3 text-xs sm:text-sm font-bold text-slate-900 dark:text-white focus:border-[#086938] dark:focus:border-[#82C326] focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-[#82C326]/30"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={e => {
                        setHasManuallyEditedIdentity(true);
                        setEmail(e.target.value);
                      }}
                      placeholder="name@takehealth.ng"
                      className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 py-2.5 pl-10 pr-3 text-xs sm:text-sm font-bold text-slate-900 dark:text-white focus:border-[#086938] dark:focus:border-[#82C326] focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-[#82C326]/30"
                    />
                  </div>
                </div>
              </div>

              {/* Role Dropdown */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-black text-slate-800 dark:text-slate-200 uppercase tracking-wider">
                    Role (Select from Dropdown)
                  </label>
                  <span className="text-[10px] font-extrabold text-[#086938] dark:text-[#82C326] bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800">
                    11 Enterprise & Client Roles
                  </span>
                </div>

                <div className="relative">
                  <select
                    value={selectedRole}
                    onChange={e => handleRoleChange(e.target.value as Role)}
                    className="w-full appearance-none rounded-xl border-2 border-emerald-300 dark:border-emerald-700 bg-white dark:bg-slate-800 py-3.5 pl-4 pr-11 text-xs sm:text-sm font-bold text-slate-900 dark:text-white shadow-xs focus:border-[#086938] dark:focus:border-[#82C326] focus:outline-none focus:ring-2 focus:ring-[#82C326]/40 cursor-pointer"
                  >
                    <optgroup label="Executive & Management" className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white">
                      <option value="super_admin">Super Admin (Full Control & Role Assignment)</option>
                      <option value="org_admin">Organization Admin (Cross-Department Operations)</option>
                      <option value="gym_admin">Gym / Department Admin (Floor & Renewals)</option>
                    </optgroup>

                    <optgroup label="Fitness, Coaching & Client Experience" className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white">
                      <option value="receptionist">Receptionist (Front Desk & QR Turnstile)</option>
                      <option value="trainer">Coach / Personal Trainer (Clients & Reports)</option>
                      <option value="member">Member / Client Experience (Client Portal)</option>
                    </optgroup>

                    <optgroup label="Department Lead & Staff Reviewers" className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white">
                      <option value="dept_lead">Department Lead (Spa / Nutrition / Clinic)</option>
                      <option value="dept_staff">Department Staff (Operations Execution)</option>
                      <option value="finance_reviewer">Finance Reviewer (Department Staff Division)</option>
                      <option value="procurement_reviewer">Procurement Reviewer (Department Staff Division)</option>
                      <option value="facilities_reviewer">Facilities Reviewer (Department Staff Division)</option>
                    </optgroup>
                  </select>

                  <div className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 rounded bg-emerald-100 dark:bg-emerald-900/60 p-1 text-[#086938] dark:text-[#82C326]">
                    <ChevronDown className="h-4 w-4" />
                  </div>
                </div>
              </div>

              {/* Password Field */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                    Password
                  </label>
                  <span className="text-[10px] font-semibold text-[#086938] dark:text-[#82C326]">
                    Encrypted Session
                  </span>
                </div>
                <div className="relative">
                  <KeyRound className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 py-3 pl-10 pr-10 text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 focus:border-[#086938] focus:outline-none focus:ring-2 focus:ring-[#82C326]/30"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(p => !p)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {/* Remember Me */}
              <div className="flex items-center justify-between text-xs pt-1">
                <label className="flex items-center gap-2 cursor-pointer text-slate-600 dark:text-slate-400">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={e => setRememberMe(e.target.checked)}
                    className="rounded border-slate-300 text-[#086938] focus:ring-[#82C326]"
                  />
                  <span className="font-medium">Keep session active</span>
                </label>

                <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                  Verified Gateway
                </span>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full rounded-xl bg-[#086938] py-3.5 text-sm font-extrabold text-white shadow-md shadow-emerald-900/20 hover:bg-[#064e29] focus:outline-none focus:ring-2 focus:ring-[#82C326] transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                {isLoading ? (
                  <>
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    <span>Signing In...</span>
                  </>
                ) : (
                  <>
                    <span>Sign In to Workspace</span>
                    <ArrowRight className="h-4 w-4 text-[#82C326]" />
                  </>
                )}
              </button>
            </form>

            {/* Optional Quick-Fill Sample Account Chips */}
            <div className="border-t border-slate-200 dark:border-slate-800 pt-4">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                Autofill Sample Profile (Optional):
              </p>
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { role: 'super_admin', label: 'Super Admin' },
                    { role: 'trainer', label: 'Coach / Trainer' },
                    { role: 'member', label: 'Client Portal' },
                    { role: 'gym_admin', label: 'Gym Admin' },
                    { role: 'receptionist', label: 'Receptionist' },
                    { role: 'dept_staff', label: 'Dept Staff' },
                    { role: 'finance_reviewer', label: 'Finance Rev.' }
                  ] as { role: Role; label: string }[]
                ).map(chip => (
                  <button
                    key={chip.role}
                    type="button"
                    onClick={() => handleSampleAutofill(chip.role)}
                    className={`rounded-lg border px-2.5 py-1 text-[11px] font-bold transition-all cursor-pointer ${
                      selectedRole === chip.role
                        ? 'border-[#086938] dark:border-[#82C326] bg-emerald-50 dark:bg-emerald-950/50 text-[#086938] dark:text-[#82C326]'
                        : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:border-emerald-300'
                    }`}
                  >
                    {chip.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Strip */}
      <footer className="w-full border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3 sm:px-8 text-center text-xs text-slate-500 dark:text-slate-400">
        TakeHealth FitDesk Authentication Gateway • <em>Move Better. Feel Better. Live Fully.</em>
      </footer>
    </div>
  );
};
