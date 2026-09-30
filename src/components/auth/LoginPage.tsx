import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Role, UserProfile } from '../../types';
import { TakeHealthLogo } from '../common/TakeHealthLogo';
import {
  Crown,
  Building2,
  Dumbbell,
  ScanLine,
  UserCheck,
  User,
  Briefcase,
  Users,
  Receipt,
  Truck,
  Wrench,
  Lock,
  Mail,
  KeyRound,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  ArrowLeft,
  CheckCircle2,
  Fingerprint,
  Radio,
  Eye,
  EyeOff,
  ChevronDown,
  Sun,
  Moon
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface LoginPageProps {
  initialRole?: Role;
  onLoginSuccess: (role: Role) => void;
  onBackToOnboarding: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({
  initialRole = 'super_admin',
  onLoginSuccess,
  onBackToOnboarding
}) => {
  const { users, currentUser, switchRole, isDarkMode, toggleDarkMode } = useApp();

  const [selectedRole, setSelectedRole] = useState<Role>(initialRole || currentUser.role || 'super_admin');
  const [password, setPassword] = useState('••••••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [authMethod, setAuthMethod] = useState<'password' | 'biometric' | 'sso'>('password');
  const [rememberMe, setRememberMe] = useState(true);

  // Find user data for the selected role
  const targetUser: UserProfile = users.find(u => u.role === selectedRole) || {
    id: `user-${selectedRole}`,
    name: selectedRole.replace('_', ' ').toUpperCase(),
    email: `${selectedRole}@takehealth.ng`,
    role: selectedRole,
    departmentName: 'Administration'
  };

  const rolesCatalog: {
    role: Role;
    title: string;
    person: string;
    domain: string;
    icon: any;
    color: string;
    status: string;
  }[] = [
    {
      role: 'super_admin',
      title: 'Super Admin',
      person: 'Victor Dan',
      domain: 'Management',
      icon: Crown,
      color: 'text-amber-600 bg-amber-50 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800',
      status: 'Root Access'
    },
    {
      role: 'org_admin',
      title: 'Org Admin',
      person: 'Amaka Obi',
      domain: 'Management',
      icon: Building2,
      color: 'text-emerald-700 bg-emerald-50 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800',
      status: 'Executive'
    },
    {
      role: 'gym_admin',
      title: 'Gym Admin',
      person: 'Marcus Cole',
      domain: 'Fitness',
      icon: Dumbbell,
      color: 'text-blue-700 bg-blue-50 border-blue-200 dark:bg-blue-950/40 dark:text-blue-300 dark:border-blue-800',
      status: 'Floor Mgr'
    },
    {
      role: 'receptionist',
      title: 'Receptionist',
      person: 'Blessing Adeyemi',
      domain: 'Fitness',
      icon: ScanLine,
      color: 'text-orange-700 bg-orange-50 border-orange-200 dark:bg-orange-950/40 dark:text-orange-300 dark:border-orange-800',
      status: 'Turnstile Scan'
    },
    {
      role: 'trainer',
      title: 'Personal Trainer',
      person: 'John Doe',
      domain: 'Fitness',
      icon: UserCheck,
      color: 'text-indigo-700 bg-indigo-50 border-indigo-200 dark:bg-indigo-950/40 dark:text-indigo-300 dark:border-indigo-800',
      status: '12 PT Clients'
    },
    {
      role: 'member',
      title: 'Client View',
      person: 'Victor Dan',
      domain: 'Member',
      icon: User,
      color: 'text-[#086938] bg-lime-50 border-lime-200 dark:bg-lime-950/40 dark:text-[#82C326] dark:border-lime-800',
      status: '8-Day Streak'
    },
    {
      role: 'dept_lead',
      title: 'Dept Lead',
      person: 'Dr. Fatima Bello',
      domain: 'Operations',
      icon: Briefcase,
      color: 'text-purple-700 bg-purple-50 border-purple-200 dark:bg-purple-950/40 dark:text-purple-300 dark:border-purple-800',
      status: 'Spa & Med'
    },
    {
      role: 'dept_staff',
      title: 'Dept Staff',
      person: 'Chidi Nwosu',
      domain: 'Operations',
      icon: Users,
      color: 'text-teal-700 bg-teal-50 border-teal-200 dark:bg-teal-950/40 dark:text-teal-300 dark:border-teal-800',
      status: 'Floor Duty'
    },
    {
      role: 'finance_reviewer',
      title: 'Finance Reviewer',
      person: 'Kelechi Eze',
      domain: 'Operations',
      icon: Receipt,
      color: 'text-emerald-800 bg-emerald-50 border-emerald-300 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800',
      status: 'Audit Mode'
    },
    {
      role: 'procurement_reviewer',
      title: 'Procurement',
      person: 'Zainab Aliyu',
      domain: 'Operations',
      icon: Truck,
      color: 'text-sky-700 bg-sky-50 border-sky-200 dark:bg-sky-950/40 dark:text-sky-300 dark:border-sky-800',
      status: 'Reorder Mgr'
    },
    {
      role: 'facilities_reviewer',
      title: 'Facilities',
      person: 'Tunde Bakare',
      domain: 'Operations',
      icon: Wrench,
      color: 'text-stone-700 bg-stone-50 border-stone-200 dark:bg-stone-900/60 dark:text-stone-300 dark:border-stone-700',
      status: 'HVAC & Gear'
    }
  ];

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      switchRole(selectedRole);
      setIsLoading(false);
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (err) {
        // Confetti silent fail
      }
      onLoginSuccess(selectedRole);
    }, 500);
  };

  return (
    <div className={`min-h-screen ${isDarkMode ? 'dark bg-slate-950 text-slate-100' : 'bg-[#F8FAFC] text-slate-900'} flex flex-col justify-between transition-colors duration-200 selection:bg-[#82C326]/30`}>
      {/* Top Header */}
      <header className="border-b border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-4 py-3 sm:px-6">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <button
            onClick={onBackToOnboarding}
            className="flex items-center gap-2 text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-[#086938] dark:hover:text-[#82C326] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>← Back to Onboarding Page</span>
          </button>

          <TakeHealthLogo variant={isDarkMode ? 'light' : 'dark'} size="sm" showSlogan={false} />

          <div className="flex items-center gap-3">
            {/* Dark Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              className="flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-1 text-xs font-bold text-slate-700 dark:text-slate-200 hover:border-[#82C326] transition-all shadow-xs"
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

      {/* Main Login Card Canvas */}
      <div className="flex-1 flex items-center justify-center p-4 sm:p-6 my-4">
        <div className="w-full max-w-lg overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl">
          {/* Card Header & Status Banner */}
          <div className="bg-gradient-to-r from-[#0B2A20] via-[#0E3D2E] to-[#086938] p-6 text-white text-center relative">
            <div className="flex justify-center mb-2">
              <TakeHealthLogo variant="light" size="md" showSlogan={true} />
            </div>

            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-950/60 border border-emerald-500/40 px-3 py-1 text-xs text-emerald-200 mt-1">
              <span className="relative flex h-2 w-2">
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#82C326]" />
              </span>
              <span>TLS 1.3 Encrypted • Single Sign-On Gateway</span>
            </div>

            <h2 className="mt-2.5 text-xl sm:text-2xl font-black text-white">
              Sign In to FitDesk
            </h2>
            <p className="text-xs text-emerald-100/80 mt-1 max-w-sm mx-auto">
              Select your role from the dropdown below for immediate authorized access.
            </p>
          </div>

          {/* Active Target Persona Selected */}
          <div className="border-b border-slate-200 dark:border-slate-800 bg-emerald-50/50 dark:bg-emerald-950/20 p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src={
                    targetUser.avatarUrl ||
                    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=128&q=80'
                  }
                  alt={targetUser.name}
                  className="h-11 w-11 rounded-full object-cover ring-2 ring-[#086938] dark:ring-[#82C326]"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-extrabold text-slate-900 dark:text-white">
                      {targetUser.name}
                    </p>
                    <span className="rounded bg-[#086938] px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-white">
                      {selectedRole.replace('_', ' ')}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {targetUser.email}
                  </p>
                </div>
              </div>

              {/* Status Indicator Badge */}
              <div className="flex flex-col items-end">
                <span className="flex items-center gap-1.5 rounded-full bg-white dark:bg-slate-800 px-2.5 py-1 text-[11px] font-bold text-[#086938] dark:text-[#82C326] border border-emerald-200 dark:border-emerald-800 shadow-xs">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#82C326] opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#086938]" />
                  </span>
                  <span>Verified Role</span>
                </span>
                <span className="text-[10px] font-semibold text-slate-400 mt-1">
                  Ready to Authenticate
                </span>
              </div>
            </div>
          </div>

          {/* Form Content */}
          <form onSubmit={handleLoginSubmit} className="p-6 space-y-4">
            {/* USER REQUEST REQUIREMENT: "when you login the login should have a drop down of you role" */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-black text-slate-800 dark:text-slate-200 uppercase tracking-wider">
                  Select Your Role (Dropdown)
                </label>
                <span className="text-[10px] font-extrabold text-[#086938] dark:text-[#82C326] bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800">
                  11 Roles Available
                </span>
              </div>

              <div className="relative">
                <select
                  value={selectedRole}
                  onChange={e => setSelectedRole(e.target.value as Role)}
                  className="w-full appearance-none rounded-xl border-2 border-emerald-300 dark:border-emerald-700 bg-white dark:bg-slate-800 py-3 pl-3.5 pr-10 text-xs font-bold text-slate-900 dark:text-white shadow-xs focus:border-[#086938] dark:focus:border-[#82C326] focus:outline-none focus:ring-2 focus:ring-[#82C326]/40 cursor-pointer"
                >
                  <optgroup label="Management & Executive Roles" className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-bold">
                    <option value="super_admin">👑 Super Admin — Victor Dan (Root Access & All Stats)</option>
                    <option value="org_admin">🏢 Organization Admin — Amaka Obi (Cross-Dept Operations)</option>
                  </optgroup>

                  <optgroup label="Fitness & Member Floor Roles" className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-bold">
                    <option value="gym_admin">🏋️ Gym / Department Admin — Marcus Cole (Floor Ops & Renewals)</option>
                    <option value="receptionist">📲 Receptionist — Blessing Adeyemi (Fast QR Check-In Desk)</option>
                    <option value="trainer">👟 Personal Trainer — John Doe (Workouts & Client Schedules)</option>
                    <option value="member">🔥 Member / Client Experience — Victor Dan (Streak & Pass)</option>
                  </optgroup>

                  <optgroup label="Operations & Department Lead" className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-bold">
                    <option value="dept_lead">💼 Department Lead (Spa/Nutrition) — Dr. Fatima Bello</option>
                  </optgroup>

                  <optgroup label="Department Staff & Reviewer Divisions" className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-bold">
                    <option value="dept_staff">👥 Department Staff — Chidi Nwosu (Floor Execution)</option>
                    <option value="finance_reviewer">↳ 🧾 Finance Reviewer — Kelechi Eze (Expense Audits & Limits)</option>
                    <option value="procurement_reviewer">↳ 🚚 Procurement Reviewer — Zainab Aliyu (Restock Requests)</option>
                    <option value="facilities_reviewer">↳ 🔧 Facilities Reviewer — Tunde Bakare (Machine Upkeep & HVAC)</option>
                  </optgroup>
                </select>

                <div className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 rounded bg-emerald-100 dark:bg-emerald-900/60 p-1 text-[#086938] dark:text-[#82C326]">
                  <ChevronDown className="h-4 w-4" />
                </div>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                Changing this dropdown immediately updates your profile credentials and assigned workspace.
              </p>
            </div>

            {/* Email Field */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                TakeHealth Enterprise ID / Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="email"
                  value={targetUser.email}
                  readOnly
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 py-2.5 pl-10 pr-4 text-xs font-bold text-slate-800 dark:text-slate-200 focus:outline-none"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 rounded bg-emerald-100 dark:bg-emerald-950 px-1.5 py-0.5 text-[10px] font-black text-[#086938] dark:text-[#82C326]">
                  AUTO-FILLED
                </span>
              </div>
            </div>

            {/* Password Field */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                  Security Passphrase / Access Token
                </label>
                <span className="text-[11px] font-semibold text-[#086938] dark:text-[#82C326]">
                  Demo Token Armed
                </span>
              </div>
              <div className="relative">
                <KeyRound className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 py-2.5 pl-10 pr-10 text-xs font-semibold text-slate-800 dark:text-slate-200 focus:border-[#086938] focus:outline-none focus:ring-2 focus:ring-[#82C326]/30"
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
            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 cursor-pointer text-slate-600 dark:text-slate-400">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={e => setRememberMe(e.target.checked)}
                  className="rounded border-slate-300 text-[#086938] focus:ring-[#82C326]"
                />
                <span className="font-medium">Maintain session in local storage</span>
              </label>

              <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 flex items-center gap-1">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                Anti-Replay Active
              </span>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full rounded-xl bg-[#086938] py-3 text-sm font-extrabold text-white shadow-md shadow-emerald-900/20 hover:bg-[#064e29] focus:outline-none focus:ring-2 focus:ring-[#82C326] transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              {isLoading ? (
                <>
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  <span>Authenticating Role Gateway...</span>
                </>
              ) : (
                <>
                  <span>Sign In as {targetUser.name} ({selectedRole.replace('_', ' ')})</span>
                  <ArrowRight className="h-4 w-4 text-[#82C326]" />
                </>
              )}
            </button>
          </form>

          {/* Quick 1-Click Role Switcher Carousel on Login Page */}
          <div className="border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/80 p-4">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              Or Click Quick Pill to Select Role:
            </p>
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
              {rolesCatalog.map(item => {
                const Icon = item.icon;
                const isItemActive = selectedRole === item.role;
                return (
                  <button
                    key={item.role}
                    type="button"
                    onClick={() => setSelectedRole(item.role)}
                    className={`flex shrink-0 items-center gap-2 rounded-xl border px-3 py-1.5 text-left text-xs transition-all ${
                      isItemActive
                        ? 'border-[#086938] dark:border-[#82C326] bg-white dark:bg-slate-800 ring-2 ring-[#82C326]/40 shadow-xs'
                        : 'border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-800/60 hover:bg-white dark:hover:bg-slate-800 hover:border-slate-300'
                    }`}
                  >
                    <div className={`rounded-lg p-1 ${item.color}`}>
                      <Icon className="h-3.5 w-3.5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-800 dark:text-slate-200 leading-none">
                        {item.title}
                      </p>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                        {item.person}
                      </p>
                    </div>
                    {isItemActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#086938] dark:bg-[#82C326]" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Footer Strip */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3 sm:px-6 text-center text-xs text-slate-500 dark:text-slate-400">
        <p>
          TakeHealth FitDesk Authentication Gateway • <em>Move Better. Feel Better. Live Fully.</em>
        </p>
      </footer>
    </div>
  );
};
