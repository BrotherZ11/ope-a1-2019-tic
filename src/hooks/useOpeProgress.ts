import { useCallback, useEffect, useRef, useState } from 'react';
import type {
  SecondExerciseAttempt,
  SimulacroAttempt,
  TopicStatus,
  UserProgressState,
} from '../types/ope';
import {
  SyncConfig,
  decodeProgressFromHash,
  fetchGitHubLogin,
  findOrCreateSyncGist,
  loadSyncConfig,
  mergeProgressStates,
  pullFromGist,
  pushToGist,
  saveSyncConfig,
} from '../utils/cloudSync';

const STORAGE_KEY = 'ope_a1_2019_state_v1';

const DEFAULT_STATE: UserProgressState = {
  topicStatus: {},
  topicNotes: {},
  completedPlanDays: [],
  completedPlanTasks: {},
  wrongBank: {},
  favoriteQuestionIds: [],
  simulacroHistory: [],
  secondExerciseHistory: [],
  quickQuizStats: {
    totalAnswered: 0,
    totalCorrect: 0,
    totalWrong: 0,
  },
};

function loadInitialState(): UserProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<UserProgressState>;
    return {
      ...DEFAULT_STATE,
      ...parsed,
      quickQuizStats: {
        ...DEFAULT_STATE.quickQuizStats,
        ...(parsed.quickQuizStats || {}),
      },
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export type SyncStatus = 'local' | 'syncing' | 'synced' | 'error';

export function useOpeProgress() {
  const [state, setState] = useState<UserProgressState>(loadInitialState);
  const [syncConfig, setSyncConfig] = useState<SyncConfig | null>(loadSyncConfig);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>(() =>
    loadSyncConfig() ? 'synced' : 'local'
  );
  const [syncError, setSyncError] = useState<string | null>(null);
  const [lastSyncedIso, setLastSyncedIso] = useState<string | null>(
    () => loadSyncConfig()?.lastSyncedIso || null
  );
  const [syncNotice, setSyncNotice] = useState<string | null>(null);

  const stateRef = useRef<UserProgressState>(state);
  const syncConfigRef = useRef<SyncConfig | null>(syncConfig);
  const lastPushedSnapshotRef = useRef<string>('');
  const lastSyncAttemptMsRef = useRef<number>(0);
  const isSyncingRef = useRef<boolean>(false);
  const hasHydratedRemoteRef = useRef<boolean>(false);

  stateRef.current = state;
  syncConfigRef.current = syncConfig;

  const updateState = useCallback(
    (updater: (prev: UserProgressState) => UserProgressState) => {
      setState((prev) => {
        const next = updater(prev);
        return {
          ...next,
          updatedAt: new Date().toISOString(),
        };
      });
    },
    []
  );

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors silently
    }
  }, [state]);

  const clearSyncNotice = useCallback(() => {
    setSyncNotice(null);
  }, []);

  const mergeImportedState = useCallback((partial: Partial<UserProgressState>) => {
    setState((prev) => {
      const merged = mergeProgressStates(prev, partial);
      return {
        ...merged,
        updatedAt: new Date().toISOString(),
      };
    });
  }, []);

  const syncWithGist = useCallback(async (cfgOverride?: SyncConfig): Promise<boolean> => {
    const activeCfg = cfgOverride || syncConfigRef.current;
    if (!activeCfg || !activeCfg.token || isSyncingRef.current) return false;

    isSyncingRef.current = true;
    lastSyncAttemptMsRef.current = Date.now();
    setSyncStatus('syncing');
    setSyncError(null);

    try {
      let gistId = activeCfg.gistId;
      let accountLogin = activeCfg.accountLogin;
      let remoteState: Partial<UserProgressState> | null = null;

      if (!gistId) {
        const res = await findOrCreateSyncGist(activeCfg.token, stateRef.current);
        gistId = res.gistId;
        remoteState = res.remoteState;
        if (!accountLogin) {
          accountLogin = await fetchGitHubLogin(activeCfg.token);
        }
      } else {
        try {
          remoteState = await pullFromGist(activeCfg.token, gistId);
        } catch (err) {
          const msg = err instanceof Error ? err.message : String(err);
          if (msg.includes('No se encontró')) {
            const res = await findOrCreateSyncGist(activeCfg.token, stateRef.current);
            gistId = res.gistId;
            remoteState = res.remoteState;
          } else {
            throw err;
          }
        }
      }

      const localSnapshot = stateRef.current;
      const merged = remoteState
        ? mergeProgressStates(localSnapshot, remoteState)
        : { ...localSnapshot, updatedAt: localSnapshot.updatedAt || new Date().toISOString() };

      const mergedJson = JSON.stringify(merged);
      const remoteJson = remoteState ? JSON.stringify(mergeProgressStates(DEFAULT_STATE, remoteState)) : '';

      if (mergedJson !== JSON.stringify(localSnapshot)) {
        setState(merged);
      }

      if (!remoteState || mergedJson !== remoteJson) {
        await pushToGist(activeCfg.token, gistId, merged);
      }

      lastPushedSnapshotRef.current = mergedJson;
      const nowIso = new Date().toISOString();
      const updatedCfg: SyncConfig = {
        token: activeCfg.token,
        gistId,
        lastSyncedIso: nowIso,
        accountLogin,
      };
      setSyncConfig(updatedCfg);
      saveSyncConfig(updatedCfg);
      setLastSyncedIso(nowIso);
      setSyncStatus('synced');
      hasHydratedRemoteRef.current = true;
      return true;
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Error sincronizando con GitHub Gist.';
      setSyncError(msg);
      setSyncStatus('error');
      return false;
    } finally {
      isSyncingRef.current = false;
    }
  }, []);

  const connectGitHubSync = useCallback(
    async (rawToken: string): Promise<{ ok: boolean; error?: string }> => {
      const token = rawToken.trim();
      if (!token) {
        return { ok: false, error: 'Introduce un token personal de GitHub con permiso "gist".' };
      }
      const nextCfg: SyncConfig = { token };
      setSyncConfig(nextCfg);
      syncConfigRef.current = nextCfg;
      const ok = await syncWithGist(nextCfg);
      if (ok) {
        setSyncNotice('Sincronización automática en GitHub Gist privado activada y al día.');
        return { ok: true };
      }
      setSyncConfig(null);
      syncConfigRef.current = null;
      saveSyncConfig(null);
      return { ok: false, error: 'No se pudo conectar con GitHub. Revisa que el token tenga el permiso "gist".' };
    },
    [syncWithGist]
  );

  const disconnectGitHubSync = useCallback(() => {
    setSyncConfig(null);
    syncConfigRef.current = null;
    saveSyncConfig(null);
    setSyncStatus('local');
    setSyncError(null);
    setLastSyncedIso(null);
    hasHydratedRemoteRef.current = false;
    lastPushedSnapshotRef.current = '';
    setSyncNotice('Sincronización en la nube desconectada. Tu progreso local sigue intacto.');
  }, []);

  const syncNow = useCallback(async () => {
    const ok = await syncWithGist();
    if (ok) {
      setSyncNotice('Progreso sincronizado correctamente entre este dispositivo y la nube.');
    }
  }, [syncWithGist]);

  // 1. Al montar: detectar enlace #sync=... y luego sincronizar con Gist si está configurado
  useEffect(() => {
    let cancelled = false;
    const init = async () => {
      if (window.location.hash && window.location.hash.startsWith('#sync=')) {
        const imported = await decodeProgressFromHash(window.location.hash);
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
        if (imported && !cancelled) {
          setState((prev) => {
            const merged = mergeProgressStates(prev, imported);
            return {
              ...merged,
              updatedAt: new Date().toISOString(),
            };
          });
          setSyncNotice('¡Progreso transferido y fusionado correctamente en este dispositivo!');
        } else if (!cancelled) {
          setSyncNotice('No se pudo leer el enlace de transferencia. Prueba con JSON o GitHub Sync.');
        }
      }

      if (!cancelled && syncConfigRef.current?.token) {
        await syncWithGist(syncConfigRef.current);
      }
    };
    init();
    return () => {
      cancelled = true;
    };
  }, [syncWithGist]);

  // 2. Auto-push con debounce de 2.5s cuando cambia el estado y hay Gist conectado
  useEffect(() => {
    const cfg = syncConfigRef.current;
    if (!cfg || !cfg.token || !cfg.gistId || !hasHydratedRemoteRef.current) return;

    const currentSnapshot = JSON.stringify(state);
    if (currentSnapshot === lastPushedSnapshotRef.current) return;

    const timer = window.setTimeout(async () => {
      if (isSyncingRef.current || !syncConfigRef.current?.gistId) return;
      isSyncingRef.current = true;
      setSyncStatus('syncing');
      setSyncError(null);
      try {
        await pushToGist(syncConfigRef.current.token, syncConfigRef.current.gistId, stateRef.current);
        lastPushedSnapshotRef.current = JSON.stringify(stateRef.current);
        const nowIso = new Date().toISOString();
        const updatedCfg: SyncConfig = {
          ...syncConfigRef.current,
          lastSyncedIso: nowIso,
        };
        setSyncConfig(updatedCfg);
        saveSyncConfig(updatedCfg);
        setLastSyncedIso(nowIso);
        setSyncStatus('synced');
      } catch (err) {
        setSyncError(err instanceof Error ? err.message : 'Error guardando en la nube.');
        setSyncStatus('error');
      } finally {
        isSyncingRef.current = false;
      }
    }, 2500);

    return () => window.clearTimeout(timer);
  }, [state]);

  // 3. Al volver a enfocar la pestaña (móvil/PC) traer cambios si han pasado >30s
  useEffect(() => {
    const onVisibilityChange = () => {
      if (document.visibilityState !== 'visible') return;
      if (!syncConfigRef.current?.token) return;
      if (Date.now() - lastSyncAttemptMsRef.current < 30_000) return;
      syncWithGist(syncConfigRef.current);
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => document.removeEventListener('visibilitychange', onVisibilityChange);
  }, [syncWithGist]);

  const setTopicStatus = useCallback(
    (topicId: string, status: TopicStatus) => {
      updateState((prev) => ({
        ...prev,
        topicStatus: { ...prev.topicStatus, [topicId]: status },
      }));
    },
    [updateState]
  );

  const setTopicNote = useCallback(
    (topicId: string, note: string) => {
      updateState((prev) => ({
        ...prev,
        topicNotes: { ...prev.topicNotes, [topicId]: note },
      }));
    },
    [updateState]
  );

  const togglePlanDay = useCallback(
    (day: number) => {
      updateState((prev) => {
        const exists = prev.completedPlanDays.includes(day);
        return {
          ...prev,
          completedPlanDays: exists
            ? prev.completedPlanDays.filter((d) => d !== day)
            : [...prev.completedPlanDays, day],
        };
      });
    },
    [updateState]
  );

  const togglePlanTask = useCallback(
    (day: number, taskIdx: number) => {
      const key = `${day}-${taskIdx}`;
      updateState((prev) => ({
        ...prev,
        completedPlanTasks: {
          ...prev.completedPlanTasks,
          [key]: !prev.completedPlanTasks[key],
        },
      }));
    },
    [updateState]
  );

  const recordAnswerOutcome = useCallback(
    (questionId: string, isCorrect: boolean, countInQuickStats = true) => {
      updateState((prev) => {
        const nextWrongBank = { ...prev.wrongBank };
        if (isCorrect) {
          if (nextWrongBank[questionId]) {
            const newStreak = nextWrongBank[questionId].consecutiveCorrectOnRetry + 1;
            if (newStreak >= 2) {
              delete nextWrongBank[questionId];
            } else {
              nextWrongBank[questionId] = {
                ...nextWrongBank[questionId],
                consecutiveCorrectOnRetry: newStreak,
              };
            }
          }
        } else {
          const existing = nextWrongBank[questionId];
          nextWrongBank[questionId] = {
            questionId,
            wrongCount: (existing?.wrongCount || 0) + 1,
            consecutiveCorrectOnRetry: 0,
            lastWrongIso: new Date().toISOString(),
          };
        }

        const nextStats = countInQuickStats
          ? {
              totalAnswered: prev.quickQuizStats.totalAnswered + 1,
              totalCorrect: prev.quickQuizStats.totalCorrect + (isCorrect ? 1 : 0),
              totalWrong: prev.quickQuizStats.totalWrong + (isCorrect ? 0 : 1),
            }
          : prev.quickQuizStats;

        return {
          ...prev,
          wrongBank: nextWrongBank,
          quickQuizStats: nextStats,
        };
      });
    },
    [updateState]
  );

  const registerWrongQuestionsBatch = useCallback(
    (wrongIds: string[], correctIds: string[]) => {
      updateState((prev) => {
        const nextWrongBank = { ...prev.wrongBank };
        const now = new Date().toISOString();

        for (const qid of wrongIds) {
          const existing = nextWrongBank[qid];
          nextWrongBank[qid] = {
            questionId: qid,
            wrongCount: (existing?.wrongCount || 0) + 1,
            consecutiveCorrectOnRetry: 0,
            lastWrongIso: now,
          };
        }

        for (const qid of correctIds) {
          if (nextWrongBank[qid]) {
            const newStreak = nextWrongBank[qid].consecutiveCorrectOnRetry + 1;
            if (newStreak >= 2) {
              delete nextWrongBank[qid];
            } else {
              nextWrongBank[qid] = {
                ...nextWrongBank[qid],
                consecutiveCorrectOnRetry: newStreak,
              };
            }
          }
        }

        return { ...prev, wrongBank: nextWrongBank };
      });
    },
    [updateState]
  );

  const removeWrongQuestion = useCallback(
    (questionId: string) => {
      updateState((prev) => {
        const next = { ...prev.wrongBank };
        delete next[questionId];
        return { ...prev, wrongBank: next };
      });
    },
    [updateState]
  );

  const toggleFavoriteQuestion = useCallback(
    (questionId: string) => {
      updateState((prev) => {
        const exists = prev.favoriteQuestionIds.includes(questionId);
        return {
          ...prev,
          favoriteQuestionIds: exists
            ? prev.favoriteQuestionIds.filter((id) => id !== questionId)
            : [...prev.favoriteQuestionIds, questionId],
        };
      });
    },
    [updateState]
  );

  const addSimulacroAttempt = useCallback(
    (attempt: SimulacroAttempt) => {
      updateState((prev) => ({
        ...prev,
        simulacroHistory: [attempt, ...prev.simulacroHistory].slice(0, 40),
      }));
    },
    [updateState]
  );

  const addSecondExerciseAttempt = useCallback(
    (attempt: SecondExerciseAttempt) => {
      updateState((prev) => ({
        ...prev,
        secondExerciseHistory: [attempt, ...prev.secondExerciseHistory].slice(0, 30),
      }));
    },
    [updateState]
  );

  const exportProgressJson = useCallback(() => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `progreso-ope-a1-2019-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [state]);

  const importProgressJson = useCallback(
    (jsonText: string): boolean => {
      try {
        const parsed = JSON.parse(jsonText) as Partial<UserProgressState>;
        if (!parsed || typeof parsed !== 'object') return false;
        mergeImportedState(parsed);
        setSyncNotice('Progreso importado y fusionado desde el archivo JSON.');
        return true;
      } catch {
        return false;
      }
    },
    [mergeImportedState]
  );

  const resetProgress = useCallback(() => {
    updateState(() => ({
      ...DEFAULT_STATE,
    }));
  }, [updateState]);

  return {
    state,
    syncConfig,
    syncStatus,
    syncError,
    lastSyncedIso,
    syncNotice,
    clearSyncNotice,
    connectGitHubSync,
    syncNow,
    disconnectGitHubSync,
    mergeImportedState,
    setTopicStatus,
    setTopicNote,
    togglePlanDay,
    togglePlanTask,
    recordAnswerOutcome,
    registerWrongQuestionsBatch,
    removeWrongQuestion,
    toggleFavoriteQuestion,
    addSimulacroAttempt,
    addSecondExerciseAttempt,
    exportProgressJson,
    importProgressJson,
    resetProgress,
  };
}
