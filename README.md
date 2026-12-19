# OPE A1.2019 · Cuerpo Superior Facultativo TIC — Junta de Andalucía

Plataforma web intensiva para preparar en **30 días** la oposición al **Cuerpo Superior Facultativo, especialidad Tecnologías de la Información y Comunicación (Código A1.2019)** de la Junta de Andalucía (**BOJA nº 212 de 03/11/2026** y programa oficial **BOJA nº 107 de 04/06/2024**).

## URL Pública (Móvil y PC)
- **GitHub Pages:** https://brotherz11.github.io/ope-a1-2019-tic/

## Qué incluye
- **Plan Intensivo 30 Días** con seguimiento diario cubriendo los **105 temas** oficiales (35 Comunes + 70 Específicos).
- **Temario Completo Explicado (105 temas)** con normativa, tablas comparativas, enfoque específico Junta de Andalucía / ADA, trampas habituales, flashcards, apuntes propios y guiones de 2º ejercicio (90 min / 30 pts) en los 70 temas específicos.
- **1.425 preguntas tipo test** con explicaciones:
  - 96 psicotécnicos (verbal, numérico, abstracto, inversas y control).
  - 699 de Bloque Común (incluyendo 559 preguntas reales extraídas de plantillas verificadas).
  - 490 de Bloque Específico (7 por cada tema `E01–E70`).
  - 140 en 5 supuestos prácticos completos (25 evaluables + 3 reserva cada uno).
- **Simulador Oficial Completo del 1er Ejercicio (210 min · 165 preguntas)** con fórmula `1,20 × [A - (E / 3)]` y sustitución por reserva dentro de su bloque.
- **Simulador del 2º Ejercicio** (sorteo de 2 bolas entre los 70 temas específicos, cronómetro de 90 min, lectura pública y rúbrica sobre 30 pts).
- **Chuletarios Express**, **Banco de Fallos**, **Favoritas** e índice auditado de material de referencia (782 documentos válidos / 176 excluidos fuera de temario).

> **Nota:** Por derechos y tamaño, los archivos PDF originales de las carpetas locales (`OPE DAVID` / `OPO`) **no se incluyen** en este repositorio; se abren únicamente en modo local ejecutando `INICIAR_WEB_OPE.bat` en el PC.

## Cómo mantener el progreso sincronizado entre PC y Móvil
Pulsa el botón **«Móvil / Sync»** en la cabecera de la aplicación para elegir cualquiera de los 3 métodos:
1. **Sincronización Automática (GitHub Gist privado):** pega en tu PC y en tu móvil un token personal de GitHub con permiso único `gist`. El progreso se guarda automáticamente en un Gist privado de tu cuenta y se fusiona sin pérdidas entre dispositivos (el token solo vive en el `localStorage` de cada navegador).
2. **Transferencia instantánea por Código QR o enlace:** genera un QR con tu progreso comprimido (`#sync=...`) para pasarlo al móvil al instante sin token.
3. **Exportar / Importar JSON:** copia de seguridad manual en cualquier momento.

## Desarrollo local
```bash
npm install
npm run dev
```
