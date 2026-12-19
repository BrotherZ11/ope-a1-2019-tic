import type { Question } from '../../types/ope';

/**
 * Banco Psicotécnico Oficial A1.2019 (Parte 1 del 1er Ejercicio)
 * 96 preguntas de nivel Cuerpo Superior Facultativo TIC:
 * - 24 Razonamiento Verbal (verbal)
 * - 24 Razonamiento Numérico y Cálculo Aplicado (numerico)
 * - 24 Razonamiento Abstracto, Series y Lógica Formal (abstracto)
 * - 24 Formulación Inversa y Control de Lectura Atenta (inversa_control, Base 7ª.2.1.1)
 */
export const PSYCHOMETRIC_QUESTIONS: Question[] = [
  // =========================================================================
  // BLOQUE 1: VERBAL (24 preguntas)
  // =========================================================================
  {
    id: 'PSICO_V_01',
    category: 'psicotecnico',
    subType: 'verbal',
    topicId: 'PSICO',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'Complete la doble analogía: "EXHORTAR es a DISUADIR como ______ es a ______".',
    options: [
      'compeler — coaccionar',
      'inculcar — persuadir',
      'instigar — refrenar',
      'aconsejar — sugerir',
    ],
    correctIndex: 2,
    explanation:
      'Exhortar (animar o inducir a hacer algo) y disuadir (inducir a desistir de un propósito) son antónimos funcionales. En la pareja correcta, "instigar" (incitar a hacer) y "refrenar" (contener o moderar) guardan exactamente esa misma relación de antonimia direccional.',
  },
  {
    id: 'PSICO_V_02',
    category: 'psicotecnico',
    subType: 'verbal',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Señale el antónimo más preciso del término jurídico-administrativo "PRECEPTIVO":',
    options: [
      'Imperativo',
      'Potestativo',
      'Vinculante',
      'Taxativo',
    ],
    correctIndex: 1,
    explanation:
      'Preceptivo significa obligatorio o establecido por norma (un informe preceptivo debe solicitarse obligatoriamente). Su antónimo técnico en Derecho Administrativo es "potestativo" (facultativo, que queda a discreción de quien decide). Imperativo, vinculante y taxativo pertenecen al campo de la obligatoriedad o precisión.',
  },
  {
    id: 'PSICO_V_03',
    category: 'psicotecnico',
    subType: 'verbal',
    topicId: 'PSICO',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'Lea el fragmento: "La interoperabilidad semántica no garantiza por sí sola la validez jurídica del intercambio automatizado, salvo que los esquemas XML incorporen metadatos mínimos obligatorios y sellos de tiempo cualificados conforme a la NTI aplicable". ¿Qué se infiere necesariamente?',
    options: [
      'Todo intercambio con metadatos mínimos tiene validez jurídica aunque carezca de interoperabilidad semántica.',
      'Sin interoperabilidad semántica nunca puede haber validez jurídica.',
      'Puede existir interoperabilidad semántica sin validez jurídica del intercambio automatizado.',
      'Los sellos de tiempo no cualificados bastan si la NTI lo omite.',
    ],
    correctIndex: 2,
    explanation:
      'La premisa afirma que la interoperabilidad semántica "no garantiza por sí sola" la validez jurídica (es decir, puede darse aquélla sin ésta si faltan los requisitos adicionales). La opción A confunde condición necesaria con suficiente; B extrapola; D contradice "sellos de tiempo cualificados".',
  },
  {
    id: 'PSICO_V_04',
    category: 'psicotecnico',
    subType: 'verbal',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Señale el sinónimo culto de "SOSLAYAR" en el contexto de una memoria técnica ("no podemos soslayar los riesgos de latencia"):',
    options: [
      'Afrontar',
      'Eludir',
      'Agravar',
      'Subsanar',
    ],
    correctIndex: 1,
    explanation:
      'Soslayar significa pasar por alto algo, evitarlo o darle de lado ("eludir", "esquivar"). Afrontar es su antónimo contextual.',
  },
  {
    id: 'PSICO_V_05',
    category: 'psicotecnico',
    subType: 'verbal',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Complete la analogía: "LATENCIA es a RENDIMIENTO como ______ es a ______".',
    options: [
      'entropía — desorden',
      'redundancia — disponibilidad',
      'vulnerabilidad — seguridad',
      'escalabilidad — elasticidad',
    ],
    correctIndex: 2,
    explanation:
      'Relación de detrimento o riesgo inverso: a mayor latencia, peor rendimiento. De forma análoga, a mayor vulnerabilidad, menor seguridad. Redundancia-disponibilidad es relación directa positiva.',
  },
  {
    id: 'PSICO_V_06',
    category: 'psicotecnico',
    subType: 'verbal',
    topicId: 'PSICO',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'Ordene las siguientes proposiciones para construir un párrafo técnico coherente sobre migración a la nube:\n1. En consecuencia, se optó por una estrategia "strangler fig" en tres oleadas.\n2. El monolito heredado presentaba acoplamiento fuerte en su capa de persistencia.\n3. Por ello, una migración directa ("lift and shift") habría perpetuado los cuellos de botella.\n4. La auditoría previa identificó 14 dependencias síncronas críticas.',
    options: [
      '4 - 2 - 3 - 1',
      '2 - 4 - 3 - 1',
      '3 - 2 - 4 - 1',
      '2 - 3 - 1 - 4',
    ],
    correctIndex: 1,
    explanation:
      'La secuencia lógica parte del diagnóstico general (2: el monolito tenía acoplamiento fuerte), concreta los datos empíricos de ese diagnóstico (4: la auditoría identificó 14 dependencias), deduce la inviabilidad del enfoque directo ("Por ello", 3) y concluye la decisión arquitectónica ("En consecuencia", 1).',
  },
  {
    id: 'PSICO_V_07',
    category: 'psicotecnico',
    subType: 'verbal',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En una resolución administrativa se lee: "La adjudicación devendrá nula ab initio si se acreditase colusión". ¿Qué significa "ab initio"?',
    options: [
      'Con efectos exclusivamente futuros desde su notificación.',
      'Desde el origen o momento inicial en que se dictó el acto.',
      'De forma subsidiaria y tras agotar la vía administrativa.',
      'Con carácter provisional hasta sentencia firme.',
    ],
    correctIndex: 1,
    explanation:
      'La locución latina "ab initio" significa "desde el principio" (efectos ex tunc, retroactivos al momento de producción del acto nulo de pleno derecho).',
  },
  {
    id: 'PSICO_V_08',
    category: 'psicotecnico',
    subType: 'verbal',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué palabra NO pertenece al mismo campo semántico que las otras tres?',
    options: [
      'Subrepticio',
      'Furtivo',
      'Clandestino',
      'Manifiesto',
    ],
    correctIndex: 3,
    explanation:
      'Subrepticio, furtivo y clandestino significan oculto, hecho a escondidas o sin publicidad. "Manifiesto" es su antónimo (patente, claro, público).',
  },
  {
    id: 'PSICO_V_09',
    category: 'psicotecnico',
    subType: 'verbal',
    topicId: 'PSICO',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'Lea atentamente: "Ningún sistema de IA catalogado como de riesgo inaceptable podrá comercializarse en la Unión. Algunos sistemas biométricos de categorización se consideran de riesgo inaceptable, pero otros sistemas de identificación biométrica remota en tiempo real tienen excepciones estrictas". Se deduce válidamente que:',
    options: [
      'Ningún sistema biométrico puede comercializarse en la Unión.',
      'Todos los sistemas de identificación biométrica remota en tiempo real están permitidos sin autorización.',
      'Existen sistemas biométricos de categorización cuya comercialización está prohibida en la Unión.',
      'Los sistemas de IA de alto riesgo están igualmente prohibidos sin excepción.',
    ],
    correctIndex: 2,
    explanation:
      'Silogismo categórico: Premisa 1: Todo riesgo inaceptable -> prohibida su comercialización. Premisa 2: Algunos sistemas biométricos de categorización son de riesgo inaceptable. Conclusión válida: Algunos sistemas biométricos de categorización tienen prohibida su comercialización.',
  },
  {
    id: 'PSICO_V_10',
    category: 'psicotecnico',
    subType: 'verbal',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Señale el término que mejor sustituye a la expresión subrayada: "El tribunal resolvió la discrepancia de forma _perentoria_, sin admitir prórrogas".',
    options: [
      'Concluyente e improrrogable',
      'Ambigua y dilatoria',
      'Consultiva y no vinculante',
      'Meramente accesoria',
    ],
    correctIndex: 0,
    explanation:
      'Perentorio significa urgente, apremiante, decisivo, concluyente o cuyo plazo es improrrogable y fatal.',
  },
  {
    id: 'PSICO_V_11',
    category: 'psicotecnico',
    subType: 'verbal',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Complete la analogía: "EXPONENCIAL es a LINEAL como ______ es a ______".',
    options: [
      'constante — variable',
      'geométrico — aritmético',
      'discreto — continuo',
      'logarítmico — cúbico',
    ],
    correctIndex: 1,
    explanation:
      'Una progresión geométrica crece multiplicativamente (comportamiento exponencial), frente a una progresión aritmética que crece aditivamente (comportamiento lineal).',
  },
  {
    id: 'PSICO_V_12',
    category: 'psicotecnico',
    subType: 'verbal',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Identifique el significado correcto del parónimo "IRROGAR" (frecuente en responsabilidad patrimonial: "irrogar un perjuicio"):',
    options: [
      'Anular o dejar sin efecto una disposición legal.',
      'Causar u ocasionar daños o perjuicios.',
      'Atribuirse indebidamente competencias ajenas.',
      'Suplicar o solicitar formalmente una medida cautelar.',
    ],
    correctIndex: 1,
    explanation:
      'Irrogar significa causar u ocasionar daños o perjuicios. No debe confundirse con "derogar" (anular una norma), "arrogarse" (apropiarse de facultades) o "rogar" (pedir).',
  },
  {
    id: 'PSICO_V_13',
    category: 'psicotecnico',
    subType: 'verbal',
    topicId: 'PSICO',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'Lea el texto: "Aunque el pliego de prescripciones técnicas recomendaba el uso de contenedores OCI, la oferta ganadora propuso máquinas virtuales ligeras al acreditar un aislamiento de kernel superior exigido por el ENS". ¿Qué conector refleja mejor la relación entre la recomendación del pliego y la adjudicación?',
    options: [
      'A pesar de que el pliego recomendaba contenedores OCI, la oferta con micro-VMs resultó adjudicataria por su mayor aislamiento.',
      'Dado que el pliego exigía contenedores OCI, la oferta con micro-VMs fue excluida.',
      'Por consiguiente, las máquinas virtuales ligeras incumplen el ENS.',
      'Siempre que se propongan contenedores OCI, el aislamiento de kernel es superior.',
    ],
    correctIndex: 0,
    explanation:
      'El conector "Aunque" introduce una concesión: había una recomendación no vinculante ("recomendaba") de contenedores, pero prevaleció la oferta de micro-VMs porque satisfacía un requisito superior de aislamiento ("A pesar de que...").',
  },
  {
    id: 'PSICO_V_14',
    category: 'psicotecnico',
    subType: 'verbal',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Señale la opción con ortografía y concordancia gramatical impecables para un informe ejecutivo:',
    options: [
      'Hubieron graves incidencias que conllevaron a la caída del nodo primario.',
      'Se prevee que hallan finalizado las pruebas antes de que venza el plazo.',
      'Se prevé que haya finalizado la migración cuando venza el plazo estipulado.',
      'A pesar de los fallos, no se produjo ningún tipo de pérdidas de datos críticas.',
    ],
    correctIndex: 2,
    explanation:
      'En A, el verbo haber impersonal no se pluraliza ("hubo", no "hubieron") y "conllevar" no rige "a". En B, "prevee" es incorrecto (es "prevé") y "hallan" es del verbo hallar, no haber ("hayan"). En D, "ningún tipo de pérdidas... críticas" tiene discordancia forzada. C es gramaticalmente impecable ("prevé", "haya").',
  },
  {
    id: 'PSICO_V_15',
    category: 'psicotecnico',
    subType: 'verbal',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Complete la analogía: "EXHAUSTIVO es a SOMERO como ______ es a ______".',
    options: [
      'prolijo — sucinto',
      'redundante — reiterativo',
      'diligente — laborioso',
      'tácito — implícito',
    ],
    correctIndex: 0,
    explanation:
      'Exhaustivo (completo, minucioso) es antónimo de somero (superficial, breve). Prolijo (extenso, cuidadoso en detalles) es antónimo de sucinto (breve, conciso). Las otras tres parejas son sinónimos.',
  },
  {
    id: 'PSICO_V_16',
    category: 'psicotecnico',
    subType: 'verbal',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Cuál es el significado preciso de "OBITER DICTA" en una resolución judicial o dictamen?',
    options: [
      'La parte dispositiva o fallo obligatorio de la sentencia.',
      'Consideraciones incidentales o argumentos accesorios que no constituyen el fundamento central del fallo.',
      'La prohibición expresa de volver a juzgar los mismos hechos.',
      'El voto particular discrepante de un magistrado.',
    ],
    correctIndex: 1,
    explanation:
      'Frente a la "ratio decidendi" (razón determinante del fallo), los "obiter dicta" son afirmaciones o reflexiones dichas de paso que no vinculan como precedente estricto.',
  },
  {
    id: 'PSICO_V_17',
    category: 'psicotecnico',
    subType: 'verbal',
    topicId: 'PSICO',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'Analice la frase: "Si el contrato no supera el umbral SARA y su objeto es un servicio de consultoría TIC por importe de 14.500 € IVA excluido, su tramitación podrá realizarse como contrato menor, salvo fraccionamiento indebido". ¿En qué caso NO podrá tramitarse como contrato menor aunque sea de 14.500 €?',
    options: [
      'Cuando el adjudicatario sea una pyme andaluza.',
      'Cuando el objeto forme parte de una unidad funcional fragmentada artificialmente para eludir los umbrales de publicidad.',
      'Cuando el plazo de ejecución sea de seis meses.',
      'Cuando el IVA aplicable sea del 21%.',
    ],
    correctIndex: 1,
    explanation:
      'El texto recoge expresamente la salvedad "salvo fraccionamiento indebido", que corresponde a la división artificial de una unidad funcional para eludir los requisitos de publicidad o procedimiento.',
  },
  {
    id: 'PSICO_V_18',
    category: 'psicotecnico',
    subType: 'verbal',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Elija el término que completa la serie semántica: "Atenuar, mitigar, paliar, ______".',
    options: [
      'exacerbar',
      'morigerar',
      'recrudecer',
      'instaurar',
    ],
    correctIndex: 1,
    explanation:
      'Atenuar, mitigar y paliar significan suavizar o moderar la intensidad de algo negativo. "Morigerar" significa templar o moderar excesos. Exacerbar y recrudecer significan lo contrario (agravar).',
  },
  {
    id: 'PSICO_V_19',
    category: 'psicotecnico',
    subType: 'verbal',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Complete la doble analogía: "CIPHER (Cifrado) es a CONFIDENCIALIDAD como ______ es a ______".',
    options: [
      'HASH — INTEGRIDAD',
      'FIREWALL — PORTABILIDAD',
      'BACKUP — TRAZABILIDAD',
      'OAUTH — DISPONIBILIDAD',
    ],
    correctIndex: 0,
    explanation:
      'Mecanismo criptográfico -> dimensión de seguridad garantizada prioritariamente: el cifrado protege la confidencialidad; la función resumen (hash) verifica la integridad de los datos.',
  },
  {
    id: 'PSICO_V_20',
    category: 'psicotecnico',
    subType: 'verbal',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué par de palabras presenta una relación de ANTONIMIA entre sí?',
    options: [
      'Ubicuo — omnisciente',
      'Inmarcesible — imperecedero',
      'Efímero — sempiterno',
      'Aséptico — inocuo',
    ],
    correctIndex: 2,
    explanation:
      'Efímero (pasajero, de corta duración) es antónimo directo de sempiterno (eterno, que dura siempre). Inmarcesible e imperecedero son sinónimos.',
  },
  {
    id: 'PSICO_V_21',
    category: 'psicotecnico',
    subType: 'verbal',
    topicId: 'PSICO',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'Lea el texto: "La ausencia de respuesta de la Administración no exonera a ésta de su obligación de resolver expresamente, aunque habilita al interesado para entender desestimada su solicitud cuando concurra una norma con rango de ley o de Derecho de la UE que prevea el silencio negativo". Se deduce que:',
    options: [
      'Cuando opera el silencio administrativo negativo, la Administración queda liberada de dictar resolución expresa.',
      'Solo una norma reglamentaria puede establecer el silencio negativo en procedimientos iniciados a solicitud del interesado.',
      'El transcurso del plazo sin resolución coexiste con la subsistencia del deber administrativo de resolver expresamente.',
      'El silencio administrativo siempre tiene carácter desestimatorio.',
    ],
    correctIndex: 2,
    explanation:
      'El enunciado dice explícitamente que "no exonera a ésta de su obligación de resolver expresamente", por lo que el deber subsiste tras cumplirse el plazo.',
  },
  {
    id: 'PSICO_V_22',
    category: 'psicotecnico',
    subType: 'verbal',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Señale el significado más exacto de "PROSPECTIVO" en planificación estratégica TIC:',
    options: [
      'Referido al análisis de hechos pasados ya consolidados.',
      'Relativo al estudio o previsión de escenarios futuros para orientar decisiones presentes.',
      'Limitado a la corrección reactiva de incidencias en producción.',
      'Relativo a la inspección física de infraestructuras de cableado.',
    ],
    correctIndex: 1,
    explanation:
      'Prospectivo (opuesto a retrospectivo) se refiere a la exploración y anticipación de escenarios futuros posibles y deseables.',
  },
  {
    id: 'PSICO_V_23',
    category: 'psicotecnico',
    subType: 'verbal',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Complete la frase con los conectores adecuados: "La migración DNS se completó sin pérdida de paquetes; ______, el certificado TLS de un subdominio caducó a la madrugada, ______ provocó alertas en el centro de operaciones".',
    options: [
      'sin embargo — lo cual',
      'por lo tanto — aunque',
      'además — puesto que',
      'en efecto — no obstante',
    ],
    correctIndex: 0,
    explanation:
      'El primer inciso plantea un éxito y el segundo un incidente imprevisto (conector adversativo "sin embargo"), y la última proposición introduce la consecuencia de ese hecho ("lo cual").',
  },
  {
    id: 'PSICO_V_24',
    category: 'psicotecnico',
    subType: 'verbal',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En el ámbito de la calidad normativa, ¿qué implica el término "ANOMIA" o "LAGUNA NORMATIVA"?',
    options: [
      'Exceso de reglamentos contradictorios sobre la misma materia.',
      'Ausencia o vacío de regulación aplicable a un supuesto de hecho concreto.',
      'Sanción accesoria por incumplimiento reiterado de un SLA.',
      'Retroactividad absoluta de disposiciones sancionadoras.',
    ],
    correctIndex: 1,
    explanation:
      'Una laguna normativa (o anomia en sentido jurídico-sociológico amplio de falta de norma) alude a la ausencia de norma jurídica que regule un supuesto concreto, que requiere integración (analogía, principios generales).',
  },

  // =========================================================================
  // BLOQUE 2: NUMÉRICO (24 preguntas)
  // =========================================================================
  {
    id: 'PSICO_N_01',
    category: 'psicotecnico',
    subType: 'numerico',
    topicId: 'PSICO',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'Según la fórmula oficial del primer ejercicio BOJA (P = 1,20 × [A − E/3]), un opositor contesta 22 preguntas de la Parte 1 (25 evaluables), obteniendo 19 aciertos y 3 fallos (3 en blanco). ¿Cuál es su puntuación exacta y si supera el mínimo de 12,00 puntos?',
    options: [
      '21,60 puntos — Supera el mínimo.',
      '20,40 puntos — Supera el mínimo.',
      '21,20 puntos — Supera el mínimo.',
      '18,00 puntos — Supera el mínimo.',
    ],
    correctIndex: 0,
    explanation:
      'Paso 1: Calculamos A − E/3 = 19 − (3 / 3) = 19 − 1 = 18. Paso 2: Multiplicamos por 1,20 -> 18 × 1,20 = 21,60 puntos. Como 21,60 ≥ 12,00, supera holgadamente la nota de corte.',
  },
  {
    id: 'PSICO_N_02',
    category: 'psicotecnico',
    subType: 'numerico',
    topicId: 'PSICO',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'En la Parte 2 (100 preguntas evaluables, mínimo 48,00 puntos, fórmula 1,20 × [A − E/3]), un aspirante responde a las 100 preguntas sin dejar ninguna en blanco. ¿Cuál es el número mínimo de aciertos (A) que necesita para alcanzar exactamente los 48,00 puntos?',
    options: [
      '40 aciertos.',
      '50 aciertos.',
      '55 aciertos.',
      '60 aciertos.',
    ],
    correctIndex: 2,
    explanation:
      'Si responde las 100, entonces E = 100 − A. Queremos 1,20 × [A − (100 − A)/3] = 48 -> A − (100 − A)/3 = 48 / 1,20 = 40. Multiplicando por 3: 3A − 100 + A = 120 -> 4A = 220 -> A = 55 aciertos (y 45 fallos: 55 − 45/3 = 55 − 15 = 40; 40 × 1,20 = 48,00).',
  },
  {
    id: 'PSICO_N_03',
    category: 'psicotecnico',
    subType: 'numerico',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Complete la serie numérica: 3, 7, 16, 35, 74, ___',
    options: [
      '148',
      '153',
      '151',
      '149',
    ],
    correctIndex: 1,
    explanation:
      'Regla iterativa: a(n) = 2 × a(n−1) + k, donde k aumenta en 1 cada paso (1, 2, 3, 4, 5): 3×2+1=7; 7×2+2=16; 16×2+3=35; 35×2+4=74; siguiente: 74×2+5 = 148+5 = 153.',
  },
  {
    id: 'PSICO_N_04',
    category: 'psicotecnico',
    subType: 'numerico',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Un contrato TIC de la ADA tiene un presupuesto base de licitación de 242.000 € (IVA del 21% incluido). Si en la adjudicación se aplica una baja del 15% sobre el valor sin IVA, ¿cuál es el importe de adjudicación SIN IVA?',
    options: [
      '170.000 €',
      '205.700 €',
      '165.000 €',
      '175.000 €',
    ],
    correctIndex: 0,
    explanation:
      'Paso 1: Extraer el importe sin IVA: 242.000 / 1,21 = 200.000 €. Paso 2: Aplicar baja del 15%: 200.000 × (1 − 0,15) = 200.000 × 0,85 = 170.000 €.',
  },
  {
    id: 'PSICO_N_05',
    category: 'psicotecnico',
    subType: 'numerico',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Un SLA mensual (mes de 30 días = 43.200 minutos) exige una disponibilidad del 99,95%. ¿Cuál es el tiempo máximo de indisponibilidad permitido en ese mes?',
    options: [
      '43,2 minutos',
      '21,6 minutos',
      '10,8 minutos',
      '4,32 minutos',
    ],
    correctIndex: 1,
    explanation:
      'Indisponibilidad permitida = 100% − 99,95% = 0,05% = 0,0005. Multiplicamos por el total de minutos: 43.200 × 0,0005 = 21,6 minutos.',
  },
  {
    id: 'PSICO_N_06',
    category: 'psicotecnico',
    subType: 'numerico',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Si 6 ingenieros devops despliegan 18 microservicios en 4 días trabajando 6 horas diarias, ¿cuántos días necesitarán 8 ingenieros trabajando 9 horas diarias para desplegar 36 microservicios al mismo ritmo?',
    options: [
      '3 días',
      '4 días',
      '5 días',
      '6 días',
    ],
    correctIndex: 1,
    explanation:
      'Regla de tres compuesta: Horas-ingeniero por microservicio = (6 ingenieros × 4 días × 6 h) / 18 microservicios = 144 / 18 = 8 horas-ingeniero/microservicio. Para 36 microservicios hacen falta 36 × 8 = 288 horas-ingeniero. Con 8 ingenieros a 9 h/día producen 72 horas-ingeniero/día. Días = 288 / 72 = 4 días.',
  },
  {
    id: 'PSICO_N_07',
    category: 'psicotecnico',
    subType: 'numerico',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Complete la serie: 2, 5, 11, 23, 47, 95, ___',
    options: [
      '189',
      '191',
      '190',
      '187',
    ],
    correctIndex: 1,
    explanation:
      'Cada término es el doble del anterior más 1: 2×2+1=5; 5×2+1=11; 11×2+1=23; 23×2+1=47; 47×2+1=95; 95×2+1 = 191. También las diferencias se duplican: +3, +6, +12, +24, +48, +96 -> 95+96 = 191.',
  },
  {
    id: 'PSICO_N_08',
    category: 'psicotecnico',
    subType: 'numerico',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Una cabina de almacenamiento tiene 8 discos NVMe de 4 TB brutos cada uno configurados en RAID 6 (se dedican 2 discos de paridad equivalente y 1 TB ≈ 10^12 bytes, despreciando conversión a TiB). ¿Cuál es la capacidad neta utilizable?',
    options: [
      '28 TB',
      '24 TB',
      '16 TB',
      '30 TB',
    ],
    correctIndex: 1,
    explanation:
      'En RAID 6 con N discos iguales de tamaño C, la capacidad utilizable es (N − 2) × C = (8 − 2) × 4 TB = 6 × 4 TB = 24 TB.',
  },
  {
    id: 'PSICO_N_09',
    category: 'psicotecnico',
    subType: 'numerico',
    topicId: 'PSICO',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'Un enlace dedicado entre dos sedes provinciales de la RCJA tiene un ancho de banda efectivo de 200 Mbps. ¿Cuánto tardará en replicarse un snapshot incremental de 15 GB (considere la equivalencia decimal estándar 1 GB = 8.000 Mb)?',
    options: [
      '600 segundos (10 minutos)',
      '300 segundos (5 minutos)',
      '750 segundos (12,5 minutos)',
      '120 segundos (2 minutos)',
    ],
    correctIndex: 0,
    explanation:
      '15 GB × 8.000 Mb/GB = 120.000 Mb. Tiempo = 120.000 Mb / 200 Mbps = 600 segundos = 10 minutos exactos.',
  },
  {
    id: 'PSICO_N_10',
    category: 'psicotecnico',
    subType: 'numerico',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Complete la serie alternada: 4, 25, 9, 20, 16, 15, 25, 10, ___, ___',
    options: [
      '36, 5',
      '32, 5',
      '36, 6',
      '34, 5',
    ],
    correctIndex: 0,
    explanation:
      'Son dos series intercaladas: Posiciones impares: 4 (2²), 9 (3²), 16 (4²), 25 (5²) -> siguiente es 6² = 36. Posiciones pares: 25, 20, 15, 10 (resta 5 cada vez) -> siguiente es 5.',
  },
  {
    id: 'PSICO_N_11',
    category: 'psicotecnico',
    subType: 'numerico',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Un lote de licencias sube de precio un 20% en enero y, posteriormente, sufre un descuento del 20% en una subasta electrónica de marzo. Respecto al precio original de diciembre, el precio final de marzo:',
    options: [
      'Es exactamente igual (0% de variación).',
      'Es un 4% inferior al original.',
      'Es un 4% superior al original.',
      'Es un 2% inferior al original.',
    ],
    correctIndex: 1,
    explanation:
      'Partiendo de 100 €: tras +20% pasa a 120 €. Tras −20% sobre 120 € (120 × 0,80) queda en 96 €. La variación neta respecto a 100 € es −4% (un 4% inferior).',
  },
  {
    id: 'PSICO_N_12',
    category: 'psicotecnico',
    subType: 'numerico',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En una convocatoria de 41 plazas totales (34 plazas de oferta ordinaria y 7 plazas adicionales), ¿qué porcentaje aproximado sobre el total de 41 representan las 7 plazas adicionales?',
    options: [
      '14,63%',
      '17,07%',
      '20,59%',
      '15,25%',
    ],
    correctIndex: 1,
    explanation:
      'Porcentaje sobre el total: (7 / 41) × 100 = 700 / 41 ≈ 17,073%. (Ojo: 7/34 ≈ 20,59% sería el porcentaje de incremento respecto a las 34 ordinarias, trampa clásica).',
  },
  {
    id: 'PSICO_N_13',
    category: 'psicotecnico',
    subType: 'numerico',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Un servidor consume 450 W de potencia eléctrica media. Si el PUE (Power Usage Effectiveness) del CPD es de 1,40, ¿cuánta energía total (kWh) demanda el CPD del suministro eléctrico en 24 horas para sostener ese servidor (incluyendo refrigeración y pérdidas)?',
    options: [
      '10,80 kWh',
      '15,12 kWh',
      '14,00 kWh',
      '12,60 kWh',
    ],
    correctIndex: 1,
    explanation:
      'Potencia TI = 0,45 kW. Energía TI en 24 h = 0,45 × 24 = 10,80 kWh. Como PUE = Energía Total CPD / Energía TI = 1,40, entonces Energía Total = 10,80 × 1,40 = 15,12 kWh.',
  },
  {
    id: 'PSICO_N_14',
    category: 'psicotecnico',
    subType: 'numerico',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En una tabla de incidencias trimestrales, el equipo A resolvió 120 tickets con un tiempo medio de 4 horas, y el equipo B resolvió 80 tickets con un tiempo medio de 6,5 horas. ¿Cuál fue el tiempo medio global ponderado de los 200 tickets?',
    options: [
      '5,25 horas',
      '5,00 horas',
      '4,80 horas',
      '5,10 horas',
    ],
    correctIndex: 1,
    explanation:
      'Media ponderada = [(120 × 4) + (80 × 6,5)] / (120 + 80) = (480 + 520) / 200 = 1.000 / 200 = 5,00 horas. (La media simple (4+6,5)/2 = 5,25 sería errónea porque tienen distinto peso).',
  },
  {
    id: 'PSICO_N_15',
    category: 'psicotecnico',
    subType: 'numerico',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Complete la serie: 1, 1, 2, 6, 24, 120, ___',
    options: [
      '600',
      '720',
      '840',
      '480',
    ],
    correctIndex: 1,
    explanation:
      'Sucesión factorial (0!, 1!, 2!, 3!, 4!, 5!, 6!): cada término multiplica al anterior por 1, 2, 3, 4, 5, 6 respectivamente. 120 × 6 = 720.',
  },
  {
    id: 'PSICO_N_16',
    category: 'psicotecnico',
    subType: 'numerico',
    topicId: 'PSICO',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'En el examen oficial de 150 preguntas evaluables (25 Parte 1 + 100 Parte 2 + 25 Parte 3), un candidato obtiene: Parte 1 = 21 A, 3 E; Parte 2 = 76 A, 15 E; Parte 3 = 19 A, 3 E. Aplicando P = 1,20 × (A − E/3) a cada parte, ¿cuál es su nota total en el Primer Ejercicio?',
    options: [
      '132,00 puntos',
      '130,80 puntos',
      '135,60 puntos',
      '128,40 puntos',
    ],
    correctIndex: 1,
    explanation:
      'Parte 1: 1,20 × (21 − 3/3) = 1,20 × 20 = 24,00. Parte 2: 1,20 × (76 − 15/3) = 1,20 × 71 = 85,20. Parte 3: 1,20 × (19 − 3/3) = 1,20 × 18 = 21,60. Suma total = 24,00 + 85,20 + 21,60 = 130,80 puntos.',
  },
  {
    id: 'PSICO_N_17',
    category: 'psicotecnico',
    subType: 'numerico',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Dos tuberías de replicación llenan un data lake de 60 TB. La tubería primaria sola tarda 12 horas y la secundaria sola tarda 20 horas. Si trabajan simultáneamente, ¿en cuántas horas lo completarán?',
    options: [
      '8,0 horas',
      '7,5 horas',
      '16,0 horas',
      '6,5 horas',
    ],
    correctIndex: 1,
    explanation:
      'Velocidad primaria = 60/12 = 5 TB/h. Velocidad secundaria = 60/20 = 3 TB/h. Juntas = 5 + 3 = 8 TB/h. Tiempo = 60 / 8 = 7,5 horas.',
  },
  {
    id: 'PSICO_N_18',
    category: 'psicotecnico',
    subType: 'numerico',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Un proyecto software presupuestado en 360.000 € se ejecuta en tres fases: Análisis (25%), Desarrollo (55%) y Pruebas/Despliegue (resto). Al finalizar Desarrollo, ya se ha consumido todo Análisis y el 80% de Desarrollo. ¿Cuánto presupuesto queda aún disponible para terminar Desarrollo y ejecutar Pruebas/Despliegue?',
    options: [
      '111.600 €',
      '72.000 €',
      '108.000 €',
      '96.400 €',
    ],
    correctIndex: 0,
    explanation:
      'Análisis = 25% de 360.000 = 90.000 €. Desarrollo = 55% = 198.000 €. Pruebas = 20% = 72.000 €. Consumido de Desarrollo = 80% de 198.000 = 158.400 € -> queda de Desarrollo 39.600 €. Total restante = 39.600 + 72.000 = 111.600 €.',
  },
  {
    id: 'PSICO_N_19',
    category: 'psicotecnico',
    subType: 'numerico',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Complete la serie numérica decreciente: 1.024, 512, 496, 248, 232, 116, ___',
    options: [
      '100',
      '58',
      '108',
      '96',
    ],
    correctIndex: 0,
    explanation:
      'Operaciones alternadas: ÷2, −16, ÷2, −16, ÷2, −16. Comprobación: 1024÷2=512; 512−16=496; 496÷2=248; 248−16=232; 232÷2=116; 116−16 = 100.',
  },
  {
    id: 'PSICO_N_20',
    category: 'psicotecnico',
    subType: 'numerico',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Una subred IPv4 /26 se divide en 4 subredes iguales. ¿Cuántas direcciones IP utilizables (para hosts, excluyendo red y broadcast) tendrá cada una de las 4 subredes resultantes?',
    options: [
      '62',
      '30',
      '14',
      '16',
    ],
    correctIndex: 2,
    explanation:
      'Una /26 tiene 64 direcciones totales (2^(32-26) = 64). Al dividirla en 4 subredes iguales, cada nueva subred es /28, con 64/4 = 16 direcciones totales, de las cuales 16 − 2 = 14 son utilizables para hosts.',
  },
  {
    id: 'PSICO_N_21',
    category: 'psicotecnico',
    subType: 'numerico',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En una plantilla de 150 técnicos, la razón entre especialistas de Ciberseguridad y de Sistemas es 2:3, y no hay otros perfiles. Si se incorporan 10 especialistas más de Ciberseguridad sin variar los de Sistemas, ¿cuál será la nueva proporción Ciberseguridad : Sistemas?',
    options: [
      '7 : 9',
      '3 : 4',
      '5 : 6',
      '4 : 5',
    ],
    correctIndex: 0,
    explanation:
      'Inicialmente: 2k + 3k = 150 -> 5k = 150 -> k = 30. Ciberseguridad = 60, Sistemas = 90. Tras sumar 10 a Ciberseguridad: 70 : 90 = 7 : 9.',
  },
  {
    id: 'PSICO_N_22',
    category: 'psicotecnico',
    subType: 'numerico',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Un algoritmo de ordenación tarda 0,4 segundos en procesar 10.000 registros con complejidad exactamente proporcional a N × log10(N). ¿Cuánto tardará en procesar 100.000 registros?',
    options: [
      '4,0 segundos',
      '5,0 segundos',
      '40,0 segundos',
      '6,4 segundos',
    ],
    correctIndex: 1,
    explanation:
      'Para N1 = 10^4: N1 × log10(N1) = 10.000 × 4 = 40.000 unidades. Para N2 = 10^5: N2 × log10(N2) = 100.000 × 5 = 500.000 unidades. La proporción es 500.000 / 40.000 = 12,5. Tiempo = 0,4 × 12,5 = 5,0 segundos.',
  },
  {
    id: 'PSICO_N_23',
    category: 'psicotecnico',
    subType: 'numerico',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En una oposición de 1er ejercicio de 210 minutos totales para 150 preguntas evaluables más 15 de reserva (165 preguntas en total), si un opositor dedica exactamente 18 minutos al bloque psicotécnico (27 preguntas) y reserva 12 minutos finales para repaso de la hoja de respuestas, ¿de cuántos segundos de media dispone por pregunta en las restantes 138 preguntas (Partes 2 y 3)?',
    options: [
      '78,26 segundos',
      '65,45 segundos',
      '82,10 segundos',
      '90,00 segundos',
    ],
    correctIndex: 0,
    explanation:
      'Minutos restantes = 210 − 18 − 12 = 180 minutos = 10.800 segundos. Dividido entre 138 preguntas: 10.800 / 138 = 78,2608... ≈ 78,26 segundos por pregunta.',
  },
  {
    id: 'PSICO_N_24',
    category: 'psicotecnico',
    subType: 'numerico',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Halle el número que falta en la tercera fila de la matriz numérica:\n[ 4 , 9 , 17 ]\n[ 7 , 5 , 19 ]\n[ 6 , 11 , ? ]',
    options: [
      '23',
      '28',
      '25',
      '31',
    ],
    correctIndex: 0,
    explanation:
      'En cada fila, el tercer número se obtiene multiplicando el primero por 2 y sumando el segundo: Fila 1 -> (4 × 2) + 9 = 17; Fila 2 -> (7 × 2) + 5 = 19; Fila 3 -> (6 × 2) + 11 = 12 + 11 = 23.',
  },

  // =========================================================================
  // BLOQUE 3: ABSTRACTO, SERIES ALFANUMÉRICAS Y LÓGICA FORMAL (24 preguntas)
  // =========================================================================
  {
    id: 'PSICO_A_01',
    category: 'psicotecnico',
    subType: 'abstracto',
    topicId: 'PSICO',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'Definimos el operador simbólico binario "⊗" como: a ⊗ b = (a² − b) / 2. Calcule el valor de (4 ⊗ 6) ⊗ 1:',
    options: [
      '12',
      '10',
      '14',
      '8',
    ],
    correctIndex: 0,
    explanation:
      'Paso 1: Calculamos el paréntesis interno: 4 ⊗ 6 = (4² − 6) / 2 = (16 − 6) / 2 = 10 / 2 = 5. Paso 2: Aplicamos el resultado con 1: 5 ⊗ 1 = (5² − 1) / 2 = (25 − 1) / 2 = 24 / 2 = 12.',
  },
  {
    id: 'PSICO_A_02',
    category: 'psicotecnico',
    subType: 'abstracto',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Complete la serie alfanumérica (abecedario español de 27 letras: A..N, Ñ, O..Z): B2, E5, H8, K11, N14, ___',
    options: [
      'P17',
      'Q17',
      'O17',
      'P18',
    ],
    correctIndex: 0,
    explanation:
      'En el abecedario español de 27 letras (A=1, B=2, C=3, D=4, E=5, F=6, G=7, H=8, I=9, J=10, K=11, L=12, M=13, N=14, Ñ=15, O=16, P=17...), la letra coincide exactamente con su posición numérica sumando +3 en cada paso: 2(B), 5(E), 8(H), 11(K), 14(N). El siguiente paso es 14 + 3 = 17, que en español (incluyendo la Ñ en posición 15) corresponde a la letra P -> P17.',
  },
  {
    id: 'PSICO_A_03',
    category: 'psicotecnico',
    subType: 'abstracto',
    topicId: 'PSICO',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'Dadas las premisas: (1) Todos los sistemas de categoría ALTA del ENS requieren autenticación multifactor. (2) Algunas aplicaciones de Recursos Humanos son sistemas de categoría ALTA del ENS. (3) Ningún portal informativo público anónimo requiere autenticación multifactor. ¿Qué conclusión es lógicamente NECESARIA?',
    options: [
      'Ninguna aplicación de Recursos Humanos es un portal informativo público anónimo.',
      'Algunas aplicaciones de Recursos Humanos no son portales informativos públicos anónimos.',
      'Todos los sistemas que requieren autenticación multifactor son de categoría ALTA.',
      'Ningún portal informativo público pertenece al ENS.',
    ],
    correctIndex: 1,
    explanation:
      'Por (1) y (2), existen aplicaciones de RRHH que son categoría ALTA y por tanto requieren MFA. Por (3), ningún portal público anónimo requiere MFA. Luego esas aplicaciones de RRHH que requieren MFA no pueden ser portales públicos anónimos: "Algunas aplicaciones de RRHH no son portales informativos públicos anónimos". (A generaliza ilegalmente a "Ninguna").',
  },
  {
    id: 'PSICO_A_04',
    category: 'psicotecnico',
    subType: 'abstracto',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Cinco servidores (S1, S2, S3, S4 y S5) ocupan las posiciones de rack 1 a 5 (de abajo a arriba). Sabemos que: S3 está inmediatamente encima de S1; S5 está inmediatamente debajo de S2; S2 está en la posición más alta (5); y S4 está por debajo de S1. ¿Qué servidor ocupa la posición 3?',
    options: [
      'S1',
      'S3',
      'S5',
      'S4',
    ],
    correctIndex: 1,
    explanation:
      'Posición 5 = S2. Como S5 está inmediatamente debajo de S2, Posición 4 = S5. Quedan las posiciones 1, 2 y 3 para S4, S1 y S3. Como S4 < S1 y S3 está inmediatamente encima de S1, la única ordenación posible es 1:S4, 2:S1, 3:S3, 4:S5, 5:S2. En la posición 3 está S3.',
  },
  {
    id: 'PSICO_A_05',
    category: 'psicotecnico',
    subType: 'abstracto',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En lógica proposicional, la afirmación "Si el servicio cae (P), entonces se activa el plan de contingencia (Q)" (P → Q) es lógicamente equivalente a:',
    options: [
      'Si se activa el plan de contingencia (Q), entonces el servicio cayó (P).',
      'Si no cae el servicio (¬P), entonces no se activa el plan de contingencia (¬Q).',
      'Si no se activa el plan de contingencia (¬Q), entonces el servicio no ha caído (¬P).',
      'El servicio cae (P) y no se activa el plan de contingencia (¬Q).',
    ],
    correctIndex: 2,
    explanation:
      'Toda implicación material P → Q es lógicamente equivalente a su contrarrecíproco: ¬Q → ¬P. Las opciones A (Q → P) y B (¬P → ¬Q) son falacias clásicas (afirmación del consecuente y negación del antecedente).',
  },
  {
    id: 'PSICO_A_06',
    category: 'psicotecnico',
    subType: 'abstracto',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Si el código de cada palabra se obtiene sumando el valor alfabético inglés estándar (A=1..Z=26) de sus letras: JAVA = 10+1+22+1 = 34. ¿Cuál es el código de la palabra REST?',
    options: [
      '60',
      '62',
      '58',
      '64',
    ],
    correctIndex: 1,
    explanation:
      'En el alfabeto inglés de 26 letras (sin Ñ): R = 18, E = 5, S = 19, T = 20. Suma = 18 + 5 + 19 + 20 = 62.',
  },
  {
    id: 'PSICO_A_07',
    category: 'psicotecnico',
    subType: 'abstracto',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Observe la secuencia de fichas de dominó (arriba / abajo, valores cíclicos módulo 7 del 0 al 6): [1/6], [2/5], [4/3], [0/0], [?/?]. Siguiendo la progresión de las cuatro primeras fichas, ¿cuál ocupa la quinta posición?',
    options: [
      '[4/3]',
      '[3/4]',
      '[5/2]',
      '[4/4]',
    ],
    correctIndex: 0,
    explanation:
      'Arriba (mod 7): 1 (+1)-> 2 (+2)-> 4 (+3)-> 7≡0 (+4)-> 4. Abajo (mod 7): 6 (−1)-> 5 (−2)-> 3 (−3)-> 0 (−4)-> −4≡3. Por tanto, la quinta ficha es [4/3].',
  },
  {
    id: 'PSICO_A_08',
    category: 'psicotecnico',
    subType: 'abstracto',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Un reloj analógico marca las 03:15. ¿Qué ángulo agudo forman exactamente las agujas horaria y del minutero?',
    options: [
      '0°',
      '7,5°',
      '15°',
      '5°',
    ],
    correctIndex: 1,
    explanation:
      'El minutero a los 15 minutos está exactamente en las 3 (90° desde las 12). La aguja horaria avanza 30° por hora (360°/12 = 30°), así que en 15 minutos (0,25 h) ha avanzado 30° × 0,25 = 7,5° más allá de las 3 (97,5°). Ángulo entre ambas = 97,5° − 90° = 7,5°.',
  },
  {
    id: 'PSICO_A_09',
    category: 'psicotecnico',
    subType: 'abstracto',
    topicId: 'PSICO',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'Tres responsables técnicos (Ana, Blas y Celia) dicen:\n- Ana: "El incidente lo causó un fallo de BGP".\n- Blas: "No fue un fallo de BGP".\n- Celia: "El incidente no lo causó un corte eléctrico".\nSi exactamente UNA de las tres afirmaciones es verdadera y las otras dos son falsas, ¿qué causó el incidente?',
    options: [
      'Un fallo de BGP.',
      'Un corte eléctrico.',
      'Un fallo de DNS distinto de BGP y del corte eléctrico.',
      'No puede determinarse con esos datos.',
    ],
    correctIndex: 1,
    explanation:
      'Ana y Blas se contradicen exactamente: una es verdadera y la otra falsa. Como solo hay UNA afirmación verdadera entre las tres, Celia debe ser necesariamente FALSA. Si "no lo causó un corte eléctrico" es falsa, entonces SÍ lo causó un corte eléctrico (y Blas dice la verdad).',
  },
  {
    id: 'PSICO_A_10',
    category: 'psicotecnico',
    subType: 'abstracto',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Complete la serie de letras (alfabeto inglés de 26 letras): Z, X, U, Q, L, ___',
    options: [
      'F',
      'G',
      'E',
      'H',
    ],
    correctIndex: 0,
    explanation:
      'Posiciones en alfabeto de 26 letras: Z(26), X(24), U(21), Q(17), L(12). Restas sucesivas: −2, −3, −4, −5. Siguiente resta: −6 -> 12 − 6 = 6, que corresponde a la letra F.',
  },
  {
    id: 'PSICO_A_11',
    category: 'psicotecnico',
    subType: 'abstracto',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Definimos a Δ b = 2a + 3b − ab. ¿Para qué valor de x se cumple que (3 Δ x) = 5?',
    options: [
      'x = 1',
      'x = 2',
      'x = −1',
      'No existe solución real.',
    ],
    correctIndex: 3,
    explanation:
      'Sustituimos a = 3 y b = x: 2(3) + 3x − 3x = 5 -> 6 + 0 = 5 -> 6 = 5, lo cual es imposible. No existe ningún valor de x que satisfaga la ecuación.',
  },
  {
    id: 'PSICO_A_12',
    category: 'psicotecnico',
    subType: 'abstracto',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Una matriz gráfica 3×3 rota una flecha 90° en sentido horario al avanzar a la derecha por columnas, y la invierte (180°) al bajar de fila. Si en la casilla (Fila 1, Columna 1) apunta al NORTE (↑), ¿hacia dónde apunta en (Fila 2, Columna 3)?',
    options: [
      'Norte (↑)',
      'Sur (↓)',
      'Este (→)',
      'Oeste (←)',
    ],
    correctIndex: 0,
    explanation:
      'Fila 1: Col 1 = Norte (0°); Col 2 (+90°) = Este (90°); Col 3 (+90°) = Sur (180°). Al bajar de Fila 1 a Fila 2 se invierte (+180°) sobre cada columna: por tanto (2,3) = 180° + 180° = 360° ≡ 0°, es decir, vuelve a apuntar al Norte (↑).',
  },
  {
    id: 'PSICO_A_13',
    category: 'psicotecnico',
    subType: 'abstracto',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Se codifican permisos de acceso mediante 3 bits (Lectura=4, Escritura=2, Ejecución=1) y una máscara XOR final con 5 (101 en binario). Si un usuario tiene permisos efectivos originales de Lectura y Ejecución (5), ¿cuál será el valor almacenado tras aplicar la máscara XOR con 5?',
    options: [
      '0',
      '7',
      '5',
      '2',
    ],
    correctIndex: 0,
    explanation:
      'Cualquier número operado con XOR consigo mismo da 0 (101 XOR 101 = 000 = 0).',
  },
  {
    id: 'PSICO_A_14',
    category: 'psicotecnico',
    subType: 'abstracto',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En una reunión de la Comisión de Coordinación TIC participan 4 consejerías: Salud, Hacienda, Educación y Empleo. Sabemos que: (1) Si asiste Salud, también asiste Hacienda. (2) O bien asiste Educación o bien asiste Empleo, pero no ambas. (3) Hacienda solo asiste si no asiste Empleo. Si sabemos con certeza que Salud asistió, ¿quiénes asistieron en total?',
    options: [
      'Salud, Hacienda y Empleo.',
      'Salud, Hacienda y Educación.',
      'Salud y Educación únicamente.',
      'Salud, Hacienda, Educación y Empleo.',
    ],
    correctIndex: 1,
    explanation:
      '1) Salud asiste -> por (1) Hacienda asiste. 2) Como Hacienda asiste -> por (3) Empleo NO asiste. 3) Como Empleo no asiste -> por (2) (disyunción exclusiva) Educación SÍ asiste. Asistentes: Salud, Hacienda y Educación.',
  },
  {
    id: 'PSICO_A_15',
    category: 'psicotecnico',
    subType: 'abstracto',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Si un cubo pintado de azul en todas sus caras se corta en 64 cubitos iguales (4×4×4), ¿cuántos cubitos tendrán exactamente 2 caras pintadas de azul?',
    options: [
      '8',
      '24',
      '16',
      '12',
    ],
    correctIndex: 1,
    explanation:
      'Los cubitos con exactamente 2 caras pintadas están en las aristas (sin contar los vértices). Un cubo tiene 12 aristas; en un cubo de 4×4×4, cada arista tiene (4 − 2) = 2 cubitos centrales. Total = 12 × 2 = 24 cubitos.',
  },
  {
    id: 'PSICO_A_16',
    category: 'psicotecnico',
    subType: 'abstracto',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Complete la serie alfanumérica: A1Z, C4X, F9U, J16Q, ___',
    options: [
      'Ñ25L',
      'O25L',
      'N25M',
      'O25M',
    ],
    correctIndex: 1,
    explanation:
      'En alfabeto inglés (26 letras, estándar en estas tripletas con Z, X, U, Q, L): Primera letra: A(1) +2-> C(3) +3-> F(6) +4-> J(10) +5-> O(15). Número central: cuadrados 1², 2², 3², 4², 5² = 25. Tercera letra (simétrica respecto a Z=26, A=1, suma=27): Z(26), X(24), U(21), Q(17) -> resta −2, −3, −4, −5 -> 17−5 = 12 = L. Resultado: O25L.',
  },
  {
    id: 'PSICO_A_17',
    category: 'psicotecnico',
    subType: 'abstracto',
    topicId: 'PSICO',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'Niegue lógicamente la proposición universal: "Todos los microservicios de la plataforma tienen pruebas unitarias y cobertura superior al 80%".',
    options: [
      'Ningún microservicio de la plataforma tiene pruebas unitarias ni cobertura superior al 80%.',
      'Todos los microservicios carecen de pruebas unitarias o tienen cobertura inferior al 80%.',
      'Existe al menos un microservicio en la plataforma que no tiene pruebas unitarias o cuya cobertura no supera el 80%.',
      'Existe al menos un microservicio que no tiene pruebas unitarias y tiene cobertura inferior al 80%.',
    ],
    correctIndex: 2,
    explanation:
      'Leyes de De Morgan para cuantificadores: ¬(∀x (P(x) ∧ Q(x))) ≡ ∃x (¬P(x) ∨ ¬Q(x)). Basta con que exista al menos un microservicio que incumpla una de las dos condiciones ("no tiene pruebas unitarias O cobertura ≤ 80%").',
  },
  {
    id: 'PSICO_A_18',
    category: 'psicotecnico',
    subType: 'abstracto',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En una red en anillo de 6 nodos numerados del 1 al 6 en sentido horario, un paquete parte del nodo 1 y en cada salto avanza en sentido horario un número de pasos igual al número del nodo actual. ¿En qué nodo está tras 4 saltos?',
    options: [
      'Nodo 4',
      'Nodo 2',
      'Nodo 6',
      'Nodo 5',
    ],
    correctIndex: 0,
    explanation:
      'Salto 1: desde 1 avanza 1 -> nodo 2. Salto 2: desde 2 avanza 2 -> nodo 4. Salto 3: desde 4 avanza 4 -> (4+4)=8 ≡ 2 (mod 6) -> nodo 2. Salto 4: desde 2 avanza 2 -> nodo 4.',
  },
  {
    id: 'PSICO_A_19',
    category: 'psicotecnico',
    subType: 'abstracto',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué palabra mantiene la misma relación estructural de anagrama y cambio que "AMOR : ROMA" aplicada a "RIESGO"?',
    options: [
      'SERGIO',
      'OGSEIR',
      'REISOG',
      'GROSEI',
    ],
    correctIndex: 1,
    explanation:
      'AMOR -> ROMA invierte exactamente el orden de las letras de derecha a izquierda (A-M-O-R invertido es R-O-M-A). Invirtiendo R-I-E-S-G-O de derecha a izquierda se obtiene O-G-S-E-I-R (OGSEIR). (SERGIO es anagrama, pero no inversión especular).',
  },
  {
    id: 'PSICO_A_20',
    category: 'psicotecnico',
    subType: 'abstracto',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En una comparativa estrictamente transitiva de cuatro gestores documentales: Alfa es más rápido que Beta; Gamma es más lento que Delta; y Beta es más rápido que Delta. ¿Cuál es el gestor más lento?',
    options: [
      'Alfa',
      'Beta',
      'Gamma',
      'Delta',
    ],
    correctIndex: 2,
    explanation:
      'Ordenando de más rápido a más lento: Alfa > Beta (1), Beta > Delta (3) y Delta > Gamma (2). Por transitividad: Alfa > Beta > Delta > Gamma. El gestor más lento es Gamma.',
  },
  {
    id: 'PSICO_A_21',
    category: 'psicotecnico',
    subType: 'abstracto',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Definimos f(n) = n/2 si n es par, y f(n) = 3n + 1 si n es impar. Aplicando f sucesivamente desde n = 7 (paso 1 = f(7)), ¿en qué paso se alcanza por primera vez un número potencia exacta de 2?',
    options: [
      'Paso 11',
      'Paso 12',
      'Paso 10',
      'Paso 9',
    ],
    correctIndex: 1,
    explanation:
      'Secuencia de Collatz desde 7: Paso 1: 22; Paso 2: 11; Paso 3: 34; Paso 4: 17; Paso 5: 52; Paso 6: 26; Paso 7: 13; Paso 8: 40; Paso 9: 20; Paso 10: 10; Paso 11: 5; Paso 12: 16 (= 2⁴). Por tanto se alcanza en el Paso 12.',
  },
  {
    id: 'PSICO_A_22',
    category: 'psicotecnico',
    subType: 'abstracto',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Cuántos triángulos distintos hay en total dentro de un triángulo grande dividido por 2 cevianas que parten de un mismo vértice hacia el lado opuesto y 1 línea paralela a ese lado opuesto que corta a las dos cevianas y a los dos lados?',
    options: [
      '12',
      '9',
      '6',
      '10',
    ],
    correctIndex: 0,
    explanation:
      'Con 2 cevianas desde el vértice superior hasta la base se forman 3 segmentos contiguos en la base, lo que produce C(4,2) = 6 triángulos que comparten el vértice superior y llegan a la base. Al trazar 1 línea horizontal paralela a la base, se repite exactamente esa misma estructura de 6 triángulos más pequeños entre el vértice superior y la línea horizontal. Total = 6 + 6 = 12 triángulos.',
  },
  {
    id: 'PSICO_A_23',
    category: 'psicotecnico',
    subType: 'abstracto',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Si hoy es martes 17 de diciembre de un año no bisiesto (365 días; el siguiente tampoco es bisiesto), ¿qué día de la semana será el 17 de diciembre dentro de exactamente dos años?',
    options: [
      'Miércoles',
      'Jueves',
      'Viernes',
      'Lunes',
    ],
    correctIndex: 1,
    explanation:
      'Cada año común de 365 días equivale a 52 semanas + 1 día (365 ≡ 1 mod 7), por lo que avanza 1 día de la semana. En 2 años comunes seguidos avanza +2 días: martes -> miércoles -> jueves.',
  },
  {
    id: 'PSICO_A_24',
    category: 'psicotecnico',
    subType: 'abstracto',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En una secuencia binaria de paridad par (el número total de unos en cada bloque de 8 bits debe ser par), ¿cuál de los siguientes bytes presenta un ERROR detectable de transmisión?',
    options: [
      '10110010',
      '01101100',
      '11101010',
      '00110101',
    ],
    correctIndex: 2,
    explanation:
      'Contamos los unos de cada byte: A (10110010) -> 4 unos (par). B (01101100) -> 4 unos (par). C (11101010) -> 5 unos (IMPAR -> error de paridad!). D (00110101) -> 4 unos (par).',
  },

  // =========================================================================
  // BLOQUE 4: FORMULACIÓN INVERSA Y CONTROL DE LECTURA ATENTA (24 preguntas)
  // Exigidas por la Base 7ª.2.1.1 de la convocatoria BOJA
  // =========================================================================
  {
    id: 'PSICO_I_01',
    category: 'psicotecnico',
    subType: 'inversa_control',
    topicId: 'PSICO',
    isHighYield: true,
    source: 'Elaboración propia A1.2019 (Base 7ª.2.1.1)',
    statement:
      'Lea la tabla de requisitos de acceso al módulo X:\n- Rol A: Acceso Lectura en Prod, Acceso Escritura en Pre, Sin acceso en Test.\n- Rol B: Acceso Lectura en Pre y Test, Acceso Escritura en Dev, Sin acceso en Prod.\n- Rol C: Acceso Lectura en Prod, Pre y Test; Acceso Escritura solo en Dev.\nSeñale la afirmación que NO es coherente con la tabla:',
    options: [
      'El Rol A tiene más privilegios de escritura en Pre que el Rol C.',
      'Solo un rol carece por completo de acceso en Producción.',
      'Dos roles distintos pueden leer en Producción.',
      'El Rol B puede escribir en Test, mientras que el Rol C solo escribe en Dev.',
    ],
    correctIndex: 3,
    explanation:
      'Pregunta inversa ("NO es coherente"): según la tabla, el Rol B tiene acceso de LECTURA en Pre y Test, y escritura únicamente en Dev (NO puede escribir en Test). Las opciones A, B y C sí son verdaderas según los datos.',
  },
  {
    id: 'PSICO_I_02',
    category: 'psicotecnico',
    subType: 'inversa_control',
    topicId: 'PSICO',
    isHighYield: true,
    source: 'Elaboración propia A1.2019 (Base 7ª.2.1.1)',
    statement:
      'Todas las afirmaciones siguientes sobre una serie de cuatro números enteros positivos consecutivos son necesariamente ciertas, EXCEPTO:',
    options: [
      'Exactamente dos de los números son pares.',
      'La suma de los cuatro números es siempre un múltiplo de 4.',
      'Al menos uno de los números es múltiplo de 3.',
      'El producto de los cuatro números es siempre divisible por 24.',
    ],
    correctIndex: 1,
    explanation:
      'Sean n, n+1, n+2, n+3. Su suma es 4n + 6 = 4(n+1) + 2, que NUNCA es múltiplo de 4 (deja resto 2). Por ejemplo, 1+2+3+4 = 10 (no divisible por 4). Todas las demás (dos pares, al menos un múltiplo de 3, y producto divisible por 4! = 24) sí son siempre ciertas.',
  },
  {
    id: 'PSICO_I_03',
    category: 'psicotecnico',
    subType: 'inversa_control',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019 (Base 7ª.2.1.1)',
    statement:
      'Dada la regla administrativa ficticia: "Se autorizará la subvención únicamente si el solicitante tiene domicilio fiscal en Andalucía, está al corriente de obligaciones tributarias y no ha recibido otra ayuda para el mismo concepto, salvo que se trate de proyectos de I+D+i en zonas rurales prioritarias". Señale el caso que NO puede recibir la subvención en ningún supuesto:',
    options: [
      'Entidad con domicilio fiscal en Córdoba, al corriente tributario, sin otra ayuda previa.',
      'Entidad con domicilio fiscal en Jaén, al corriente tributario, con otra ayuda previa para el mismo concepto en un proyecto de I+D+i en zona rural prioritaria.',
      'Entidad con domicilio fiscal en Madrid, al corriente tributario, sin otra ayuda previa, proyecto de I+D+i en zona rural prioritaria.',
      'Entidad con domicilio fiscal en Huelva, al corriente tributario, sin otra ayuda previa y proyecto urbano convencional.',
    ],
    correctIndex: 2,
    explanation:
      'La excepción ("salvo que...") únicamente exime del requisito de "no haber recibido otra ayuda para el mismo concepto", NO exime del domicilio fiscal en Andalucía ni de estar al corriente tributario. Por tanto, la entidad con domicilio fiscal en Madrid incumple una condición inexcusable.',
  },
  {
    id: 'PSICO_I_04',
    category: 'psicotecnico',
    subType: 'inversa_control',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019 (Base 7ª.2.1.1)',
    statement:
      '¿Cuál de las siguientes secuencias alfanuméricas NO cumple la misma regla de formación que las otras tres?',
    options: [
      'B4D',
      'C9F',
      'E25J',
      'D16I',
    ],
    correctIndex: 3,
    explanation:
      'Regla de las tres primeras: Letra1 (posición k), número k², Letra2 (posición 2k): B(2)-4-D(4); C(3)-9-F(6); E(5)-25-J(10). En D16I, D=4 y 4²=16, pero 2×4 = 8 corresponde a H, no a I(9).',
  },
  {
    id: 'PSICO_I_05',
    category: 'psicotecnico',
    subType: 'inversa_control',
    topicId: 'PSICO',
    isHighYield: true,
    source: 'Elaboración propia A1.2019 (Base 7ª.2.1.1)',
    statement:
      'Control de lectura atenta sobre registro de códigos:\nOriginal: `ADA-2026-X9B4-NEREA-0881-REV3`\n¿Cuál de las siguientes cadenas NO es idéntica al original?',
    options: [
      'ADA-2026-X9B4-NEREA-0881-REV3',
      'ADA-2026-X9B4-NEREA-088l-REV3',
      'ADA-2026-X9B4-NEREA-0881-REV3',
      'ADA-2026-X9B4-NEREA-0881-REV3',
    ],
    correctIndex: 1,
    explanation:
      'En la opción B se ha sustituido el dígito "1" en `0881` por la letra ele minúscula "l" (`088l`). Clásico ejercicio psicotécnico administrativo de control visual y atención al detalle.',
  },
  {
    id: 'PSICO_I_06',
    category: 'psicotecnico',
    subType: 'inversa_control',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019 (Base 7ª.2.1.1)',
    statement:
      'Si sabemos que "Todo funcionario del grupo A1 tiene titulación universitaria" y "Algunos especialistas TIC no son funcionarios del grupo A1", todas las afirmaciones siguientes podrían ser verdaderas EXCEPTO una que es imposible:',
    options: [
      'Ningún especialista TIC es funcionario del grupo A1.',
      'Todos los especialistas TIC tienen titulación universitaria.',
      'Algunos funcionarios del grupo A1 son especialistas TIC.',
      'Todos los especialistas TIC son funcionarios del grupo A1.',
    ],
    correctIndex: 3,
    explanation:
      'Si la premisa afirma explícitamente que "Algunos especialistas TIC NO son funcionarios del grupo A1", es lógicamente imposible que "Todos los especialistas TIC son funcionarios del grupo A1" (son proposiciones contradictorias).',
  },
  {
    id: 'PSICO_I_07',
    category: 'psicotecnico',
    subType: 'inversa_control',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019 (Base 7ª.2.1.1)',
    statement:
      'Un informe de auditoría recoge 4 métricas sobre un clúster:\n- Disponibilidad medida: 99,92% (Objetivo SLA: ≥ 99,90%)\n- Latencia p95: 185 ms (Objetivo SLA: ≤ 150 ms)\n- Tasa de error 5xx: 0,04% (Objetivo SLA: < 0,10%)\n- RPO real en simulacro: 12 min (Objetivo SLA: ≤ 15 min)\nSeñale la opción que NO se corresponde con el estado de cumplimiento:',
    options: [
      'Se cumple el objetivo de disponibilidad.',
      'Se incumple únicamente una de las cuatro métricas del SLA.',
      'La tasa de error 5xx duplica el límite máximo permitido.',
      'El RPO obtenido mejora el límite máximo acordado en 3 minutos.',
    ],
    correctIndex: 2,
    explanation:
      'La tasa de error 5xx medida es 0,04%, que es INFERIOR a la mitad del límite máximo (0,10%), por lo que cumple perfectamente y NO lo duplica. La única métrica incumplida es la latencia p95 (185 ms > 150 ms).',
  },
  {
    id: 'PSICO_I_08',
    category: 'psicotecnico',
    subType: 'inversa_control',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019 (Base 7ª.2.1.1)',
    statement:
      'Señale la opción que NO es un sinónimo ni cuasi-sinónimo del resto:',
    options: [
      'Abrogar',
      'Derogar',
      'Revocar',
      'Promulgar',
    ],
    correctIndex: 3,
    explanation:
      'Abrogar, derogar y revocar implican dejar sin efecto o extinguir una norma o acto. Promulgar significa publicar formalmente una ley para que entre en vigor (sentido opuesto).',
  },
  {
    id: 'PSICO_I_09',
    category: 'psicotecnico',
    subType: 'inversa_control',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019 (Base 7ª.2.1.1)',
    statement:
      'En una tabla de asignación de tareas:\n1. Quien revisa arquitectura no puede auditar seguridad.\n2. Si Carlos redacta pliegos, Beatriz revisa arquitectura.\n3. David audita seguridad solo si Elena no redacta pliegos.\n4. Se sabe que Carlos redactó los pliegos y Beatriz NO auditó seguridad.\n¿Cuál de las siguientes afirmaciones NO puede deducirse ni confirmarse con certeza?',
    options: [
      'Beatriz revisó la arquitectura.',
      'Carlos redactó los pliegos.',
      'Beatriz cumplió la regla 1.',
      'David auditó la seguridad.',
    ],
    correctIndex: 3,
    explanation:
      'Como Carlos redactó pliegos, por (2) Beatriz revisó arquitectura y no auditó seguridad (cumple 1). Sin embargo, nada nos dice si Elena redactó o no pliegos, ni el "solo si" garantiza que David auditara seguridad (es condición necesaria, no suficiente). Luego D no se puede confirmar.',
  },
  {
    id: 'PSICO_I_10',
    category: 'psicotecnico',
    subType: 'inversa_control',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019 (Base 7ª.2.1.1)',
    statement:
      'Observe las cuatro fracciones siguientes. ¿Cuál de ellas NO es equivalente a las otras tres?',
    options: [
      '18 / 24',
      '45 / 60',
      '63 / 84',
      '54 / 76',
    ],
    correctIndex: 3,
    explanation:
      '18/24 = 3/4 (0,75); 45/60 = 3/4 (0,75); 63/84 = 3/4 (21×3 / 21×4 = 0,75). En cambio, 54/76 = 27/38 ≈ 0,7105 (para ser 3/4 debería ser 57/76 o 54/72).',
  },
  {
    id: 'PSICO_I_11',
    category: 'psicotecnico',
    subType: 'inversa_control',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019 (Base 7ª.2.1.1)',
    statement:
      'Control de lectura atenta de importes y NIFs:\nExpediente correcto: `EXP-41/2026 · NIF: Q4100001A · Base: 124.580,90 €`\nIndique cuál de las opciones NO contiene ningún error respecto al expediente correcto:',
    options: [
      'EXP-41/2026 · NIF: Q4100010A · Base: 124.580,90 €',
      'EXP-41/2026 · NIF: Q4100001A · Base: 124.580,90 €',
      'EXP-41/2026 · NIF: Q4100001A · Base: 124.850,90 €',
      'EXP-14/2026 · NIF: Q4100001A · Base: 124.580,90 €',
    ],
    correctIndex: 1,
    explanation:
      'Doble negación de control ("NO contiene ningún error"): A invierte `01` por `10` en el NIF; C invierte `580` por `850` en la base; D invierte `41` por `14` en el expediente. Solo B es exacta.',
  },
  {
    id: 'PSICO_I_12',
    category: 'psicotecnico',
    subType: 'inversa_control',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019 (Base 7ª.2.1.1)',
    statement:
      'En una evaluación de ofertas técnicas (máximo 100 puntos: 40 Arquitectura, 35 Seguridad, 25 Usabilidad), la oferta ganadora obtuvo 34 en Arquitectura, 28 en Seguridad y 18 en Usabilidad. Todas las afirmaciones son verdaderas EXCEPTO:',
    options: [
      'La oferta obtuvo exactamente el 80% de la puntuación máxima total.',
      'Su mayor porcentaje relativo de acierto dentro de un criterio fue en Arquitectura (85%).',
      'Su menor porcentaje relativo dentro de un criterio fue en Usabilidad (72%).',
      'La suma de Seguridad y Usabilidad supera el 78% de los puntos máximos conjuntos de ambos criterios.',
    ],
    correctIndex: 3,
    explanation:
      'Total = 34+28+18 = 80/100 (80%). Arquitectura = 34/40 = 85%. Seguridad = 28/35 = 80%. Usabilidad = 18/25 = 72%. Seguridad + Usabilidad = 28+18 = 46 sobre un máximo de 35+25 = 60 -> 46/60 = 76,67%, que NO supera el 78%.',
  },
  {
    id: 'PSICO_I_13',
    category: 'psicotecnico',
    subType: 'inversa_control',
    topicId: 'PSICO',
    isHighYield: true,
    source: 'Elaboración propia A1.2019 (Base 7ª.2.1.1)',
    statement:
      'Según las bases de una convocatoria: "Para superar la Parte 1 es necesario obtener al menos 12,00 puntos sobre 30. En la Parte 2, los bloques Común (30 preguntas) y Específico (70 preguntas) no tienen nota mínima independiente, sino que se exige un mínimo conjunto de 48,00 puntos sobre 120". Señale qué afirmación es FALSA conforme a esa regla:',
    options: [
      'Un aspirante con 15 aciertos netos en Común y 25 en Específico suma 40 aciertos netos (= 48 puntos) y supera el corte de la Parte 2.',
      'Es posible aprobar la Parte 2 acertando 0 preguntas del bloque Común si se aciertan al menos 40 netas en el bloque Específico.',
      'Si un aspirante obtiene 11,80 puntos en la Parte 1 y 110,00 puntos en la Parte 2, aprueba el primer ejercicio al compensar las notas.',
      'El corte de la Parte 2 se aplica de forma conjunta sobre la suma de bloque Común y bloque Específico.',
    ],
    correctIndex: 2,
    explanation:
      'El enunciado exige "al menos 12 puntos" en la Parte 1 y además "48 puntos" en la Parte 2. Con 11,80 puntos en la Parte 1 NO se alcanza el mínimo de 12,00, y las partes con mínimo eliminatorio no se compensan entre sí.',
  },
  {
    id: 'PSICO_I_14',
    category: 'psicotecnico',
    subType: 'inversa_control',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019 (Base 7ª.2.1.1)',
    statement:
      'Señale cuál de los siguientes pares de conceptos NO guarda la misma relación (Causa/Mecanismo -> Efecto negativo que previene) que los otros tres:',
    options: [
      'Índice B-Tree — Búsqueda secuencial lenta (Full Table Scan)',
      'Balanceador de carga — Sobrecarga de un único nodo',
      'Fragmentación de IP — Latencia por falta de memoria RAM',
      'Caché distribuida — Cuello de botella en base de datos por lecturas repetidas',
    ],
    correctIndex: 2,
    explanation:
      'El índice evita el Full Table Scan, el balanceador evita la sobrecarga de un único nodo y la caché evita las lecturas repetidas a BBDD. En cambio, la fragmentación de paquetes IP NO previene la falta de RAM (de hecho añade sobrecarga de reensamblado; se relaciona con el MTU de la red).',
  },
  {
    id: 'PSICO_I_15',
    category: 'psicotecnico',
    subType: 'inversa_control',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019 (Base 7ª.2.1.1)',
    statement:
      'Si x > 1 e y < −1, ¿cuál de las siguientes desigualdades NO es necesariamente verdadera?',
    options: [
      'x − y > 2',
      'x · y < −1',
      'x + y > 0',
      'y / x < 0',
    ],
    correctIndex: 2,
    explanation:
      'Si x = 2 e y = −10, entonces x + y = −8, que NO es > 0. Todas las demás se cumplen siempre: x − y > 1 − (−1) = 2; x·y < 1·(−1) = −1; y/x < 0 (negativo entre positivo).',
  },
  {
    id: 'PSICO_I_16',
    category: 'psicotecnico',
    subType: 'inversa_control',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019 (Base 7ª.2.1.1)',
    statement:
      'Lea el horario de mantenimiento:\n- Ventana A: Sábados de 02:00 a 05:00 (Solo BBDD).\n- Ventana B: Domingos de 01:00 a 04:00 (Red y Firewall).\n- Regla: Ninguna intervención de BBDD y de Red puede coincidir en la misma fecha.\n¿Cuál de las siguientes intervenciones NO incumple la normativa de ventanas?',
    options: [
      'Actualización de Firewall un sábado de 02:30 a 03:30.',
      'Reindexado de BBDD un domingo de 01:30 a 03:00.',
      'Parcheado de Red un domingo de 03:30 a 04:30.',
      'Migración de esquema BBDD un sábado de 02:15 a 04:45.',
    ],
    correctIndex: 3,
    explanation:
      'A usa ventana de sábado para Firewall (prohibido, solo BBDD). B usa ventana de domingo para BBDD (prohibido, solo Red y Firewall). C excede la ventana de las 04:00 hasta las 04:30. D cumple íntegramente (BBDD, sábado, dentro de 02:00-05:00).',
  },
  {
    id: 'PSICO_I_17',
    category: 'psicotecnico',
    subType: 'inversa_control',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019 (Base 7ª.2.1.1)',
    statement:
      '¿Cuál de las siguientes palabras está INCORRECTAMENTE acentuada según las normas vigentes de la RAE?',
    options: [
      'Trámites',
      'Guion',
      'Exámen',
      'Fluido',
    ],
    correctIndex: 2,
    explanation:
      '"Examen" es palabra llana terminada en -n, por lo que NO lleva tilde en singular (sí en plural: "exámenes", esdrújula). "Guion" y "fluido" son monosílabos o diptongos llanos sin tilde según la ortografía académica de 2010.',
  },
  {
    id: 'PSICO_I_18',
    category: 'psicotecnico',
    subType: 'inversa_control',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019 (Base 7ª.2.1.1)',
    statement:
      'En una matriz de permisos RBAC, cuatro usuarios cumplen:\n- U1 tiene exactamente los mismos permisos que U2 más "Exportar".\n- U3 tiene todos los permisos de U1 menos "Leer".\n- U4 tiene solo "Leer" y "Escribir".\nSi U2 tiene {"Leer", "Escribir", "Borrar"}, señale la afirmación FALSA:',
    options: [
      'U1 tiene 4 permisos en total.',
      'U3 tiene "Escribir", "Borrar" y "Exportar".',
      'Todos los permisos de U4 están incluidos en los de U1.',
      'U3 tiene exactamente los mismos permisos que U4 más "Borrar".',
    ],
    correctIndex: 3,
    explanation:
      'U2 = {Leer, Escribir, Borrar}. U1 = {Leer, Escribir, Borrar, Exportar} (4 permisos). U3 = {Escribir, Borrar, Exportar}. U4 = {Leer, Escribir}. U3 NO tiene "Leer" y SÍ tiene "Exportar", por lo que NO equivale a U4 + "Borrar".',
  },
  {
    id: 'PSICO_I_19',
    category: 'psicotecnico',
    subType: 'inversa_control',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019 (Base 7ª.2.1.1)',
    statement:
      'Todos los números siguientes comparten una propiedad matemática exacta EXCEPTO uno. Señale el intruso:',
    options: [
      '121',
      '169',
      '225',
      '245',
    ],
    correctIndex: 3,
    explanation:
      '121 = 11², 169 = 13², 225 = 15² son cuadrados perfectos de números impares. 245 no es un cuadrado perfecto (15²=225, 16²=256).',
  },
  {
    id: 'PSICO_I_20',
    category: 'psicotecnico',
    subType: 'inversa_control',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019 (Base 7ª.2.1.1)',
    statement:
      'Sobre el orden de prioridad de atención de incidencias: P1 es más urgente que P2; P2 es más urgente que P3; P4 es menos urgente que P3. Dentro de la misma prioridad, las incidencias de Seguridad prevalecen sobre Disponibilidad, y éstas sobre Rendimiento. Señale qué afirmación es INCORRECTA:',
    options: [
      'Una incidencia P2 de Rendimiento se atiende antes que una P3 de Seguridad.',
      'Una incidencia P1 de Disponibilidad se atiende después de una P1 de Seguridad.',
      'Una incidencia P3 de Seguridad se atiende antes que una P2 de Disponibilidad.',
      'Una incidencia P4 de Seguridad se atiende después de una P3 de Rendimiento.',
    ],
    correctIndex: 2,
    explanation:
      'El criterio primario es el nivel de prioridad (P1 > P2 > P3 > P4) y el desempate ("Dentro de la misma prioridad") es Seguridad > Disponibilidad > Rendimiento. Por tanto, cualquier P2 prevalece sobre cualquier P3; C afirma lo contrario y es incorrecta.',
  },
  {
    id: 'PSICO_I_21',
    category: 'psicotecnico',
    subType: 'inversa_control',
    topicId: 'PSICO',
    isHighYield: true,
    source: 'Elaboración propia A1.2019 (Base 7ª.2.1.1)',
    statement:
      'Verifique el siguiente cálculo de descuento compuesto sobre un presupuesto de 10.000 €: "Se aplica un 10% de descuento y, sobre el resultado, otro 15% adicional, resultando un precio final de 7.650 €". ¿Cuál de las siguientes afirmaciones NO es cierta respecto a esta operación?',
    options: [
      'El descuento total acumulado es del 23,50%.',
      'El orden en que se apliquen los descuentos (15% primero y luego 10%) altera el resultado final.',
      '10.000 × 0,90 × 0,85 = 7.650 €.',
      'Un descuento único directo del 25% habría dejado un importe de 7.500 €.',
    ],
    correctIndex: 1,
    explanation:
      'La multiplicación es conmutativa: 10.000 × 0,90 × 0,85 = 10.000 × 0,85 × 0,90 = 7.650 €. El orden NO altera el resultado final, por lo que B es falsa.',
  },
  {
    id: 'PSICO_I_22',
    category: 'psicotecnico',
    subType: 'inversa_control',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019 (Base 7ª.2.1.1)',
    statement:
      'En una lista de verificación de seguridad antes del pase a producción:\n[✓] Análisis SAST sin vulnerabilidades críticas.\n[✗] Pruebas DAST pendientes de ejecución.\n[✓] Certificado TLS emitido por CA corporativa.\n[✓] Escaneo de dependencias con 0 CVEs altos/críticos.\nSeñale la afirmación que NO se deduce de la lista:',
    options: [
      'Falta por completar el análisis dinámico de seguridad (DAST).',
      'El análisis estático de código fuente ha superado el umbral crítico.',
      'Todas las pruebas de seguridad dinámicas y de dependencias han finalizado con éxito.',
      'El certificado TLS ya ha sido emitido por la autoridad corporativa.',
    ],
    correctIndex: 2,
    explanation:
      'Las pruebas DAST (dinámicas) figuran marcadas con [✗] "pendientes de ejecución", por lo que afirmar que todas han finalizado con éxito es falso.',
  },
  {
    id: 'PSICO_I_23',
    category: 'psicotecnico',
    subType: 'inversa_control',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019 (Base 7ª.2.1.1)',
    statement:
      'Todas las siguientes parejas de siglas tecnológicas mantienen una relación válida de "Protocolo -> Puerto por defecto TCP/UDP", EXCEPTO una:',
    options: [
      'HTTPS — 443',
      'SSH — 22',
      'DNS — 53',
      'LDAPS — 389',
    ],
    correctIndex: 3,
    explanation:
      'LDAP sin cifrar (o con STARTTLS) utiliza el puerto 389, mientras que LDAPS (LDAP sobre TLS/SSL) utiliza por defecto el puerto 636.',
  },
  {
    id: 'PSICO_I_24',
    category: 'psicotecnico',
    subType: 'inversa_control',
    topicId: 'PSICO',
    isHighYield: false,
    source: 'Elaboración propia A1.2019 (Base 7ª.2.1.1)',
    statement:
      'Si la frase de control es: "Ningún usuario externo podrá acceder a la VPN corporativa sin doble factor de autenticación ni certificado de dispositivo emitido por la Junta de Andalucía", señale qué escenario NO vulnera esta política:',
    options: [
      'Un consultor externo accede usando solo contraseña robusta y certificado de dispositivo.',
      'Un consultor externo accede usando doble factor (TOTP) pero desde su portátil personal sin certificado corporativo.',
      'Un consultor externo accede a la VPN corporativa mediante doble factor OTP y certificado de dispositivo emitido por la Junta de Andalucía.',
      'Un proveedor externo accede con certificado de la FNMT y sin doble factor.',
    ],
    correctIndex: 2,
    explanation:
      'La norma exige acumulativamente ambos requisitos ("sin X ni Y" en negativo equivale a requerir X e Y): doble factor de autenticación Y certificado de dispositivo emitido por la Junta de Andalucía. Solo C cumple ambos.',
  },
];
