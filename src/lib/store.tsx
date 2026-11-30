import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import type { User } from '@supabase/supabase-js';
import { supabase, supabaseEnabled } from '../supabase';
import { logAnswers, nextDailyGoal } from './game';
import { setSoundEnabled } from './sound';
import type { Attempt, Lang, Progress, QStat, ReminderState, Session, ThemePref } from '../types';

/* ───────────── Identité de l'appareil (pour savoir où un challenge a été commencé) ───────────── */

function safeGet(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
function safeSet(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* stockage indisponible */
  }
}

const DEVICE_ID = (() => {
  let id = safeGet('pspo.deviceId');
  if (!id) {
    id = Math.random().toString(36).slice(2, 10);
    safeSet('pspo.deviceId', id);
  }
  return id;
})();

const EMPTY_PROGRESS: Progress = {
  qstats: {},
  lessonsRead: {},
  lang: 'both',
  themePref: 'system',
  sound: true
};

/* ───────────── Backends : Supabase (Postgres + Realtime) ou local (navigateur) ───────────── */

interface Snapshot {
  active: Session | null;
  attempts: Attempt[];
  progress: Progress;
}

interface Backend {
  subscribe(cb: (s: Snapshot) => void): () => void;
  saveActive(s: Session | null): Promise<void>;
  addAttempt(a: Attempt): Promise<void>;
  mergeProgress(p: Partial<Progress>): Promise<void>;
}

function deepMerge<T>(base: T, patch: unknown): T {
  if (typeof patch !== 'object' || patch === null || Array.isArray(patch)) return patch as T;
  const out: Record<string, unknown> = { ...(base as Record<string, unknown>) };
  for (const [k, v] of Object.entries(patch)) {
    const cur = out[k];
    out[k] =
      typeof v === 'object' && v !== null && !Array.isArray(v) && typeof cur === 'object' && cur !== null
        ? deepMerge(cur, v)
        : v;
  }
  return out as T;
}

function readLocalData(): Snapshot {
  const read = <T,>(k: string, d: T): T => {
    const v = safeGet(k);
    if (!v) return d;
    try {
      return JSON.parse(v) as T;
    } catch {
      return d;
    }
  };
  return {
    active: read<Session | null>('pspo.active', null),
    attempts: read<Attempt[]>('pspo.attempts', []),
    progress: { ...EMPTY_PROGRESS, ...read<Partial<Progress>>('pspo.progress', {}) }
  };
}

function localBackend(): Backend {
  const listeners = new Set<() => void>();
  const write = (k: string, v: unknown) => {
    safeSet(k, JSON.stringify(v));
    listeners.forEach((f) => f());
  };
  return {
    subscribe(cb) {
      const emit = () => cb(readLocalData());
      listeners.add(emit);
      emit();
      return () => listeners.delete(emit);
    },
    saveActive: async (s) => write('pspo.active', s),
    addAttempt: async (a) => write('pspo.attempts', [a, ...readLocalData().attempts]),
    mergeProgress: async (p) => write('pspo.progress', deepMerge(readLocalData().progress, p))
  };
}

function supabaseBackend(uidStr: string): Backend {
  const sb = supabase!;
  let snap: Snapshot = { active: null, attempts: [], progress: EMPTY_PROGRESS };
  let localWriteVersion = 0;
  const listeners = new Set<(s: Snapshot) => void>();
  const notify = () => {
    const copy: Snapshot = { active: snap.active, attempts: [...snap.attempts], progress: { ...snap.progress } };
    listeners.forEach((f) => f(copy));
  };

  const fetchAll = async () => {
    const startVer = localWriteVersion;
    const [stateRes, attemptsRes] = await Promise.all([
      sb.from('pspo_state').select('active, progress').eq('user_id', uidStr).maybeSingle(),
      sb
        .from('pspo_attempts')
        .select('data')
        .eq('user_id', uidStr)
        .order('finished_at', { ascending: false })
        .limit(300)
    ]);
    if (startVer !== localWriteVersion) return;
    const row = stateRes.data as { active: Session | null; progress: Partial<Progress> | null } | null;
    snap = {
      active: row?.active ?? null,
      progress: { ...EMPTY_PROGRESS, ...(row?.progress ?? {}) },
      attempts: ((attemptsRes.data ?? []) as { data: Attempt }[]).map((r) => r.data)
    };
    notify();
  };

  return {
    subscribe(cb) {
      listeners.add(cb);
      void fetchAll();

      const channel = sb
        .channel(`pspo-sync-${uidStr}`)
        .on(
          'postgres_changes',
          { event: '*', schema: 'public', table: 'pspo_state', filter: `user_id=eq.${uidStr}` },
          (payload) => {
            const next = payload.new as { active?: Session | null; progress?: Partial<Progress> } | undefined;
            if (!next) return;
            snap = {
              ...snap,
              active: next.active ?? null,
              progress: { ...EMPTY_PROGRESS, ...(next.progress ?? {}) }
            };
            notify();
          }
        )
        .on(
          'postgres_changes',
          { event: '*', schema: 'public', table: 'pspo_attempts', filter: `user_id=eq.${uidStr}` },
          () => {
            void fetchAll();
          }
        )
        .subscribe();

      return () => {
        listeners.delete(cb);
        void sb.removeChannel(channel);
      };
    },

    async saveActive(s) {
      localWriteVersion++;
      snap = { ...snap, active: s };
      notify();
      const { error } = await sb.from('pspo_state').upsert(
        {
          user_id: uidStr,
          active: s,
          progress: snap.progress,
          updated_at: new Date().toISOString()
        },
        { onConflict: 'user_id' }
      );
      if (error) console.error('Supabase saveActive error:', error.message);
    },

    async addAttempt(a) {
      localWriteVersion++;
      snap = { ...snap, attempts: [a, ...snap.attempts.filter((x) => x.id !== a.id)] };
      notify();
      const { error } = await sb.from('pspo_attempts').upsert(
        {
          user_id: uidStr,
          id: a.id,
          data: a,
          finished_at: a.finishedAt
        },
        { onConflict: 'user_id,id' }
      );
      if (error) console.error('Supabase addAttempt error:', error.message);
    },

    async mergeProgress(p) {
      localWriteVersion++;
      const merged = deepMerge(snap.progress, p);
      snap = { ...snap, progress: merged };
      notify();
      const { error } = await sb.from('pspo_state').upsert(
        {
          user_id: uidStr,
          active: snap.active,
          progress: merged,
          updated_at: new Date().toISOString()
        },
        { onConflict: 'user_id' }
      );
      if (error) console.error('Supabase mergeProgress error:', error.message);
    }
  };
}

/* ───────────── Contexte React ───────────── */

type Status = 'loading' | 'signedOut' | 'ready';

export interface ExportPayload {
  version: number;
  exportedAt: number;
  progress: Progress;
  attempts: Attempt[];
}

interface DataCtx {
  status: Status;
  cloud: boolean;
  user: { name: string; email: string; photo: string | null } | null;
  active: Session | null;
  attempts: Attempt[];
  progress: Progress;
  deviceId: string;
  deviceName: string;
  setDeviceName(name: string): void;
  signInGoogle(): Promise<void>;
  signInEmail(email: string, password: string): Promise<void>;
  signUpEmail(email: string, password: string): Promise<string | null>;
  signOut(): Promise<void>;
  continueLocal(): void;
  saveActive(s: Session | null): Promise<void>;
  recordStats(
    stats: Record<string, QStat>,
    meta?: { questionsDelta?: number; survivalScore?: number; blitzScore?: number }
  ): Promise<void>;
  finishSession(a: Attempt, stats: Record<string, QStat>, questionsDelta?: number): Promise<void>;
  markLesson(theme: string): Promise<void>;
  toggleFlashcard(termKey: string): Promise<void>;
  toggleFavorite(qId: string): Promise<void>;
  setNote(qId: string, text: string): Promise<void>;
  setExamDate(date: string): Promise<void>;
  setReminder(r: ReminderState): Promise<void>;
  setLang(l: Lang): Promise<void>;
  setThemePref(t: ThemePref): Promise<void>;
  setSound(on: boolean): Promise<void>;
  exportData(): ExportPayload;
  importData(payload: ExportPayload): Promise<void>;
}

const Ctx = createContext<DataCtx | null>(null);

function defaultDeviceName() {
  const ua = navigator.userAgent;
  const kind = /Mobile|Android|iPhone/.test(ua) ? 'Mobile' : 'PC';
  return `${kind} ${DEVICE_ID.slice(0, 4).toUpperCase()}`;
}

export function DataProvider({ children }: { children: ReactNode }) {
  const [sbUser, setSbUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(!supabaseEnabled);
  const [localChosen, setLocalChosen] = useState(() => !supabaseEnabled || safeGet('pspo.localMode') === '1');
  const [snap, setSnap] = useState<Snapshot | null>(null);
  const [deviceName, setDeviceNameState] = useState(() => safeGet('pspo.deviceName') ?? defaultDeviceName());

  useEffect(() => {
    if (!supabase) return;
    let activeSub = true;
    void supabase.auth.getSession().then(({ data }) => {
      if (!activeSub) return;
      setSbUser(data.session?.user ?? null);
      setAuthReady(true);
    });
    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSbUser(session?.user ?? null);
      setAuthReady(true);
      if (session?.user) {
        safeSet('pspo.localMode', '0');
        setLocalChosen(false);
      }
    });
    return () => {
      activeSub = false;
      subscription.unsubscribe();
    };
  }, []);

  const backend = useMemo<Backend | null>(() => {
    if (sbUser) return supabaseBackend(sbUser.id);
    if (localChosen) return localBackend();
    return null;
  }, [sbUser?.id, localChosen]);

  const backendRef = useRef<Backend | null>(backend);
  backendRef.current = backend;

  const saveActiveStable = useCallback((s: Session | null) => backendRef.current?.saveActive(s) ?? Promise.resolve(), []);
  const setLangStable = useCallback((lang: Lang) => backendRef.current?.mergeProgress({ lang }) ?? Promise.resolve(), []);

  useEffect(() => {
    setSnap(null);
    if (!backend) return;
    return backend.subscribe(setSnap);
  }, [backend]);

  /* Appliquer le thème (PBI-26) et le son */
  const themePref = snap?.progress.themePref ?? 'system';
  const soundOn = snap?.progress.sound ?? true;

  useEffect(() => {
    const root = document.documentElement;
    if (themePref === 'system') root.removeAttribute('data-theme');
    else root.setAttribute('data-theme', themePref);
  }, [themePref]);

  useEffect(() => {
    setSoundEnabled(soundOn);
  }, [soundOn]);

  /* PBI-17 : Importer automatiquement la progression locale à la première connexion Supabase */
  useEffect(() => {
    if (!sbUser || !backend || !snap) return;
    const importedKey = `pspo.imported.${sbUser.id}`;
    if (safeGet(importedKey) === '1') return;
    const local = readLocalData();
    const hasLocal = Object.keys(local.progress.qstats).length > 0 || local.attempts.length > 0;
    const cloudEmpty = Object.keys(snap.progress.qstats).length === 0 && snap.attempts.length === 0;
    if (hasLocal && cloudEmpty) {
      void (async () => {
        await backend.mergeProgress(local.progress);
        for (const a of local.attempts) await backend.addAttempt(a);
        safeSet(importedKey, '1');
      })();
    } else {
      safeSet(importedKey, '1');
    }
  }, [sbUser, backend, snap]);

  const status: Status = !authReady ? 'loading' : !backend ? 'signedOut' : snap ? 'ready' : 'loading';

  const setDeviceName = useCallback((name: string) => {
    setDeviceNameState(name);
    safeSet('pspo.deviceName', name);
  }, []);

  const currentProgress = snap?.progress ?? EMPTY_PROGRESS;
  const currentAttempts = snap?.attempts ?? [];

  const meta = sbUser?.user_metadata as { full_name?: string; name?: string; avatar_url?: string } | undefined;

  const value: DataCtx = {
    status,
    cloud: Boolean(sbUser),
    user: sbUser
      ? {
          name: meta?.full_name ?? meta?.name ?? sbUser.email?.split('@')[0] ?? '',
          email: sbUser.email ?? '',
          photo: meta?.avatar_url ?? null
        }
      : null,
    active: snap?.active ?? null,
    attempts: currentAttempts,
    progress: currentProgress,
    deviceId: DEVICE_ID,
    deviceName,
    setDeviceName,
    async signInGoogle() {
      if (!supabase) return;
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo: window.location.origin }
      });
      if (error) throw error;
    },
    async signInEmail(email, password) {
      if (!supabase) return;
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
    },
    async signUpEmail(email, password) {
      if (!supabase) return null;
      const { data, error } = await supabase.auth.signUp({ email, password });
      if (error) throw error;
      if (!data.session) {
        return 'Compte créé ! Vérifiez votre boîte mail pour confirmer votre adresse.';
      }
      return null;
    },
    async signOut() {
      if (supabase) await supabase.auth.signOut();
      safeSet('pspo.localMode', '0');
      setLocalChosen(!supabaseEnabled);
    },
    continueLocal() {
      safeSet('pspo.localMode', '1');
      setLocalChosen(true);
    },
    saveActive: saveActiveStable,
    async recordStats(stats, metaInfo) {
      if (!backend) return;
      const patch: Partial<Progress> = { qstats: stats };
      if (metaInfo?.questionsDelta) {
        patch.daily = nextDailyGoal(currentProgress.daily, metaInfo.questionsDelta);
        patch.dayLog = logAnswers(currentProgress, metaInfo.questionsDelta);
      }
      if (metaInfo?.survivalScore && metaInfo.survivalScore > (currentProgress.bestSurvival ?? 0)) {
        patch.bestSurvival = metaInfo.survivalScore;
      }
      if (metaInfo?.blitzScore && metaInfo.blitzScore > (currentProgress.bestBlitz ?? 0)) {
        patch.bestBlitz = metaInfo.blitzScore;
      }
      await backend.mergeProgress(patch);
    },
    async finishSession(a, stats, questionsDelta = 0) {
      if (!backend) return;
      const patch: Partial<Progress> = {};
      if (Object.keys(stats).length) patch.qstats = stats;
      if (questionsDelta > 0) {
        patch.daily = nextDailyGoal(currentProgress.daily, questionsDelta);
        patch.dayLog = logAnswers(currentProgress, questionsDelta);
      }
      await Promise.all([
        backend.addAttempt(a),
        Object.keys(patch).length ? backend.mergeProgress(patch) : Promise.resolve(),
        backend.saveActive(null)
      ]);
    },
    async markLesson(theme) {
      if (!backend) return;
      await backend.mergeProgress({ lessonsRead: { [theme]: Date.now() } });
    },
    async toggleFlashcard(termKey) {
      if (!backend) return;
      const list = new Set(currentProgress.flashcardsMastered ?? []);
      if (list.has(termKey)) list.delete(termKey);
      else list.add(termKey);
      await backend.mergeProgress({ flashcardsMastered: [...list] });
    },
    async toggleFavorite(qId) {
      if (!backend) return;
      const list = new Set(currentProgress.favorites ?? []);
      if (list.has(qId)) list.delete(qId);
      else list.add(qId);
      await backend.mergeProgress({ favorites: [...list] });
    },
    async setNote(qId, text) {
      if (!backend) return;
      await backend.mergeProgress({ notes: { [qId]: text } });
    },
    setExamDate: (examDate) => backend?.mergeProgress({ examDate }) ?? Promise.resolve(),
    setReminder: (reminder) => backend?.mergeProgress({ reminder }) ?? Promise.resolve(),
    setLang: setLangStable,
    setThemePref: (themePref) => backend?.mergeProgress({ themePref }) ?? Promise.resolve(),
    setSound: (sound) => backend?.mergeProgress({ sound }) ?? Promise.resolve(),
    exportData() {
      return {
        version: 2,
        exportedAt: Date.now(),
        progress: currentProgress,
        attempts: currentAttempts
      };
    },
    async importData(payload) {
      if (!backend) return;
      if (payload.progress) await backend.mergeProgress(payload.progress);
      if (Array.isArray(payload.attempts)) {
        const existing = new Set(currentAttempts.map((a) => a.id));
        for (const a of payload.attempts) {
          if (!existing.has(a.id)) await backend.addAttempt(a);
        }
      }
    }
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useData(): DataCtx {
  const v = useContext(Ctx);
  if (!v) throw new Error('useData doit être utilisé dans <DataProvider>');
  return v;
}
