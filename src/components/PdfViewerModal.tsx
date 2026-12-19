import React from 'react';
import { ExternalLink, FileText, X, Download, ShieldCheck, Laptop } from 'lucide-react';
import type { LibraryDocument } from '../types/ope';
import { isLocalServerEnvironment } from '../utils/cloudSync';

interface PdfViewerModalProps {
  doc: LibraryDocument | null;
  onClose: () => void;
}

export function getLocalFileUrl(relativePath: string): string {
  return `/api/local-file?path=${encodeURIComponent(relativePath)}`;
}

export const PdfViewerModal: React.FC<PdfViewerModalProps> = ({ doc, onClose }) => {
  if (!doc) return null;

  const isLocal = isLocalServerEnvironment();
  const fileUrl = getLocalFileUrl(doc.relativePath);
  const isPdf = doc.extension === '.pdf';
  const isPreviewable = isPdf || doc.extension === '.txt' || doc.extension === '.html' || doc.extension === '.md';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-3 sm:p-6">
      <div className="flex flex-col w-full max-w-6xl h-[90vh] bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
        <div className="flex items-center justify-between gap-4 px-5 py-3.5 bg-slate-900 text-white">
          <div className="flex items-center gap-3 min-w-0">
            <div className="p-2 bg-emerald-500/20 text-emerald-300 rounded-lg shrink-0">
              <FileText className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h3 className="font-semibold text-sm sm:text-base truncate" title={doc.title}>
                {doc.title}
              </h3>
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <span className="inline-flex items-center gap-1 text-emerald-300 shrink-0">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Verificado A1.2019
                </span>
                <span>·</span>
                <span className="truncate">{doc.relativePath}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {isLocal && (
              <>
                <a
                  href={fileUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-100 transition"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Pestaña nueva
                </a>
                <a
                  href={fileUrl}
                  download={doc.title}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-xs font-medium text-white transition"
                >
                  <Download className="w-3.5 h-3.5" />
                  Descargar
                </a>
              </>
            )}
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition"
              aria-label="Cerrar visor"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 bg-slate-100 relative overflow-y-auto">
          {!isLocal ? (
            <div className="flex flex-col items-center justify-center h-full p-6 sm:p-10 text-center">
              <div className="p-4 rounded-2xl bg-indigo-50 text-indigo-700 border border-indigo-200 mb-4">
                <Laptop className="w-12 h-12" />
              </div>
              <h4 className="text-lg font-extrabold text-slate-900 mb-2">
                PDF local disponible en tu ordenador
              </h4>
              <p className="text-sm text-slate-600 max-w-lg leading-relaxed mb-4">
                Estás en la versión web pública (<strong>GitHub Pages</strong>). Por derechos y tamaño, los 782 documentos PDF originales de tus carpetas locales no se suben a Internet: se abren directamente desde tu PC ejecutando{' '}
                <code className="px-1.5 py-0.5 rounded bg-slate-200 text-slate-900 font-mono text-xs">
                  INICIAR_WEB_OPE.bat
                </code>
                .
              </p>
              <div className="w-full max-w-lg rounded-xl bg-white border border-slate-200 p-4 text-left text-xs text-slate-700 space-y-1.5 mb-5">
                <div>
                  <span className="font-bold text-slate-900">Ruta en tu carpeta OPE: </span>
                  <span className="break-all font-mono text-slate-600">{doc.relativePath}</span>
                </div>
                <div>
                  <span className="font-bold text-slate-900">Temas vinculados: </span>
                  <span>{doc.topicIds.join(', ')}</span>
                </div>
                <div>
                  <span className="font-bold text-slate-900">Tamaño: </span>
                  <span>{(doc.sizeBytes / 1024).toFixed(0)} KB</span>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold"
              >
                Entendido, seguir estudiando
              </button>
            </div>
          ) : isPreviewable ? (
            <iframe
              src={fileUrl}
              title={doc.title}
              className="w-full h-full border-0"
            />
          ) : (
            <div className="flex flex-col items-center justify-center h-full p-8 text-center">
              <FileText className="w-16 h-16 text-slate-400 mb-4" />
              <h4 className="text-lg font-semibold text-slate-800 mb-2">
                Archivo en formato {doc.extension.toUpperCase()}
              </h4>
              <p className="text-sm text-slate-600 max-w-md mb-5">
                Los navegadores no previsualizan directamente documentos {doc.extension}. Puedes descargarlo o abrirlo con Word / LibreOffice desde tu carpeta local.
              </p>
              <a
                href={fileUrl}
                download={doc.title}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-sm shadow-sm transition"
              >
                <Download className="w-4 h-4" />
                Descargar {doc.title}
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
