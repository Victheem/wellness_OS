import React, { useEffect, useState } from 'react';
import { Bluetooth, Cloud, Info, LogIn } from 'lucide-react';
import { AFIT_BIA_DISCLAIMER, AFIT_INTEGRATION_ENABLED } from '../config';
import { defaultAFitSyncManager } from '../syncManager';
import { AFitBodyCompositionRecord } from '../types';
import {
  signInWithGoogleForCloudSync,
  subscribeCloudAuth
} from '../cloud/firebaseClient';
import { fetchMemberCloudRecordsForStaff } from '../cloud/firestoreRepository';

interface AFitStaffMeasurementsPanelProps {
  memberId: string;
  memberNumber?: string;
  memberName: string;
}

function formatDateTime(iso?: string): string {
  if (!iso) return 'Never';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

/**
 * Read-only additive panel inside Staff Member Profile -> Measurements tab.
 * Separates confirmed AFit home BIA scale imports cleanly from coach-recorded clinical assessments,
 * and reads live synced client records from Cloud Firestore when staff sign in with Google Cloud Sync.
 */
export const AFitStaffMeasurementsPanel: React.FC<AFitStaffMeasurementsPanelProps> = ({
  memberId,
  memberNumber,
  memberName
}) => {
  const [cloudEmail, setCloudEmail] = useState<string | null>(null);
  const [cloudRecords, setCloudRecords] = useState<AFitBodyCompositionRecord[]>([]);
  const [loadingCloud, setLoadingCloud] = useState(false);

  useEffect(() => {
    const unsub = subscribeCloudAuth(user => {
      setCloudEmail(user?.email || null);
    });
    return unsub;
  }, []);

  useEffect(() => {
    if (!cloudEmail || !memberNumber) {
      setCloudRecords([]);
      return;
    }
    let active = true;
    setLoadingCloud(true);
    fetchMemberCloudRecordsForStaff(memberNumber)
      .then(recs => {
        if (active) setCloudRecords(recs);
      })
      .finally(() => {
        if (active) setLoadingCloud(false);
      });
    return () => {
      active = false;
    };
  }, [cloudEmail, memberNumber]);

  if (!AFIT_INTEGRATION_ENABLED) return null;

  const connection = defaultAFitSyncManager.getConnection(memberId);
  const localConfirmed = defaultAFitSyncManager
    .getRecords(memberId)
    .filter(r => r.ownershipStatus === 'confirmed');

  // Merge cloud + local confirmed records by dedupKey/id
  const mergedMap = new Map<string, AFitBodyCompositionRecord>();
  for (const r of localConfirmed) mergedMap.set(r.dedupKey || r.id, r);
  for (const r of cloudRecords) mergedMap.set(r.dedupKey || r.id, r);
  const confirmedRecords = Array.from(mergedMap.values()).sort((a, b) =>
    b.measuredAt.localeCompare(a.measuredAt)
  );

  const handleStaffCloudSignIn = async () => {
    try {
      await signInWithGoogleForCloudSync();
    } catch (err) {
      console.warn('[AFitStaff] Cloud sign-in cancelled or failed:', err);
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className="rounded-xl bg-emerald-100 p-2 text-[#15803D]">
            <Bluetooth className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-slate-900">
              AFit Smart Scale Synced Readings (Home BIA)
            </h3>
            <p className="text-xs text-slate-500">
              Confirmed home measurements synced by {memberName} — kept separate from clinical onboarding assessments.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {cloudEmail ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-3 py-1 text-[11px] font-bold text-blue-700">
              <Cloud className="h-3.5 w-3.5" />
              {loadingCloud ? 'Loading Cloud DB...' : `Cloud DB Connected (${cloudRecords.length} cloud)`}
            </span>
          ) : (
            <button
              type="button"
              onClick={handleStaffCloudSignIn}
              className="inline-flex items-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 text-[11px] font-bold text-blue-800 cursor-pointer"
            >
              <LogIn className="h-3.5 w-3.5" />
              <span>Sign in for Cloud Readings</span>
            </button>
          )}

          <span
            className={`rounded-full px-3 py-1 text-[11px] font-bold ${
              connection?.status === 'connected' || cloudRecords.length > 0
                ? 'bg-emerald-100 text-[#15803D]'
                : 'bg-slate-100 text-slate-500'
            }`}
          >
            {connection?.status === 'connected'
              ? `Connected • Last sync ${formatDateTime(connection.lastSyncAt)}`
              : cloudRecords.length > 0
              ? `Cloud Synced • ${formatDateTime(cloudRecords[0].measuredAt)}`
              : 'No AFit Scale Connected'}
          </span>
        </div>
      </div>

      {confirmedRecords.length === 0 ? (
        <p className="text-xs text-slate-400 py-4 text-center rounded-xl bg-slate-50">
          No confirmed AFit Smart Scale measurements synced for this client yet.
        </p>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-[10px] font-bold uppercase text-slate-400 border-b border-slate-200">
              <tr>
                <th className="py-2.5 pl-4 pr-2">Original Measurement Date</th>
                <th className="px-2 py-2.5">Weight</th>
                <th className="px-2 py-2.5">BMI</th>
                <th className="px-2 py-2.5">Body Fat %</th>
                <th className="px-2 py-2.5">Muscle / Lean Mass</th>
                <th className="px-2 py-2.5">Water / Bone / Visceral / BMR</th>
                <th className="py-2.5 pl-2 pr-4">Source &amp; Method</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {confirmedRecords.slice(0, 12).map(rec => (
                <tr key={rec.id} className="hover:bg-slate-50">
                  <td className="py-2.5 pl-4 pr-2 font-mono font-bold text-slate-800 whitespace-nowrap">
                    {formatDateTime(rec.measuredAt)}
                  </td>
                  <td className="px-2 py-2.5 font-mono font-bold text-slate-900">
                    {rec.weightKg !== undefined ? `${rec.weightKg} kg` : '—'}
                  </td>
                  <td className="px-2 py-2.5 font-mono text-slate-700">
                    {rec.bmi !== undefined ? rec.bmi : '—'}
                  </td>
                  <td className="px-2 py-2.5 font-mono font-bold text-amber-700">
                    {rec.bodyFatPct !== undefined ? `${rec.bodyFatPct}%` : '—'}
                  </td>
                  <td className="px-2 py-2.5 font-mono font-bold text-[#15803D]">
                    {rec.muscleMassKg !== undefined
                      ? `${rec.muscleMassKg} kg`
                      : rec.skeletalMuscleMassKg !== undefined
                      ? `${rec.skeletalMuscleMassKg} kg`
                      : rec.leanBodyMassKg !== undefined
                      ? `${rec.leanBodyMassKg} kg`
                      : '—'}
                  </td>
                  <td className="px-2 py-2.5 text-[11px] text-slate-600">
                    {[
                      rec.bodyWaterPct !== undefined ? `Water ${rec.bodyWaterPct}%` : null,
                      rec.bodyWaterKg !== undefined ? `Water ${rec.bodyWaterKg}kg` : null,
                      rec.boneMassKg !== undefined ? `Bone ${rec.boneMassKg}kg` : null,
                      rec.visceralFatLevel !== undefined ? `Visceral ${rec.visceralFatLevel}` : null,
                      rec.basalMetabolicRateKcal !== undefined ? `BMR ${rec.basalMetabolicRateKcal} kcal` : null
                    ]
                      .filter(Boolean)
                      .join(' • ') || '—'}
                  </td>
                  <td className="py-2.5 pl-2 pr-4 text-[11px] text-slate-500">
                    <span className="font-semibold text-slate-700">{rec.sourceAppName}</span>
                    <span className="block text-[10px]">{rec.measurementMethod}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="flex items-start gap-2 rounded-xl bg-slate-50 p-3 text-[11px] text-slate-500">
        <Info className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />
        <p>{AFIT_BIA_DISCLAIMER}</p>
      </div>
    </div>
  );
};
