import { useState, useEffect, useCallback } from 'react';
import { AFIT_INTEGRATION_ENABLED, DEFAULT_REQUESTED_METRICS } from './config';
import { defaultAFitSyncManager, MemberIdentityContext } from './syncManager';
import { defaultAFitRepository } from './repository';
import { coalesceAndNormalizeSamples } from './normalizer';
import {
  AFitAdapterAvailability,
  AFitBodyCompositionRecord,
  AFitDeviceConnection,
  AFitMetricKey,
  AFitPlatform,
  AFitSyncLogEntry,
  AndroidCompatibilityStatus
} from './types';

export interface UseAFitSyncOptions {
  identity: MemberIdentityContext | null;
  onRecordConfirmed?: (record: AFitBodyCompositionRecord) => void;
}

export function useAFitSync({ identity, onRecordConfirmed }: UseAFitSyncOptions) {
  const memberId = identity?.memberId || '';

  const [connection, setConnection] = useState<AFitDeviceConnection | null>(() =>
    memberId ? defaultAFitSyncManager.getConnection(memberId) : null
  );
  const [records, setRecords] = useState<AFitBodyCompositionRecord[]>(() =>
    memberId ? defaultAFitSyncManager.getRecords(memberId) : []
  );
  const [syncLogs, setSyncLogs] = useState<AFitSyncLogEntry[]>(() =>
    memberId ? defaultAFitSyncManager.getSyncLogs(memberId) : []
  );

  const [availability, setAvailability] = useState<Record<AFitPlatform, AFitAdapterAvailability | null>>({
    ios_healthkit: null,
    android_health_connect: null,
    file_export: { available: true, runtime: 'web' }
  });

  const [isSyncing, setIsSyncing] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'info' | 'warning' | 'error';
    message: string;
  } | null>(null);

  const reloadFromStore = useCallback(() => {
    if (!memberId) {
      setConnection(null);
      setRecords([]);
      setSyncLogs([]);
      return;
    }
    setConnection(defaultAFitSyncManager.getConnection(memberId));
    setRecords(defaultAFitSyncManager.getRecords(memberId));
    setSyncLogs(defaultAFitSyncManager.getSyncLogs(memberId));
  }, [memberId]);

  useEffect(() => {
    reloadFromStore();
  }, [reloadFromStore]);

  // Check native platform runtime availability once on mount
  useEffect(() => {
    let active = true;
    Promise.all([
      defaultAFitSyncManager.checkPlatformAvailability('ios_healthkit'),
      defaultAFitSyncManager.checkPlatformAvailability('android_health_connect')
    ]).then(([iosAvail, androidAvail]) => {
      if (!active) return;
      setAvailability({
        ios_healthkit: iosAvail,
        android_health_connect: androidAvail,
        file_export: { available: true, runtime: 'web' }
      });
    });
    return () => {
      active = false;
    };
  }, []);

  const connect = useCallback(
    async (
      platform: AFitPlatform,
      requestedMetrics: AFitMetricKey[] = DEFAULT_REQUESTED_METRICS,
      opts?: {
        autoSyncOnOpen?: boolean;
        backgroundSyncEnabled?: boolean;
        sharedHouseholdMode?: boolean;
      }
    ) => {
      if (!identity) return;
      setIsSyncing(true);
      setFeedback(null);
      try {
        const res = await defaultAFitSyncManager.connect(identity, platform, requestedMetrics, opts);
        reloadFromStore();

        setFeedback({
          type: res.connection.status === 'permission_revoked' ? 'warning' : 'info',
          message:
            res.platformNote ||
            `Connected AFit via ${
              platform === 'ios_healthkit'
                ? 'Apple HealthKit (iPhone)'
                : platform === 'android_health_connect'
                ? 'Android Health Connect'
                : 'AFit Report / Health Export Upload'
            }.`
        });
      } catch (err) {
        setFeedback({
          type: 'error',
          message: err instanceof Error ? err.message : 'Unable to connect AFit.'
        });
      } finally {
        setIsSyncing(false);
      }
    },
    [identity, reloadFromStore]
  );

  const synchronizeNow = useCallback(
    async (
      trigger: 'manual' | 'automatic' | 'background' | 'initial_historical' = 'manual',
      lookbackDays?: number
    ) => {
      if (!identity) return;
      setIsSyncing(true);
      if (trigger === 'manual' || trigger === 'initial_historical') {
        setFeedback(null);
      }
      try {
        const res = await defaultAFitSyncManager.synchronize(identity, trigger, lookbackDays);
        reloadFromStore();

        if (res.newlyConfirmed.length > 0 && onRecordConfirmed) {
          onRecordConfirmed(res.newlyConfirmed[0]);
        }

        if (res.log.status === 'failed' || res.log.status === 'permission_revoked') {
          setFeedback({
            type: res.log.status === 'permission_revoked' ? 'warning' : 'error',
            message: res.platformNotice || res.log.errorMessage || 'Synchronization did not complete.'
          });
        } else {
          const summary = `Synced ${res.log.recordsImported} confirmed reading(s), ${res.log.recordsPendingReview} awaiting ownership confirmation, ${res.log.duplicatesSkipped} duplicate(s) skipped.`;
          setFeedback({
            type: res.log.recordsPendingReview > 0 ? 'warning' : 'success',
            message: res.platformNotice ? `${summary} ${res.platformNotice}` : summary
          });
        }
      } catch (err) {
        setFeedback({
          type: 'error',
          message: err instanceof Error ? err.message : 'Synchronization failed.'
        });
      } finally {
        setIsSyncing(false);
      }
    },
    [identity, onRecordConfirmed, reloadFromStore]
  );

  /**
   * Simulates an instant AFit Smart Scale BIA reading during live investor/client pitches
   * using the client's linked AFit Profile ID so trends, tables, and Client/Coach KPIs update immediately.
   */
  const simulateDemoSync = useCallback(
    async (overrideProfileId?: string) => {
      if (!identity) return;
      setIsSyncing(true);
      setFeedback(null);
      try {
        const nowIso = new Date().toISOString();
        const existing = defaultAFitSyncManager.getRecords(identity.memberId);
        const latestConfirmed = existing.find(r => r.ownershipStatus === 'confirmed');
        const baseWeight = latestConfirmed?.weightKg ?? identity.currentWeightKg ?? 70.0;
        const baseFat = latestConfirmed?.bodyFatPct ?? 24.5;
        const baseMuscle = latestConfirmed?.muscleMassKg ?? 27.2;

        // Realistic progressive gym weigh-in delta (-0.2 to -0.4 kg fat, +0.1 kg muscle)
        const nextWeight = Number(Math.max(40, baseWeight - 0.3).toFixed(1));
        const nextFat = Number(Math.max(8, baseFat - 0.2).toFixed(1));
        const nextMuscle = Number((baseMuscle + 0.1).toFixed(1));
        const nextBmi = Number((nextWeight / (1.68 * 1.68)).toFixed(1));
        const nextWater = Number((54.5 + Math.random() * 0.6).toFixed(1));
        const nextBmr = Math.round(1450 + nextMuscle * 11);

        let conn = defaultAFitSyncManager.getConnection(identity.memberId);
        if (!conn) {
          conn = {
            id: `afit-conn-${Date.now()}`,
            userId: identity.userId,
            memberId: identity.memberId,
            memberNumber: identity.memberNumber,
            platform: 'ios_healthkit',
            status: 'connected',
            requestedMetrics: DEFAULT_REQUESTED_METRICS,
            grantedMetrics: DEFAULT_REQUESTED_METRICS,
            deniedMetrics: [],
            autoSyncOnOpen: true,
            backgroundSyncEnabled: true,
            sharedHouseholdMode: false,
            androidCompatibilityStatus: 'verified_supported',
            connectedAt: nowIso,
            updatedAt: nowIso
          };
        }

        const profileLabel =
          (overrideProfileId || identity.afitProfileId || '').trim() ||
          `AFIT-${identity.memberNumber}`;
        const syncLogId = `afit-demo-sync-${Date.now()}`;
        const sourcePlatform: AFitPlatform =
          conn.platform === 'file_export' ? 'ios_healthkit' : conn.platform;

        const { records: normalized } = coalesceAndNormalizeSamples({
          samples: [
            {
              metric: 'weightKg',
              value: nextWeight,
              unit: 'kg',
              measuredAt: nowIso,
              sourceAppName: 'AFit Health Hub',
              sourceDeviceModel: 'AFit Pro Smart BIA Scale',
              sourceProfileLabel: profileLabel
            },
            {
              metric: 'bmi',
              value: nextBmi,
              unit: 'kg/m2',
              measuredAt: nowIso,
              sourceAppName: 'AFit Health Hub',
              sourceProfileLabel: profileLabel
            },
            {
              metric: 'bodyFatPct',
              value: nextFat,
              unit: '%',
              measuredAt: nowIso,
              sourceAppName: 'AFit Health Hub',
              sourceProfileLabel: profileLabel
            },
            {
              metric: 'muscleMassKg',
              value: nextMuscle,
              unit: 'kg',
              measuredAt: nowIso,
              sourceAppName: 'AFit Health Hub',
              sourceProfileLabel: profileLabel
            },
            {
              metric: 'bodyWaterPct',
              value: nextWater,
              unit: '%',
              measuredAt: nowIso,
              sourceAppName: 'AFit Health Hub',
              sourceProfileLabel: profileLabel
            },
            {
              metric: 'visceralFatLevel',
              value: 6,
              unit: 'level',
              measuredAt: nowIso,
              sourceAppName: 'AFit Health Hub',
              sourceProfileLabel: profileLabel
            },
            {
              metric: 'basalMetabolicRateKcal',
              value: nextBmr,
              unit: 'kcal/day',
              measuredAt: nowIso,
              sourceAppName: 'AFit Health Hub',
              sourceProfileLabel: profileLabel
            }
          ],
          userId: identity.userId,
          memberId: identity.memberId,
          memberNumber: identity.memberNumber,
          memberFullName: identity.fullName,
          memberBaselineWeightKg: baseWeight,
          sourcePlatform,
          syncLogId,
          sharedHouseholdMode: false,
          platformUnavailableMetrics: []
        });

        const confirmedList = normalized.map(rec => ({
          ...rec,
          ownershipStatus: 'confirmed' as const,
          ambiguityReason: undefined,
          confirmedByUserId: identity.userId,
          confirmedAt: nowIso
        }));

        defaultAFitRepository.saveRecords(confirmedList);

        const log: AFitSyncLogEntry = {
          id: syncLogId,
          connectionId: conn.id,
          userId: identity.userId,
          memberId: identity.memberId,
          memberNumber: identity.memberNumber,
          platform: sourcePlatform,
          syncType: 'manual',
          windowStart: nowIso,
          windowEnd: nowIso,
          startedAt: nowIso,
          completedAt: nowIso,
          status: 'success',
          recordsFetched: confirmedList.length,
          recordsImported: confirmedList.length,
          recordsPendingReview: 0,
          duplicatesSkipped: 0,
          invalidSamplesSkipped: 0,
          metricsSynced: confirmedList[0]?.availableMetrics || [],
          unavailableMetrics: [],
          retryCount: 0,
          notes: `AFit Hub handshake synced reading for ${profileLabel}: ${nextWeight} kg • ${nextFat}% BF • ${nextMuscle} kg muscle.`
        };

        defaultAFitRepository.appendSyncLog(log);
        defaultAFitRepository.saveConnection({
          ...conn,
          status: 'connected',
          lastSyncAt: nowIso,
          lastSyncCursor: nowIso,
          lastSyncStatus: 'success',
          lastSyncTrigger: 'manual',
          updatedAt: nowIso
        });

        reloadFromStore();

        if (confirmedList[0] && onRecordConfirmed) {
          onRecordConfirmed(confirmedList[0]);
        }

        setFeedback({
          type: 'success',
          message: `AFit Health Hub handshake completed for ${profileLabel}: ${nextWeight} kg, ${nextFat}% body fat, ${nextMuscle} kg muscle synced.`
        });
      } finally {
        setIsSyncing(false);
      }
    },
    [identity, onRecordConfirmed, reloadFromStore]
  );

  // Automatic sync on app open / foreground resume when connected to native HealthKit / Health Connect
  useEffect(() => {
    if (!AFIT_INTEGRATION_ENABLED || !identity || !connection) return;
    if (connection.status !== 'connected' || !connection.autoSyncOnOpen) return;
    if (connection.platform === 'file_export') return;

    const platformAvail = availability[connection.platform];
    if (!platformAvail?.available) return;

    const handleResume = () => {
      if (document.visibilityState === 'visible') {
        synchronizeNow('automatic');
      }
    };

    document.addEventListener('visibilitychange', handleResume);
    return () => {
      document.removeEventListener('visibilitychange', handleResume);
    };
  }, [identity, connection, availability, synchronizeNow]);

  const importExportFile = useCallback(
    async (file: File) => {
      if (!identity) return;
      setIsSyncing(true);
      setFeedback(null);
      try {
        const text = await file.text();
        const res = defaultAFitSyncManager.importHealthExportFile(identity, file.name, text);
        reloadFromStore();

        if (res.newlyConfirmed.length > 0 && onRecordConfirmed) {
          onRecordConfirmed(res.newlyConfirmed[0]);
        }

        const msg = `Imported ${res.log.recordsImported} confirmed reading(s)${
          res.log.recordsPendingReview > 0
            ? `, ${res.log.recordsPendingReview} pending household ownership confirmation`
            : ''
        }${res.log.duplicatesSkipped > 0 ? `, ${res.log.duplicatesSkipped} duplicate(s) skipped` : ''}.`;

        setFeedback({
          type: res.log.recordsPendingReview > 0 ? 'warning' : 'success',
          message: res.platformNotice ? `${msg} ${res.platformNotice}` : msg
        });
      } catch (err) {
        setFeedback({
          type: 'error',
          message: err instanceof Error ? err.message : 'Unable to parse uploaded health export file.'
        });
      } finally {
        setIsSyncing(false);
      }
    },
    [identity, onRecordConfirmed, reloadFromStore]
  );

  const updatePreferences = useCallback(
    async (
      updates: Partial<{
        requestedMetrics: AFitMetricKey[];
        grantedMetrics: AFitMetricKey[];
        autoSyncOnOpen: boolean;
        backgroundSyncEnabled: boolean;
        sharedHouseholdMode: boolean;
        androidCompatibilityStatus: AndroidCompatibilityStatus;
      }>
    ) => {
      if (!memberId) return;
      defaultAFitSyncManager.updatePreferences(memberId, updates);
      reloadFromStore();
    },
    [memberId, reloadFromStore]
  );

  const refreshPermissions = useCallback(async () => {
    if (!identity) return;
    setIsSyncing(true);
    try {
      const res = await defaultAFitSyncManager.refreshPermissions(identity);
      reloadFromStore();
      if (res.platformNote) {
        setFeedback({ type: 'info', message: res.platformNote });
      }
    } finally {
      setIsSyncing(false);
    }
  }, [identity, reloadFromStore]);

  const confirmPendingRecord = useCallback(
    async (recordId: string) => {
      if (!identity) return;
      const confirmed = defaultAFitSyncManager.confirmPendingRecord(recordId, identity.userId);
      reloadFromStore();

      const target = confirmed || records.find(r => r.id === recordId);
      if (target && onRecordConfirmed) {
        onRecordConfirmed({ ...target, ownershipStatus: 'confirmed' });
      }
      setFeedback({
        type: 'success',
        message: 'Reading confirmed and saved to your personal Wellness_OS health record.'
      });
    },
    [identity, onRecordConfirmed, reloadFromStore, records]
  );

  const rejectPendingRecord = useCallback(
    async (recordId: string) => {
      defaultAFitSyncManager.rejectPendingRecord(recordId);
      reloadFromStore();
      setFeedback({
        type: 'info',
        message: 'Ambiguous reading dismissed and excluded from your personal health record.'
      });
    },
    [reloadFromStore]
  );

  const disconnect = useCallback(
    async (keepConfirmedRecords = true) => {
      if (!memberId) return;
      defaultAFitSyncManager.disconnect(memberId, keepConfirmedRecords);
      reloadFromStore();
      setFeedback({
        type: 'info',
        message: keepConfirmedRecords
          ? 'AFit disconnected. Previously confirmed body composition records remain preserved.'
          : 'AFit disconnected and local AFit sync cache cleared.'
      });
    },
    [memberId, reloadFromStore]
  );

  const confirmedRecords = records.filter(r => r.ownershipStatus === 'confirmed');
  const pendingReviewRecords = records.filter(r => r.ownershipStatus === 'pending_review');

  return {
    enabled: AFIT_INTEGRATION_ENABLED,
    connection,
    confirmedRecords,
    pendingReviewRecords,
    syncLogs,
    availability,
    isSyncing,
    feedback,
    clearFeedback: () => setFeedback(null),
    // Actions
    connect,
    synchronizeNow,
    simulateDemoSync,
    importExportFile,
    updatePreferences,
    refreshPermissions,
    confirmPendingRecord,
    rejectPendingRecord,
    disconnect
  };
}
