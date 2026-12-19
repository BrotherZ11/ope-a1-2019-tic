import json
import os
import re
import zipfile
import xml.etree.ElementTree as ET
from pathlib import Path
from typing import Dict, List, Optional, Tuple
from pypdf import PdfReader
from pypdf.generic import ContentStream

OPE_ROOT = Path(r"c:\Users\dzarz\Documents\OPE")
OUT_LIB = OPE_ROOT / "webapp" / "src" / "data" / "libraryCatalog.json"
OUT_QUESTIONS = OPE_ROOT / "webapp" / "src" / "data" / "extractedOpeQuestions.json"

# ==============================================================================
# 1. REGLAS ESTRICTAS DE EXCLUSIÓN (FUERA DE TEMARIO A1.2019)
# ==============================================================================
EXCLUDED_OPE_DAVID_FOLDERS = {
    "TEMA 78 SISTEMA DE SEGURIDAD SOCIAL": "Seguridad Social no forma parte del programa oficial A1.2019 (BOJA 107/2024).",
    "TEMA 79 SEGURIDAD SOCIAL": "Seguridad Social no forma parte del programa oficial A1.2019 (BOJA 107/2024).",
    "TEMA 94 INGRESOS PUBLICOS": "Derecho Tributario e Ingresos Públicos (LGT) no entran en el Tema 25 Común (Gasto Público y Presupuesto).",
    "TEMA 94 ANTES 91 LOS INGRESOS PUBLICOS": "Derecho Tributario e Ingresos Públicos (LGT) no entran en el Tema 25 Común (Gasto Público y Presupuesto).",
}

EXCLUDED_FILE_KEYWORDS = [
    ("DECRETO 2 2002", "Reglamento de selección/provisión exclusivo de personal estatutario SAS (en A1.2019 aplica Ley 5/2023 y TREBEP)."),
    ("DECRETO 2-2002", "Reglamento exclusivo de personal estatutario SAS."),
    ("PLAN DE PREVENCIÓN DE RIESGOS LABORALES SAS", "Plan PRL específico del SAS; en A1.2019 aplica el Plan PRL JA Decreto 304/2011."),
    ("PLAN DE PREVENCION DE RIESGOS LABORALES SAS", "Plan PRL específico del SAS."),
    ("ESS-1451-2013", "Orden ESS/1451/2013 sobre lesiones cortopunzantes sanitarias (ámbito SAS, no TIC)."),
    ("664-1997", "RD 664/1997 agentes biológicos sanitarios (ámbito SAS, no TIC)."),
    ("ESTATUTO MARCO", "Ley 55/2003 Estatuto Marco del personal estatutario sanitario (no aplica a A1.2019)."),
    ("REGIMEN DISCIPLINARIO", "Material basado en Estatuto Marco SAS (no aplicable a funcionarios de cuerpos generales/TIC JA)."),
    ("JORNADA  TRABAJO", "Material de jornada estatutaria sanitaria SAS."),
    ("RESUMEN PERMISOS", "Material de permisos estatutarios SAS."),
    ("DERECHOS ECONOMICOS", "Retribuciones específicas del personal estatutario SAS."),
    ("PRESUPUESTO SAS", "Desglose presupuestario interno del SAS ajeno al esquema general del TRLGHP A1.2019."),
]

EXCLUDED_PACK3_TOPICS = {
    "Tema 2": "Poder Judicial y Administración de Justicia (AGE) no forman parte específica del programa A1.2019.",
    "Tema 6": "Estructura ministerial de la Administración General del Estado (AGE); en JA aplica la LAJA 9/2007.",
    "Tema 14": "Macroeconomía y Contabilidad Nacional (AGE) no están en el temario A1.2019.",
    "Tema 15": "Sector Exterior y Balanza de Pagos (AGE) no están en el temario A1.2019.",
    "Tema 17": "Mercado de Trabajo y EPA (AGE) no están en el temario A1.2019.",
    "Tema 18": "Sistema Financiero y Política Monetaria (AGE) no están en el temario A1.2019.",
    "Tema 19": "Estabilidad Presupuestaria y Plan Fiscal Estructural AGE no figuran como tema específico A1.2019.",
    "Tema 26": "Economía Digital macroeconómica (Tema 26 AGE) fuera de desglose A1.2019.",
}

# ==============================================================================
# 2. MAPEOS DE CARPETAS VÁLIDAS A TEMAS OFICIALES A1.2019 (C01..C35 / E01..E70)
# ==============================================================================
OPE_DAVID_MAP: Dict[str, List[str]] = {
    "TEMA 1 CONSTITUCION": ["C01"],
    "TEMA  2 TRIBUNAL CONSTITUCIONA. CORONA": ["C02", "C01"],
    "TEMA 14 ESTATUTO AUTONOMIA ANDALUCIA": ["C06", "C07", "C08"],
    "TEMA 15 UNION EUROPEA": ["C10", "C11"],
    "TEMA 16 LA ADMINISTRACION PÚBLICA": ["C12"],
    "TEMA 17 DERECHO ADMINISTRATIVO": ["C13"],
    "TEMA 17 FUENTES DEL DERECHONueva carpeta": ["C13", "C14"],
    "TEMA 18 ORGANOS ADMINISTRATIVOS": ["C14", "C16"],
    "TEMA 18 ORGANOS ADMINISTRATIVOS Y ACTOS ADMINISTRATIVO": ["C14"],
    "TEMA 19 PROCEDIMIENTO ADMINISTRATIVO": ["C15", "C19"],
    "TEMA 20 RECURSOS ADMINISTRATIVOS": ["C16"],
    "TEMA 20, 21, 22 PROCEDIMIENTO ADMI, RP,": ["C15", "C16", "C19"],
    "TEMA 21 ANTES 20 CONTROL DE LA ADMINISTRACIÓN PUBLICA": ["C16"],
    "TEMA 21 RESPONSABILIDAD PATRIMONIAL": ["C19"],
    "TEMA 104 RESPONSABILIDAD PATRIMONIAL": ["C19"],
    "TEMA 81 CONTRATOS SECTOR PUBLICO": ["C17", "C18", "E11"],
    "TEMA 81 LEY DE CONTRATOS": ["C17", "C18", "E11"],
    "TEMA 57 LOS EMPLEADOS PUBLICOS": ["C24"],
    "TEMA 62 ANTES 57,58,59 DERECHOS FUNCIONARIO, RETRIBUCCIONES , IMCOMPATIBILIDADES": ["C24"],
    "TEMA 36 EL REGIMEN DE HACIENDA": ["C25"],
    "TEMA 37  LA CONTABILIDAD PUBLICA": ["C25", "C26"],
    "TEMA 5 PROTECCIÓN DE DATOS": ["C29", "E36"],
    "TEMA 6 LEY 31 - 1995 PREVENCIÓN RIESGOS LABORALES": ["C33"],
    "TEMA 6 PREVENCIÓN DE RIESGOS": ["C33"],
    "TEMA 50 PREVENCIÓN DE RIESGOS LABORALES I": ["C33"],
    "TEMA 51 PREVENCIÓN DE RIESGOS LABORALES": ["C33"],
    "TEMA 49 TRANSVERSALIDAD DE GENERO": ["C34", "C35"],
    "TEMA 7 IGUALDAD DE GENERO": ["C34", "C35"],
}

PACK3_TOPIC_MAP: Dict[str, List[str]] = {
    "Tema 1": ["C01", "C02"],
    "Tema 3": ["C02", "C12"],
    "Tema 4": ["C03", "C04", "C05", "C06"],
    "Tema 5": ["C10", "C11"],
    "Tema 7": ["C13"],
    "Temas 8-9-10": ["C14", "C15", "C16", "C27", "E03"],
    "Tema 11": ["C17", "C18", "E11"],
    "Tema 12": ["C25", "C26"],
    "Tema 13": ["C23"],
    "Tema 16": ["C34", "C35"],
    "Temas 20-23": ["E04", "C24", "C30"],
    "Tema 21": ["E04"],
    "Tema 22": ["C24"],
    "Tema 24": ["E02", "E03", "C27"],
    "Tema 25": ["C30", "E05"],
    "Tema 27": ["C29", "E36"],
}

def map_opo_release_path(rel_parts: Tuple[str, ...]) -> Optional[List[str]]:
    # rel_parts empieza tras OPO/RELEASE/...
    joined = "/".join(rel_parts)
    low = joined.lower()
    if "informes para el ministro" in low:
        return None
    if rel_parts[0] == "01.- Aspectos Generales":
        return ["E01", "E02", "E06"]
    if rel_parts[0] == "02.- Arquitectura Lógica":
        if len(rel_parts) > 1:
            sub = rel_parts[1]
            if "01.-" in sub: return ["E31", "E32", "E30"]
            if "02.-" in sub: return ["E30", "E34", "E35"]
            if "03.-" in sub: return ["E18", "E33", "E34"]
            if "04.-" in sub: return ["E37", "E49", "E46"]
            if "05.-" in sub: return ["E33", "E34", "E37"]
            if "06.-" in sub: return ["E18", "E33"]
        return ["E31", "E32", "E33"]
    if rel_parts[0] == "03.- Arquitectura Fisica":
        if len(rel_parts) > 1:
            sub = rel_parts[1]
            if "01.-" in sub: return ["E14", "E16", "E17"]
            if "02.-" in sub: return ["E57", "E59", "E65", "E66"]
            if "03.-" in sub: return ["E14", "E16", "E17"]
        return ["E14", "E15", "E16", "E17"]
    if "04." in rel_parts[0]:
        if len(rel_parts) > 1:
            sub = rel_parts[1]
            if "01.-" in sub: return ["E03", "E42"]
            if "02.-" in sub: return ["E15"]
            if "03.-" in sub: return ["E52", "E53"]
            if "04.-" in sub: return ["E50", "E05"]
        return ["E03", "E15", "E52"]
    if rel_parts[0] == "05.- Legislación":
        if len(rel_parts) > 1:
            sub = rel_parts[1]
            if "01.-" in sub: return ["C27", "C28", "E03"]
            if "02.-" in sub: return ["C30", "E05"]
            if "03.-" in sub: return ["E42"]
            if "04.-" in sub: return ["C29", "E36"]
        return ["C27", "C29", "E42"]
    if rel_parts[0] == "06.- Gestión de Proyectos":
        if len(rel_parts) > 1:
            sub = rel_parts[1]
            if "01.-" in sub: return ["E07", "E28"]
            if "02.-" in sub: return ["E07", "E40"]
            if "03.-" in sub: return ["C17", "C18", "E11"]
            if "04.-" in sub: return ["E08", "E38"]
            if "05-" in sub: return ["E04", "E29"]
        return ["E07", "E28", "E40"]
    if rel_parts[0] == "07.- Espacios de datos":
        return ["E23", "E05"]
    if rel_parts[0] == "08.- CICD":
        return ["E39", "E38"]
    if "09." in rel_parts[0]:
        return ["E48", "E52"]
    if rel_parts[0] == "10.- ENS":
        return ["E24", "E25", "E26"]
    if rel_parts[0] == "11.- RPA":
        return ["E43"]
    if rel_parts[0] == "12.- Big Data, IA y Machine Learning":
        return ["E21", "E22", "E23"]
    if "13" in rel_parts[0]:
        return ["E12", "E53", "E67"]
    if rel_parts[0] == "14.- Tecnologías":
        return ["E37", "E34", "E20", "E54"]
    if rel_parts[0] == "15.- Otras Preguntas" and len(rel_parts) > 1:
        sub = rel_parts[1]
        mapping_15 = {
            "01.- Plan de sistemas": ["E29"],
            "02.- Plan de Implantacion": ["E07", "E41"],
            "03.- Plan de Seguridad": ["E24", "E26"],
            "04.- Soporte CAU": ["E06", "E08"],
            "06.- Plan de Formacion": ["E46", "E06"],
            "07.- Analisis de Riesgos": ["E24", "E07"],
            "08.- Analisis DAFO": ["E04", "E29"],
            "09.- Factores Criticos de Exito": ["E04", "E29"],
            "10.- Plan de Auditoria": ["E09"],
            "11.- Plan de Mantenimiento": ["E41"],
            "12.- Indicadores y Cuadro de Mando": ["E04", "E08", "E45"],
            "13.- Carta Servicios-e": ["C32", "E03"],
            "14.- Plan Recuperacion Desastres": ["E27", "E16"],
            "15.- Comunicacion y Difusion": ["E50", "E07"],
            "16.- Plan Gestion Configuracion": ["E41", "E39"],
            "17.- Pliego P.Tecnicas": ["E11", "C18"],
            "18.- Alternativas hw y sw": ["E11", "E14", "E10"],
            "19.- VoIP": ["E64"],
            "20.- Estrategia TIC": ["E02", "E04"],
            "21.-Testing e integracion continua": ["E38", "E39"],
            "22.- Buscadores y web semántica": ["E23", "E05"],
            "23.- Licenciamiento Software": ["E10"],
        }
        return mapping_15.get(sub, ["E01"])
    return ["E01"]

def guess_doc_kind(name: str, rel_path: str) -> str:
    up = name.upper()
    if "SUPUESTO" in rel_path.upper():
        return "supuesto"
    if "PLANTILLA" in up or "SOLUCIONES" in up or "RESPUESTA" in up:
        return "soluciones"
    if "TEST" in up or "EJERCICIO" in up or "CUESTIONARIO" in up or "CASO" in up:
        return "test"
    if "ESQUEMA" in up or "RESUMEN" in up or "COMPARATIVA" in up:
        return "esquema"
    if "LEY" in up or "DECRETO" in up or "REGLAMENTO" in up or "BOJA" in up or "NORMATIVA" in rel_path.upper() or "CCN-STIC" in up:
        return "normativa"
    return "temario"

def scan_library():
    docs = []
    excluded_counts: Dict[str, dict] = {}

    def record_excluded(key: str, root: str, reason: str):
        if key not in excluded_counts:
            excluded_counts[key] = {
                "folderOrPattern": key,
                "sourceRoot": root,
                "fileCount": 0,
                "reason": reason,
            }
        excluded_counts[key]["fileCount"] += 1

    idx = 0
    for root, _, files in os.walk(OPE_ROOT):
        root_p = Path(root)
        rel_root = root_p.relative_to(OPE_ROOT)
        parts = rel_root.parts
        if not parts:
            continue
        if parts[0] not in ("OPE DAVID", "OPO"):
            continue

        for fname in sorted(files):
            fpath = root_p / fname
            rel_path = str(fpath.relative_to(OPE_ROOT)).replace("\\", "/")
            ext = fpath.suffix.lower()
            if ext not in (".pdf", ".docx", ".doc", ".odt", ".xlsx", ".txt", ".md", ".html"):
                continue

            top_folder = parts[1] if len(parts) > 1 else ""
            fname_up = fname.upper()

            if parts[0] == "OPE DAVID":
                if top_folder in EXCLUDED_OPE_DAVID_FOLDERS:
                    record_excluded(f"OPE DAVID/{top_folder}", "OPE DAVID", EXCLUDED_OPE_DAVID_FOLDERS[top_folder])
                    continue

                excluded_kw = None
                for kw, reason in EXCLUDED_FILE_KEYWORDS:
                    if kw in fname_up:
                        excluded_kw = (kw, reason)
                        break
                if excluded_kw:
                    record_excluded(f"Ficheros SAS/Excluidos ({excluded_kw[0]})", "OPE DAVID", excluded_kw[1])
                    continue

                topic_ids = OPE_DAVID_MAP.get(top_folder)
                if not topic_ids:
                    continue

            else:  # OPO
                if len(parts) > 1 and parts[1] == "RELEASE_VOLCADOS_PUBLICADO":
                    if len(parts) > 2 and parts[2] == "INFORMES":
                        record_excluded("OPO/RELEASE_VOLCADOS_PUBLICADO/INFORMES", "OPO", "Informes ejecutivos para el Ministro (AGE), inexistentes en la Junta de Andalucía A1.2019.")
                        continue
                    topic_ids = ["E30", "E31", "E33", "E24", "E14", "E07"]
                elif len(parts) > 1 and parts[1] == "PUBLICAR PACK 3 ANALISIS P31":
                    if len(parts) > 3 and parts[2] == "01. Temas":
                        tema_dir = parts[3]
                        if tema_dir in EXCLUDED_PACK3_TOPICS:
                            record_excluded(f"OPO/PACK 3/01. Temas/{tema_dir}", "OPO", EXCLUDED_PACK3_TOPICS[tema_dir])
                            continue
                        topic_ids = PACK3_TOPIC_MAP.get(tema_dir, ["E01"])
                    else:
                        topic_ids = ["E01", "E04", "E08"]
                elif len(parts) > 1 and parts[1] == "RELEASE":
                    sub_parts = parts[2:]
                    if not sub_parts:
                        continue
                    mapped = map_opo_release_path(sub_parts)
                    if mapped is None:
                        record_excluded("OPO/RELEASE/15.- Otras Preguntas/05.- Informes para el Ministro", "OPO", "Informes para el Ministro AGE no aplicables en Junta de Andalucía.")
                        continue
                    topic_ids = mapped
                else:
                    continue

            idx += 1
            docs.append({
                "id": f"DOC_{idx:04d}",
                "title": fname,
                "relativePath": rel_path,
                "folderGroup": parts[0],
                "extension": ext,
                "sizeBytes": fpath.stat().st_size,
                "topicIds": topic_ids,
                "docKind": guess_doc_kind(fname, rel_path),
            })

    return docs, list(excluded_counts.values())

# ==============================================================================
# 3. PARSER DE PREGUNTAS TIPO TEST CON CLAVES VERIFICABLES EN OPE DAVID
# ==============================================================================
BANNED_QUESTION_RE = re.compile(
    r"(?i)\b(55/2003|estatuto marco|personal estatutario|decreto\s*2/2002|servicio andaluz de salud|\bsas\b|distrito sanitario|área de gestión sanitaria|centros? de salud|seguridad social|ley general tributaria|ley 58/2003|tributo|impuesto sobre|cotizaci[óo]n|higiene de manos|paciente|quir[óo]fano|hospitalari[oa]|agentes biol[óo]gicos|664/1997|cortopunzante|ess/1451|enfermer[oa]s?|personal sanitario|oms establece)\b"
)

def normalize_space(s: str) -> str:
    return re.sub(r"\s+", " ", s).strip()

def get_yellow_rects_by_page(pdf_path: Path) -> Dict[int, List[Tuple[float, float]]]:
    reader = PdfReader(str(pdf_path))
    result: Dict[int, List[Tuple[float, float]]] = {}
    for p_idx, page in enumerate(reader.pages):
        rects: List[Tuple[float, float]] = []
        contents = page.get_contents()
        if contents is not None:
            cs = ContentStream(contents, reader)
            fill_rgb = None
            for ops, op in cs.operations:
                if op == b"rg" and len(ops) == 3:
                    try:
                        fill_rgb = tuple(round(float(x), 2) for x in ops)
                    except Exception:
                        fill_rgb = None
                elif op == b"re" and len(ops) == 4 and fill_rgb in ((1.0, 1.0, 0.0), (1.0, 1.0, 0.5), (0.99, 1.0, 0.0)):
                    x, y, w, h = [float(v) for v in ops]
                    if 5.0 < abs(h) < 100.0 and 10.0 < abs(w) < 560.0:
                        rects.append((min(y, y + h) - 2.0, max(y, y + h) + 2.0))
        # Also check highlight annotations
        annots = page.get("/Annots") or []
        for a_ref in annots:
            try:
                a_obj = a_ref.get_object()
                if a_obj.get("/Subtype") == "/Highlight":
                    rect = a_obj.get("/Rect")
                    if rect and len(rect) == 4:
                        y1, y2 = float(rect[1]), float(rect[3])
                        rects.append((min(y1, y2) - 2.0, max(y1, y2) + 2.0))
            except Exception:
                pass
        result[p_idx] = rects
    return result

def parse_highlighted_pdf(pdf_path: Path, topic_id: str, related_ids: List[str], source_name: str) -> List[dict]:
    reader = PdfReader(str(pdf_path))
    rects_by_page = get_yellow_rects_by_page(pdf_path)
    total_rects = sum(len(v) for v in rects_by_page.values())
    if total_rects == 0:
        return []

    # Extraer líneas con (page, y, text, is_highlighted)
    lines: List[Tuple[int, float, str, bool]] = []
    for p_idx, page in enumerate(reader.pages):
        rects = rects_by_page[p_idx]
        # Agrupar fragmentos por Y redondeada
        y_buckets: Dict[float, List[Tuple[float, str, bool]]] = {}

        def visitor(text, cm, tm, fontDict, fontSize):
            if not text or not text.strip():
                return
            x = float(tm[4])
            y = float(tm[5])
            if y < 35 or y > 810: # quitar cabeceras y pies de página típicos
                return
            is_hi = any(y_lo <= y <= y_hi for (y_lo, y_hi) in rects)
            key = round(y / 2.5) * 2.5
            y_buckets.setdefault(key, []).append((x, text, is_hi))

        page.extract_text(visitor_text=visitor)
        for key in sorted(y_buckets.keys(), reverse=True):
            items = sorted(y_buckets[key], key=lambda t: t[0])
            txt = normalize_space(" ".join(t[1] for t in items))
            if not txt:
                continue
            if re.match(r"^(EJERCICIO DEL TEMA|T[ÉE]CNICO|P[áa]gina|academiaforo|secretaria@|Edificio Centris|41940 Tomares|TEST\s+)", txt, re.I):
                continue
            hi = any(t[2] for t in items)
            lines.append((p_idx, key, txt, hi))

    # Parsear preguntas del stream de líneas
    questions = []
    q_start_re = re.compile(r"^(\d{1,3})\s*[.\-–)]\s*(.+)$")
    opt_start_re = re.compile(r"^([A-Da-d])\s*[)\.]\s*(.*)$")

    cur_q = None
    cur_opt = None  # 'a'|'b'|'c'|'d'

    def finalize_q(qobj):
        if not qobj:
            return
        if set(qobj["opts"].keys()) != {"a", "b", "c", "d"}:
            return
        hi_opts = [k for k in ("a", "b", "c", "d") if qobj["opts_hi"][k]]
        if len(hi_opts) != 1:
            return
        stmt = re.sub(r"^[-–—•.\s]+", "", normalize_space(qobj["stmt"]))
        opts = [normalize_space(qobj["opts"][k]) for k in ("a", "b", "c", "d")]
        if len(stmt) < 15 or any(len(o) < 1 for o in opts):
            return
        if any(re.search(r"\b[ef]\)\s", o, re.I) for o in opts):
            return
        full_blob = stmt + " " + " ".join(opts)
        if BANNED_QUESTION_RE.search(full_blob):
            return
        idx_map = {"a": 0, "b": 1, "c": 2, "d": 3}
        questions.append({
            "topicId": topic_id,
            "relatedTopicIds": related_ids,
            "source": f"Carpeta OPE ({source_name})",
            "statement": stmt,
            "options": opts,
            "correctIndex": idx_map[hi_opts[0]],
            "explanation": f"Pregunta real extraída del material filtrado OPE ({source_name}). Respuesta correcta verificada en plantilla oficial: {hi_opts[0].upper()}) {opts[idx_map[hi_opts[0]]]}.",
        })

    for _, _, txt, hi in lines:
        m_q = q_start_re.match(txt)
        m_o = opt_start_re.match(txt)
        if m_o and cur_q is not None:
            letter = m_o.group(1).lower()
            rest = m_o.group(2)
            cur_opt = letter
            cur_q["opts"][letter] = (cur_q["opts"].get(letter, "") + " " + rest).strip()
            if hi:
                cur_q["opts_hi"][letter] = True
        elif m_q and int(m_q.group(1)) <= 120:
            # Ignorar líneas que empiecen por año o artículo si ya estamos dentro de opciones y el número es raro, pero aquí secuencial ok
            if cur_q and len(cur_q["opts"]) == 4:
                finalize_q(cur_q)
                cur_q = None
                cur_opt = None
            elif cur_q and len(cur_q["opts"]) > 0:
                cur_q = None
                cur_opt = None
            if cur_q is None:
                cur_q = {
                    "num": int(m_q.group(1)),
                    "stmt": m_q.group(2),
                    "opts": {},
                    "opts_hi": {"a": False, "b": False, "c": False, "d": False},
                }
                cur_opt = None
        else:
            if cur_q is not None:
                if cur_opt is not None:
                    cur_q["opts"][cur_opt] = (cur_q["opts"][cur_opt] + " " + txt).strip()
                    if hi:
                        cur_q["opts_hi"][cur_opt] = True
                else:
                    cur_q["stmt"] = (cur_q["stmt"] + " " + txt).strip()

    if cur_q and len(cur_q["opts"]) == 4:
        finalize_q(cur_q)

    return questions

def parse_plain_test_with_key(pdf_path: Path, answer_key: Dict[int, str], topic_id: str, related_ids: List[str], source_name: str) -> List[dict]:
    reader = PdfReader(str(pdf_path))
    full_text = "\n".join((p.extract_text() or "") for p in reader.pages)
    q_start_re = re.compile(r"^(\d{1,3})\s*[.\-–)]\s*(.+)$")
    opt_start_re = re.compile(r"^([A-Da-d])\s*[)\.]\s*(.*)$")

    questions = []
    cur_q = None
    cur_opt = None

    def finalize_q(qobj):
        if not qobj:
            return
        num = qobj["num"]
        if num not in answer_key or set(qobj["opts"].keys()) != {"a", "b", "c", "d"}:
            return
        ans = answer_key[num].lower()
        if ans not in ("a", "b", "c", "d"):
            return
        stmt = re.sub(r"^[-–—•.\s]+", "", normalize_space(qobj["stmt"]))
        opts = [normalize_space(qobj["opts"][k]) for k in ("a", "b", "c", "d")]
        if len(stmt) < 15 or any(len(o) < 1 for o in opts):
            return
        if any(re.search(r"\b[ef]\)\s", o, re.I) for o in opts):
            return
        if BANNED_QUESTION_RE.search(stmt + " " + " ".join(opts)):
            return
        idx_map = {"a": 0, "b": 1, "c": 2, "d": 3}
        questions.append({
            "topicId": topic_id,
            "relatedTopicIds": related_ids,
            "source": f"Carpeta OPE ({source_name})",
            "statement": stmt,
            "options": opts,
            "correctIndex": idx_map[ans],
            "explanation": f"Pregunta real extraída de tus carpetas OPE ({source_name}, nº {num}). Solución oficial verificada: {ans.upper()}) {opts[idx_map[ans]]}.",
        })

    for raw_line in full_text.splitlines():
        txt = normalize_space(raw_line)
        if not txt or re.match(r"^(TEST TEMA|P[áa]gina \d|SOLUCIONES)", txt, re.I):
            continue
        m_o = opt_start_re.match(txt)
        m_q = q_start_re.match(txt)
        if m_o and cur_q is not None:
            letter = m_o.group(1).lower()
            cur_opt = letter
            cur_q["opts"][letter] = (cur_q["opts"].get(letter, "") + " " + m_o.group(2)).strip()
        elif m_q and int(m_q.group(1)) <= 120:
            if cur_q and len(cur_q["opts"]) == 4:
                finalize_q(cur_q)
                cur_q = None
                cur_opt = None
            elif cur_q and len(cur_q["opts"]) > 0:
                cur_q = None
                cur_opt = None
            if cur_q is None:
                cur_q = {"num": int(m_q.group(1)), "stmt": m_q.group(2), "opts": {}}
                cur_opt = None
        elif cur_q is not None:
            if cur_opt is not None:
                cur_q["opts"][cur_opt] = (cur_q["opts"][cur_opt] + " " + txt).strip()
            else:
                cur_q["stmt"] = (cur_q["stmt"] + " " + txt).strip()

    if cur_q and len(cur_q["opts"]) == 4:
        finalize_q(cur_q)
    return questions

def parse_answer_pairs_from_text(txt: str) -> Dict[int, str]:
    pairs = {}
    for m in re.finditer(r"(\d{1,3})\s*([A-Da-d])(?=\s|\d|\*|$)", txt):
        pairs[int(m.group(1))] = m.group(2).lower()
    return pairs

def extract_all_questions() -> List[dict]:
    collected: List[dict] = []
    seen_statements = set()

    def add_batch(batch: List[dict]):
        for q in batch:
            norm = re.sub(r"[^a-záéíóúñ0-9]", "", q["statement"].lower())[:100]
            if norm and norm not in seen_statements:
                seen_statements.add(norm)
                collected.append(q)

    # A) Plantillas/Soluciones con resaltado amarillo en carpetas válidas OPE DAVID
    candidate_pdfs = [
        ("TEMA 14 ESTATUTO AUTONOMIA ANDALUCIA/PLANTILLA CORREGIDA DEL EJERCICIO DEL TEMA 13 TECNICOS FUNCION ADMINISTRATIVA DEL SAS.docx.pdf", "C06", ["C06", "C07", "C08"]),
        ("TEMA 14 ESTATUTO AUTONOMIA ANDALUCIA/PLANTILLA DEL EJERCICIO DEL TEMA 14 TECNICOS FUNCION ADMINISTRATIVA DEL SAS.docx.pdf", "C07", ["C06", "C07", "C08"]),
        ("TEMA 16 LA ADMINISTRACION PÚBLICA/PLANTILLA DEL EJERCICIO DEL TEMA 16 TECNICOS FUNCION ADMINISTRATIVA DEL SAS (1).pdf", "C12", ["C12"]),
        ("TEMA 17 DERECHO ADMINISTRATIVO/PLANTILLA DEL EJERCICIO DEL TEMA 17.pdf", "C13", ["C13"]),
        ("TEMA 18 ORGANOS ADMINISTRATIVOS/PLANTILLA DEL EJERCICIO DEL TEMA 18 (2) (1).pdf", "C14", ["C14"]),
        ("TEMA 18 ORGANOS ADMINISTRATIVOS/PLANTILLA DEL EJERCICIO DEL TEMA 18 (Nº 1) (1).pdf", "C14", ["C14"]),
        ("TEMA 18 ORGANOS ADMINISTRATIVOS/PLANTILLA DEL EJERCICIO PRACTICO TEMA 18 (1) (1).pdf", "C14", ["C14", "C15"]),
        ("TEMA 19 PROCEDIMIENTO ADMINISTRATIVO/PLANTILLA DEL EJERCICIO DEL TEMA 19.pdf", "C15", ["C15"]),
        ("TEMA 19 PROCEDIMIENTO ADMINISTRATIVO/PLANTILLA DEL EJERCICIO DEL TEMA 19 (2).pdf", "C15", ["C15"]),
        ("TEMA 19 PROCEDIMIENTO ADMINISTRATIVO/PLANTILLA DEL EJERCICIO DEL TEMA 19 (3).pdf", "C15", ["C15"]),
        ("TEMA 19 PROCEDIMIENTO ADMINISTRATIVO/PLANTILLA DEL EJERCICIO DEL TEMA 19 (4).pdf", "C15", ["C15"]),
        ("TEMA 19 PROCEDIMIENTO ADMINISTRATIVO/PLANTILLA DEL EJERCICIO DEL TEMA 19 (5).pdf", "C15", ["C15"]),
        ("TEMA 19 PROCEDIMIENTO ADMINISTRATIVO/PLANTILLA DEL EJERCICIO DEL TEMA 19 (6).pdf", "C15", ["C15"]),
        ("TEMA 20 RECURSOS ADMINISTRATIVOS/PLANTILLA DEL EJERCICIO DEL TEMA 20 (1).pdf", "C16", ["C16"]),
        ("TEMA 20 RECURSOS ADMINISTRATIVOS/PLANTILLA DEL EJERCICIO DEL TEMA 20 (2).pdf", "C16", ["C16"]),
        ("TEMA 20, 21, 22 PROCEDIMIENTO ADMI, RP,/ATL AG TEST RECURSOS ADMINISTRATIVOS Y CONTENCIOSO II SOLUCIONES 23.06.pdf", "C16", ["C16"]),
        ("TEMA 20, 21, 22 PROCEDIMIENTO ADMI, RP,/ATL TEST Y CASO PRÁCTICO CONTENCIOSO ADMINISTRATIVO SOLUCIONES.pdf", "C16", ["C16"]),
        ("TEMA 21 RESPONSABILIDAD PATRIMONIAL/PLANTILLA DEL EJERCICIO DEL TEMA 21.pdf", "C19", ["C19"]),
        ("TEMA 21 RESPONSABILIDAD PATRIMONIAL/PLANTILLA RESPONSABILIDAD PATRIMONIAL (1) (1).pdf", "C19", ["C19"]),
        ("TEMA 81 CONTRATOS SECTOR PUBLICO/ATL SAS TEST 1 CONTRATACIÓN SOLUCIONES 25.01.pdf", "C17", ["C17", "C18"]),
        ("TEMA 81 LEY DE CONTRATOS/ATL CONTRATOS. TEST III SOLUCIONES 25.06.pdf", "C18", ["C17", "C18"]),
    ]

    for rel, tid, rids in candidate_pdfs:
        p = OPE_ROOT / "OPE DAVID" / rel
        if p.exists():
            try:
                batch = parse_highlighted_pdf(p, tid, rids, p.name)
                print(f"  [PDF-HI] {p.name}: {len(batch)} preguntas")
                add_batch(batch)
            except Exception as e:
                print(f"  [WARN] Error en {p.name}: {e}")

    # A2) Plantilla texto plano de Responsabilidad Patrimonial ATL
    rp_test = OPE_ROOT / "OPE DAVID/TEMA 20, 21, 22 PROCEDIMIENTO ADMI, RP,/ATL TEST RESPONSABILIDAD PATRIMONIAL 22.07.pdf"
    rp_key_pdf = OPE_ROOT / "OPE DAVID/TEMA 20, 21, 22 PROCEDIMIENTO ADMI, RP,/ATL PLANTILLA RESPUESTAS TEST RESPONSABILIDAD PATRIMONIAL 22.07.docx.pdf"
    if rp_test.exists() and rp_key_pdf.exists():
        kr = PdfReader(str(rp_key_pdf))
        ktxt = "\n".join((pg.extract_text() or "") for pg in kr.pages)
        rp_key = {}
        for m in re.finditer(r"(\d{1,3})\s*[.\-]\s*([A-Da-d])", ktxt):
            rp_key[int(m.group(1))] = m.group(2).lower()
        batch = parse_plain_test_with_key(rp_test, rp_key, "C19", ["C19"], rp_test.name)
        print(f"  [PDF-KEY] {rp_test.name}: {len(batch)} preguntas")
        add_batch(batch)

    # B) Tema 5 Protección de Datos (.docx clave)
    t5_pdf = OPE_ROOT / "OPE DAVID/TEMA 5 PROTECCIÓN DE DATOS/TEST TEMA 5 .- PROTECCIÓN DE DATOS PERSONALES para IPAO.pdf"
    t5_docx = OPE_ROOT / "OPE DAVID/TEMA 5 PROTECCIÓN DE DATOS/TEST TEMA 5 .- PROTECCIÓN DE DATOS PERSONALES RESPUESTAS CORRECTAS.docx"
    if t5_pdf.exists() and t5_docx.exists():
        with zipfile.ZipFile(t5_docx) as z:
            txt = "".join(ET.fromstring(z.read("word/document.xml")).itertext())
        key = parse_answer_pairs_from_text(txt)
        key[10] = "a" # nota explícita en el propio docx: "9A/10: con la normativa actual es la A" -> mantenemos el mapa exacto
        batch = parse_plain_test_with_key(t5_pdf, key, "C29", ["C29", "E36"], t5_pdf.name)
        print(f"  [DOCX-KEY] {t5_pdf.name}: {len(batch)} preguntas")
        add_batch(batch)

    # C) Tema 6 PRL (.odt clave)
    t6_pdf = OPE_ROOT / "OPE DAVID/TEMA 6 LEY 31 - 1995 PREVENCIÓN RIESGOS LABORALES/TEST TEMA 6.- LEY PREVENCION RIESGOS LABORALES 2ª parte V2022 PARA IPAO.pdf"
    t6_odt = OPE_ROOT / "OPE DAVID/TEMA 6 LEY 31 - 1995 PREVENCIÓN RIESGOS LABORALES/RESPUESTAS CORRECTA TEST TEMA 6.- LEY PREVENCION RIESGOS LABORALES 2ª parte V2022.odt"
    if t6_pdf.exists() and t6_odt.exists():
        with zipfile.ZipFile(t6_odt) as z:
            txt = "".join(ET.fromstring(z.read("content.xml")).itertext())
        key = parse_answer_pairs_from_text(txt)
        batch = parse_plain_test_with_key(t6_pdf, key, "C33", ["C33"], t6_pdf.name)
        print(f"  [ODT-KEY] {t6_pdf.name}: {len(batch)} preguntas")
        add_batch(batch)

    # Asignar IDs finales
    final_list = []
    for i, q in enumerate(collected, 1):
        q_out = {
            "id": f"OPE_Q_{i:04d}",
            "category": "comun",
            "topicId": q["topicId"],
            "relatedTopicIds": q["relatedTopicIds"],
            "isHighYield": True,
            "source": q["source"],
            "statement": q["statement"],
            "options": q["options"],
            "correctIndex": q["correctIndex"],
            "explanation": q["explanation"],
        }
        final_list.append(q_out)

    return final_list

def main():
    docs, excluded = scan_library()
    audit_data = {
        "generatedAt": "2026-12-17",
        "includedCount": len(docs),
        "excludedCount": sum(g["fileCount"] for g in excluded),
        "documents": docs,
        "excludedGroups": excluded,
    }
    OUT_LIB.parent.mkdir(parents=True, exist_ok=True)
    OUT_LIB.write_text(json.dumps(audit_data, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Biblioteca filtrada: {audit_data['includedCount']} archivos incluidos, {audit_data['excludedCount']} archivos excluidos.")

    questions = extract_all_questions()
    OUT_QUESTIONS.write_text(json.dumps(questions, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Preguntas reales extraídas y filtradas de OPE DAVID: {len(questions)}")

if __name__ == "__main__":
    main()
