import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Member } from '../../types';
import { generateQrSvgString } from '../../utils/qrSecurity';
import { InfoTooltip } from '../common/InfoTooltip';
import {
  UserPlus,
  X,
  CheckCircle2,
  KeyRound,
  QrCode,
  ArrowRight,
  CreditCard,
  Activity,
  Sparkles,
  UserCheck
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface ClientSelfSignupModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenClientPortal?: (memberId: string) => void;
  onGoToGateWithPin?: (pin: string) => void;
}

export const ClientSelfSignupModal: React.FC<ClientSelfSignupModalProps> = ({
  isOpen,
  onClose,
  onOpenClientPortal,
  onGoToGateWithPin
}) => {
  const { plans, users, registerMember, quickLoginAs, setActiveView } = useApp();

  const coaches = users.filter(u => u.role === 'trainer');
  const defaultPlan = plans[0];

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [gender, setGender] = useState<'Male' | 'Female' | 'Other'>('Female');
  const [planId, setPlanId] = useState(defaultPlan?.id || 'plan-premium');
  const [discount, setDiscount] = useState(0);
  const [trainerId, setTrainerId] = useState(coaches[0]?.id || '');
  const [fitnessGoal, setFitnessGoal] = useState('Weight Management & Strength');
  const [currentWeight, setCurrentWeight] = useState(72);
  const [targetWeight, setTargetWeight] = useState(65);
  const [afitProfileId, setAfitProfileId] = useState('');
  const [pin, setPin] = useState(() => String(Math.floor(1000 + Math.random() * 8999)));

  const [createdMember, setCreatedMember] = useState<Member | null>(null);
  const [qrSvg, setQrSvg] = useState<string>('');

  const selectedPlan = plans.find(p => p.id === planId) || plans[0];
  const amountPaid = Math.max(0, (selectedPlan?.price || 0) - Number(discount || 0));

  useEffect(() => {
    if (isOpen && !createdMember) {
      setPlanId(plans[0]?.id || 'plan-premium');
      setTrainerId(users.find(u => u.role === 'trainer')?.id || '');
    }
  }, [isOpen, plans, users, createdMember]);

  useEffect(() => {
    if (!createdMember) return;
    generateQrSvgString(createdMember.qrCodeValue, { darkColor: '#086938' })
      .then(svg => setQrSvg(svg))
      .catch(() => {});
  }, [createdMember]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) return;

    const assignedCoach = coaches.find(c => c.id === trainerId);
    const cleanPin = /^\d{4}$/.test(pin.trim())
      ? pin.trim()
      : String(Math.floor(1000 + Math.random() * 8999));

    const newMember = registerMember({
      fullName: fullName.trim(),
      email: email.trim() || undefined,
      phone: phone.trim(),
      gender,
      currentWeight: Number(currentWeight) || 70,
      targetWeight: Number(targetWeight) || 65,
      planId: selectedPlan?.id || 'plan-premium',
      amountPaid,
      trainerId: assignedCoach?.id,
      trainerName: assignedCoach?.name,
      fitnessGoal: fitnessGoal.trim() || 'General Fitness & Health',
      afitProfileId: afitProfileId.trim() || undefined,
      pin: cleanPin
    });

    setCreatedMember(newMember);
    try {
      confetti({
        particleCount: 65,
        spread: 60,
        origin: { y: 0.65 },
        colors: ['#82C326', '#086938', '#3B82F6']
      });
    } catch {
      // ignore
    }
  };

  const handleResetAndClose = () => {
    setCreatedMember(null);
    setQrSvg('');
    setFullName('');
    setEmail('');
    setPhone('');
    setAfitProfileId('');
    setDiscount(0);
    setPin(String(Math.floor(1000 + Math.random() * 8999)));
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs">
      <div className="relative w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 px-6 py-4 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#086938] text-[#82C326]">
              <UserPlus className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-black text-slate-900 dark:text-white">
                  {createdMember ? 'Client Account Activated!' : 'Create Client Account & QR Pass'}
                </h3>
                <InfoTooltip
                  title="Self-Service & Front Desk Client Onboarding"
                  text="Clients fill in their details, pick a membership package, set a 4-digit PIN, and optionally link their AFit Profile ID. TakeHealth FitDesk immediately generates their Member ID, QR Pass, and Client Portal."
                  position="bottom"
                />
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {createdMember
                  ? 'Dedicated Member ID, 4-digit PIN, and QR Code generated automatically.'
                  : 'Complete your wellness profile to generate your Member ID, PIN, and QR Code immediately.'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleResetAndClose}
            className="rounded-xl p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-700 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Step 2: Account Issued & QR Pass Ready */}
        {createdMember ? (
          <div className="p-6 space-y-6">
            <div className="rounded-2xl border-2 border-[#82C326] bg-emerald-50/70 dark:bg-emerald-950/30 p-5 flex flex-col sm:flex-row items-center gap-6">
              <div className="rounded-2xl bg-white p-3.5 shadow-md ring-2 ring-[#086938]/20 shrink-0">
                {qrSvg ? (
                  <div
                    className="h-40 w-40 [&>svg]:h-full [&>svg]:w-full"
                    dangerouslySetInnerHTML={{ __html: qrSvg }}
                  />
                ) : (
                  <div className="h-40 w-40 flex items-center justify-center">
                    <QrCode className="h-20 w-20 text-[#086938]" />
                  </div>
                )}
              </div>

              <div className="flex-1 space-y-3 text-center sm:text-left">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#086938] px-3 py-1 text-[11px] font-black text-[#82C326]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Client Account &amp; Portal Active</span>
                </span>
                <h4 className="text-xl font-black text-slate-900 dark:text-white">
                  {createdMember.fullName}
                </h4>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                  <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-2.5">
                    <span className="text-[10px] font-bold uppercase text-slate-400">Client ID</span>
                    <p className="font-mono font-black text-[#086938] dark:text-[#82C326] text-sm">
                      {createdMember.memberNumber}
                    </p>
                  </div>
                  <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-2.5">
                    <span className="text-[10px] font-bold uppercase text-slate-400">4-Digit PIN</span>
                    <p className="font-mono font-black text-amber-600 dark:text-amber-400 text-sm">
                      {createdMember.pin}
                    </p>
                  </div>
                  <div className="col-span-2 sm:col-span-1 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-2.5">
                    <span className="text-[10px] font-bold uppercase text-slate-400">Cycle</span>
                    <p className="font-bold text-slate-900 dark:text-white text-sm">
                      {createdMember.daysRemaining} Days
                    </p>
                  </div>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300">
                  Package: <strong>{createdMember.currentPlanName}</strong> • Coach:{' '}
                  <strong>{createdMember.trainerName || 'Self-Guided'}</strong>
                  {createdMember.afitProfileId ? (
                    <>
                      {' '}• AFit ID: <span className="font-mono font-bold">{createdMember.afitProfileId}</span>
                    </>
                  ) : null}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  const id = createdMember.id;
                  handleResetAndClose();
                  if (onOpenClientPortal) {
                    onOpenClientPortal(id);
                  } else {
                    quickLoginAs(id);
                    setActiveView('client-portal');
                  }
                }}
                className="flex items-center justify-center gap-2 rounded-2xl bg-[#086938] hover:bg-[#064e29] px-5 py-3.5 text-sm font-black text-white shadow-lg cursor-pointer"
              >
                <Sparkles className="h-4 w-4 text-[#82C326]" />
                <span>Open My Client Portal</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => {
                  const issuedPin = createdMember.pin || '';
                  handleResetAndClose();
                  if (onGoToGateWithPin) {
                    onGoToGateWithPin(issuedPin);
                  } else {
                    setActiveView('onboarding');
                  }
                }}
                className="flex items-center justify-center gap-2 rounded-2xl bg-[#82C326] hover:bg-[#91d42f] px-5 py-3.5 text-sm font-black text-[#082418] shadow-md cursor-pointer"
              >
                <QrCode className="h-4 w-4" />
                <span>Test Clock-In at Gate (PIN {createdMember.pin})</span>
              </button>
            </div>
          </div>
        ) : (
          /* Step 1: Registration Form */
          <form onSubmit={handleSubmit} className="p-6 space-y-5 text-xs">
            {/* Personal Details */}
            <div className="space-y-3">
              <p className="text-[11px] font-black uppercase tracking-wider text-[#086938] dark:text-[#82C326]">
                1. Client Profile &amp; Security PIN
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={e => setFullName(e.target.value)}
                    placeholder="e.g. Chinedu Okoro"
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 font-semibold text-slate-900 dark:text-white focus:border-[#086938] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="text"
                    required
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    placeholder="+234 803 000 0000"
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 font-semibold text-slate-900 dark:text-white focus:border-[#086938] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="client@example.com"
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 font-semibold text-slate-900 dark:text-white focus:border-[#086938] focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Gender
                    </label>
                    <select
                      value={gender}
                      onChange={e => setGender(e.target.value as 'Male' | 'Female' | 'Other')}
                      className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2.5 font-semibold text-slate-900 dark:text-white"
                    >
                      <option value="Female">Female</option>
                      <option value="Male">Male</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-bold text-[#086938] dark:text-[#82C326] mb-1 flex items-center gap-1">
                      <KeyRound className="h-3.5 w-3.5" />
                      <span>4-Digit PIN *</span>
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={4}
                      value={pin}
                      onChange={e => setPin(e.target.value.replace(/\D/g, ''))}
                      className="w-full rounded-xl border-2 border-emerald-300 dark:border-emerald-700 bg-slate-50 dark:bg-slate-800 px-3 py-2.5 font-mono font-black text-[#086938] dark:text-[#82C326]"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Package Selection & Payment */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-black uppercase tracking-wider text-[#086938] dark:text-[#82C326] flex items-center gap-1.5">
                  <CreditCard className="h-3.5 w-3.5" />
                  <span>2. Select Package &amp; Amount Paid</span>
                </p>
                <span className="font-mono font-black text-sm text-[#086938] dark:text-[#82C326]">
                  Total Due: ₦{amountPaid.toLocaleString()}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                {plans.map(p => {
                  const selected = p.id === planId;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setPlanId(p.id)}
                      className={`text-left rounded-2xl border p-3 transition-all cursor-pointer ${
                        selected
                          ? 'border-[#086938] dark:border-[#82C326] bg-emerald-50/70 dark:bg-emerald-950/40 ring-2 ring-[#82C326]/40'
                          : 'border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/40 hover:border-emerald-300'
                      }`}
                    >
                      <p className="font-black text-slate-900 dark:text-white">{p.name}</p>
                      <p className="text-sm font-black text-[#086938] dark:text-[#82C326] mt-0.5">
                        ₦{p.price.toLocaleString()}
                      </p>
                      <p className="text-[10px] text-slate-500 mt-0.5">{p.cycleDays} Active Days</p>
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-1">
                    <UserCheck className="h-3.5 w-3.5 text-[#086938] dark:text-[#82C326]" />
                    <span>Assign Coach</span>
                  </label>
                  <select
                    value={trainerId}
                    onChange={e => setTrainerId(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2.5 font-semibold text-slate-900 dark:text-white"
                  >
                    <option value="">Self-Guided (No Coach)</option>
                    {coaches.map(c => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Discount Applied (₦)
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={selectedPlan?.price || 50000}
                    value={discount}
                    onChange={e => setDiscount(Number(e.target.value))}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2.5 font-bold text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Primary Goal
                  </label>
                  <input
                    type="text"
                    value={fitnessGoal}
                    onChange={e => setFitnessGoal(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2.5 font-semibold text-slate-900 dark:text-white"
                  />
                </div>
              </div>
            </div>

            {/* Baseline & AFit Hub Link */}
            <div className="rounded-2xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/40 dark:bg-emerald-950/20 p-4 space-y-3">
              <div className="flex items-center gap-1.5">
                <Activity className="h-4 w-4 text-[#086938] dark:text-[#82C326]" />
                <p className="text-[11px] font-black uppercase tracking-wider text-[#086938] dark:text-[#82C326]">
                  3. Body Baseline &amp; AFit Hub Sync Link (Optional)
                </p>
                <InfoTooltip
                  title="AFit Smart Scale Handshake"
                  text="Enter the client's AFit App Profile ID to enable automatic body composition synchronization inside their Client Portal."
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Current Weight (kg)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={currentWeight}
                    onChange={e => setCurrentWeight(Number(e.target.value))}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 font-bold text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Target Weight (kg)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={targetWeight}
                    onChange={e => setTargetWeight(Number(e.target.value))}
                    className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 font-bold text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    AFit Profile ID
                  </label>
                  <input
                    type="text"
                    value={afitProfileId}
                    onChange={e => setAfitProfileId(e.target.value)}
                    placeholder="e.g. AFIT-CHINEDU-01"
                    className="w-full rounded-xl border border-emerald-300 dark:border-emerald-700 bg-white dark:bg-slate-900 px-3 py-2 font-mono font-bold text-slate-900 dark:text-white"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onClick={handleResetAndClose}
                className="rounded-xl border border-slate-200 dark:border-slate-700 px-4 py-2.5 text-xs font-bold text-slate-600 dark:text-slate-300 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex items-center gap-2 rounded-xl bg-[#086938] hover:bg-[#064e29] px-6 py-2.5 text-xs font-black text-white shadow-md cursor-pointer"
              >
                <CheckCircle2 className="h-4 w-4 text-[#82C326]" />
                <span>Create Account, Issue PIN &amp; Generate QR Pass</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
