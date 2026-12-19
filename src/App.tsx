import React, { useMemo, useState } from 'react';
import {
  LayoutDashboard,
  BookOpen,
  Award,
  SlidersHorizontal,
  Sparkles,
  AlertTriangle,
  PenTool,
  FolderCheck,
  Menu,
  X,
  GraduationCap,
  Cloud,
  RefreshCw,
  Smartphone,
  CheckCircle2,
} from 'lucide-react';
import {
  ALL_TOPICS,
  COMMON_TOPICS,
  SPECIFIC_TOPICS,
  ALL_QUESTIONS,
  EXTRACTED_OPE_QUESTIONS,
  PSYCHOMETRIC_QUESTIONS,
  COMMON_QUESTIONS,
  SPECIFIC_QUESTIONS,
  HIGH_YIELD_QUESTIONS,
  PRACTICAL_CASES,
  STUDY_PLAN_30_DAYS,
  DEADLINES_MASTER_TABLE,
  ANDALUSIA_SYSTEMS_MAP,
  TECH_COMPARISON_TABLES,
  LIBRARY_AUDIT,
  QUESTION_COUNT_BY_TOPIC,
} from './data';
import type { LibraryDocument } from './types/ope';
import { useOpeProgress } from './hooks/useOpeProgress';
import { PdfViewerModal } from './components/PdfViewerModal';
import { SyncModal } from './components/SyncModal';
import { DashboardPage } from './pages/DashboardPage';
import { SyllabusPage } from './pages/SyllabusPage';
import { FullSimulacroPage } from './pages/FullSimulacroPage';
import { PracticePage } from './pages/PracticePage';
import { HighYieldPage } from './pages/HighYieldPage';
import { ErrorBankPage } from './pages/ErrorBankPage';
import { SecondExercisePage } from './pages/SecondExercisePage';
import { LibraryAuditPage } from './pages/LibraryAuditPage';

type TabKey =
  | 'inicio'
  | 'temario'
  | 'simulacro'
  | 'practica'
  | 'frecuentes'
  | 'fallos'
  | 'segundo_ejercicio'
  | 'biblioteca';

export function App() {
  const [activeTab, setActiveTab] = useState<TabKey>('inicio');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [targetTopicId, setTargetTopicId] = useState<string | null>(null);
  const [practiceTopicTrigger, setPracticeTopicTrigger] = useState<string | null>(null);
  const [viewerDoc, setViewerDoc] = useState<LibraryDocument | null>(null);
  const [syncModalOpen, setSyncModalOpen] = useState(false);

  const {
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
    setTopicStatus,
    setTopicNote,
    togglePlanDay,
    togglePlanTask,
    registerWrongQuestionsBatch,
    removeWrongQuestion,
    toggleFavoriteQuestion,
    addSimulacroAttempt,
    addSecondExerciseAttempt,
    exportProgressJson,
    importProgressJson,
    resetProgress,
  } = useOpeProgress();

  const wrongCount = Object.keys(state.wrongBank).length;

  const masteredCount = useMemo(
    () => ALL_TOPICS.filter((t) => state.topicStatus[t.id] === 'dominado').length,
    [state.topicStatus]
  );

  const handleOpenTopic = (topicId: string) => {
    setTargetTopicId(topicId);
    setActiveTab('temario');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartTopicTest = (topicId: string) => {
    setPracticeTopicTrigger(topicId);
    setActiveTab('practica');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (tab: string) => {
    if (tab !== 'practica') setPracticeTopicTrigger(null);
    setActiveTab(tab as TabKey);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems: {
    id: TabKey;
    label: string;
    shortLabel: string;
    icon: React.FC<{ className?: string }>;
    badge?: number | string;
  }[] = [
    { id: 'inicio', label: 'Plan 30 Días', shortLabel: 'Plan 30D', icon: LayoutDashboard },
    {
      id: 'temario',
      label: 'Temario (105)',
      shortLabel: 'Temario',
      icon: BookOpen,
      badge: `${masteredCount}/105`,
    },
    { id: 'simulacro', label: 'Simulacro Oficial', shortLabel: 'Simulacro', icon: Award },
    { id: 'practica', label: 'Práctica & Casos', shortLabel: 'Práctica', icon: SlidersHorizontal },
    { id: 'frecuentes', label: 'Más Cae & Chuletas', shortLabel: 'Chuletario', icon: Sparkles },
    {
      id: 'fallos',
      label: 'Banco de Fallos',
      shortLabel: 'Fallos',
      icon: AlertTriangle,
      badge: wrongCount > 0 ? wrongCount : undefined,
    },
    { id: 'segundo_ejercicio', label: '2º Ejercicio (90m)', shortLabel: '2º Ejer.', icon: PenTool },
    { id: 'biblioteca', label: 'Carpetas OPE', shortLabel: 'Biblioteca', icon: FolderCheck },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Navbar superior fija */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200 shadow-xs">
        <div className="max-w-[1440px] mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 shrink-0">
            <div className="w-9 h-9 rounded-xl bg-emerald-700 text-white flex items-center justify-center shadow-sm">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <div className="font-extrabold text-sm tracking-tight text-slate-900 leading-none">
                OPE A1.2019 · TIC
              </div>
              <div className="text-[11px] font-medium text-emerald-700 mt-0.5">
                Junta de Andalucía · {COMMON_TOPICS.length}+{SPECIFIC_TOPICS.length} temas
              </div>
            </div>
          </div>

          {/* Navegación escritorio */}
          <nav className="hidden xl:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition ${
                    isActive
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                  {item.badge !== undefined && (
                    <span
                      className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                        item.id === 'fallos'
                          ? 'bg-rose-500 text-white'
                          : isActive
                          ? 'bg-emerald-500 text-slate-950'
                          : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Botón Sincronización PC ↔ Móvil + menú móvil/tablet */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSyncModalOpen(true)}
              className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl text-xs font-bold border transition ${
                syncStatus === 'synced'
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-800 hover:bg-emerald-100'
                  : syncStatus === 'syncing'
                  ? 'bg-amber-50 border-amber-300 text-amber-800'
                  : syncStatus === 'error'
                  ? 'bg-rose-50 border-rose-300 text-rose-800'
                  : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
              title="Sincronizar progreso entre PC y móvil"
            >
              {syncStatus === 'syncing' ? (
                <RefreshCw className="w-4 h-4 animate-spin" />
              ) : syncStatus === 'synced' ? (
                <Cloud className="w-4 h-4" />
              ) : (
                <Smartphone className="w-4 h-4" />
              )}
              <span className="hidden sm:inline">
                {syncStatus === 'synced'
                  ? 'Nube ✓'
                  : syncStatus === 'syncing'
                  ? 'Sincronizando…'
                  : syncStatus === 'error'
                  ? 'Error nube'
                  : 'Móvil / Sync'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((o) => !o)}
              className="xl:hidden p-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100"
              aria-label="Abrir navegación"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Menú desplegable tablet/móvil */}
        {mobileMenuOpen && (
          <div className="xl:hidden border-t border-slate-200 bg-white px-4 py-3 grid grid-cols-2 sm:grid-cols-4 gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  className={`flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold ${
                    isActive
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-50 text-slate-700 border border-slate-200'
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    <Icon className="w-4 h-4" />
                    {item.shortLabel}
                  </span>
                  {item.badge !== undefined && (
                    <span className="px-1.5 py-0.5 rounded-full bg-rose-500 text-white text-[10px] font-bold">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </header>

      {/* Aviso de sincronización / importación */}
      {syncNotice && (
        <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 pt-3">
          <div className="flex items-center justify-between gap-3 rounded-2xl bg-emerald-600 text-white px-4 py-2.5 text-xs sm:text-sm font-medium shadow-sm">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              {syncNotice}
            </span>
            <button
              type="button"
              onClick={clearSyncNotice}
              className="p-1 rounded-lg hover:bg-emerald-700 shrink-0"
              aria-label="Cerrar aviso"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Contenido principal */}
      <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 py-6 pb-24 xl:pb-6">
        {activeTab === 'inicio' && (
          <DashboardPage
            topics={ALL_TOPICS}
            studyPlan={STUDY_PLAN_30_DAYS}
            progress={state}
            totalQuestionsCount={ALL_QUESTIONS.length}
            extractedQuestionsCount={EXTRACTED_OPE_QUESTIONS.length}
            includedFilesCount={LIBRARY_AUDIT.includedCount}
            excludedFilesCount={LIBRARY_AUDIT.excludedCount}
            onTogglePlanDay={togglePlanDay}
            onTogglePlanTask={togglePlanTask}
            onOpenTopic={handleOpenTopic}
            onNavigateTab={handleNavigate}
            onExportJson={exportProgressJson}
            onImportJson={importProgressJson}
            onResetProgress={resetProgress}
          />
        )}

        {activeTab === 'temario' && (
          <SyllabusPage
            topics={ALL_TOPICS}
            documents={LIBRARY_AUDIT.documents}
            progress={state}
            initialSelectedTopicId={targetTopicId}
            questionCountByTopic={QUESTION_COUNT_BY_TOPIC}
            onSetTopicStatus={setTopicStatus}
            onSetTopicNote={setTopicNote}
            onOpenDocument={(doc) => setViewerDoc(doc)}
            onStartTopicTest={handleStartTopicTest}
          />
        )}

        {activeTab === 'simulacro' && (
          <FullSimulacroPage
            psychometricPool={PSYCHOMETRIC_QUESTIONS}
            commonPool={COMMON_QUESTIONS}
            specificPool={SPECIFIC_QUESTIONS}
            practicalCases={PRACTICAL_CASES}
            history={state.simulacroHistory}
            favoriteIds={state.favoriteQuestionIds}
            onToggleFavorite={toggleFavoriteQuestion}
            onFinishSimulacro={(attempt, wrongIds, correctIds) => {
              addSimulacroAttempt(attempt);
              registerWrongQuestionsBatch(wrongIds, correctIds);
            }}
            onOpenTopic={handleOpenTopic}
          />
        )}

        {activeTab === 'practica' && (
          <PracticePage
            topics={ALL_TOPICS}
            allQuestions={ALL_QUESTIONS}
            practicalCases={PRACTICAL_CASES}
            initialTopicFilter={practiceTopicTrigger}
            favoriteIds={state.favoriteQuestionIds}
            onToggleFavorite={toggleFavoriteQuestion}
            onRecordBatch={registerWrongQuestionsBatch}
            onOpenTopic={handleOpenTopic}
          />
        )}

        {activeTab === 'frecuentes' && (
          <HighYieldPage
            deadlines={DEADLINES_MASTER_TABLE}
            systemsMap={ANDALUSIA_SYSTEMS_MAP}
            techTables={TECH_COMPARISON_TABLES}
            highYieldQuestions={HIGH_YIELD_QUESTIONS}
            favoriteIds={state.favoriteQuestionIds}
            onToggleFavorite={toggleFavoriteQuestion}
            onRecordBatch={registerWrongQuestionsBatch}
            onOpenTopic={handleOpenTopic}
          />
        )}

        {activeTab === 'fallos' && (
          <ErrorBankPage
            allQuestions={ALL_QUESTIONS}
            wrongBank={state.wrongBank}
            favoriteIds={state.favoriteQuestionIds}
            onToggleFavorite={toggleFavoriteQuestion}
            onRemoveWrong={removeWrongQuestion}
            onRecordBatch={registerWrongQuestionsBatch}
            onOpenTopic={handleOpenTopic}
          />
        )}

        {activeTab === 'segundo_ejercicio' && (
          <SecondExercisePage
            specificTopics={SPECIFIC_TOPICS}
            history={state.secondExerciseHistory}
            onSaveAttempt={addSecondExerciseAttempt}
            onOpenTopic={handleOpenTopic}
          />
        )}

        {activeTab === 'biblioteca' && (
          <LibraryAuditPage
            audit={LIBRARY_AUDIT}
            onOpenDocument={(doc) => setViewerDoc(doc)}
            onOpenTopic={handleOpenTopic}
          />
        )}
      </main>

      {/* Barra de navegación inferior móvil fija */}
      <nav className="xl:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur border-t border-slate-200 px-1 py-1.5 pb-[max(0.375rem,env(safe-area-inset-bottom))] grid grid-cols-5 gap-1 shadow-[0_-4px_12px_rgba(15,23,42,0.06)]">
        {(
          [
            ['inicio', 'Plan 30D', LayoutDashboard],
            ['temario', 'Temario', BookOpen],
            ['simulacro', 'Simulacro', Award],
            ['practica', 'Práctica', SlidersHorizontal],
          ] as const
        ).map(([id, label, Icon]) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => handleNavigate(id)}
              className={`flex flex-col items-center justify-center py-1 rounded-xl text-[10px] font-bold transition ${
                isActive ? 'text-emerald-700 bg-emerald-50' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <Icon className="w-4 h-4 mb-0.5" />
              <span>{label}</span>
            </button>
          );
        })}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((o) => !o)}
          className={`flex flex-col items-center justify-center py-1 rounded-xl text-[10px] font-bold transition ${
            mobileMenuOpen || ['frecuentes', 'fallos', 'segundo_ejercicio', 'biblioteca'].includes(activeTab)
              ? 'text-indigo-700 bg-indigo-50'
              : 'text-slate-500 hover:text-slate-900'
          }`}
        >
          <Menu className="w-4 h-4 mb-0.5" />
          <span>Más</span>
        </button>
      </nav>

      {/* Visor PDF Modal para documentos locales filtrados */}
      <PdfViewerModal doc={viewerDoc} onClose={() => setViewerDoc(null)} />

      {/* Modal Sincronización PC ↔ Móvil */}
      <SyncModal
        isOpen={syncModalOpen}
        onClose={() => setSyncModalOpen(false)}
        state={state}
        syncConfig={syncConfig}
        syncStatus={syncStatus}
        syncError={syncError}
        lastSyncedIso={lastSyncedIso}
        onConnectGitHub={connectGitHubSync}
        onSyncNow={syncNow}
        onDisconnectGitHub={disconnectGitHubSync}
        onExportJson={exportProgressJson}
        onImportJson={importProgressJson}
      />
    </div>
  );
}

export default App;
