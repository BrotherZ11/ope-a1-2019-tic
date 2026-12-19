import type { StudyDayPlan } from '../types/ope';

/**
 * Plan de Estudio Intensivo de 30 Días (17 Dic -> 15 Ene) para A1.2019 (Junta de Andalucía)
 * Cubre íntegramente los 105 temas oficiales (C01..C35 y E01..E70), los 5 supuestos prácticos,
 * entrenamiento psicotécnico (Base 7ª.2.1.1), 2º ejercicio (90 min) y 4 simulacros oficiales en Semana 4.
 */
export const STUDY_PLAN_30_DAYS: StudyDayPlan[] = [
  // =========================================================================
  // SEMANA 1 · CIMIENTOS Y ALTA RENTABILIDAD (Días 1 a 7)
  // =========================================================================
  {
    day: 1,
    dateLabel: 'Día 1 (17 Dic)',
    phase: 'Semana 1 · Cimientos y Alta Rentabilidad',
    title: 'Constitución Española + Bloque Psicotécnico Verbal e Inverso',
    focusTopicIds: ['C01', 'C02', 'C03', 'C04', 'C05'],
    tasks: [
      'Estudiar títulos, derechos fundamentales, Corona, Cortes, Gobierno, Poder Judicial y organización territorial (C01–C05).',
      'Memorizar mayorías de reforma constitucional (arts. 167 y 168 CE), estados del art. 116 y Decreto-Ley (30 días).',
      'Completar tanda de 24 preguntas psicotécnicas (Verbal + Formulación Inversa Base 7ª.2.1.1) en ≤ 20 min.',
      'Realizar test rápido de 40 preguntas reales de Constitución del Banco OPE.',
    ],
    targetQuestions: 64,
  },
  {
    day: 2,
    dateLabel: 'Día 2 (18 Dic)',
    phase: 'Semana 1 · Cimientos y Alta Rentabilidad',
    title: 'Estatuto de Autonomía de Andalucía, LAJA y Creación de la ADA',
    focusTopicIds: ['C06', 'C07', 'C08', 'C09'],
    tasks: [
      'Dominar los 250 artículos y 11 títulos del Estatuto de Autonomía (LO 2/2007), Parlamento (109 min.) y reforma (arts. 248-249).',
      'Repasar la Administración de la Junta de Andalucía (Ley 9/2007 LAJA) y competencias TIC del Decreto 128/2021 (ADA).',
      'Completar 24 preguntas psicotécnicas Numéricas (reglas de tres, porcentajes, SLA y fórmula 1,20×[A−E/3]).',
      'Ejecutar 45 preguntas de test de Estatuto y organización institucional andaluza.',
    ],
    targetQuestions: 69,
  },
  {
    day: 3,
    dateLabel: 'Día 3 (19 Dic)',
    phase: 'Semana 1 · Cimientos y Alta Rentabilidad',
    title: 'Procedimiento Administrativo (LPAC 39/2015), Silencios y Recursos',
    focusTopicIds: ['C12', 'C13', 'C14', 'C15', 'C16'],
    tasks: [
      'Estudiar fuentes del Derecho, órgano/acto administrativo (nulidad vs anulabilidad) y LRJSP 40/2015 (C12–C14).',
      'Clavar todos los plazos de LPAC 39/2015: cómputo (sábados inhábiles), subsanación (10d), silencio positivo/negativo y recursos (alzada, reposición, revisión).',
      'Hacer 50 preguntas reales de LPACAP/LRJSP y anotar trampas en el Banco de Fallos.',
    ],
    targetQuestions: 50,
  },
  {
    day: 4,
    dateLabel: 'Día 4 (20 Dic)',
    phase: 'Semana 1 · Cimientos y Alta Rentabilidad',
    title: 'Contratación Pública (LCSP 9/2017), INFOCOR y Responsabilidad Patrimonial',
    focusTopicIds: ['C17', 'C18', 'C19', 'E11'],
    tasks: [
      'Dominar umbrales SARA 2024-2025 (221.000 € en CCAA/JA), contratos menores (<15k/<40k) y Recurso Especial TARCJA (>100k, 15 días hábiles).',
      'Revisar el procedimiento de responsabilidad patrimonial (1 año / 6 meses) y la tramitación TIC en INFOCOR (E11).',
      'Completar 24 preguntas psicotécnicas de Razonamiento Abstracto y Lógica Formal.',
      'Resolver 40 preguntas de LCSP + preguntas contractuales del Supuesto Práctico Caso 1.',
    ],
    targetQuestions: 64,
  },
  {
    day: 5,
    dateLabel: 'Día 5 (21 Dic)',
    phase: 'Semana 1 · Cimientos y Alta Rentabilidad',
    title: 'Protección de Datos (RGPD/LOPDGDD), Transparencia JA y Gobierno Abierto',
    focusTopicIds: ['C29', 'C30', 'E05', 'E36'],
    tasks: [
      'Estudiar principios RGPD, legitimación, EIPD, DPD, brechas 72h, derechos (1 mes) y edad consentimiento digital (14 años en LOPDGDD).',
      'Comparar Ley 1/2014 de Transparencia de Andalucía (20 días hábiles) frente a Ley 19/2013 (1 mes) y reutilización RISP / DCAT-AP-ES (E05).',
      'Resolver 50 preguntas tipo test de Protección de Datos y Transparencia.',
    ],
    targetQuestions: 50,
  },
  {
    day: 6,
    dateLabel: 'Día 6 (22 Dic)',
    phase: 'Semana 1 · Cimientos y Alta Rentabilidad',
    title: 'Gobernanza TI, Dirección TIC, ENI (RD 4/2010) y ENS (RD 311/2022)',
    focusTopicIds: ['E01', 'E02', 'E03', 'E04', 'E14', 'E15'],
    tasks: [
      'Estudiar dirección estratégica TIC, marcos COBIT/ITIL 4, teletrabajo Decreto 57/2023 y gobernanza pública (E01–E04).',
      'Dominar dimensiones del ENI (E14) y categorías/dimensiones/medidas/auditorías cada 2 años del ENS RD 311/2022 (E15).',
      'Completar 55 preguntas específicas de ENI, ENS y gobernanza TI.',
    ],
    targetQuestions: 55,
  },
  {
    day: 7,
    dateLabel: 'Día 7 (23 Dic)',
    phase: 'Semana 1 · Cimientos y Alta Rentabilidad',
    title: 'Administración Electrónica JA (Trew@, @ries, @rchivA) + Caso 1 + 2º Ejercicio #1',
    focusTopicIds: ['C22', 'E28', 'E48'],
    tasks: [
      'Repasar el mapa de tramitación electrónica JA: VeAja, Trew@, @ries, Port@firmas, @firma, Notific@ (10d naturales), @rchivA y NTIs (Documento/Expediente/Digitalización).',
      'Ejecutar completo el Supuesto Práctico Caso 1 (28 preguntas en ≤ 40 min) y revisar explicaciones.',
      'Realizar Simulacro de 2º Ejercicio #1 (90 min cronometrados): redactar tema completo sobre ENS o Administración Electrónica con rúbrica de epígrafes.',
    ],
    targetQuestions: 48,
  },

  // =========================================================================
  // SEMANA 2 · ARQUITECTURA, REDES Y SEGURIDAD (Días 8 a 14)
  // =========================================================================
  {
    day: 8,
    dateLabel: 'Día 8 (24 Dic)',
    phase: 'Semana 2 · Arquitectura, Redes y Seguridad',
    title: 'Ciberseguridad, Criptografía, Identidad eIDAS2 y Respuesta CIAN',
    focusTopicIds: ['E35', 'E37', 'E38', 'E39', 'E40'],
    tasks: [
      'Estudiar criptografía simétrica/asimétrica, PKI, eIDAS2 (EUDI Wallet), SAML 2.0, OIDC+PKCE y Zero Trust/IAM.',
      'Repasar gestión de vulnerabilidades, SIEM/SOAR/EDR, MITRE ATT&CK y respuesta a incidentes CIAN / CCN-CERT (LUCIA).',
      'Resolver 45 preguntas de ciberseguridad + bloque de seguridad del Caso 2.',
    ],
    targetQuestions: 55,
  },
  {
    day: 9,
    dateLabel: 'Día 9 (25 Dic)',
    phase: 'Semana 2 · Arquitectura, Redes y Seguridad',
    title: 'Arquitectura de Computadores, Sistemas Operativos y Almacenamiento Base',
    focusTopicIds: ['E16', 'E17', 'E18', 'E19', 'E20'],
    tasks: [
      'Repasar arquitectura von Neumann, jerarquía de caché/memoria, planificación de procesos/hilos, concurrencia y sistemas de archivos Linux/Windows.',
      'Completar tanda mixta de 24 preguntas psicotécnicas (Inversa + Numérico) para mantener agilidad de cálculo.',
      'Responder 35 preguntas tipo test de Sistemas Operativos y Arquitectura.',
    ],
    targetQuestions: 59,
  },
  {
    day: 10,
    dateLabel: 'Día 10 (26 Dic)',
    phase: 'Semana 2 · Arquitectura, Redes y Seguridad',
    title: 'Bases de Datos Relacionales, SQL, Transacciones ACID y NoSQL',
    focusTopicIds: ['E21', 'E22', 'E23', 'E24', 'E25'],
    tasks: [
      'Dominar modelado E/R, formas normales (1FN–BCNF), álgebra relacional, optimización de índices B-Tree/Hash y SQL avanzado.',
      'Repasar propiedades ACID, niveles de aislamiento, bloqueos optimistas/pesimistas y familias NoSQL (documentales, clave-valor, columnares, grafos) + teorema CAP.',
      'Completar 45 preguntas de Bases de Datos.',
    ],
    targetQuestions: 45,
  },
  {
    day: 11,
    dateLabel: 'Día 11 (27 Dic)',
    phase: 'Semana 2 · Arquitectura, Redes y Seguridad',
    title: 'Ingeniería del Software, Patrones, MADEJA, Microservicios y APIs',
    focusTopicIds: ['E41', 'E42', 'E43', 'E44', 'E45', 'E46'],
    tasks: [
      'Estudiar requisitos, UML, principios SOLID, patrones GoF y arquitectura corporativa MADEJA.',
      'Profundizar en microservicios (Outbox, Saga, Circuit Breaker, CQRS), Kafka y diseño de APIs REST (OpenAPI 3.1, idempotencia) y gRPC/GraphQL.',
      'Resolver 50 preguntas de Arquitectura y Diseño Software.',
    ],
    targetQuestions: 50,
  },
  {
    day: 12,
    dateLabel: 'Día 12 (28 Dic)',
    phase: 'Semana 2 · Arquitectura, Redes y Seguridad',
    title: 'Desarrollo Web, Calidad ISO 25010, RPA ADA, Pruebas ISO 29119 y DevSecOps',
    focusTopicIds: ['E47', 'E49', 'E50', 'E51', 'E52', 'E53', 'E54'],
    tasks: [
      'Repasar OWASP Top 10 web/API, observabilidad OpenTelemetry, calidad ISO 25010 y gobierno del Servicio RPA Corporativo ADA (E50).',
      'Dominar técnicas de pruebas ISO 29119 (valores límite, McCabe, pirámide de pruebas) y pipelines GitOps/DevSecOps (SAST, SCA, DAST, ArgoCD).',
      'Completar 50 preguntas de desarrollo, calidad, pruebas y DevSecOps.',
    ],
    targetQuestions: 50,
  },
  {
    day: 13,
    dateLabel: 'Día 13 (29 Dic)',
    phase: 'Semana 2 · Arquitectura, Redes y Seguridad',
    title: 'CPD TIA-942, Kubernetes/Cloud, RAID/SAN y Continuidad ISO 22301',
    focusTopicIds: ['E55', 'E56', 'E57', 'E58', 'E59'],
    tasks: [
      'Estudiar niveles Tier I–IV (TIA-942), PUE, contenedores/Kubernetes (HPA, probes, NetworkPolicy) y modelos Cloud IaaS/PaaS/SaaS.',
      'Clavar cálculos RAID 0/1/5/6/10, NVMe-oF, estrategia backup 3-2-1-1-0 y relación MTPD / RTO / RPO en ISO 22301.',
      'Ejecutar completo el Supuesto Práctico Caso 2 (28 preguntas en ≤ 40 min).',
    ],
    targetQuestions: 48,
  },
  {
    day: 14,
    dateLabel: 'Día 14 (30 Dic)',
    phase: 'Semana 2 · Arquitectura, Redes y Seguridad',
    title: 'Redes RCJA (BGP/OSPF/IPv6/VLAN), SASE, Wi-Fi 6, 5G SA + 2º Ejercicio #2',
    focusTopicIds: ['E60', 'E61', 'E62', 'E63', 'E64'],
    tasks: [
      'Repasar modelo OSI/TCP-IP, subnetting IPv4/IPv6, VLAN 802.1Q, OSPF, BGP-4, SD-WAN y SASE/ZTNA en el entorno RCJA.',
      'Dominar Wi-Fi 6/6E/7, PoE (af/at/bt), 5G SA (Network Slicing, URLLC/mMTC) y gestión de movilidad UEM/MDM.',
      'Realizar Simulacro de 2º Ejercicio #2 (90 min cronometrados) sobre Redes/Seguridad o Continuidad CPD.',
    ],
    targetQuestions: 45,
  },

  // =========================================================================
  // SEMANA 3 · BLOQUE COMÚN, PRÁCTICOS Y 2º EJERCICIO (Días 15 a 22)
  // =========================================================================
  {
    day: 15,
    dateLabel: 'Día 15 (31 Dic)',
    phase: 'Semana 3 · Bloque Común, Prácticos y 2º Ejercicio',
    title: 'Gobierno del Dato (DAMA), Lakehouse/Data Mesh y Accesibilidad WCAG 2.2',
    focusTopicIds: ['E26', 'E27', 'E29', 'E30', 'E31', 'E32'],
    tasks: [
      'Estudiar DAMA-DMBOK2, arquitectura Lakehouse Medallion, formato columnar Parquet y pilares Data Mesh.',
      'Repasar RD 1112/2018 y criterios WCAG 2.1/2.2 Nivel AA (2.5.8 tamaño objetivo 24×24 px, 3.3.8 autenticación accesible) y experiencia de usuario (E29–E32).',
      'Responder 45 preguntas de Datos, Lakehouse y Accesibilidad Web.',
    ],
    targetQuestions: 45,
  },
  {
    day: 16,
    dateLabel: 'Día 16 (1 Ene)',
    phase: 'Semana 3 · Bloque Común, Prácticos y 2º Ejercicio',
    title: 'Inteligencia Artificial, MLOps, RAG y Reglamento IA (UE) 2024/1689 + Caso 3',
    focusTopicIds: ['E33', 'E34'],
    tasks: [
      'Dominar aprendizaje supervisado/no supervisado, métricas (Precision/Recall/F1/AUC-PR), RAG, Data Drift/MLOps y explicabilidad SHAP.',
      'Clavar los 4 niveles de riesgo del Reglamento (UE) 2024/1689 (prohibidas, Alto Riesgo Anexo III, FRIA art. 27, GPAI) y la Estrategia Andaluza IA 2030.',
      'Ejecutar completo el Supuesto Práctico Caso 3 (28 preguntas en ≤ 40 min) y repasar anonimización vs seudonimización.',
    ],
    targetQuestions: 50,
  },
  {
    day: 17,
    dateLabel: 'Día 17 (2 Ene)',
    phase: 'Semana 3 · Bloque Común, Prácticos y 2º Ejercicio',
    title: 'SIG/OGC/RAP/CDAU, IoT/FIWARE, Edge y Tecnologías Emergentes + Caso 5',
    focusTopicIds: ['E65', 'E66', 'E67', 'E68', 'E69', 'E70'],
    tasks: [
      'Estudiar estándares OGC (WMS, WMTS, WFS, WCS, GeoJSON), Directiva INSPIRE, sistema geodésico ETRS89, RAP (NTRIP) y CDAU.',
      'Repasar IoT (LoRaWAN Clases A/B/C, MQTT QoS 0/1/2 y LWT, CoAP, FIWARE NGSI-LD), Edge Computing y tecnologías emergentes (DLT/Blockchain, Cuántica).',
      'Ejecutar completo el Supuesto Práctico Caso 5 (28 preguntas en ≤ 40 min).',
    ],
    targetQuestions: 48,
  },
  {
    day: 18,
    dateLabel: 'Día 18 (3 Ene)',
    phase: 'Semana 3 · Bloque Común, Prácticos y 2º Ejercicio',
    title: 'Planificación, Métrica v3, Scrum, IFPUG y EVM + Caso 4 Completo',
    focusTopicIds: ['E06', 'E07', 'E08', 'E09', 'E10', 'E12', 'E13'],
    tasks: [
      'Estudiar gestión de carteras/programas TIC, comunicación técnica, informes ejecutivos y planificación estratégica (E06–E10).',
      'Clavar procesos/interfaces de Métrica v3, Scrum 2020, estimación por Puntos de Función IFPUG (ILF/EIF/EI/EO/EQ) y fórmulas EVM (SPI, CPI).',
      'Ejecutar completo el Supuesto Práctico Caso 4 (28 preguntas en ≤ 40 min).',
    ],
    targetQuestions: 48,
  },
  {
    day: 19,
    dateLabel: 'Día 19 (4 Ene)',
    phase: 'Semana 3 · Bloque Común, Prácticos y 2º Ejercicio',
    title: 'Unión Europea y Función Pública (TREBEP + Ley 5/2023 Andalucía)',
    focusTopicIds: ['C10', 'C11', 'C20', 'C21'],
    tasks: [
      'Estudiar instituciones de la UE, fuentes del Derecho Comunitario (Reglamento vs Directiva) y procedimientos legislativos (C10–C11).',
      'Repasar Ley 5/2023 de Función Pública de Andalucía y TREBEP: acceso, situaciones administrativas, excedencias, permisos (16 semanas) y prescripción faltas/sanciones.',
      'Resolver 50 preguntas reales de UE y Función Pública.',
    ],
    targetQuestions: 50,
  },
  {
    day: 20,
    dateLabel: 'Día 20 (5 Ene)',
    phase: 'Semana 3 · Bloque Común, Prácticos y 2º Ejercicio',
    title: 'Hacienda Pública JA (TRLGHP / GIRO), Subvenciones, Fondos UE y Calidad',
    focusTopicIds: ['C23', 'C24', 'C25', 'C26', 'C27', 'C28'],
    tasks: [
      'Estudiar calidad de servicios, atención ciudadana (OAMR), simplificación administrativa y administración abierta (C23–C25).',
      'Dominar TRLGHP Andalucía (prescripción 4 años, remisión presupuesto antes 1 nov, fases gasto A-D-O-P en GIRO), fondos europeos y subvenciones (C26–C28).',
      'Resolver 45 preguntas reales del bloque económico-presupuestario y calidad.',
    ],
    targetQuestions: 45,
  },
  {
    day: 21,
    dateLabel: 'Día 21 (6 Ene)',
    phase: 'Semana 3 · Bloque Común, Prácticos y 2º Ejercicio',
    title: 'Igualdad, Violencia de Género, PRL (Ley 31/1995) y Sostenibilidad (Cierre Temario)',
    focusTopicIds: ['C31', 'C32', 'C33', 'C34', 'C35'],
    tasks: [
      'Estudiar transversalidad de género (LO 3/2007 y Ley 12/2007 Andalucía) y medidas frente a violencia de género (C31–C32).',
      'Memorizar escala exacta de Delegados de Prevención y Comité de Seguridad y Salud (art. 35 y 38 LPRL), Agenda 2030 y sostenibilidad TIC (C33–C35).',
      'Verificar cierre del 100% de los 105 temas (C01–C35 y E01–E70) y hacer 45 preguntas de igualdad y PRL.',
    ],
    targetQuestions: 45,
  },
  {
    day: 22,
    dateLabel: 'Día 22 (7 Ene)',
    phase: 'Semana 3 · Bloque Común, Prácticos y 2º Ejercicio',
    title: 'Maratón de 2º Ejercicio (2 × 90 min) + Entrenamiento Psicotécnico Intensivo',
    focusTopicIds: ['E15', 'E34', 'E35', 'E44', 'E48', 'E54', 'E60'],
    tasks: [
      'Realizar Simulacro 2º Ejercicio #3 (90 min): sorteo aleatorio de 2 bolas entre E01–E70, selección estratégica y redacción completa con gancho andaluz ADA.',
      'Ejecutar batería cronometrada de 48 preguntas psicotécnicas mixtas (objetivo ≥ 24/30 puntos netos en ≤ 30 min).',
      'Realizar Simulacro 2º Ejercicio #4 (90 min) enfocando legibilidad, estructura por epígrafes y ensayo de lectura oral en voz alta.',
    ],
    targetQuestions: 48,
  },

  // =========================================================================
  // SEMANA 4 · SIMULACROS OFICIALES Y REPASO FINAL (Días 23 a 30)
  // =========================================================================
  {
    day: 23,
    dateLabel: 'Día 23 (8 Ene)',
    phase: 'Semana 4 · Simulacros Oficiales y Repaso Final',
    title: 'Repaso Bloque Común de Oro + Chuletario Maestro de Plazos y Trampas',
    focusTopicIds: ['C15', 'C16', 'C17', 'C18', 'C22', 'C29', 'C30'],
    tasks: [
      'Revisar de principio a fin la Tabla Maestra de Plazos y Mayorías (+45 entradas) subrayando excepciones (20d Transparencia JA, 10d naturales Notific@, 221k SARA).',
      'Practicar 60 preguntas de alta rentabilidad del Bloque Común buscando ≥ 85% de precisión.',
      'Repasar los 50 ítems activos del Banco de Fallos acumulados hasta la fecha.',
    ],
    targetQuestions: 60,
  },
  {
    day: 24,
    dateLabel: 'Día 24 (9 Ene)',
    phase: 'Semana 4 · Simulacros Oficiales y Repaso Final',
    title: 'SIMULACRO OFICIAL COMPLETO #1 (210 min · Partes 1 + 2 + 3)',
    focusTopicIds: ['C01', 'C06', 'C15', 'C17', 'E11', 'E15', 'E35', 'E48'],
    tasks: [
      'Ejecutar en modo oficial estricto (210 min): Parte 1 (25+2 Psico) + Parte 2 (30+3 Común y 70+7 Específico) + Parte 3 (25+3 Práctico).',
      'Evaluar cumplimiento simultáneo de los 3 cortes eliminatorios (12,00 / 48,00 / 12,00) y tiempo consumido por bloque.',
      'Registrar todas las preguntas falladas y dudosas en el Banco de Fallos para análisis del Día 25.',
    ],
    targetQuestions: 165,
  },
  {
    day: 25,
    dateLabel: 'Día 25 (10 Ene)',
    phase: 'Semana 4 · Simulacros Oficiales y Repaso Final',
    title: 'Autopsia del Simulacro #1 + Repaso Específico Datos/IA/Cloud + 2º Ejercicio #5',
    focusTopicIds: ['E26', 'E27', 'E33', 'E34', 'E44', 'E52', 'E56', 'E59'],
    tasks: [
      'Analizar causa raíz de cada error del Simulacro #1 (desconocimiento vs lectura rápida vs exceso de riesgo ante E/3).',
      'Repasar esquemas de Data Mesh/Lakehouse, Reglamento IA 2024/1689, Microservicios/Kafka, Kubernetes y Continuidad ISO 22301.',
      'Realizar Simulacro 2º Ejercicio #5 (90 min) de bloque específico de Datos/IA o Arquitectura.',
    ],
    targetQuestions: 45,
  },
  {
    day: 26,
    dateLabel: 'Día 26 (11 Ene)',
    phase: 'Semana 4 · Simulacros Oficiales y Repaso Final',
    title: 'SIMULACRO OFICIAL COMPLETO #2 (210 min · Calibración de Riesgo E/3)',
    focusTopicIds: ['C14', 'C20', 'C26', 'E12', 'E36', 'E37', 'E58', 'E60'],
    tasks: [
      'Ejecutar Simulacro Oficial Completo #2 (165 preguntas en 210 min) aplicando estrategia óptima de preguntas en blanco vs arriesgadas.',
      'Revisar especialmente fallos en LPAC/Función Pública, Gestión de Proyectos (IFPUG/EVM), RGPD/IAM, Almacenamiento y Redes RCJA.',
      'Repasar Flashcards de temas específicos con menor tasa de acierto.',
    ],
    targetQuestions: 165,
  },
  {
    day: 27,
    dateLabel: 'Día 27 (12 Ene)',
    phase: 'Semana 4 · Simulacros Oficiales y Repaso Final',
    title: 'Tablas Comparativas Técnicas + Mapa de Sistemas JA + Sprint Psicotécnico',
    focusTopicIds: ['C02', 'C07', 'C33', 'E14', 'E50', 'E53', 'E65', 'E68'],
    tasks: [
      'Repasar las 8 Tablas Comparativas Técnicas (ENS, eIDAS2, OSI/Puertos, Wi-Fi/PoE, RAID, WCAG 2.2, AI Act, Licencias EUPL).',
      'Repasar los 32 sistemas y organismos del Mapa Corporativo JA (ADA, CIAN, RCJA, NEREA, MADEJA, VeAja, Trew@, GIRO, SIRhUS, Diraya, Séneca, RAP, CDAU).',
      'Completar 48 preguntas psicotécnicas mixtas bajo presión de reloj (máx 45 segundos por ítem).',
    ],
    targetQuestions: 48,
  },
  {
    day: 28,
    dateLabel: 'Día 28 (13 Ene)',
    phase: 'Semana 4 · Simulacros Oficiales y Repaso Final',
    title: 'SIMULACRO OFICIAL COMPLETO #3 (210 min) + Ensayo Oral 2º Ejercicio',
    focusTopicIds: ['C12', 'C19', 'C22', 'E28', 'E35', 'E45', 'E61', 'E62'],
    tasks: [
      'Ejecutar Simulacro Oficial Completo #3 (165 preguntas en 210 min) consolidando margen superior a 115/150 puntos totales.',
      'Revisar errores cometidos y purgar las preguntas dominadas del Banco de Fallos (3 aciertos consecutivos).',
      'Simular esquema rápido de 10 minutos + lectura oral estructurada de un tema específico para el 2º Ejercicio.',
    ],
    targetQuestions: 165,
  },
  {
    day: 29,
    dateLabel: 'Día 29 (14 Ene)',
    phase: 'Semana 4 · Simulacros Oficiales y Repaso Final',
    title: 'SIMULACRO OFICIAL COMPLETO #4 (210 min · Ensayo General Definitivo)',
    focusTopicIds: ['C15', 'C17', 'C29', 'C30', 'E15', 'E34', 'E35', 'E48'],
    tasks: [
      'Ejecutar Simulacro Oficial Completo #4 (165 preguntas en 210 min) simulando horario real de mañana (09:00 h).',
      'Vaciar por completo el Banco de Fallos pendientes repasando cada explicación normativa y técnica.',
      'Cerrar preparación logística (DNI, bolígrafos, reloj analógico, traslado a Sevilla).',
    ],
    targetQuestions: 165,
  },
  {
    day: 30,
    dateLabel: 'Día 30 (15 Ene)',
    phase: 'Semana 4 · Simulacros Oficiales y Repaso Final',
    title: 'Repaso Ligero de Chuletarios de Alto Rendimiento y Descanso Pre-Examen',
    focusTopicIds: ['C01', 'C06', 'C15', 'C17', 'E15', 'E28', 'E35', 'E48'],
    tasks: [
      'Lectura tranquila de 60 minutos sobre los Chuletarios de Plazos, Umbrales SARA, Sistemas JA y Esquemas ENS/ENI (sin memorización forzada nueva).',
      'Revisión rápida de 25 preguntas de repaso ligero para mantener confianza y frescura mental.',
      'Desconexión a partir de media tarde y descanso nocturno completo previo al ejercicio oficial en Sevilla.',
    ],
    targetQuestions: 25,
  },
];
