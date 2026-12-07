import React from 'react';
import { useApp } from '../../context/AppContext';
import { Role } from '../../types';
import { TakeHealthLogo } from './TakeHealthLogo';
import {
  ShieldAlert,
  Crown,
  Building2,
  Dumbbell,
  ScanLine,
  UserCheck,
  Briefcase,
  Users,
  Receipt,
  Truck,
  Wrench,
  User,
  Check,
  X
} from 'lucide-react';

interface RoleSwitcherModalProps {
  isOpen: boolean;
  onClose: () => void;
  onGoToOnboarding?: () => void;
  onGoToLogin?: (role?: Role) => void;
}

export const RoleSwitcherModal: React.FC<RoleSwitcherModalProps> = ({
  isOpen,
  onClose,
  onGoToOnboarding,
  onGoToLogin
}) => {
  const { currentUser, switchRole, setActiveView } = useApp();

  if (!isOpen) return null;

  const rolesConfig: {
    role: Role;
    title: string;
    person: string;
    domain: 'Management' | 'Fitness' | 'Operations' | 'Member';
    description: string;
    icon: any;
    color: string;
    statusIndicator: string;
  }[] = [
    {
      role: 'super_admin',
      title: 'Super Admin',
      person: 'Victor Dan',
      domain: 'Management',
      description: 'Global access: organizations, fitness, finance, inventory, audit logs, system settings.',
      icon: Crown,
      color: 'bg-amber-500/10 text-amber-600 border-amber-200',
      statusIndicator: 'Active • Root Master Key'
    },
    {
      role: 'org_admin',
      title: 'Organization Admin',
      person: 'Amaka Obi',
      domain: 'Management',
      description: 'Cross-department operations, executive reviews, workflow tracking, reports & analytics.',
      icon: Building2,
      color: 'bg-emerald-500/10 text-emerald-600 border-emerald-200',
      statusIndicator: 'Active • Executive Session'
    },
    {
      role: 'gym_admin',
      title: 'Gym / Department Admin',
      person: 'Marcus Cole',
      domain: 'Fitness',
      description: 'Gym floor operations, member attendance, peak traffic, trainer leaderboards, renewals.',
      icon: Dumbbell,
      color: 'bg-blue-500/10 text-blue-600 border-blue-200',
      statusIndicator: 'Online • Turnstile Synced'
    },
    {
      role: 'receptionist',
      title: 'Receptionist',
      person: 'Blessing Adeyemi',
      domain: 'Fitness',
      description: 'Rapid front-desk: QR scan check-in/out, member registration, renewal payments, arrival log.',
      icon: ScanLine,
      color: 'bg-orange-500/10 text-orange-600 border-orange-200',
      statusIndicator: 'Ready • Fast-Pass Station'
    },
    {
      role: 'trainer',
      title: 'Personal Trainer',
      person: 'John Doe',
      domain: 'Fitness',
      description: 'Assigned clients, workout session logging, schedule, body measurement tracking (no billing access).',
      icon: UserCheck,
      color: 'bg-indigo-500/10 text-indigo-600 border-indigo-200',
      statusIndicator: 'On-Duty • 12 Active Clients'
    },
    {
      role: 'member',
      title: 'Member / Client Experience',
      person: 'Victor Dan (Client View)',
      domain: 'Member',
      description: 'Emotional fitness app: 8-day streak flame, attendance calendar, 18/28 day progress, QR code pass, achievements.',
      icon: User,
      color: 'bg-lime-500/10 text-lime-700 border-lime-300',
      statusIndicator: 'In-Session • 8-Day Streak 🔥'
    },
    {
      role: 'dept_lead',
      title: 'Department Lead (Spa/Nutrition)',
      person: 'Dr. Fatima Bello',
      domain: 'Operations',
      description: 'Spa operations, stock management, staff deliverables, service requests, operational reports.',
      icon: Briefcase,
      color: 'bg-purple-500/10 text-purple-600 border-purple-200',
      statusIndicator: 'Operational • 4 Staff Online'
    },
    {
      role: 'dept_staff',
      title: 'Department Staff',
      person: 'Chidi Nwosu',
      domain: 'Operations',
      description: 'Floor staff: task execution ("My Work"), expense submission, stock usage logging.',
      icon: Users,
      color: 'bg-teal-500/10 text-teal-600 border-teal-200',
      statusIndicator: 'Active Shift • 5 Open Tasks'
    },
    {
      role: 'finance_reviewer',
      title: 'Finance Reviewer',
      person: 'Kelechi Eze',
      domain: 'Operations',
      description: 'Authorized expense audits, approval limits, disbursements, settlement records, revenue tracking.',
      icon: Receipt,
      color: 'bg-emerald-500/10 text-emerald-700 border-emerald-300',
      statusIndicator: 'Audit Active • 3 In Review'
    },
    {
      role: 'procurement_reviewer',
      title: 'Procurement Reviewer',
      person: 'Zainab Aliyu',
      domain: 'Operations',
      description: 'Replenishment requests, vendor quotes, purchase fulfillment, reorder point monitoring.',
      icon: Truck,
      color: 'bg-sky-500/10 text-sky-600 border-sky-200',
      statusIndicator: 'Monitoring • 2 Reorder Points'
    },
    {
      role: 'facilities_reviewer',
      title: 'Facilities Reviewer',
      person: 'Tunde Bakare',
      domain: 'Operations',
      description: 'Machine maintenance, HVAC repairs, safety recertifications, equipment upkeep logs.',
      icon: Wrench,
      color: 'bg-stone-500/10 text-stone-700 border-stone-300',
      statusIndicator: 'Inspected • Systems Normal'
    }
  ];

  const handleSelectRole = (r: Role) => {
    switchRole(r);
    onClose();
  };

  const handleOpenOnboarding = () => {
    onClose();
    if (onGoToOnboarding) {
      onGoToOnboarding();
    } else {
      setActiveView('onboarding');
    }
  };

  const handleOpenLogin = (r?: Role) => {
    onClose();
    if (onGoToLogin) {
      onGoToLogin(r || currentUser.role);
    } else {
      setActiveView('login');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-2 sm:p-4 backdrop-blur-xs">
      <div className="relative h-full w-full overflow-hidden rounded-2xl bg-white dark:bg-slate-900 shadow-2xl flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 bg-slate-50">
          <div>
            <div className="flex items-center gap-2">
              <ShieldAlert className="h-5 w-5 text-[#15803D]" />
              <h3 className="text-base font-bold text-slate-800">
                Switch Role-Based Experience
              </h3>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              TakeHealth FitDesk enforces real role-based permissions. Select any role to experience their tailored view.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden sm:block">
              <TakeHealthLogo variant="dark" size="sm" showSlogan={false} />
            </div>
            <button
              onClick={onClose}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-200 hover:text-slate-700 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Roles Grid */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {rolesConfig.map(item => {
              const Icon = item.icon;
              const isSelected = currentUser.role === item.role;
              return (
                <div
                  key={item.role}
                  onClick={() => handleSelectRole(item.role)}
                  className={`group relative flex cursor-pointer flex-col justify-between rounded-xl border p-3.5 transition-all hover:shadow-md ${
                    isSelected
                      ? 'border-[#15803D] bg-emerald-50/60 ring-2 ring-[#8CE024]/40'
                      : 'border-slate-200 hover:border-emerald-300 hover:bg-slate-50/50'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className={`rounded-lg border p-2 ${item.color}`}>
                          <Icon className="h-4.5 w-4.5" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-slate-900 group-hover:text-[#15803D] transition-colors">
                            {item.title}
                          </p>
                          <p className="text-[11px] font-medium text-slate-500">
                            {item.person}
                          </p>
                        </div>
                      </div>
                      <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[9px] font-semibold text-slate-600 uppercase tracking-wider">
                        {item.domain}
                      </span>
                    </div>

                    {/* Status Indicator */}
                    <div className="mt-2 flex items-center justify-between rounded-lg bg-slate-50 px-2 py-1 border border-slate-100">
                      <div className="flex items-center gap-1.5">
                        <span className="relative flex h-2 w-2">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#82C326] opacity-75" />
                          <span className="relative inline-flex h-2 w-2 rounded-full bg-[#086938]" />
                        </span>
                        <span className="text-[10px] font-bold text-slate-700">
                          {item.statusIndicator}
                        </span>
                      </div>
                      <span className="text-[9px] font-extrabold text-[#086938] uppercase">
                        Live
                      </span>
                    </div>

                    <p className="mt-2 text-[11px] leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2 text-[11px]">
                    <span className="font-semibold text-slate-400 group-hover:text-slate-600">
                      {isSelected ? 'Active Role' : 'Click to preview'}
                    </span>
                    {isSelected ? (
                      <span className="flex items-center gap-1 font-bold text-[#15803D]">
                        <Check className="h-3.5 w-3.5" /> Current
                      </span>
                    ) : (
                      <span className="text-[#15803D] font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                        Select →
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer with Onboarding and Login shortcuts */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-200 px-6 py-3 bg-slate-50 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#82C326]" />
            <span>Active user: <strong>{currentUser.name}</strong> ({currentUser.email})</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleOpenOnboarding}
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-bold text-[#086938] hover:bg-emerald-50 transition-colors"
            >
              Open Onboarding Page
            </button>
            <button
              onClick={() => handleOpenLogin()}
              className="rounded-lg border border-emerald-600 bg-emerald-50 px-3 py-1.5 font-bold text-[#086938] hover:bg-emerald-100 transition-colors"
            >
              Go to Login Page
            </button>
            <button
              onClick={onClose}
              className="rounded-lg bg-[#086938] px-4 py-1.5 font-bold text-white hover:bg-[#064e29] transition-colors"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
