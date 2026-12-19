/**
 * Chuletarios de Alto Rendimiento A1.2019 (Junta de Andalucía)
 * - DEADLINES_MASTER_TABLE: +45 plazos, umbrales y mayorías críticas con trampas de examen
 * - ANDALUSIA_SYSTEMS_MAP: +32 sistemas corporativos, plataformas y organismos reales JA/ADA
 * - TECH_COMPARISON_TABLES: 8 tablas comparativas técnicas de referencia rápida
 */

export interface DeadlineRow {
  norma: string;
  concepto: string;
  plazoOMayoria: string;
  trampaTipica: string;
  topicId: string;
}

export interface AndalusiaSystemEntry {
  acronimo: string;
  nombreCompleto: string;
  categoria:
    | 'Gobernanza y Seguridad'
    | 'Infraestructura y Red'
    | 'Tramitación y Firma Electrónica'
    | 'Gestión Corporativa'
    | 'Sistemas Sectoriales'
    | 'Datos, IA y Automatización';
  descripcion: string;
  topicIds: string[];
}

export interface TechComparisonTable {
  id: string;
  title: string;
  subtitle: string;
  headers: string[];
  rows: string[][];
}

export const DEADLINES_MASTER_TABLE: DeadlineRow[] = [
  // CONSTITUCIÓN ESPAÑOLA
  {
    norma: 'CE (art. 167)',
    concepto: 'Reforma constitucional ordinaria',
    plazoOMayoria: '3/5 de cada Cámara (o 2/3 Congreso + mayoría absoluta Senado si falla Comisión mixta). Referéndum facultativo si lo solicita 1/10 de cualquier Cámara en 15 días.',
    trampaTipica: 'El referéndum en el art. 167 NO es obligatorio; solo se celebra si lo pide 1/10 de los miembros de cualquiera de las Cámaras dentro de los 15 días siguientes.',
    topicId: 'C02',
  },
  {
    norma: 'CE (art. 168)',
    concepto: 'Reforma constitucional agravada (Título Preliminar, Cap. II Sec. 1ª Título I, Título II Corona)',
    plazoOMayoria: '2/3 de cada Cámara + disolución inmediata de Cortes + ratificación nuevas Cámaras (2/3 de ambas) + Referéndum OBLIGATORIO.',
    trampaTipica: 'Confundir el art. 168 con todos los derechos del Título I: solo protege la Sección 1ª del Cap. II (arts. 15-29), NO el art. 14 ni la Sección 2ª.',
    topicId: 'C02',
  },
  {
    norma: 'CE (art. 81)',
    concepto: 'Aprobación, modificación o derogación de Ley Orgánica',
    plazoOMayoria: 'Mayoría absoluta del Congreso en una votación final sobre el conjunto del proyecto.',
    trampaTipica: 'Solo exige mayoría absoluta en el Congreso (el Senado vota por mayoría simple salvo veto o reforma).',
    topicId: 'C03',
  },
  {
    norma: 'CE (art. 86)',
    concepto: 'Convalidación o derogación de Decreto-Ley estatal',
    plazoOMayoria: 'Debate y votación de totalidad en el Congreso en los 30 días siguientes a su promulgación.',
    trampaTipica: 'Solo interviene el Congreso de los Diputados (no el Senado) para convalidar o derogar en el plazo de 30 días.',
    topicId: 'C03',
  },
  {
    norma: 'CE (art. 113)',
    concepto: 'Moción de censura estatal',
    plazoOMayoria: 'Propuesta por al menos 1/10 de los Diputados con candidato alternativo; votación tras 5 días (mociones alternativas en los 2 primeros días); aprobación por mayoría absoluta del Congreso.',
    trampaTipica: 'En los 2 primeros días del plazo de enfriamiento de 5 días pueden presentarse mociones alternativas; si fracasa, sus signatarios no pueden presentar otra en el mismo período de sesiones.',
    topicId: 'C04',
  },
  {
    norma: 'CE (art. 112)',
    concepto: 'Cuestión de confianza',
    plazoOMayoria: 'Planteada por el Presidente del Gobierno (previa deliberación del Consejo de Ministros); votación tras 24 horas; otorgada por mayoría simple del Congreso.',
    trampaTipica: 'A diferencia de la moción de censura (mayoría absoluta), la cuestión de confianza se gana con mayoría simple.',
    topicId: 'C04',
  },
  {
    norma: 'CE (art. 116) / LO 4/1981',
    concepto: 'Estados de Alarma, Excepción y Sitio',
    plazoOMayoria: 'Alarma: Gobierno máx 15 días (+ prórroga autorizada por Congreso). Excepción: Gobierno previa autorización Congreso máx 30d (+30d). Sitio: mayoría absoluta del Congreso a propuesta del Gobierno.',
    trampaTipica: 'El estado de alarma lo declara el Gobierno dando cuenta al Congreso (solo requiere autorización para prorrogar más allá de 15 días).',
    topicId: 'C01',
  },

  // ESTATUTO DE AUTONOMÍA PARA ANDALUCÍA (LO 2/2007)
  {
    norma: 'EA Andalucía (art. 110)',
    concepto: 'Convalidación de Decreto-Ley autonómico andaluz',
    plazoOMayoria: 'Convalidación o derogación expresa por el Parlamento de Andalucía en el plazo improrrogable de 30 días desde su promulgación.',
    trampaTipica: 'No pueden regularse por Decreto-Ley en Andalucía el régimen electoral, instituciones de la Junta, derechos/deberes del Título I ni presupuestos.',
    topicId: 'C07',
  },
  {
    norma: 'EA Andalucía (arts. 248 y 249)',
    concepto: 'Reforma del Estatuto de Autonomía de Andalucía',
    plazoOMayoria: 'Procedimiento ordinario (art. 248): 3/5 del Parlamento o mayoría absoluta (si iniciativa del Congreso/Gobierno) + Ley Orgánica Cortes + Referéndum obligatorio. Simplificado (art. 249, no afecte relación Estado): 3/5 Parlamento + consulta Cortes (30 días) + Referéndum.',
    trampaTipica: 'El Estatuto de Andalucía tiene exactamente 250 artículos divididos en 11 Títulos (Título Preliminar + Títulos I a X).',
    topicId: 'C06',
  },
  {
    norma: 'EA Andalucía (art. 101 y 127)',
    concepto: 'Parlamento de Andalucía y disolución anticipada',
    plazoOMayoria: 'Mínimo 109 Diputados por 4 años. No procede nueva disolución anticipada antes de que transcurra 1 año desde la anterior (salvo investidura fallida en 2 meses).',
    trampaTipica: 'Muchos confunden el mínimo de 109 diputados (Estatuto de Andalucía) con el rango 300-400 del Congreso (CE art. 68).',
    topicId: 'C07',
  },

  // LPAC 39/2015 Y LRJSP 40/2015
  {
    norma: 'LPAC 39/2015 (art. 21)',
    concepto: 'Plazo máximo de resolución y notificación',
    plazoOMayoria: 'El fijado por la norma reguladora (máx 6 meses salvo norma con rango de ley o Derecho UE); si no fija plazo, supletorio de 3 meses.',
    trampaTipica: 'El plazo supletorio general es 3 meses (no 6 meses). En procedimientos iniciados de oficio se cuenta desde la fecha del acuerdo de iniciación; a solicitud, desde la entrada en el registro electrónico competente.',
    topicId: 'C15',
  },
  {
    norma: 'LPAC 39/2015 (art. 24)',
    concepto: 'Silencio administrativo en procedimientos iniciados a solicitud del interesado',
    plazoOMayoria: 'Regla general: POSITIVO (estimatorio). Excepciones (NEGATIVO): derecho de petición (art. 29 CE), transferencia dominio/servicio público, daño al medio ambiente, responsabilidad patrimonial, e impugnación de actos/disposiciones.',
    trampaTipica: 'Doble silencio en recurso de alzada contra desestimación por silencio: es POSITIVO (salvo en las materias excluidas del párrafo 2º del art. 24.1).',
    topicId: 'C15',
  },
  {
    norma: 'LPAC 39/2015 (art. 30)',
    concepto: 'Cómputo de plazos (horas, días, meses/años)',
    plazoOMayoria: 'Por horas: de hora en hora (máx 24h). Por días: hábiles por defecto (excluye sábados, domingos y festivos). Por meses/años: fecha a fecha (si no hay día equivalente en mes vencimiento, último día del mes).',
    trampaTipica: 'En la LPAC 39/2015 los sábados son INHÁBILES siempre (novedad clave frente a la derogada Ley 30/1992). En el RGPD y contratación/notificación, ojo con días naturales vs hábiles.',
    topicId: 'C15',
  },
  {
    norma: 'LPAC 39/2015 (art. 43.2)',
    concepto: 'Rechazo automático de notificación electrónica',
    plazoOMayoria: '10 días naturales desde la puesta a disposición en sede o DEHú sin acceder a su contenido.',
    trampaTipica: 'Son 10 días NATURALES (no hábiles!). Además, la notificación se entiende practicada en el momento del acceso a su contenido.',
    topicId: 'C22',
  },
  {
    norma: 'LPAC 39/2015 (art. 68)',
    concepto: 'Subsanación y mejora de la solicitud',
    plazoOMayoria: '10 días hábiles (ampliables hasta 5 días más, a petición o iniciativa del órgano, en procedimientos no selectivos ni competitivos).',
    trampaTipica: 'Si es un procedimiento selectivo o de concurrencia competitiva (ej. oposición o subvención competitiva), NO cabe la ampliación de hasta 5 días.',
    topicId: 'C15',
  },
  {
    norma: 'LPAC 39/2015 (arts. 77 y 82)',
    concepto: 'Período de prueba y Trámite de audiencia',
    plazoOMayoria: 'Prueba: no superior a 30 días ni inferior a 10 (extraordinario máx 10 días). Audiencia al interesado: no inferior a 10 días ni superior a 15.',
    trampaTipica: 'Informes preceptivos y no preceptivos (art. 80): plazo general de emisión de 10 días.',
    topicId: 'C15',
  },
  {
    norma: 'LPAC 39/2015 (art. 95)',
    concepto: 'Caducidad en procedimientos iniciados a solicitud del interesado',
    plazoOMayoria: 'Paralización por causa imputable al interesado: advertencia de la Administración y archivo si no actúa en 3 meses.',
    trampaTipica: 'La caducidad no produce por sí sola la prescripción de las acciones, pero los procedimientos caducados no interrumpen el plazo de prescripción.',
    topicId: 'C15',
  },
  {
    norma: 'LPAC 39/2015 (arts. 121-122)',
    concepto: 'Recurso de Alzada (actos que NO agotan la vía administrativa)',
    plazoOMayoria: 'Interposición: 1 mes si acto expreso; en cualquier momento a partir del día siguiente al silencio si no es expreso. Resolución máx: 3 meses (silencio negativo salvo doble silencio).',
    trampaTipica: 'Tras la Ley 39/2015 ya NO existe el plazo de 3 meses para interponer alzada contra silencio administrativo: es "en cualquier momento" desde el día siguiente a producirse los efectos del silencio.',
    topicId: 'C16',
  },
  {
    norma: 'LPAC 39/2015 (arts. 123-124)',
    concepto: 'Recurso Potestativo de Reposición (actos que agotan la vía)',
    plazoOMayoria: 'Interposición: 1 mes si acto expreso; en cualquier momento si silencio. Resolución máx: 1 mes (silencio siempre negativo).',
    trampaTipica: 'Plazo para resolver alzada = 3 meses; plazo para resolver reposición = 1 mes. Contra la resolución de reposición NO cabe nuevo recurso de reposición.',
    topicId: 'C16',
  },
  {
    norma: 'LPAC 39/2015 (arts. 125-126)',
    concepto: 'Recurso Extraordinario de Revisión (actos firmes)',
    plazoOMayoria: 'Causa 1ª (error de hecho): 4 años desde notificación. Causas 2ª, 3ª y 4ª (documentos esenciales, falsedad, prevaricación): 3 meses desde conocimiento o sentencia firme. Resolución máx: 3 meses (silencio negativo).',
    trampaTipica: 'Solo procede contra actos FIRMES en vía administrativa y exclusivamente por las 4 causas tasadas del art. 125.1.',
    topicId: 'C16',
  },
  {
    norma: 'LPAC 39/2015 (art. 106-107)',
    concepto: 'Revisión de oficio (actos nulos) y Declaración de lesividad (anulables)',
    plazoOMayoria: 'Nulidad (art. 106): en cualquier momento (previo dictamen favorable Consejo de Estado / Consejo Consultivo de Andalucía). Lesividad (art. 107): máx 4 años desde dictado el acto.',
    trampaTipica: 'El procedimiento de revisión de oficio caduca a los 6 meses desde su inicio si se inició de oficio sin dictarse resolución (art. 106.5).',
    topicId: 'C16',
  },
  {
    norma: 'LPAC 39/2015 (arts. 67 y 91)',
    concepto: 'Responsabilidad patrimonial de las Administraciones Públicas',
    plazoOMayoria: 'Prescripción para reclamar: 1 año desde producido el hecho o manifestado su efecto lesivo (o curación/alcance secuelas en daños físicos/psíquicos). Plazo máx resolución: 6 meses (silencio negativo).',
    trampaTipica: 'Para indemnizaciones superiores a 50.000 € (AGE) o cuantía autonómica (en Andalucía, Ley 4/2005 del Consejo Consultivo: ≥ 15.000 € / o según Ley 4/2005 art. 17.10), es preceptivo dictamen del Consejo Consultivo.',
    topicId: 'C19',
  },
  {
    norma: 'LRJSP 40/2015 (art. 19 y 30)',
    concepto: 'Órganos colegiados y Prescripción de infracciones/sanciones',
    plazoOMayoria: 'Convocatoria órganos colegiados: mínimo 48 horas (salvo urgencia). Prescripción infracciones y sanciones (salvo ley sectorial): Muy graves 3 años, Graves 2 años, Leves 6 meses (sanciones leves: 1 año).',
    trampaTipica: 'OJO: Infracciones leves prescriben a los 6 meses, pero SANCIONES leves prescriben al AÑO (1 año)! Trampa de examen clásica del art. 30.1 LRJSP.',
    topicId: 'C14',
  },

  // CONTRATACIÓN PÚBLICA (LCSP 9/2017)
  {
    norma: 'LCSP 9/2017 (arts. 20-22 · Orden HFP/1352/2023)',
    concepto: 'Umbrales contratos SARA (2024-2025)',
    plazoOMayoria: 'Obras y Concesiones: ≥ 5.538.000 €. Suministros y Servicios AGE: ≥ 143.000 €. Suministros y Servicios CC.AA. (Junta de Andalucía), EELL y resto sector público: ≥ 221.000 €. Servicios sociales/Anexo IV: ≥ 750.000 €.',
    trampaTipica: 'La Junta de Andalucía y la ADA aplican el umbral de 221.000 € para servicios y suministros, NO el de 143.000 € (reservado a la AGE y organismos estatales). Siempre IVA excluido.',
    topicId: 'C17',
  },
  {
    norma: 'LCSP 9/2017 (art. 118)',
    concepto: 'Contratos menores',
    plazoOMayoria: 'Obras: VEC < 40.000 € (IVA excluido). Suministros y Servicios: VEC < 15.000 € (IVA excluido). Duración máx 1 año SIN posibilidad de prórroga.',
    trampaTipica: 'El umbral es estrictamente INFERIOR ("< 15.000 €", no "≤ 15.000 €") y nunca admite prórroga ni revisión de precios.',
    topicId: 'C18',
  },
  {
    norma: 'LCSP 9/2017 (arts. 44 y 50)',
    concepto: 'Recurso Especial en Materia de Contratación (TARCJA)',
    plazoOMayoria: 'Procede en Obras/Concesiones VEC > 3.000.000 € y Suministros/Servicios VEC > 100.000 €. Plazo interposición: 15 días hábiles. Efecto sobre adjudicación: suspensión automática.',
    trampaTipica: 'El umbral del recurso especial en servicios/suministros es > 100.000 € (distinto del umbral SARA de 221.000 €).',
    topicId: 'C18',
  },
  {
    norma: 'LCSP 9/2017 (art. 29)',
    concepto: 'Duración máxima de contratos de servicios y suministros',
    plazoOMayoria: 'Máximo 5 años incluyendo las posibles prórrogas (excepciones tasadas ej. recuperación inversiones). Plazo preaviso de prórroga obligatoria: mínimo 2 meses antes de finalizar el contrato.',
    trampaTipica: 'La prórroga acordada por el órgano de contratación es obligatoria para el contratista si se preavisa al menos con 2 meses de antelación.',
    topicId: 'C17',
  },
  {
    norma: 'LCSP 9/2017 (arts. 107 y 159)',
    concepto: 'Garantía definitiva y Procedimiento Abierto Simplificado',
    plazoOMayoria: 'Garantía definitiva: 5% del precio final ofertado (IVA excluido). Abierto Simplificado: Obras ≤ 2.000.000 €, Servicios/Suministros < umbral SARA (< 143k/221k; en 2024 < umbral). Simplificado abreviado (art. 159.6): Obras < 80.000 €, Serv/Sum < 60.000 € (sin garantía definitiva).',
    trampaTipica: 'En el procedimiento abierto simplificado abreviado (art. 159.6) NO se requiere acreditación de solvencia económica/técnica ni garantía definitiva, y la oferta se evalúa solo por criterios automáticos.',
    topicId: 'C18',
  },

  // FUNCIÓN PÚBLICA (LEY 5/2023 ANDALUCÍA Y TREBEP)
  {
    norma: 'Ley 5/2023 (Andalucía) / TREBEP',
    concepto: 'Prescripción de faltas y sanciones disciplinarias',
    plazoOMayoria: 'Faltas: Muy graves 3 años, Graves 2 años, Leves 6 meses. Sanciones impuestas: Muy graves 3 años, Graves 2 años, Leves 1 año.',
    trampaTipica: 'De nuevo: falta leve prescribe a los 6 meses, pero la sanción por falta leve prescribe al año (1 año) desde que adquiere firmeza.',
    topicId: 'C20',
  },
  {
    norma: 'Ley 5/2023 Andalucía (arts. 113-124) / TREBEP',
    concepto: 'Excedencias de funcionarios de carrera',
    plazoOMayoria: 'Interés particular (TREBEP art. 89.2): haber prestado servicios efectivos en los 5 años inmediatamente anteriores (Ley 5/2023 remite a 5 años previos o normativa aplicable, duración mínima de permanencia eliminada en TREBEP pero Ley 5/2023 prevé condiciones). Cuidado de hijos/familiares: máx 3 años con reserva de puesto (2 primeros años mismo puesto en TREBEP; en Ley 5/2023 reserva durante toda la excedencia o 2/3 años según art.).',
    trampaTipica: 'En excedencia por violencia de género no se exige plazo mínimo de servicios previos y durante los 2 primeros meses se perciben retribuciones íntegras (y reserva de puesto los 6 primeros meses, prorrogables hasta 18).',
    topicId: 'C21',
  },
  {
    norma: 'TREBEP (art. 49) / Ley 5/2023',
    concepto: 'Permisos por nacimiento / adopción / lactancia',
    plazoOMayoria: 'Nacimiento madre biológica y otro progenitor: 16 semanas (6 primeras obligatorias e ininterrumpidas a jornada completa). Lactancia menor 12 meses: 1 hora diaria ausencia (divisible en dos fracciones o acumulación en jornadas completas).',
    trampaTipica: 'Las 6 primeras semanas son obligatorias tras el parto para ambos progenitores; las 10 restantes pueden disfrutarse de forma interrumpida dentro de los 12 primeros meses.',
    topicId: 'C21',
  },
  {
    norma: 'Ley 5/2023 Andalucía / Ley 53/1984',
    concepto: 'Incompatibilidades del personal al servicio de las AAPP',
    plazoOMayoria: 'Regla general: prohibición de segundo puesto en el sector público salvo docencia universitaria asociada, investigación o cargo electivo sin dedicación exclusiva. Para actividad privada se requiere reconocimiento previo de compatibilidad (resolución máx 2 meses en Ley 53/1984; silencio negativo).',
    trampaTipica: 'El complemento específico que supera el límite legal impide compatibilidad con actividad privada salvo excepciones y reducción voluntaria donde proceda.',
    topicId: 'C21',
  },

  // HACIENDA PÚBLICA ANDALUCÍA (TRLGHP D.Leg 1/2010)
  {
    norma: 'TRLGHP Andalucía (art. 24 y 30)',
    concepto: 'Prescripción de derechos y obligaciones de la Hacienda de la Junta',
    plazoOMayoria: '4 años (derecho a reconocer/liquidar créditos, exigir pago, cobrar obligaciones reconocidas y exigir reintegro de subvenciones).',
    trampaTipica: 'El plazo general de prescripción presupuestaria y tributaria en la Junta de Andalucía y LGP estatal es de 4 años.',
    topicId: 'C26',
  },
  {
    norma: 'TRLGHP Andalucía (art. 35)',
    concepto: 'Remisión del Proyecto de Ley del Presupuesto al Parlamento de Andalucía',
    plazoOMayoria: 'Antes del 1 de noviembre de cada año (para su examen, enmienda y aprobación antes de fin de año; si no se aprueba antes del 1 de enero, prórroga automática del anterior).',
    trampaTipica: 'En el Estado (CE art. 134) el Gobierno debe presentar los PGE al menos 3 meses antes de la expiración (antes del 1 de octubre), pero en Andalucía el Estatuto (art. 190) y TRLGHP fijan antes del 1 de noviembre (2 meses antes).',
    topicId: 'C26',
  },

  // PROTECCIÓN DE DATOS (RGPD Y LOPDGDD)
  {
    norma: 'RGPD (art. 33)',
    concepto: 'Notificación de brecha de seguridad a la autoridad de control (AEPD / CTPDA)',
    plazoOMayoria: 'Sin dilación indebida y, de ser posible, a más tardar en 72 horas desde que se tenga constancia de la brecha.',
    trampaTipica: 'Son 72 horas desde que se tiene CONSTANCIA (no desde que ocurrió el ataque si se detectó días después). Si supera 72h debe justificarse el retraso.',
    topicId: 'C29',
  },
  {
    norma: 'RGPD (art. 12.3)',
    concepto: 'Respuesta a solicitudes de ejercicio de derechos (Acceso, Rectificación, Supresión, Oposición, Limitación, Portabilidad)',
    plazoOMayoria: '1 mes desde la recepción de la solicitud (prorrogable otros 2 meses en caso necesario por complejidad o número de solicitudes, informando al interesado dentro del primer mes).',
    trampaTipica: 'El plazo base es 1 mes (máximo total 3 meses si hay prórroga justificada, no 2 meses directamente).',
    topicId: 'C29',
  },
  {
    norma: 'LOPDGDD 3/2018 (art. 7 y art. 72-74)',
    concepto: 'Edad del consentimiento digital y prescripción de infracciones',
    plazoOMayoria: 'Edad mínima consentimiento tratamiento datos en España: 14 años. Prescripción infracciones LOPDGDD: Muy graves 3 años, Graves 2 años, Leves 1 año.',
    trampaTipica: 'El RGPD permite a los Estados fijar entre 13 y 16 años (por defecto 16), pero España en el art. 7 LOPDGDD la fijó en 14 años.',
    topicId: 'E36',
  },

  // SEGURIDAD (ENS RD 311/2022)
  {
    norma: 'ENS RD 311/2022 (art. 31)',
    concepto: 'Auditoría de seguridad / Autoevaluación periódica',
    plazoOMayoria: 'Categoría MEDIA y ALTA: Auditoría ordinaria obligatoria al menos cada 2 años (Certificación de Conformidad). Categoría BÁSICA: Autoevaluación al menos cada 2 años (Declaración de Conformidad).',
    trampaTipica: 'Los sistemas de categoría BÁSICA NO necesitan auditoría externa obligatoria (les basta autoevaluación), pero las categorías MEDIA y ALTA SÍ requieren auditoría cada 2 años (y extraordinaria tras modificaciones sustanciales).',
    topicId: 'E35',
  },
  {
    norma: 'ENS RD 311/2022 (DT Única)',
    concepto: 'Plazo de adecuación de sistemas preexistentes al RD 311/2022',
    plazoOMayoria: '24 meses desde la entrada en vigor del RD 311/2022 (entrada en vigor 5 de mayo de 2022 -> plazo pleno cumplido el 5 de mayo de 2024). Sistemas nuevos: desde su concepción.',
    trampaTipica: 'Actualmente todos los sistemas preexistentes ya deben estar plenamente adecuados al RD 311/2022 (que derogó al antiguo RD 3/2010).',
    topicId: 'E35',
  },

  // TRANSPARENCIA (LEY 1/2014 ANDALUCÍA VS LEY 19/2013)
  {
    norma: 'Ley 1/2014 Transparencia Andalucía (art. 32)',
    concepto: 'Plazo de resolución de solicitudes de acceso a la información pública en Andalucía',
    plazoOMayoria: '20 días hábiles desde la recepción de la solicitud en el órgano competente (prorrogable por otros 20 días hábiles por volumen o complejidad). Silencio administrativo: NEGATIVO en Andalucía (art. 32.4 Ley 1/2014).',
    trampaTipica: 'TRAMPA MORTAL: La Ley estatal 19/2013 fija 1 mes (+1 mes), pero la Ley 1/2014 de Transparencia Pública de Andalucía fija 20 DÍAS HÁBILES (+20 días hábiles). Ambas coinciden en silencio negativo.',
    topicId: 'C30',
  },
  {
    norma: 'Ley 1/2014 Andalucía / Ley 19/2013 (art. 24)',
    concepto: 'Reclamación potestativa ante el Consejo de Transparencia y Protección de Datos de Andalucía',
    plazoOMayoria: '1 mes desde la notificación de la resolución expresa (o desde el día siguiente a producirse el silencio). Plazo máximo para resolver por el Consejo: 3 meses (silencio negativo).',
    trampaTipica: 'Es potestativa y sustitutiva de los recursos administrativos ordinarios (alzada/reposición) antes de acudir al contencioso-administrativo.',
    topicId: 'C30',
  },

  // PREVENCIÓN DE RIESGOS LABORALES (LEY 31/1995)
  {
    norma: 'LPRL 31/1995 (art. 35 y 38)',
    concepto: 'Delegados de Prevención y Comité de Seguridad y Salud',
    plazoOMayoria: 'Comité de Seguridad y Salud obligatorio en empresas o centros con ≥ 50 trabajadores (paritario). Delegados de Prevención: hasta 30 trab.= delegado de personal; 31-49=1; 50-100=2; 101-500=3; 501-1000=4; 1001-2000=5; 2001-3000=6; 3001-4000=7; >4000=8.',
    trampaTipica: 'En centros de 50 a 100 trabajadores hay 2 Delegados de Prevención y ya es obligatorio constituir Comité de Seguridad y Salud (paritario entre Delegados de Prevención y representantes de la empresa).',
    topicId: 'C33',
  },
  {
    norma: 'LPRL 31/1995 (art. 21.3)',
    concepto: 'Paralización de actividad por riesgo grave e inminente',
    plazoOMayoria: 'Acuerdo mayoritario de los representantes de los trabajadores (o por mayoría de los Delegados de Prevención si no da tiempo). Comunicación inmediata a la empresa y a la Autoridad Laboral, que anula o ratifica en 24 horas.',
    trampaTipica: 'La Autoridad Laboral dispone exactamente de 24 horas para anular o ratificar la paralización acordada por los representantes.',
    topicId: 'C33',
  },

  // REGLAMENTO IA (UE) 2024/1689 E INTEROPERABILIDAD / ACCESIBILIDAD
  {
    norma: 'Reglamento IA (UE) 2024/1689 (art. 113)',
    concepto: 'Entrada en vigor y aplicación escalonada del AI Act',
    plazoOMayoria: 'Entrada en vigor: 1 agosto 2024. Prácticas prohibidas y alfabetización IA: 6 meses (2 feb 2025). Modelos GPAI y gobernanza: 12 meses (2 ago 2025). Aplicación general y Alto Riesgo Anexo III: 24 meses (2 ago 2026). Alto riesgo Anexo I: 36 meses (2 ago 2027).',
    trampaTipica: 'Las prohibiciones del Capítulo II (riesgo inaceptable) entraron en aplicación ya a los 6 meses (febrero 2025), mucho antes de la aplicación general de los 24 meses.',
    topicId: 'E34',
  },
  {
    norma: 'RD 1112/2018 (Accesibilidad Web)',
    concepto: 'Revisión periódica de la Declaración de Accesibilidad y quejas',
    plazoOMayoria: 'Revisión anual de la declaración de accesibilidad. Respuesta a solicitudes de información accesible/quejas: 20 días hábiles.',
    trampaTipica: 'Aplica tanto a sitios web como a aplicaciones móviles del sector público (nivel WCAG 2.1 AA / UNE-EN 301 549).',
    topicId: 'E29',
  },
];

export const ANDALUSIA_SYSTEMS_MAP: AndalusiaSystemEntry[] = [
  {
    acronimo: 'ADA',
    nombreCompleto: 'Agencia Digital de Andalucía',
    categoria: 'Gobernanza y Seguridad',
    descripcion: 'Agencia administrativa adscrita a la Consejería de la Presidencia, Interior, Diálogo Social y Simplificación Administrativa (Decreto 128/2021) que unifica el impulso digital, ciberseguridad, telecomunicaciones e infraestructuras TIC de la Junta de Andalucía.',
    topicIds: ['C08', 'E01', 'E11'],
  },
  {
    acronimo: 'CIAN / AndalucíaCERT',
    nombreCompleto: 'Centro de Seguridad TIC de la Junta de Andalucía',
    categoria: 'Gobernanza y Seguridad',
    descripcion: 'Centro de operaciones de seguridad (SOC) y CSIRT autonómico integrado en la ADA que monitoriza incidentes, gestiona alertas tempranas con el CCN-CERT (LUCIA) y coordina el cumplimiento del ENS en la Junta.',
    topicIds: ['E35', 'E37'],
  },
  {
    acronimo: 'INFOCOR',
    nombreCompleto: 'Sistema de Informes de Contratación Informática',
    categoria: 'Gobernanza y Seguridad',
    descripcion: 'Herramienta corporativa de la ADA para la solicitud, análisis y emisión del informe técnico preceptivo y vinculante previo a la contratación de bienes y servicios TIC en la Junta de Andalucía.',
    topicIds: ['E11', 'C17'],
  },
  {
    acronimo: 'MADEJA',
    nombreCompleto: 'Marco de Desarrollo de la Junta de Andalucía',
    categoria: 'Gobernanza y Seguridad',
    descripcion: 'Marco metodológico, arquitectónico y de estándares técnicos de referencia obligatorio para el diseño, construcción, seguridad, accesibilidad y despliegue de sistemas de información de la Junta de Andalucía.',
    topicIds: ['E12', 'E44', 'E45', 'E49'],
  },
  {
    acronimo: 'RCJA',
    nombreCompleto: 'Red Corporativa de la Junta de Andalucía',
    categoria: 'Infraestructura y Red',
    descripcion: 'Red multiservicio corporativa de voz, datos y videoconferencia que interconecta más de 2.800 sedes administrativas, centros sanitarios, educativos y judiciales de Andalucía con salida segura a Red SARA e Internet.',
    topicIds: ['E60', 'E61'],
  },
  {
    acronimo: 'NEREA',
    nombreCompleto: 'Infraestructura y Nube de Datos / Red Corporativa / CPD JA',
    categoria: 'Infraestructura y Red',
    descripcion: 'Plataforma de Centros de Proceso de Datos corporativos de la Junta de Andalucía y red de alta disponibilidad que aloja servicios críticos autonómicos bajo altos estándares de continuidad y seguridad.',
    topicIds: ['E58', 'E59', 'E60'],
  },
  {
    acronimo: 'Nube Corporativa JA',
    nombreCompleto: 'Nube Privada/Híbrida Corporativa de la Junta de Andalucía (OpenShift/IaaS-PaaS)',
    categoria: 'Infraestructura y Red',
    descripcion: 'Infraestructura PaaS/CaaS basada en contenedores Kubernetes/OpenShift e IaaS virtualizado gestionada por la ADA para el alojamiento homogéneo y escalable de aplicaciones corporativas.',
    topicIds: ['E56', 'E57'],
  },
  {
    acronimo: 'VeAja',
    nombreCompleto: 'Ventanilla Electrónica de la Administración de la Junta de Andalucía',
    categoria: 'Tramitación y Firma Electrónica',
    descripcion: 'Sistema corporativo para el diseño y publicación ágil de formularios electrónicos de presentación de solicitudes telemáticas conectados con @ries, Cl@ve y Trew@.',
    topicIds: ['C22', 'E28', 'E48'],
  },
  {
    acronimo: 'Trew@',
    nombreCompleto: 'Motor de Tramitación de Expedientes Electrónicos de la Junta de Andalucía',
    categoria: 'Tramitación y Firma Electrónica',
    descripcion: 'Plataforma transversal de gestión y modelado de flujos de tramitación administrativa (BPM/expediente electrónico) integrada con @ries, Port@firmas, Notific@ y @rchivA.',
    topicIds: ['E28', 'E48'],
  },
  {
    acronimo: 'PTw@',
    nombreCompleto: 'Plataforma de Tramitación Web / Portal del Tramitador (asociada a Trew@)',
    categoria: 'Tramitación y Firma Electrónica',
    descripcion: 'Interfaz web corporativa de tramitación para empleados públicos que permite gestionar bandejas de tareas, documentos y estados sobre expedientes orquestados por Trew@.',
    topicIds: ['E28', 'E48'],
  },
  {
    acronimo: '@ries',
    nombreCompleto: 'Registro Telemático y Registro Unificado de Entrada y Salida',
    categoria: 'Tramitación y Firma Electrónica',
    descripcion: 'Sistema corporativo de registro electrónico general de entrada y salida de documentos de la Junta de Andalucía, interconectado con SIR (Red SARA) mediante SICRES 3.0.',
    topicIds: ['C22', 'E48'],
  },
  {
    acronimo: '@rchivA',
    nombreCompleto: 'Archivo Electrónico Único de la Junta de Andalucía',
    categoria: 'Tramitación y Firma Electrónica',
    descripcion: 'Sistema corporativo de custodia, preservación a largo plazo y consulta de documentos y expedientes electrónicos definitivos conforme al ENI (NTIs de Documento y Expediente) y políticas de archivo.',
    topicIds: ['E48', 'C22'],
  },
  {
    acronimo: 'Port@firmas',
    nombreCompleto: 'Portafirmas Electrónico Corporativo de la Junta de Andalucía',
    categoria: 'Tramitación y Firma Electrónica',
    descripcion: 'Aplicación corporativa para el circuito de firma y visto bueno electrónico de documentos administrativos por cargos y empleados públicos mediante certificado o sello electrónico.',
    topicIds: ['E14', 'E48'],
  },
  {
    acronimo: '@firma',
    nombreCompleto: 'Suite @firma (Validación y Firma Electrónica — Autofirma / VALIDe / Integr@)',
    categoria: 'Tramitación y Firma Electrónica',
    descripcion: 'Plataforma multiservicio de identificación y firma electrónica (estándar AGE/JA) para generación y validación de firmas CAdES, XAdES, PAdES y comprobación OCSP/CRL de certificados cualificados.',
    topicIds: ['E14', 'E37', 'E48'],
  },
  {
    acronimo: 'Notific@',
    nombreCompleto: 'Sistema Corporativo de Notificaciones Electrónicas de la Junta de Andalucía',
    categoria: 'Tramitación y Firma Electrónica',
    descripcion: 'Plataforma de puesta a disposición y práctica de notificaciones administrativas telemáticas con acuse de recibo, generación de evidencias de rechazo a los 10 días naturales y sincronización con DEHú.',
    topicIds: ['C22', 'E48'],
  },
  {
    acronimo: 'Bandeja / Carpeta Ciudadana JA',
    nombreCompleto: 'Carpeta Ciudadana y Bandeja de Comunicaciones de la Junta de Andalucía',
    categoria: 'Tramitación y Firma Electrónica',
    descripcion: 'Punto único de acceso autenticado (Cl@ve/Certificado) donde ciudadanos y empresas consultan sus expedientes, notificaciones en Notific@, registros @ries, apoderamientos y certificados.',
    topicIds: ['C22', 'E28', 'E29'],
  },
  {
    acronimo: 'Consigna',
    nombreCompleto: 'Servicio de Consigna Electrónica de Archivos de la Junta de Andalucía',
    categoria: 'Infraestructura y Red',
    descripcion: 'Servicio corporativo de intercambio seguro y temporal de ficheros de gran tamaño entre empleados públicos o con externos evitando saturar el correo electrónico corporativo.',
    topicIds: ['E28', 'E60'],
  },
  {
    acronimo: 'PUEF',
    nombreCompleto: 'Punto Único de Entrada de Facturas de la Junta de Andalucía',
    categoria: 'Gestión Corporativa',
    descripcion: 'Pasarela autonómica de recepción de facturas electrónicas en formato Facturae (enlazada con FACe estatal) para su remisión e imputación contable en GIRO.',
    topicIds: ['C26', 'E28'],
  },
  {
    acronimo: 'GIRO',
    nombreCompleto: 'Sistema de Gestión Integral de Recursos Organizativos (Económico-Financiero)',
    categoria: 'Gestión Corporativa',
    descripcion: 'ERP económico-financiero, presupuestario y contable corporativo de la Junta de Andalucía (basado en SAP) que gestiona el presupuesto de gastos/ingresos, documentos contables A-D-O-P y tesorería.',
    topicIds: ['C26', 'E28'],
  },
  {
    acronimo: 'SIRhUS',
    nombreCompleto: 'Sistema de Información de Recursos Humanos de la Junta de Andalucía',
    categoria: 'Gestión Corporativa',
    descripcion: 'Sistema corporativo centralizado de gestión de personal, RPT, expedientes administrativos, situaciones administrativas, nóminas y provisión de puestos del personal de la Junta.',
    topicIds: ['C20', 'C21', 'E28'],
  },
  {
    acronimo: 'SCSP / PID JA',
    nombreCompleto: 'Sistema de Sustitución de Certificados en Soporte Papel / Plataforma de Intermediación JA',
    categoria: 'Tramitación y Firma Electrónica',
    descripcion: 'Nodo autonómico conectado a la PID estatal para consultar datos (identidad DGP, AEAT, TGSS, catastro, títulos) en cumplimiento del art. 28 LPACAP ("solo una vez").',
    topicIds: ['C22', 'E48'],
  },
  {
    acronimo: 'Compuls@',
    nombreCompleto: 'Aplicación Corporativa de Compulsa y Copias Auténticas Digitales',
    categoria: 'Tramitación y Firma Electrónica',
    descripcion: 'Herramienta para OAMR y unidades tramitadoras destinada a digitalizar documentos en papel generando copias electrónicas auténticas con CSV conforme a la NTI de Digitalización.',
    topicIds: ['E48', 'C22'],
  },
  {
    acronimo: 'Diraya',
    nombreCompleto: 'Sistema Integrado de Información y Gestión Clínica del Servicio Andaluz de Salud',
    categoria: 'Sistemas Sectoriales',
    descripcion: 'Historia de Salud Única Electrónica de Andalucía y conjunto de módulos asistenciales (CitaWeb, Receta XXI, Bacchus, Estación Clínica) del SAS.',
    topicIds: ['E28', 'E36'],
  },
  {
    acronimo: 'Séneca',
    nombreCompleto: 'Sistema de Gestión Integral de Centros Educativos de Andalucía',
    categoria: 'Sistemas Sectoriales',
    descripcion: 'Plataforma educativa integral de la Consejería de Desarrollo Educativo que gestiona alumnado, profesorado, evaluación, escolarización y comunicación con familias (iPasen).',
    topicIds: ['E28'],
  },
  {
    acronimo: 'Adriano',
    nombreCompleto: 'Sistema de Gestión Procesal de la Administración de Justicia en Andalucía',
    categoria: 'Sistemas Sectoriales',
    descripcion: 'Sistema de gestión de procedimientos y órganos judiciales en Andalucía integrado con LexNET para comunicaciones procesales seguras.',
    topicIds: ['E28'],
  },
  {
    acronimo: 'CoheSSiona',
    nombreCompleto: 'Historia Social Única Electrónica de Andalucía',
    categoria: 'Sistemas Sectoriales',
    descripcion: 'Plataforma corporativa de la Consejería de Inclusión Social que unifica la información y tramitación de los Servicios Sociales Comunitarios y Especializados en Andalucía.',
    topicIds: ['E28'],
  },
  {
    acronimo: 'RAP',
    nombreCompleto: 'Red Andaluza de Posicionamiento (IECA)',
    categoria: 'Sistemas Sectoriales',
    descripcion: 'Red permanente de estaciones de referencia GNSS gestionada por el Instituto de Estadística y Cartografía de Andalucía que provee correcciones RTK vía NTRIP con precisión centimétrica en ETRS89.',
    topicIds: ['E65'],
  },
  {
    acronimo: 'CDAU',
    nombreCompleto: 'Callejero Digital de Andalucía Unificado',
    categoria: 'Sistemas Sectoriales',
    descripcion: 'Base de datos espacial oficial y normalizada de vías y portales de todos los municipios andaluces utilizada como servicio maestro de geolocalización corporativo.',
    topicIds: ['E65', 'E48'],
  },
  {
    acronimo: 'Servicio RPA ADA',
    nombreCompleto: 'Servicio Corporativo de Automatización Robótica de Procesos (RPA) de la ADA',
    categoria: 'Datos, IA y Automatización',
    descripcion: 'Centro de competencia y plataforma corporativa de orquestación RPA para automatizar tareas administrativas repetitivas entre aplicaciones legadas y sistemas centrales como GIRO o Trew@.',
    topicIds: ['E50'],
  },
  {
    acronimo: 'Datos Abiertos JA',
    nombreCompleto: 'Portal de Datos Abiertos de la Junta de Andalucía',
    categoria: 'Datos, IA y Automatización',
    descripcion: 'Catálogo corporativo RISP de reutilización de información del sector público (DCAT-AP-ES / SPARQL) con conjuntos de datos abiertos en formatos reutilizables y APIs.',
    topicIds: ['C30', 'E05', 'E26'],
  },
  {
    acronimo: 'Plataforma del Dato JA',
    nombreCompleto: 'Plataforma Corporativa del Dato e IA de la Junta de Andalucía',
    categoria: 'Datos, IA y Automatización',
    descripcion: 'Ecosistema Lakehouse / Data Mesh corporativo para ingestión, calidad, catálogo/linaje, anonimización y analítica avanzada/IA al servicio de las políticas públicas andaluzas (EAIA 2030).',
    topicIds: ['E26', 'E27', 'E33', 'E34'],
  },
  {
    acronimo: 'SIF / DORA',
    nombreCompleto: 'Sistema de Información Financiera / Observatorio y Portal de Datos de Análisis',
    categoria: 'Gestión Corporativa',
    descripcion: 'Herramientas corporativas de seguimiento financiero, presupuestario y cuadros de mando analíticos empleados en la gestión económico-presupuestaria y de fondos europeos en la Junta.',
    topicIds: ['C26', 'E27'],
  },
];

export const TECH_COMPARISON_TABLES: TechComparisonTable[] = [
  {
    id: 'ens_rd_311_2022',
    title: 'ENS (RD 311/2022) — Categorías, Dimensiones y Evaluación',
    subtitle: '5 dimensiones de seguridad (C, I, D, A, T), regla del nivel más alto y requisitos de conformidad',
    headers: ['Categoría Sistema', 'Criterio de Impacto (mayor nivel de las 5 dimensiones)', 'Evaluación Obligatoria', 'Periodicidad', 'Distintivo / Publicación'],
    rows: [
      ['BÁSICA', 'Alguna dimensión en nivel BAJO (ninguna en Medio ni Alto)', 'Autoevaluación (art. 31)', 'Al menos cada 2 años', 'Declaración de Conformidad'],
      ['MEDIA', 'Alguna dimensión en nivel MEDIO (ninguna en Alto)', 'Auditoría de Seguridad externa/independiente', 'Al menos cada 2 años (+ extraordinaria si cambios)', 'Certificación de Conformidad'],
      ['ALTA', 'Alguna dimensión en nivel ALTO (C, I, D, A o T)', 'Auditoría de Seguridad rigurosa + medidas reforzadas', 'Al menos cada 2 años (+ extraordinaria si cambios)', 'Certificación de Conformidad'],
    ],
  },
  {
    id: 'eidas2_firmas',
    title: 'eIDAS / eIDAS2 y Formatos de Firma Electrónica ETSI',
    subtitle: 'Comparativa de formatos (CAdES, XAdES, PAdES, ASiC) y niveles longevos (-B a -LTA)',
    headers: ['Formato / Nivel', 'Tipo de Contenido / Uso Típico', 'Estándar ETSI / Normativa', 'Qué incorpora respecto al nivel anterior'],
    rows: [
      ['CAdES / XAdES / PAdES', 'CAdES: binarios/CMS · XAdES: XML/SAML/facturas · PAdES: PDF visuales', 'ETSI EN 319 122 / 132 / 142 · ASiC (EN 319 162)', 'Empaquetados: Enveloped, Enveloping o Detached'],
      ['Nivel -B (Basic)', 'Firma electrónica básica sin evidencias temporales externas', 'Baseline Profile -B', 'Firma criptográfica + certificado firmante (vulnerable a caducidad/revocación)'],
      ['Nivel -T (Timestamp)', 'Prueba de existencia de la firma antes de un instante concreto', 'Baseline Profile -T', 'Añade Sello de Tiempo cualificado (TSA) sobre la firma'],
      ['Nivel -LT (Long Term)', 'Validación offline autocontenida tras caducar el certificado', 'Baseline Profile -LT', 'Añade cadena completa de certificados y evidencias OCSP/CRL vigentes'],
      ['Nivel -LTA (Archive)', 'Archivo electrónico definitivo (@rchivA) a muy largo plazo (>10-30 años)', 'Baseline Profile -LTA', 'Añade Sellos de Tiempo de Archivo renovables que protegen firma + evidencias'],
    ],
  },
  {
    id: 'osi_puertos',
    title: 'Modelo OSI / TCP-IP y Puertos TCP/UDP Imprescindibles',
    subtitle: 'Mapa rápido de capas, PDUs, protocolos de red y puertos estándar para exámenes y supuestos',
    headers: ['Capa OSI', 'PDU', 'Protocolos / Dispositivos Clave', 'Puertos TCP/UDP Críticos'],
    rows: [
      ['7. Aplicación', 'Datos', 'HTTP/HTTPS, DNS, SMTP, IMAP, LDAP/LDAPS, SSH, SNMP, MQTT, CoAP', '22(SSH), 25(SMTP), 53(DNS), 80(HTTP), 161/162(SNMP), 389(LDAP), 443(HTTPS), 636(LDAPS), 1883/8883(MQTT)'],
      ['6. Presentación / 5. Sesión', 'Datos', 'TLS/SSL (cifrado, serialización ASN.1/JSON/UTF-8), NetBIOS, RPC', 'TLS 1.3 (RFC 8446), 445(SMB), 3389(RDP)'],
      ['4. Transporte', 'Segmento / Datagrama', 'TCP (fiable, control flujo/congestión), UDP (ligero), QUIC (UDP 443)', 'TCP: 179(BGP), 1433(MSSQL), 1521(Oracle), 3306(MySQL), 5432(PostgreSQL) · UDP: 67/68(DHCP), 123(NTP), 500/4500(IKE/IPsec), 514(Syslog)'],
      ['3. Red', 'Paquete', 'IPv4, IPv6, ICMP, IPsec (AH/ESP), OSPF (IP 89), BGP (TCP 179) · Routers', 'Sin puertos L4 (IP protocol numbers: ICMP=1, TCP=6, UDP=17, GRE=47, ESP=50, OSPF=89)'],
      ['2. Enlace / 1. Física', 'Trama / Bit', 'Ethernet 802.3, VLAN 802.1Q, STP/RSTP, ARP, 802.1X, Wi-Fi 802.11 · Switches/AP', 'Direcciones MAC (48 bits), VID 802.1Q (12 bits: 1-4094)'],
    ],
  },
  {
    id: 'wifi_poe',
    title: 'Estándares Inalámbricos IEEE 802.11 (Wi-Fi) y PoE IEEE 802.3',
    subtitle: 'Evolución Wi-Fi 5/6/6E/7 y potencias entregadas por switches PoE corporativos',
    headers: ['Estándar / Nombre', 'Bandas / Alimentación', 'Tecnologías / Potencia PSE', 'Uso / Dato Clave de Examen'],
    rows: [
      ['Wi-Fi 5 (802.11ac)', '5 GHz únicamente', 'MU-MIMO Downlink, canales hasta 160 MHz, 256-QAM', 'Hasta ~3,5-6,9 Gbps teóricos'],
      ['Wi-Fi 6 / 6E (802.11ax)', '2,4 y 5 GHz (6E añade 6 GHz)', 'OFDMA bidireccional, MU-MIMO UL/DL, BSS Coloring, 1024-QAM, TWT', 'Clave en alta densidad y eficiencia IoT; WPA3 obligatorio en 6 GHz'],
      ['Wi-Fi 7 (802.11be)', '2,4, 5 y 6 GHz', 'Multi-Link Operation (MLO), canales 320 MHz, 4096-QAM', 'Hasta ~46 Gbps teóricos, latencia ultrabaja'],
      ['PoE (802.3af) / PoE+ (802.3at)', 'Pares Ethernet Cat5e/6', 'af (Tipo 1): 15,4 W PSE (12,95 W PD) · at (Tipo 2): 30 W PSE (25,5 W PD)', 'Teléfonos IP, cámaras fijas y APs básicos'],
      ['PoE++ (802.3bt Tipo 3 / Tipo 4)', '4 pares simultáneos Cat6/6A', 'Tipo 3: 60 W PSE (51 W PD) · Tipo 4: 90 W PSE (71,3 W PD)', 'APs Wi-Fi 6/7 alta densidad, cámaras PTZ térmicas, terminales'],
    ],
  },
  {
    id: 'raid_levels',
    title: 'Niveles RAID — Capacidad, Tolerancia y Penalización de Escritura',
    subtitle: 'Cálculo exacto para N discos idénticos de tamaño C',
    headers: ['Nivel RAID', 'Mín. Discos', 'Capacidad Útil', 'Tolerancia a Fallos', 'Write Penalty', 'Caso de Uso Típico'],
    rows: [
      ['RAID 0 (Striping)', '2', 'N × C (100%)', '0 discos (si cae 1, se pierde todo)', '1', 'Archivos temporales / scratch sin criticidad'],
      ['RAID 1 (Mirroring)', '2', 'C (50% con 2 discos)', '1 disco (en espejo de 2)', '2', 'Sistemas operativos y arranque'],
      ['RAID 5 (Paridad distr.)', '3', '(N − 1) × C', '1 disco cualquiera', '4', 'Lectura intensiva / ficheros (riesgo en discos grandes por URE)'],
      ['RAID 6 (Doble paridad)', '4', '(N − 2) × C', '2 discos cualesquiera simultáneos', '6', 'Cabinas de respaldo y grandes volúmenes HDD/SSD'],
      ['RAID 10 (1+0)', '4 (par)', '(N / 2) × C (50%)', '1 disco por cada par espejo', '2', 'BBDD OLTP de alto rendimiento en escritura aleatoria'],
    ],
  },
  {
    id: 'wcag_accessibility',
    title: 'Accesibilidad Web WCAG 2.1 / 2.2 y RD 1112/2018',
    subtitle: 'Principios POUR, niveles de conformidad y novedades de WCAG 2.2',
    headers: ['Principio / Versión', 'Foco Principal', 'Ejemplos de Criterios Clave (Nivel A / AA)', 'Dato Normativo RD 1112/2018'],
    rows: [
      ['1. Perceptible', 'Presentación percibible por todos los sentidos', '1.1.1 Alt texto · 1.4.3 Contraste texto normal ≥ 4,5:1 (grande ≥ 3:1) · 1.4.10 Reflow 320px', 'Obligatorio Nivel AA (UNE-EN 301 549)'],
      ['2. Operable', 'Interfaz manejable por teclado y distintos dispositivos', '2.1.1 Teclado · 2.4.7 Foco visible · 2.5.8 Tamaño objetivo ≥ 24×24 CSS px (WCAG 2.2)', 'Sin trampas de teclado ni contenido que cause convulsiones'],
      ['3. Comprensible', 'Contenido legible y operación predecible', '3.1.1 Idioma (`lang`) · 3.3.7 Entrada redundante (2.2) · 3.3.8 Autenticación accesible (2.2)', 'Permitir gestores de contraseñas / copiar-pegar en login'],
      ['4. Robusto', 'Compatibilidad con agentes de usuario y tecnologías de asistencia', '4.1.2 Nombre, función y valor (ARIA) · 4.1.3 Mensajes de estado (WCAG 2.2 elimina 4.1.1 Parsing)', 'Revisión anual obligatoria de la Declaración de Accesibilidad'],
    ],
  },
  {
    id: 'ai_act_risk_levels',
    title: 'Reglamento Europeo de IA (UE) 2024/1689 — Niveles de Riesgo',
    subtitle: 'Clasificación basada en riesgo y obligaciones para Administraciones Públicas',
    headers: ['Nivel de Riesgo', 'Ejemplos Representativos', 'Régimen Jurídico / Obligaciones Clave', 'Aplicación Temporal'],
    rows: [
      ['Riesgo Inaceptable (Prohibido - Art. 5)', 'Puntuación social, manipulación subliminal, reconocimiento emociones en trabajo/educación, scraping facial masivo', 'Prohibición total de comercialización y puesta en servicio (multas hasta 35M € o 7% volumen negocio)', 'Desde 2 de febrero de 2025 (6 meses)'],
      ['Alto Riesgo (Anexo I y Anexo III)', 'Selección/evaluación de empleo (SAE), acceso a servicios públicos esenciales, biometría permitida, justicia, educación, infraestructuras críticas', 'Gestión riesgos, calidad datos, logging, supervisión humana, marcado CE + FRIA obligatoria (art. 27) en sector público + Registro UE', '2 agosto 2026 (Anexo III) / 2 agosto 2027 (Anexo I)'],
      ['Riesgo Limitado (Transparencia - Art. 50)', 'Chatbots de atención ciudadana, generación sintética / deepfakes', 'Informar claramente al usuario que interactúa con una IA y marcar contenido sintético (legible por máquina)', '2 agosto 2026'],
      ['Modelos GPAI (Cap. V)', 'Modelos fundacionales/LLM de propósito general (>10²⁵ FLOPs = riesgo sistémico)', 'Documentación técnica, cumplimiento derechos autor, resumen datos entrenamiento (+ evaluación adversarial si sistémico)', '2 agosto 2025'],
      ['Riesgo Mínimo / Nulo', 'Filtros de spam, videojuegos, clasificadores documentales internos sin impacto en derechos', 'Uso libre sin obligaciones adicionales (códigos de conducta voluntarios)', 'Ya permitido'],
    ],
  },
  {
    id: 'open_source_licenses',
    title: 'Licencias de Software Libre y Reutilización en AAPP (ENI / EUPL)',
    subtitle: 'Comparativa entre licencias permisivas, copyleft débil, copyleft fuerte y EUPL',
    headers: ['Licencia', 'Tipo / Copyleft', 'Permite Obra Derivada Cerrada/Propietaria', 'Particularidad Clave AAPP'],
    rows: [
      ['MIT / BSD (2-3 cláusulas)', 'Permisiva', 'Sí (manteniendo aviso de copyright y exención de garantía)', 'Máxima simplicidad; no obliga a liberar mejoras'],
      ['Apache License 2.0', 'Permisiva con cláusula de patentes', 'Sí', 'Concesión expresa de licencia de patentes y protección frente a litigios de patentes'],
      ['LGPL v2.1 / v3', 'Copyleft débil (bibliotecas)', 'Sí, si se enlaza dinámicamente permitiendo al usuario sustituir la librería LGPL', 'Habitual en librerías y runtimes del sistema'],
      ['GNU GPL v2 / v3', 'Copyleft fuerte', 'No (toda obra derivada o enlazada estáticamente debe redistribuirse bajo GPL)', 'GPLv3 añade protección contra tivoización y patentes; AGPLv3 cierra el vacío SaaS/red'],
      ['EUPL v1.2 (Unión Europea)', 'Copyleft recíproca (incluye SaaS/red)', 'No (salvo compatibilidad expresa del Apéndice)', 'Oficial en lenguas UE; diseñada para AAPP (art. 16 ENI); compatible con GPLv2/v3, AGPLv3, EPL, MPL'],
    ],
  },
];
