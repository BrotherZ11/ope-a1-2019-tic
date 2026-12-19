import React, { useEffect, useMemo, useRef, useState } from 'react';
import QRCode from 'qrcode';
import {
  Cloud,
  CloudOff,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  RefreshCw,
  Smartphone,
  Upload,
  X,
  AlertCircle,
  QrCode,
  ShieldCheck,
} from 'lucide-react';
import type { UserProgressState } from '../types/ope';
import type { SyncStatus } from '../hooks/useOpeProgress';
import {
  PUBLIC_PAGES_URL,
  SyncConfig,
  encodeProgressToSyncUrl,
  summarizeProgress,
} from '../utils/cloudSync';

interface SyncModalProps {
  isOpen: boolean;
  onClose: () => void;
  state: UserProgressState;
  syncConfig: SyncConfig | null;
  syncStatus: SyncStatus;
  syncError: string | null;
  lastSyncedIso: string | null;
  onConnectGitHub: (token: string) => Promise<{ ok: boolean; error?: string }>;
  onSyncNow: () => Promise<void>;
  onDisconnectGitHub: () => void;
  onExportJson: () => void;
  onImportJson: (text: string) => boolean;
}

const MAX_QR_URL_LENGTH = 2300;

export const SyncModal: React.FC<SyncModalProps> = ({
  isOpen,
  onClose,
  state,
  syncConfig,
  syncStatus,
  syncError,
  lastSyncedIso,
  onConnectGitHub,
  onSyncNow,
  onDisconnectGitHub,
  onExportJson,
  onImportJson,
}) => {
  const [tokenInput, setTokenInput] = useState('');
  const [connecting, setConnecting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);
  const [syncUrl, setSyncUrl] = useState<string>('');
  const [urlTooBigForQr, setUrlTooBigForQr] = useState(false);
  const [strippedEssays, setStrippedEssays] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedMsg, setCopiedMsg] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const summary = useMemo(() => summarizeProgress(state), [state]);

  useEffect(() => {
    if (!isOpen) return;
    let cancelled = false;

    const buildQr = async () => {
      try {
        let encoded = await encodeProgressToSyncUrl(state, PUBLIC_PAGES_URL, false);
        if (encoded.charLength > MAX_QR_URL_LENGTH) {
          encoded = await encodeProgressToSyncUrl(state, PUBLIC_PAGES_URL, true);
        }
        if (cancelled) return;

        setSyncUrl(encoded.url);
        setStrippedEssays(encoded.strippedEssays);

        if (encoded.charLength <= MAX_QR_URL_LENGTH) {
          setUrlTooBigForQr(false);
          const svg = await QRCode.toString(encoded.url, {
            type: 'svg',
            width: 240,
            margin: 2,
            color: {
              dark: '#0f172a',
              light: '#ffffff',
            },
          });
          const dataUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
          if (!cancelled) setQrDataUrl(dataUrl);
        } else {
          setUrlTooBigForQr(true);
          setQrDataUrl(null);
        }
      } catch {
        if (!cancelled) {
          setUrlTooBigForQr(true);
          setQrDataUrl(null);
        }
      }
    };

    buildQr();
    return () => {
      cancelled = true;
    };
  }, [isOpen, state]);

  if (!isOpen) return null;

  const handleConnect = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setConnecting(true);
    const res = await onConnectGitHub(tokenInput);
    setConnecting(false);
    if (res.ok) {
      setTokenInput('');
    } else {
      setFormError(res.error || 'No se pudo conectar.');
    }
  };

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(syncUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      setCopiedMsg('Copia manualmente el enlace mostrado abajo.');
    }
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const ok = onImportJson(String(reader.result || ''));
      setCopiedMsg(
        ok
          ? 'Archivo JSON importado y fusionado con tu progreso actual.'
          : 'El archivo seleccionado no es un JSON válido de progreso.'
      );
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-3 sm:p-6">
      <div className="flex flex-col w-full max-w-2xl max-h-[92vh] bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden">
        {/* Cabecera */}
        <div className="flex items-center justify-between gap-3 px-5 py-4 bg-slate-900 text-white shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-300">
              <Smartphone className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-base">Sincronización PC ↔ Móvil</h2>
              <p className="text-xs text-slate-300">
                Mantén tu progreso intacto entre el ordenador y GitHub Pages
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800"
            aria-label="Cerrar sincronización"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {/* Resumen del progreso actual */}
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 text-center">
            {[
              ['Dominados', `${summary.mastered}/105`],
              ['En estudio', String(summary.studying)],
              ['Días Plan', `${summary.planDays}/30`],
              ['Simulacros', String(summary.simulacros)],
              ['Fallos', String(summary.wrongCount)],
              ['Favoritas', String(summary.favoritesCount)],
            ].map(([label, val]) => (
              <div key={label} className="rounded-xl bg-slate-50 border border-slate-200 py-2 px-1">
                <div className="text-sm font-extrabold text-slate-900">{val}</div>
                <div className="text-[10px] font-medium text-slate-500">{label}</div>
              </div>
            ))}
          </div>

          {/* 1. Sincronización automática con GitHub Gist privado */}
          <section className="rounded-2xl border border-slate-200 p-4 space-y-3 bg-slate-50/50">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-bold text-sm text-slate-900">
                {syncConfig ? (
                  <Cloud className="w-4 h-4 text-emerald-600" />
                ) : (
                  <CloudOff className="w-4 h-4 text-slate-500" />
                )}
                1. Sincronización Automática (GitHub Gist Privado)
              </div>
              <span
                className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                  syncStatus === 'synced'
                    ? 'bg-emerald-100 text-emerald-800'
                    : syncStatus === 'syncing'
                    ? 'bg-amber-100 text-amber-800'
                    : syncStatus === 'error'
                    ? 'bg-rose-100 text-rose-800'
                    : 'bg-slate-200 text-slate-700'
                }`}
              >
                {syncStatus === 'synced'
                  ? 'Conectado'
                  : syncStatus === 'syncing'
                  ? 'Sincronizando…'
                  : syncStatus === 'error'
                  ? 'Error'
                  : 'Solo local'}
              </span>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              Guarda automáticamente tu progreso en un <strong>Gist privado</strong> de tu propia cuenta de GitHub. El token solo se guarda en el navegador de cada dispositivo (nunca en el código público) y fusiona los cambios del PC y del móvil sin perder datos.
            </p>

            {syncConfig ? (
              <div className="space-y-2.5">
                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-950 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span>
                      Sincronizando con{' '}
                      <strong>{syncConfig.accountLogin ? `@${syncConfig.accountLogin}` : 'tu cuenta GitHub'}</strong>
                      {lastSyncedIso && (
                        <>
                          {' · '}Última vez:{' '}
                          {new Date(lastSyncedIso).toLocaleString('es-ES', {
                            day: '2-digit',
                            month: 'short',
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </>
                      )}
                    </span>
                  </div>
                </div>

                {(syncError || formError) && (
                  <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{syncError || formError}</span>
                  </div>
                )}

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    disabled={syncStatus === 'syncing'}
                    onClick={onSyncNow}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white text-xs font-bold"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${syncStatus === 'syncing' ? 'animate-spin' : ''}`} />
                    Sincronizar ahora
                  </button>
                  <button
                    type="button"
                    onClick={onDisconnectGitHub}
                    className="px-3.5 py-2 rounded-xl border border-rose-200 hover:bg-rose-50 text-rose-700 text-xs font-semibold"
                  >
                    Desconectar nube
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleConnect} className="space-y-2.5">
                <a
                  href="https://github.com/settings/tokens/new?scopes=gist&description=OPE-A1-2019-Sync"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 text-xs font-semibold text-slate-800"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  1) Crear token GitHub (solo permiso «gist»)
                </a>

                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="password"
                    value={tokenInput}
                    onChange={(e) => setTokenInput(e.target.value)}
                    placeholder="2) Pega aquí tu token ghp_..."
                    className="flex-1 px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                  <button
                    type="submit"
                    disabled={connecting || !tokenInput.trim()}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white text-xs font-bold shrink-0"
                  >
                    {connecting ? (
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Cloud className="w-3.5 h-3.5" />
                    )}
                    Conectar y Sincronizar
                  </button>
                </div>

                {(formError || syncError) && (
                  <p className="text-xs text-rose-700 font-medium">{formError || syncError}</p>
                )}
              </form>
            )}
          </section>

          {/* 2. Transferencia rápida al móvil mediante Código QR / enlace */}
          <section className="rounded-2xl border border-slate-200 p-4 space-y-3">
            <div className="flex items-center gap-2 font-bold text-sm text-slate-900">
              <QrCode className="w-4 h-4 text-indigo-600" />
              2. Pasar progreso al móvil al instante (Código QR o enlace)
            </div>
            <p className="text-xs text-slate-600">
              Escanea este QR con la cámara del móvil para abrir la web en GitHub Pages con todo tu progreso ya fusionado (sin necesidad de configurar token).
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4">
              {qrDataUrl && !urlTooBigForQr ? (
                <div className="p-2 bg-white border border-slate-200 rounded-2xl shadow-xs shrink-0">
                  <img src={qrDataUrl} alt="Código QR de progreso OPE A1.2019" className="w-40 h-40" />
                </div>
              ) : (
                <div className="w-44 h-44 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center p-4 text-center text-[11px] text-slate-600 shrink-0">
                  {urlTooBigForQr
                    ? 'Tu progreso es muy grande para un solo QR. Usa «Copiar enlace», GitHub Sync o JSON.'
                    : 'Generando código QR…'}
                </div>
              )}

              <div className="flex-1 space-y-2.5 w-full min-w-0">
                {strippedEssays && (
                  <div className="text-[11px] text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1.5">
                    Nota: Para que quepa en el QR, los textos largos de ensayos del 2º ejercicio se acortan; tus notas, temas y simulacros sí van completos.
                  </div>
                )}

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    disabled={!syncUrl}
                    onClick={handleCopyUrl}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-xs font-bold"
                  >
                    {copiedLink ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    {copiedLink ? '¡Enlace copiado!' : 'Copiar enlace de progreso'}
                  </button>
                  <a
                    href={PUBLIC_PAGES_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Abrir web móvil
                  </a>
                </div>

                <div className="text-[11px] text-slate-500 break-all bg-slate-50 rounded-lg px-2.5 py-1.5 border border-slate-200">
                  URL pública: {PUBLIC_PAGES_URL}
                </div>
              </div>
            </div>
          </section>

          {/* 3. Copia manual JSON */}
          <section className="rounded-2xl border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="font-bold text-sm text-slate-900">3. Copia de seguridad manual (JSON)</div>
              <p className="text-xs text-slate-600">
                Exporta o importa todo tu progreso, notas y ensayos en un archivo local.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onExportJson}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-800"
              >
                <Download className="w-3.5 h-3.5" />
                Exportar
              </button>
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-800"
              >
                <Upload className="w-3.5 h-3.5" />
                Importar
              </button>
              <input
                ref={fileRef}
                type="file"
                accept="application/json"
                onChange={handleImport}
                className="hidden"
              />
            </div>
            {copiedMsg && (
              <p className="w-full text-xs font-medium text-emerald-700">{copiedMsg}</p>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};
