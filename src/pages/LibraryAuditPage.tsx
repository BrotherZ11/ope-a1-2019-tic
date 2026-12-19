import React, { useMemo, useState } from 'react';
import { FolderCheck, ShieldAlert, Search, FileText, ExternalLink, Laptop } from 'lucide-react';
import type { LibraryAuditData, LibraryDocument } from '../types/ope';
import { isLocalServerEnvironment } from '../utils/cloudSync';

interface LibraryAuditPageProps {
  audit: LibraryAuditData;
  onOpenDocument: (doc: LibraryDocument) => void;
  onOpenTopic: (topicId: string) => void;
}

export const LibraryAuditPage: React.FC<LibraryAuditPageProps> = ({
  audit,
  onOpenDocument,
  onOpenTopic,
}) => {
  const [tab, setTab] = useState<'included' | 'excluded'>('included');
  const [search, setSearch] = useState('');
  const [rootFilter, setRootFilter] = useState<'all' | 'OPE DAVID' | 'OPO'>('all');
  const [kindFilter, setKindFilter] = useState<string>('all');
  const isLocal = isLocalServerEnvironment();

  const filteredDocs = useMemo(() => {
    const q = search.trim().toLowerCase();
    return audit.documents.filter((d) => {
      if (rootFilter !== 'all' && d.folderGroup !== rootFilter) return false;
      if (kindFilter !== 'all' && d.docKind !== kindFilter) return false;
      if (!q) return true;
      return (
        d.title.toLowerCase().includes(q) ||
        d.relativePath.toLowerCase().includes(q) ||
        d.topicIds.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [audit.documents, search, rootFilter, kindFilter]);

  return (
    <div className="space-y-5">
      <div className="rounded-3xl bg-white border border-slate-200 p-6 shadow-sm space-y-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
            <FolderCheck className="w-6 h-6 text-emerald-600" />
            Biblioteca Filtrada de tus Carpetas OPE (Auditoría Estricta A1.2019)
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            De tus carpetas locales se han seleccionado únicamente los <strong>{audit.includedCount} documentos</strong> pertenecientes al programa oficial A1.2019 y se han descartado automáticamente <strong>{audit.excludedCount} archivos</strong> fuera de temario para que no pierdas ni un minuto de tu mes.
          </p>
          {!isLocal && (
            <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-indigo-50 border border-indigo-200 text-xs text-indigo-950">
              <Laptop className="w-4 h-4 text-indigo-700 shrink-0 mt-0.5" />
              <span>
                Estás viendo la versión móvil en <strong>GitHub Pages</strong>: todo el temario explicado (105 temas), las 1.425 preguntas, 5 supuestos prácticos, simulacros y el índice auditado están disponibles aquí. Para abrir los archivos PDF originales de tus carpetas locales, ejecuta{' '}
                <code className="px-1 py-0.5 rounded bg-indigo-100 font-mono">INICIAR_WEB_OPE.bat</code> en tu PC.
              </span>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setTab('included')}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold ${
                tab === 'included'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <FolderCheck className="w-4 h-4" />
              Material Válido en Temario ({audit.includedCount})
            </button>
            <button
              type="button"
              onClick={() => setTab('excluded')}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold ${
                tab === 'excluded'
                  ? 'bg-rose-600 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <ShieldAlert className="w-4 h-4" />
              Material Excluido Fuera de Convocatoria ({audit.excludedCount})
            </button>
          </div>
        </div>
      </div>

      {tab === 'included' ? (
        <div className="space-y-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm flex flex-wrap gap-3">
            <div className="relative flex-1 min-w-[220px]">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar documento, carpeta o código de tema (C01, E24...)..."
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs"
              />
            </div>
            <select
              value={rootFilter}
              onChange={(e) => setRootFilter(e.target.value as typeof rootFilter)}
              className="px-3 py-2 rounded-xl border border-slate-200 text-xs bg-white"
            >
              <option value="all">Todas las carpetas raíz</option>
              <option value="OPE DAVID">OPE DAVID (Común + Tests)</option>
              <option value="OPO">OPO PreparaTIC (Específico)</option>
            </select>
            <select
              value={kindFilter}
              onChange={(e) => setKindFilter(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-200 text-xs bg-white"
            >
              <option value="all">Todos los tipos</option>
              <option value="temario">Temario / Apuntes</option>
              <option value="test">Tests / Ejercicios</option>
              <option value="soluciones">Plantillas / Soluciones</option>
              <option value="supuesto">Supuestos prácticos</option>
              <option value="esquema">Esquemas / Resúmenes</option>
              <option value="normativa">Normativa / CCN-STIC</option>
            </select>
          </div>

          <div className="text-xs text-slate-500 px-1">
            Mostrando {Math.min(filteredDocs.length, 150)} de {filteredDocs.length} archivos filtrados (usa el buscador para localizar cualquier fichero específico).
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {filteredDocs.slice(0, 150).map((doc) => (
              <div
                key={doc.id}
                className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm flex flex-col justify-between gap-2.5"
              >
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-slate-100 text-slate-700 shrink-0">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-xs font-bold text-slate-900 truncate" title={doc.title}>
                      {doc.title}
                    </h3>
                    <p className="text-[11px] text-slate-500 truncate mt-0.5" title={doc.relativePath}>
                      {doc.relativePath}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
                  <div className="flex flex-wrap gap-1">
                    <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[10px] font-bold uppercase">
                      {doc.docKind}
                    </span>
                    {doc.topicIds.slice(0, 4).map((tid) => (
                      <button
                        key={tid}
                        type="button"
                        onClick={() => onOpenTopic(tid)}
                        className="px-2 py-0.5 rounded bg-indigo-50 hover:bg-indigo-100 text-indigo-800 text-[10px] font-bold"
                      >
                        {tid}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenDocument(doc)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-semibold"
                  >
                    <ExternalLink className="w-3 h-3" />
                    Abrir
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="rounded-2xl bg-white border border-rose-200 shadow-sm overflow-hidden">
          <div className="p-4 bg-rose-50 border-b border-rose-200 text-xs text-rose-900">
            Estos archivos presentes en tus carpetas han sido <strong>bloqueados y excluidos</strong> de la biblioteca activa y de los simulacros porque no forman parte del temario A1.2019 (Resolución 27/05/2024, BOJA nº 107).
          </div>
          <div className="divide-y divide-slate-100">
            {audit.excludedGroups.map((ex, idx) => (
              <div key={idx} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-slate-900 text-white text-[11px] font-bold">
                      {ex.sourceRoot}
                    </span>
                    <span className="font-bold text-sm text-slate-900">{ex.folderOrPattern}</span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1">{ex.reason}</p>
                </div>
                <span className="px-3 py-1 rounded-full bg-rose-100 text-rose-800 text-xs font-bold shrink-0">
                  {ex.fileCount} archivos excluidos
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
