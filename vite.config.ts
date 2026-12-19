import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import fs from 'node:fs';
import path from 'node:path';
import type { IncomingMessage, ServerResponse } from 'node:http';

const OPE_ROOT = path.resolve(import.meta.dirname, '..');

const EXCLUDED_PATTERNS = [
  /TEMA 78 SISTEMA DE SEGURIDAD SOCIAL/i,
  /TEMA 79 SEGURIDAD SOCIAL/i,
  /TEMA 94 (?:ANTES 91 )?LOS? ?INGRESOS PUBLICOS/i,
  /TEST DECRETO 2[ -]2002/i,
  /Plan de Prevenci[oó]n de Riesgos laborales SAS/i,
  /ORDEN ESS-1451-2013/i,
  /05\.- Informes para el Ministro/i,
  /RELEASE_VOLCADOS_PUBLICADO[\\/]INFORMES/i,
  /PUBLICAR PACK 3 ANALISIS P31[\\/]01\. Temas[\\/]Tema (?:2|6|14|15|17|18|19|26)(?:[\\/]|$)/i,
];

const MIME_TYPES: Record<string, string> = {
  '.pdf': 'application/pdf',
  '.txt': 'text/plain; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.htm': 'text/html; charset=utf-8',
  '.doc': 'application/msword',
  '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  '.xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  '.odt': 'application/vnd.oasis.opendocument.text',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
};

function createLocalFileMiddleware() {
  return (req: IncomingMessage, res: ServerResponse, next: () => void) => {
    if (!req.url || !req.url.startsWith('/api/local-file')) {
      next();
      return;
    }

    try {
      const urlObj = new URL(req.url, 'http://localhost');
      const relPath = urlObj.searchParams.get('path');
      if (!relPath) {
        res.statusCode = 400;
        res.end('Falta el parametro path');
        return;
      }

      const normalizedRel = relPath.replace(/\//g, path.sep);
      const isAllowedRoot =
        normalizedRel.startsWith(`OPE DAVID${path.sep}`) ||
        normalizedRel.startsWith(`OPO${path.sep}`);

      if (!isAllowedRoot || normalizedRel.includes('..') || normalizedRel.includes('\0')) {
        res.statusCode = 403;
        res.end('Ruta no permitida');
        return;
      }

      if (EXCLUDED_PATTERNS.some((rx) => rx.test(normalizedRel))) {
        res.statusCode = 403;
        res.end('Archivo excluido por estar fuera del temario oficial A1.2019');
        return;
      }

      const fullPath = path.resolve(OPE_ROOT, normalizedRel);
      if (!fullPath.startsWith(OPE_ROOT + path.sep)) {
        res.statusCode = 403;
        res.end('Acceso denegado');
        return;
      }

      if (!fs.existsSync(fullPath) || !fs.statSync(fullPath).isFile()) {
        res.statusCode = 404;
        res.end('Archivo no encontrado');
        return;
      }

      const ext = path.extname(fullPath).toLowerCase();
      const mime = MIME_TYPES[ext] || 'application/octet-stream';
      const fileName = path.basename(fullPath);

      res.setHeader('Content-Type', mime);
      res.setHeader(
        'Content-Disposition',
        ext === '.pdf' || ext === '.txt' || ext === '.html' || ext === '.png' || ext === '.jpg'
          ? `inline; filename*=UTF-8''${encodeURIComponent(fileName)}`
          : `attachment; filename*=UTF-8''${encodeURIComponent(fileName)}`
      );

      fs.createReadStream(fullPath).pipe(res);
    } catch (err) {
      res.statusCode = 500;
      res.end('Error sirviendo el archivo local');
    }
  };
}

export default defineConfig({
  base: './',
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'ope-local-files-middleware',
      configureServer(server) {
        server.middlewares.use(createLocalFileMiddleware());
      },
      configurePreviewServer(server) {
        server.middlewares.use(createLocalFileMiddleware());
      },
    },
  ],
  server: {
    port: 5173,
    strictPort: false,
  },
});
