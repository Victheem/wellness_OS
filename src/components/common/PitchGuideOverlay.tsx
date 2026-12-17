import React, { useState } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  QrCode,
  UserPlus,
  Users,
  Activity,
  Bell,
  Building2,
  X,
  Compass,
  Sparkles
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export interface GuideStep {
  id: string;
  badge: string;
  title: string;
  summary: string;
  bullets: string[];
  actionLabel: string;
  targetView?: string;
  quickPinUserId?: string;
}

const GUIDE_STEPS: GuideStep[] = [
  {
    id: 'gate',
    badge: 'Step 1 of 6',
    title: 'Front Gate QR & PIN Terminal',
    summary:
      'Every client and staff member clocks in or out at the entrance using their QR code or 4-digit PIN.',
    bullets: [
      'A successful scan displays a celebratory Welcome / Clock-In popup and automatically resets to wait for the next person.',
      'Clients remain "Active · In Gym" until they clock out, recording exact session duration.',
      'Staff clock-ins check against shift resumption times and flag late arrivals automatically.'
    ],
    actionLabel: 'Go to Front QR Gate',
    targetView: 'onboarding'
  },
  {
    id: 'staff-heads',
    badge: 'Step 2 of 6',
    title: 'Super Admin, Staff Heads & Role Assignment',
    summary:
      'Super Admin (PIN 0001) sets up Department Staff Heads (Coach, Dental Doctor, Spa, Nutrition, Finance, Procurement, Facilities) and Ordinary Staff.',
    bullets: [
      'Each staff head receives a dedicated Staff Code (e.g. THS-002), 4-digit PIN, and QR Attendance Badge.',
      'Super Admin dynamically checks/unchecks exact dashboard pages each role can access.',
      'Ordinary Staff have no dashboard login—they clock in/out strictly at the Front Gate.'
    ],
    actionLabel: 'Open Staff & Role Matrix',
    targetView: 'settings',
    quickPinUserId: 'user-super-admin'
  },
  {
    id: 'client-signup',
    badge: 'Step 3 of 6',
    title: 'Client Account Creation & QR Pass',
    summary:
      'Clients can create their own account from the Front Gate / Login screen, or be onboarded by a Coach/Admin with the 12-section Fitness Assessment.',
    bullets: [
      'Select a membership package & amount paid, assign a coach, and set a 4-digit PIN.',
      'The system automatically issues a unique Client ID (THF10001+), encrypted QR Pass, and live Client Portal.',
      'Try clicking "Create Client Account" on the Front Gate or PIN Login page.'
    ],
    actionLabel: 'Open Client Directory',
    targetView: 'clients',
    quickPinUserId: 'user-head-coach'
  },
  {
    id: 'cycle-alerts',
    badge: 'Step 4 of 6',
    title: 'Billing Countdown, 5-Day Beep & Absenteeism',
    summary:
      'Each day a client clocks in, their active cycle counts down by 1 day and attendance/streak metrics update live.',
    bullets: [
      'When remaining days drop to 5 or fewer, an audible alert beep and renewal warning fire automatically.',
      'Super Admin can run the Daily Absence Audit to detect absent clients and absent/late staff in one click.',
      'All audit notifications stream directly to the Notification Bell and Super Admin Dashboard.'
    ],
    actionLabel: 'Open Super Admin Alerts',
    targetView: 'dashboard',
    quickPinUserId: 'user-super-admin'
  },
  {
    id: 'afit',
    badge: 'Step 5 of 6',
    title: 'AFit Health Hub Body Composition Sync',
    summary:
      'Inside the Client Portal, enter the client’s AFit Profile ID to link and synchronize home smart-scale BIA readings.',
    bullets: [
      'Syncs weight, BMI, body fat %, muscle mass, body water %, visceral fat, and BMR.',
      'Works with Apple Health XML, Health Connect JSON, AFit CSV exports, or 1-click Live Handshake Simulation.',
      'Coach & Admin portals display confirmed AFit readings separately from clinical baseline tests.'
    ],
    actionLabel: 'View Client Portal',
    targetView: 'client-portal'
  },
  {
    id: 'operations',
    badge: 'Step 6 of 6',
    title: 'Enterprise Clinic Operations OS',
    summary:
      'Beyond fitness check-ins, TakeHealth FitDesk runs all multi-department approvals, expenses, inventory, and reporting.',
    bullets: [
      'Track subscription revenue vs. approved expenses across Fitness, Dental, Spa, and Nutrition.',
      'Route procurement & facilities requests through role-gated Approval Centers.',
      'Broadcast Official Circulars to every Staff and Client portal in real time.'
    ],
    actionLabel: 'Open Operations OS',
    targetView: 'operations',
    quickPinUserId: 'user-super-admin'
  }
];

interface PitchGuideOverlayProps {
  onOpenClientSignup?: () => void;
}

export const PitchGuideOverlay: React.FC<PitchGuideOverlayProps> = ({ onOpenClientSignup }) => {
  const { setActiveView, quickLoginAs, isAuthenticated } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [stepIdx, setStepIdx] = useState(0);

  const step = GUIDE_STEPS[stepIdx];

  const handleJumpToStep = () => {
    if (step.id === 'client-signup' && !isAuthenticated && onOpenClientSignup) {
      setIsOpen(false);
      onOpenClientSignup();
      return;
    }
    if (step.quickPinUserId && !isAuthenticated && step.targetView !== 'onboarding') {
      quickLoginAs(step.quickPinUserId);
    }
    if (step.targetView) {
      setActiveView(step.targetView);
    }
    setIsOpen(false);
  };

  const stepIcon =
    step.id === 'gate' ? QrCode :
    step.id === 'staff-heads' ? Users :
    step.id === 'client-signup' ? UserPlus :
    step.id === 'cycle-alerts' ? Bell :
    step.id === 'afit' ? Activity :
    Building2;

  const StepIcon = stepIcon;

  return (
    <>
      {/* Floating Tooltip Guide Launcher */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="fixed bottom-5 left-5 z-40 flex items-center gap-2 rounded-full border-2 border-[#82C326] bg-[#0B2A20] hover:bg-[#086938] px-4 py-2.5 text-xs font-black text-white shadow-2xl shadow-emerald-950/40 transition-all hover:scale-105 active:scale-95 cursor-pointer"
        title="Open TakeHealth FitDesk Interactive Walkthrough & Tooltip Guide"
      >
        <BookOpen className="h-4 w-4 text-[#82C326]" />
        <span>Tooltip Guide</span>
        <span className="rounded-full bg-[#82C326] px-1.5 py-0.5 text-[10px] font-black text-[#082418]">
          {stepIdx + 1}/{GUIDE_STEPS.length}
        </span>
      </button>

      {/* Interactive Guide Card Popover */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:justify-start p-4 sm:p-6 bg-black/40 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-3xl border-2 border-[#82C326]/70 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden animate-in fade-in duration-150">
            {/* Top Header */}
            <div className="bg-gradient-to-r from-[#0B2A20] to-[#086938] px-5 py-4 text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#82C326]/20 text-[#82C326]">
                  <Sparkles className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-wider text-[#82C326]">
                    TakeHealth FitDesk • {step.badge}
                  </p>
                  <h3 className="text-sm font-black text-white">Interactive Tooltip Guide</h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-lg p-1.5 text-emerald-100/80 hover:bg-white/10 hover:text-white cursor-pointer"
                aria-label="Close guide"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Step Dots */}
            <div className="flex items-center gap-1.5 px-5 pt-4">
              {GUIDE_STEPS.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setStepIdx(idx)}
                  className={`h-2 flex-1 rounded-full transition-all cursor-pointer ${
                    idx === stepIdx
                      ? 'bg-[#086938] dark:bg-[#82C326]'
                      : idx < stepIdx
                      ? 'bg-emerald-300 dark:bg-emerald-800'
                      : 'bg-slate-200 dark:bg-slate-700'
                  }`}
                  title={s.title}
                />
              ))}
            </div>

            {/* Content */}
            <div className="p-5 space-y-4">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-emerald-100 dark:bg-emerald-950 text-[#086938] dark:text-[#82C326]">
                  <StepIcon className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-base font-black text-slate-900 dark:text-white">
                    {step.title}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                    {step.summary}
                  </p>
                </div>
              </div>

              <ul className="space-y-2 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-800/50 p-3.5 text-xs text-slate-700 dark:text-slate-300">
                {step.bullets.map((b, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#82C326]" />
                    <span className="leading-relaxed">{b}</span>
                  </li>
                ))}
              </ul>

              {/* Jump Button */}
              <button
                type="button"
                onClick={handleJumpToStep}
                className="w-full flex items-center justify-center gap-2 rounded-2xl bg-[#82C326] hover:bg-[#91d42f] px-4 py-3 text-xs font-black text-[#082418] shadow-sm transition-all cursor-pointer"
              >
                <Compass className="h-4 w-4" />
                <span>{step.actionLabel}</span>
              </button>

              {/* Prev / Next Footer */}
              <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  disabled={stepIdx === 0}
                  onClick={() => setStepIdx(i => Math.max(0, i - 1))}
                  className="flex items-center gap-1 rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-bold text-slate-600 dark:text-slate-300 disabled:opacity-40 cursor-pointer"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  <span>Previous</span>
                </button>

                <span className="text-[11px] font-bold text-slate-400">
                  Tip: Hover any <span className="text-[#086938] dark:text-[#82C326] font-black">?</span> icon for details
                </span>

                <button
                  type="button"
                  onClick={() => {
                    if (stepIdx < GUIDE_STEPS.length - 1) {
                      setStepIdx(i => i + 1);
                    } else {
                      setIsOpen(false);
                    }
                  }}
                  className="flex items-center gap-1 rounded-xl bg-[#086938] hover:bg-[#064e29] px-3.5 py-1.5 text-xs font-black text-white cursor-pointer"
                >
                  <span>{stepIdx < GUIDE_STEPS.length - 1 ? 'Next' : 'Done'}</span>
                  <ChevronRight className="h-3.5 w-3.5 text-[#82C326]" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
