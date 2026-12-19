import type {
  SecondExerciseAttempt,
  SimulacroAttempt,
  TopicStatus,
  UserProgressState,
  WrongQuestionRecord,
} from '../types/ope';

export const PUBLIC_PAGES_URL = 'https://brotherz11.github.io/ope-a1-2019-tic/';
export const SYNC_CFG_KEY = 'ope_a1_2019_sync_cfg_v1';
export const GIST_FILENAME = 'ope-a1-2019-progreso.json';

export interface SyncConfig {
  token: string;
  gistId?: string;
  lastSyncedIso?: string;
  accountLogin?: string;
}

export function loadSyncConfig(): SyncConfig | null {
  try {
    const raw = localStorage.getItem(SYNC_CFG_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<SyncConfig>;
    if (!parsed || typeof parsed.token !== 'string' || !parsed.token.trim()) return null;
    return {
      token: parsed.token.trim(),
      gistId: parsed.gistId,
      lastSyncedIso: parsed.lastSyncedIso,
      accountLogin: parsed.accountLogin,
    };
  } catch {
    return null;
  }
}

export function saveSyncConfig(cfg: SyncConfig | null): void {
  try {
    if (!cfg) {
      localStorage.removeItem(SYNC_CFG_KEY);
    } else {
      localStorage.setItem(SYNC_CFG_KEY, JSON.stringify(cfg));
    }
  } catch {
    // Ignore storage errors
  }
}

const STATUS_RANK: Record<TopicStatus, number> = {
  pendiente: 0,
  en_estudio: 1,
  dominado: 2,
};

function normalizeStateShape(input: Partial<UserProgressState> | null | undefined): UserProgressState {
  return {
    updatedAt: input?.updatedAt,
    topicStatus: input?.topicStatus && typeof input.topicStatus === 'object' ? { ...input.topicStatus } : {},
    topicNotes: input?.topicNotes && typeof input.topicNotes === 'object' ? { ...input.topicNotes } : {},
    completedPlanDays: Array.isArray(input?.completedPlanDays) ? [...input.completedPlanDays] : [],
    completedPlanTasks:
      input?.completedPlanTasks && typeof input.completedPlanTasks === 'object'
        ? { ...input.completedPlanTasks }
        : {},
    wrongBank: input?.wrongBank && typeof input.wrongBank === 'object' ? { ...input.wrongBank } : {},
    favoriteQuestionIds: Array.isArray(input?.favoriteQuestionIds) ? [...input.favoriteQuestionIds] : [],
    simulacroHistory: Array.isArray(input?.simulacroHistory) ? [...input.simulacroHistory] : [],
    secondExerciseHistory: Array.isArray(input?.secondExerciseHistory) ? [...input.secondExerciseHistory] : [],
    quickQuizStats: {
      totalAnswered: input?.quickQuizStats?.totalAnswered || 0,
      totalCorrect: input?.quickQuizStats?.totalCorrect || 0,
      totalWrong: input?.quickQuizStats?.totalWrong || 0,
    },
  };
}

/**
 * Fusiona inteligentemente dos estados de progreso (local + remoto/importado)
 * sin perder avance en ninguno de los dos dispositivos.
 */
export function mergeProgressStates(
  localRaw: UserProgressState,
  remoteRaw: Partial<UserProgressState>
): UserProgressState {
  const local = normalizeStateShape(localRaw);
  const remote = normalizeStateShape(remoteRaw);

  const localTs = local.updatedAt ? Date.parse(local.updatedAt) || 0 : 0;
  const remoteTs = remote.updatedAt ? Date.parse(remote.updatedAt) || 0 : 0;
  const remoteIsNewer = remoteTs >= localTs;

  // 1. Estado de temas: promueve progreso (dominado > en_estudio > pendiente)
  const topicStatus: Record<string, TopicStatus> = { ...local.topicStatus };
  for (const [tid, rStatus] of Object.entries(remote.topicStatus)) {
    const lStatus = topicStatus[tid];
    if (!lStatus || STATUS_RANK[rStatus] > STATUS_RANK[lStatus]) {
      topicStatus[tid] = rStatus;
    } else if (STATUS_RANK[rStatus] === STATUS_RANK[lStatus]) {
      topicStatus[tid] = remoteIsNewer ? rStatus : lStatus;
    }
  }

  // 2. Notas por tema: conserva notas no vacías; si ambas existen y difieren, gana la más reciente
  const topicNotes: Record<string, string> = { ...local.topicNotes };
  for (const [tid, rNote] of Object.entries(remote.topicNotes)) {
    const lNote = topicNotes[tid];
    if (!lNote || !lNote.trim()) {
      if (rNote && rNote.trim()) topicNotes[tid] = rNote;
    } else if (rNote && rNote.trim() && rNote !== lNote && remoteIsNewer) {
      topicNotes[tid] = rNote;
    }
  }

  // 3. Días y tareas del plan 30 días: unión
  const completedPlanDays = Array.from(
    new Set([...local.completedPlanDays, ...remote.completedPlanDays])
  ).sort((a, b) => a - b);

  const completedPlanTasks: Record<string, boolean> = { ...local.completedPlanTasks };
  for (const [key, val] of Object.entries(remote.completedPlanTasks)) {
    if (val) completedPlanTasks[key] = true;
  }

  // 4. Favoritas: unión única
  const favoriteQuestionIds = Array.from(
    new Set([...local.favoriteQuestionIds, ...remote.favoriteQuestionIds])
  );

  // 5. Banco de fallos: unión quedándose con mayor wrongCount / registro más reciente
  const wrongBank: Record<string, WrongQuestionRecord> = { ...local.wrongBank };
  for (const [qid, rRec] of Object.entries(remote.wrongBank)) {
    const lRec = wrongBank[qid];
    if (!lRec) {
      wrongBank[qid] = rRec;
    } else {
      const lTime = Date.parse(lRec.lastWrongIso) || 0;
      const rTime = Date.parse(rRec.lastWrongIso) || 0;
      if (rRec.wrongCount > lRec.wrongCount) {
        wrongBank[qid] = rRec;
      } else if (rRec.wrongCount === lRec.wrongCount && rTime >= lTime) {
        wrongBank[qid] = rRec;
      }
    }
  }

  // 6. Historiales: unión deduplicada por id, ordenada por fecha descendente
  const simMap = new Map<string, SimulacroAttempt>();
  for (const s of [...local.simulacroHistory, ...remote.simulacroHistory]) {
    if (s && s.id) simMap.set(s.id, s);
  }
  const simulacroHistory = Array.from(simMap.values())
    .sort((a, b) => (Date.parse(b.dateIso) || 0) - (Date.parse(a.dateIso) || 0))
    .slice(0, 40);

  const ex2Map = new Map<string, SecondExerciseAttempt>();
  for (const ex of [...local.secondExerciseHistory, ...remote.secondExerciseHistory]) {
    if (ex && ex.id) ex2Map.set(ex.id, ex);
  }
  const secondExerciseHistory = Array.from(ex2Map.values())
    .sort((a, b) => (Date.parse(b.dateIso) || 0) - (Date.parse(a.dateIso) || 0))
    .slice(0, 30);

  // 7. Quick quiz stats coherentes
  const totalCorrect = Math.max(local.quickQuizStats.totalCorrect, remote.quickQuizStats.totalCorrect);
  const totalWrong = Math.max(local.quickQuizStats.totalWrong, remote.quickQuizStats.totalWrong);
  const totalAnswered = Math.max(
    local.quickQuizStats.totalAnswered,
    remote.quickQuizStats.totalAnswered,
    totalCorrect + totalWrong
  );

  const maxTs = Math.max(localTs, remoteTs);
  return {
    updatedAt: maxTs > 0 ? new Date(maxTs).toISOString() : new Date().toISOString(),
    topicStatus,
    topicNotes,
    completedPlanDays,
    completedPlanTasks,
    wrongBank,
    favoriteQuestionIds,
    simulacroHistory,
    secondExerciseHistory,
    quickQuizStats: {
      totalAnswered,
      totalCorrect,
      totalWrong,
    },
  };
}

// ============================================================================
// GitHub Gist API (Privado, sin servidor ni secretos en el repositorio)
// ============================================================================

interface GitHubGistFile {
  filename?: string;
  content?: string;
  raw_url?: string;
  truncated?: boolean;
}

interface GitHubGistSummary {
  id: string;
  public: boolean;
  files: Record<string, GitHubGistFile | undefined>;
}

function githubHeaders(token: string): Record<string, string> {
  return {
    Authorization: `Bearer ${token}`,
    Accept: 'application/vnd.github+json',
    'Content-Type': 'application/json',
    'X-GitHub-Api-Version': '2022-11-28',
  };
}

async function parseApiError(res: Response): Promise<string> {
  if (res.status === 401) {
    return 'Token de GitHub inválido o caducado. Crea uno nuevo con permiso "gist".';
  }
  if (res.status === 403) {
    return 'Permiso denegado o límite de API alcanzado. Asegúrate de marcar el permiso "gist".';
  }
  if (res.status === 404) {
    return 'No se encontró el Gist privado de sincronización.';
  }
  try {
    const body = (await res.json()) as { message?: string };
    return body.message ? `Error de GitHub (${res.status}): ${body.message}` : `Error HTTP ${res.status}`;
  } catch {
    return `Error HTTP ${res.status}`;
  }
}

export async function fetchGitHubLogin(token: string): Promise<string | undefined> {
  const res = await fetch('https://api.github.com/user', {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/vnd.github+json',
    },
  });
  if (!res.ok) return undefined;
  const user = (await res.json()) as { login?: string };
  return user.login;
}

export async function findOrCreateSyncGist(
  token: string,
  initialState: UserProgressState
): Promise<{ gistId: string; remoteState: Partial<UserProgressState> | null; created: boolean }> {
  const listRes = await fetch('https://api.github.com/gists?per_page=100', {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
    },
  });

  if (!listRes.ok) {
    throw new Error(await parseApiError(listRes));
  }

  const gists = (await listRes.json()) as GitHubGistSummary[];
  const existing = gists.find((g) => g.files && Object.prototype.hasOwnProperty.call(g.files, GIST_FILENAME));

  if (existing) {
    const remoteState = await pullFromGist(token, existing.id);
    return { gistId: existing.id, remoteState, created: false };
  }

  const createRes = await fetch('https://api.github.com/gists', {
    method: 'POST',
    headers: githubHeaders(token),
    body: JSON.stringify({
      description: 'Progreso sincronizado OPE A1.2019 TIC (Junta de Andalucía)',
      public: false,
      files: {
        [GIST_FILENAME]: {
          content: JSON.stringify(initialState, null, 2),
        },
      },
    }),
  });

  if (!createRes.ok) {
    throw new Error(await parseApiError(createRes));
  }

  const createdGist = (await createRes.json()) as GitHubGistSummary;
  return { gistId: createdGist.id, remoteState: null, created: true };
}

export async function pullFromGist(
  token: string,
  gistId: string
): Promise<Partial<UserProgressState> | null> {
  const res = await fetch(`https://api.github.com/gists/${encodeURIComponent(gistId)}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
    },
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error(await parseApiError(res));
  }

  const gist = (await res.json()) as GitHubGistSummary;
  const file = gist.files?.[GIST_FILENAME];
  if (!file) return null;

  let content = file.content || '';
  if (file.truncated && file.raw_url) {
    const rawRes = await fetch(file.raw_url, {
      headers: { Authorization: `Bearer ${token}` },
      cache: 'no-store',
    });
    if (rawRes.ok) content = await rawRes.text();
  }

  if (!content.trim()) return null;
  return JSON.parse(content) as Partial<UserProgressState>;
}

export async function pushToGist(
  token: string,
  gistId: string,
  state: UserProgressState
): Promise<void> {
  const res = await fetch(`https://api.github.com/gists/${encodeURIComponent(gistId)}`, {
    method: 'PATCH',
    headers: githubHeaders(token),
    body: JSON.stringify({
      files: {
        [GIST_FILENAME]: {
          content: JSON.stringify(state, null, 2),
        },
      },
    }),
  });

  if (!res.ok) {
    throw new Error(await parseApiError(res));
  }
}

// ============================================================================
// Transferencia instantánea al móvil mediante enlace comprimido (#sync=...) y QR
// ============================================================================

function bytesToBase64Url(bytes: Uint8Array): string {
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function base64UrlToBytes(b64url: string): Uint8Array {
  let b64 = b64url.replace(/-/g, '+').replace(/_/g, '/');
  while (b64.length % 4 !== 0) b64 += '=';
  const binary = atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

async function gzipString(text: string): Promise<Uint8Array | null> {
  if (typeof CompressionStream === 'undefined') return null;
  try {
    const encoder = new TextEncoder();
    const cs = new CompressionStream('gzip');
    const writer = cs.writable.getWriter();
    const readPromise = new Response(cs.readable).arrayBuffer();
    const writePromise = (async () => {
      await writer.write(encoder.encode(text));
      await writer.close();
    })();
    const [buffer] = await Promise.all([readPromise, writePromise]);
    return new Uint8Array(buffer);
  } catch {
    return null;
  }
}

async function gunzipBytes(bytes: Uint8Array): Promise<string | null> {
  if (typeof DecompressionStream === 'undefined') return null;
  try {
    const ds = new DecompressionStream('gzip');
    const writer = ds.writable.getWriter();
    const readPromise = new Response(ds.readable).text();
    const writePromise = (async () => {
      await writer.write(bytes as unknown as BufferSource);
      await writer.close();
    })();
    const [text] = await Promise.all([readPromise, writePromise]);
    return text;
  } catch {
    return null;
  }
}

export interface EncodedSyncUrlResult {
  url: string;
  charLength: number;
  strippedEssays: boolean;
  usedGzip: boolean;
}

export async function encodeProgressToSyncUrl(
  state: UserProgressState,
  baseUrl: string = PUBLIC_PAGES_URL,
  stripLongEssays = false
): Promise<EncodedSyncUrlResult> {
  const payloadState: UserProgressState = stripLongEssays
    ? {
        ...state,
        secondExerciseHistory: state.secondExerciseHistory.map((ex) => ({
          ...ex,
          essayText: ex.essayText.length > 200 ? ex.essayText.slice(0, 200) + '…' : ex.essayText,
        })),
      }
    : state;

  const json = JSON.stringify(payloadState);
  const compressed = await gzipString(json);
  const normalizedBase = baseUrl.split('#')[0];

  if (compressed) {
    const payload = `gz:${bytesToBase64Url(compressed)}`;
    const url = `${normalizedBase}#sync=${payload}`;
    return {
      url,
      charLength: url.length,
      strippedEssays: stripLongEssays,
      usedGzip: true,
    };
  }

  const rawBytes = new TextEncoder().encode(json);
  const payload = `raw:${bytesToBase64Url(rawBytes)}`;
  const url = `${normalizedBase}#sync=${payload}`;
  return {
    url,
    charLength: url.length,
    strippedEssays: stripLongEssays,
    usedGzip: false,
  };
}

export async function decodeProgressFromHash(
  hash: string
): Promise<Partial<UserProgressState> | null> {
  if (!hash || !hash.startsWith('#sync=')) return null;
  const rawPayload = hash.slice('#sync='.length).trim();
  if (!rawPayload) return null;

  try {
    let jsonText: string | null = null;
    if (rawPayload.startsWith('gz:')) {
      const bytes = base64UrlToBytes(rawPayload.slice(3));
      jsonText = await gunzipBytes(bytes);
    } else if (rawPayload.startsWith('raw:')) {
      const bytes = base64UrlToBytes(rawPayload.slice(4));
      jsonText = new TextDecoder().decode(bytes);
    } else {
      const bytes = base64UrlToBytes(rawPayload);
      jsonText = (await gunzipBytes(bytes)) || new TextDecoder().decode(bytes);
    }

    if (!jsonText) return null;
    const parsed = JSON.parse(jsonText) as Partial<UserProgressState>;
    if (!parsed || typeof parsed !== 'object') return null;
    return parsed;
  } catch {
    return null;
  }
}

export function isLocalServerEnvironment(): boolean {
  if (typeof window === 'undefined') return false;
  return window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
}

export function summarizeProgress(state: UserProgressState): {
  mastered: number;
  studying: number;
  planDays: number;
  simulacros: number;
  secondExercises: number;
  wrongCount: number;
  favoritesCount: number;
} {
  let mastered = 0;
  let studying = 0;
  for (const st of Object.values(state.topicStatus)) {
    if (st === 'dominado') mastered += 1;
    else if (st === 'en_estudio') studying += 1;
  }
  return {
    mastered,
    studying,
    planDays: state.completedPlanDays.length,
    simulacros: state.simulacroHistory.length,
    secondExercises: state.secondExerciseHistory.length,
    wrongCount: Object.keys(state.wrongBank).length,
    favoritesCount: state.favoriteQuestionIds.length,
  };
}
