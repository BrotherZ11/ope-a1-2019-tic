import type { SyllabusTopic } from '../../types/ope';

export const SPECIFIC_TOPICS_1_20: SyllabusTopic[] = [
  {
    id: 'E01',
    code: 1,
    part: 'especifico',
    block: 'B1 · Gobernanza TIC y Transformación Digital JA',
    officialTitle:
      'La información en las organizaciones. Organizaciones basadas en la información. Junta de Andalucía como caso específico.',
    examWeight: 'MEDIA',
    estimatedStudyMinutes: 150,
    executiveSummary:
      'La información constituye el activo estratégico diferencial de las organizaciones contemporáneas, evolucionando desde un mero subproducto administrativo hacia el núcleo de la toma de decisiones basadas en evidencias (data-driven). Peter Drucker anticipó la transición hacia la "organización basada en la información", caracterizada por estructuras más planas, trabajadores del conocimiento y flujos horizontales mediados por TIC. En el sector público, y específicamente en la Junta de Andalucía, este paradigma exige superar los silos departamentales mediante la interoperabilidad, el gobierno único del dato (principio "once-only"), la creación de la Agencia Digital de Andalucía (ADA) y la consolidación de plataformas transversales que convierten el dato administrativo en conocimiento para políticas públicas y servicios proactivos.',
    normativeAndStandards: [
      'Ley 39/2015, de 1 de octubre, del Procedimiento Administrativo Común de las Administraciones Públicas (LPACAP)',
      'Ley 40/2015, de 1 de octubre, de Régimen Jurídico del Sector Público (LRJSP, arts. 155-158 interoperabilidad y datos)',
      'Reglamento (UE) 2018/1724 (Single Digital Gateway) — Principio "Once-Only" (una sola vez)',
      'Decreto 622/2019, de 27 de diciembre, de administración electrónica, simplificación de procedimientos y racionalización organizativa de la Junta de Andalucía',
      'Decreto 128/2021, de 30 de marzo, por el que se aprueban los Estatutos de la Agencia Digital de Andalucía (ADA)',
      'DAMA-DMBOK v2 (Data Management Body of Knowledge) e ISO/IEC 38505 (Gobernanza de datos)',
      'Modelo DIKW (Dato - Información - Conocimiento - Sabiduría) de Ackoff y teoría de la organización de Peter Drucker / Mintzberg',
    ],
    sections: [
      {
        title: '1. La información como recurso estratégico y la cadena DIKW',
        content:
          'En la teoría de sistemas de información, el dato es una representación simbólica bruta sin contexto; la información surge al dotar al dato de contexto, relevancia y propósito; el conocimiento integra experiencia, reglas e interpretación para habilitar la acción; y la sabiduría (o inteligencia organizacional) permite la decisión óptima ante escenarios complejos. Para que la información genere valor debe cumplir atributos críticos: exactitud, completitud, oportunidad (timeliness), consistencia, accesibilidad, trazabilidad y seguridad (integridad, confidencialidad, disponibilidad, autenticidad y trazabilidad según el ENS).',
        keyPoints: [
          'Coste de la no-calidad del dato: duplicidades, decisiones erróneas y fricción ciudadana.',
          'Diferencia entre información estructurada (SGBD relacionales), semiestructurada (JSON, XML) y no estructurada (documentos, multimedia, ~80% en AAPP).',
          'Ciclo de vida de la información: captura, validación, almacenamiento, procesamiento, compartición, archivo y expurgo/eliminación.',
        ],
        table: {
          headers: ['Nivel DIKW', 'Naturaleza', 'Ejemplo en Administración Pública', 'Tecnología soporte habitual'],
          rows: [
            ['Dato', 'Hecho bruto sin contexto', '12345678Z; 2026-05-10; 41091', 'Sensores, formularios web, tablas transaccionales'],
            ['Información', 'Dato contextualizado y estructurado', 'Solicitud de beca registrada el 10/05/2026 en Sevilla', 'SGBD corporativos, registros electrónicos, ERP'],
            ['Conocimiento', 'Patrones, reglas y correlación aplicable', 'El 68% de solicitudes incompletas provienen de un campo ambiguo', 'BI, OLAP, Minería de procesos, analítica predictiva'],
            ['Sabiduría / Decisión', 'Juicio estratégico orientado a impacto', 'Rediseñar el formulario y automatizar la comprobación vía PID', 'Cuadros de mando directivos, IA prescriptiva, Gobierno del Dato'],
          ],
        },
      },
      {
        title: '2. Organizaciones basadas en la información (OBI)',
        content:
          'Acuñado por Peter Drucker (Harvard Business Review, 1988, "The Coming of the New Organization"), el modelo de organización basada en la información sustituye la jerarquía piramidal clásica de mando y control (basada en niveles intermedios transmisores de órdenes) por estructuras planas de especialistas autónomos sincronizados mediante sistemas de información compartidos. Mintzberg complementa esta visión al destacar el paso de la burocracia maquinal hacia la adhocracia y la burocracia profesional apoyada en la tecnoestructura digital.',
        keyPoints: [
          'Reducción drástica de mandos intermedios que solo agregaban o filtraban información.',
          'Responsabilidad informacional: cada unidad se pregunta qué información necesita para su trabajo y qué información debe proveer al resto.',
          'Sistemas de Información según nivel organizativo (pirámide de Anthony): TPS (operativo), MIS/DSS (táctico/gerencial) y EIS/BI (estratégico).',
        ],
      },
      {
        title: '3. Evolución hacia organizaciones Data-Driven y gestión del conocimiento',
        content:
          'La madurez informacional exige pasar de silos funcionales (donde cada consejería u órgano mantiene sus propios ficheros aislados) a una arquitectura centrada en el dato compartido y el conocimiento organizativo. Nonaka y Takeuchi describen la espiral del conocimiento (modelo SECI: Socialización, Externalización, Combinación e Internalización) entre conocimiento tácito y explícito. En el plano tecnológico, esto se traduce en plataformas de datos maestros (MDM), repositorios documentales únicos, ontologías comunes y modelos de interoperabilidad semántica.',
        keyPoints: [
          'Modelo SECI de Nonaka y Takeuchi: transformación continua entre conocimiento tácito y explícito.',
          'Arquitectura orientada a eventos y APIs para eliminar latencias en la propagación de cambios entre unidades.',
          'Principio "Single Source of Truth" (SSOT): dato maestro único autoritativo frente a copias locales desactualizadas.',
        ],
      },
      {
        title: '4. La Junta de Andalucía como caso específico',
        content:
          'La Administración de la Junta de Andalucía gestiona uno de los mayores volúmenes de información pública de España (más de 8,5 millones de habitantes, macroáreas como Salud/SAS, Educación, Hacienda/GIRO, Empleo, Justicia y Agricultura). Históricamente sufrió una fuerte dispersión de sistemas informáticos por consejerías. Para transformarse en una verdadera organización basada en la información y orientada al dato, la Junta aprobó el Decreto 622/2019 (simplificación y administración electrónica), creó la Agencia Digital de Andalucía (ADA, Decreto 128/2021) centralizando las competencias TIC y puso en marcha la Estrategia de Transformación Digital y el impulso del Gobierno del Dato.',
        keyPoints: [
          'Centralización transversal en la ADA frente a antiguos servicios informáticos aislados por consejería.',
          'Ecosistema de datos compartidos: Plataforma de Intermediación de Datos (PID/SCSP), Base de Datos de Terceros (GIRO), Catálogo de Procedimientos y Servicios (CPS) y Registro Electrónico Único (@ries).',
          'Uso intensivo de analítica avanzada y Business Intelligence en ámbitos críticos como el SAS (Diraya / Base Poblacional de Salud) o la gestión tributaria (SUR) y presupuestaria (GIRO/Júpiter).',
        ],
      },
    ],
    andalusiaSpecifics:
      'La Junta de Andalucía ha institucionalizado el modelo de organización basada en la información mediante el Decreto 622/2019 (que exige el registro de flujos de datos y la no aportación de documentos ya en poder de la Administración), la creación de la Agencia Digital de Andalucía (ADA, Decreto 128/2021) y la consolidación de grandes sistemas corporativos transversales: GIRO (gestión económica-financiera), @ries (registro único de entrada/salida), Trew@ (tramitación), @rchivA (archivo digital único), Diraya (historia clínica única del SAS), Séneca (gestión educativa) y el Portal de Datos Abiertos de la Junta de Andalucía.',
    examTrapsAndHighYield: [
      'OJO examen: Peter Drucker es el autor clásico del concepto "Organización Basada en la Información" (1988), mientras que Nonaka y Takeuchi formulan el modelo SECI (tácito/explícito) y Ackoff/Cleveland se asocian a la jerarquía DIKW.',
      'No confundir dato maestro (Single Source of Truth, p. ej. datos de terceros en GIRO o identidad en SCSP) con copias analíticas (Data Warehouse / Data Lake).',
      'En la Junta de Andalucía, el principio "once-only" (no exigir documentos que obran en poder de la AAPP) se articula jurídicamente en el art. 28 de la Ley 39/2015 y el Decreto 622/2019 mediante nodos de interoperabilidad.',
      'Diferenciar TPS (Transaction Processing Systems, nivel operativo), MIS (Management Information Systems, informes tácticos), DSS (Decision Support Systems, análisis semiestructurado) y EIS (Executive Information Systems, nivel estratégico).',
    ],
    flashcards: [
      {
        front: '¿Qué caracteriza a una Organización Basada en la Información según Peter Drucker?',
        back: 'Estructura organizativa plana, reducción de niveles intermedios de mando, protagonismo de especialistas del conocimiento y coordinación basada en flujos de información compartidos y responsabilidad informacional.',
      },
      {
        front: '¿Cuáles son los 4 cuadrantes del modelo SECI de Nonaka y Takeuchi?',
        back: 'Socialización (tácito→tácito), Externalización (tácito→explícito), Combinación (explícito→explícito) e Internalización (explícito→tácito).',
      },
      {
        front: '¿Qué diferencias hay entre TPS, MIS, DSS y EIS en la pirámide de sistemas de información?',
        back: 'TPS soporta transacciones operativas diarias; MIS genera informes periódicos tácticos; DSS ayuda a decisiones semiestructuradas/simulaciones; EIS ofrece cuadros de mando estratégicos a la alta dirección.',
      },
      {
        front: '¿Qué normas y órganos estructuran la información corporativa en la Junta de Andalucía?',
        back: 'Decreto 622/2019 (administración electrónica y simplificación), Decreto 128/2021 (Agencia Digital de Andalucía - ADA) y el Decreto-ley 3/2024 de simplificación y racionalización administrativa.',
      },
    ],
    essayOutline: {
      introduction:
        'Contextualizar el tránsito de la Administración burocrática documental hacia la organización inteligente basada en el dato y la información, citando el marco de Drucker, la pirámide DIKW y la relevancia estratégica en una macroorganización pública como la Junta de Andalucía (10-12 líneas).',
      epigraphs: [
        {
          epigraph: '1. La información en las organizaciones: concepto, cadena DIKW y taxonomía de sistemas',
          suggestedMinutes: 20,
          maxPoints: 7,
          mustInclude: [
            'Distinción Dato-Información-Conocimiento-Sabiduría (DIKW) y atributos de calidad del dato.',
            'Clasificación de información (estructurada, semiestructurada, no estructurada) y ciclo de vida.',
            'Pirámide de sistemas de información (TPS, MIS, DSS, EIS/BI).',
          ],
        },
        {
          epigraph: '2. Organizaciones basadas en la información: modelos teóricos y gestión del conocimiento',
          suggestedMinutes: 25,
          maxPoints: 8,
          mustInclude: [
            'Modelo de Peter Drucker (1988): aplanamiento jerárquico, trabajadores del conocimiento y responsabilidad informacional.',
            'Aportación de Mintzberg y modelo SECI de Nonaka y Takeuchi.',
            'Evolución hacia organizaciones Data-Driven: gobierno del dato (DAMA), SSOT y ruptura de silos.',
          ],
        },
        {
          epigraph: '3. La información en las Administraciones Públicas: interoperabilidad y reutilización',
          suggestedMinutes: 20,
          maxPoints: 7,
          mustInclude: [
            'Art. 28 LPACAP (derecho a no aportar documentos) y arts. 155-158 LRJSP.',
            'Principio "Once-Only" del Reglamento Single Digital Gateway y Esquema Nacional de Interoperabilidad (ENI).',
            'Transparencia activa y apertura de datos (RISP) como retorno de valor público.',
          ],
        },
        {
          epigraph: '4. La Junta de Andalucía como caso específico: arquitectura corporativa y ADA',
          suggestedMinutes: 25,
          maxPoints: 8,
          mustInclude: [
            'Problemática histórica de silos sectoriales y respuesta organizativa: ADA (Decreto 128/2021) y Decreto 622/2019.',
            'Grandes sistemas de información corporativos y sectoriales: GIRO, @ries, Trew@, @rchivA, Diraya, Séneca, SUR.',
            'Estrategia hacia el Gobierno del Dato, PID/interoperabilidad y analítica para políticas públicas.',
          ],
        },
      ],
      andalusiaHook:
        'Destacar cómo la creación de la Agencia Digital de Andalucía (ADA) materializó el paso de múltiples unidades TIC fragmentadas por consejerías a un modelo único de organización basada en la información, apalancado en sistemas transversales como GIRO, @ries y Diraya.',
      conclusion:
        'Síntesis prospectiva subrayando que la tecnología sin gobernanza informacional reproduce silos digitales; el reto del Cuerpo A1.2019 es consolidar la calidad, trazabilidad y compartición del dato público en Andalucía bajo ética, seguridad (ENS) y privacidad (RGPD).',
      oralDeliveryTips: [
        'Citar con precisión a Peter Drucker (1988) y Nonaka & Takeuchi (SECI) en los primeros 15 minutos para demostrar solvencia doctrinal.',
        'Dibujar mentalmente (o en esquema limpio) la pirámide TPS-MIS-DSS-EIS enlazándola con ejemplos reales de la Junta de Andalucía.',
        'Dedicar al menos un 25-30% del texto y del tiempo al caso específico de la Junta de Andalucía, ya que es el foco diferenciador del enunciado.',
      ],
    },
  },
  {
    id: 'E02',
    code: 2,
    part: 'especifico',
    block: 'B1 · Gobernanza TIC y Transformación Digital JA',
    officialTitle:
      'Modelos de gobernanza TIC. Organización e instrumentos operativos TIC en JA (Consejería competente, Agencia Digital de Andalucía ADA Decreto 128/2021). Planes y estrategias de transformación digital Andalucía, España Digital y Década Digital Europa 2030.',
    examWeight: 'MUY ALTA',
    estimatedStudyMinutes: 210,
    executiveSummary:
      'La gobernanza TIC (IT Governance) alinea la estrategia tecnológica con los objetivos institucionales, asegurando entrega de valor, gestión de riesgos y optimización de recursos bajo la norma ISO/IEC 38500 (Evaluar, Dirigir y Monitorizar) y marcos como COBIT 2019. En la Junta de Andalucía, el modelo evolucionó desde un esquema descentralizado hacia un modelo federado-centralizado liderado por la Consejería de la Presidencia, Interior, Diálogo Social y Simplificación Administrativa y ejecutado por la Agencia Digital de Andalucía (ADA), creada mediante el Decreto 128/2021. Este ecosistema se alinea estratégicamente con la Década Digital de Europa 2030 (brújula digital 4 puntos cardinales), la agenda España Digital 2026 y las estrategias andaluzas de Transformación Digital, Ciberseguridad, Inteligencia Artificial y Capacitación Digital.',
    normativeAndStandards: [
      'ISO/IEC 38500: Gobernanza corporativa de las TI (Modelo EDM: Evaluar, Dirigir, Monitorizar y 6 principios)',
      'COBIT 2019 (ISACA): Sistema de gobierno y gestión de I&T empresarial',
      'Decreto 128/2021, de 30 de marzo, por el que se aprueban los Estatutos de la Agencia Digital de Andalucía (ADA)',
      'Decreto 152/2022 (y posteriores decretos de estructura orgánica de la Consejería de la Presidencia, Interior, Diálogo Social y Simplificación Administrativa)',
      'Decreto-ley 3/2024, de 6 de febrero, de simplificación y racionalización administrativa en Andalucía',
      'Decisión (UE) 2022/2481 por la que se establece el Programa Estratégico de la Década Digital para 2030',
      'Agenda España Digital 2026 y Plan de Digitalización de las Administraciones Públicas 2021-2025',
    ],
    sections: [
      {
        title: '1. Modelos de Gobernanza TIC: ISO/IEC 38500, COBIT y tipologías organizativas',
        content:
          'La gobernanza TIC no equivale a la gestión TIC: gobernar significa establecer la dirección, prioridades y control (qué decisiones tomar y quién es responsable de rendir cuentas), mientras que gestionar implica planificar, construir, ejecutar y monitorizar las actividades operativas para cumplir esa dirección. La norma ISO/IEC 38500 define tres tareas de gobierno (Evaluar, Dirigir, Monitorizar - EDM) y seis principios (Responsabilidad, Estrategia, Adquisición, Desempeño, Conformidad y Comportamiento humano). Weill y Ross clasifican los arquetipos de decisión TIC en monarquía empresarial, monarquía de TI, feudalismo, federalismo, duopolio y anarquía.',
        keyPoints: [
          'Centralizado vs. Descentralizado vs. Federado: las grandes AAPP tienden al modelo federado o centralizado para infraestructuras comunes y redes, manteniendo cercanía funcional al negocio.',
          'COBIT 2019 separa claramente los 5 objetivos de gobierno (EDM) de los 35 objetivos de gestión (APO, BAI, DSS, MEA).',
          'Los 5 dominios de decisión según Weill & Ross: principios TI, arquitectura TI, infraestructura TI, necesidades de aplicaciones de negocio e inversión/priorización TI.',
        ],
        table: {
          headers: ['Modelo organizativo TIC', 'Ventajas principales', 'Riesgos principales', 'Aplicación típica'],
          rows: [
            ['Centralizado', 'Economías de escala, estandarización, seguridad homogénea', 'Cuellos de botella, menor agilidad ante necesidades sectoriales', 'Redes corporativas, puesto de trabajo, CPD/Cloud, ciberseguridad'],
            ['Descentralizado (Feudal)', 'Máxima adaptación y velocidad local por área', 'Silos de datos, duplicidad de contratos y aplicaciones, inseguridad', 'Modelo histórico previo a la ADA en varias consejerías'],
            ['Federado (Híbrido)', 'Equilibrio entre servicios comunes corporativos y agilidad funcional', 'Requiere gobernanza clara y comités de coordinación maduros', 'Administración General del Estado (SGAD + unidades) y modelo ADA con unidades de negocio'],
          ],
        },
      },
      {
        title: '2. Organización e instrumentos operativos TIC en la Junta de Andalucía (ADA)',
        content:
          'La Agencia Digital de Andalucía (ADA) es una agencia administrativa (adscrita actualmente a la Consejería competente en materia de simplificación administrativa y estrategia digital: Consejería de la Presidencia, Interior, Diálogo Social y Simplificación Administrativa) aprobada por el Decreto 128/2021, de 30 de marzo, tras su creación mediante la Ley 3/2020 del Presupuesto. Concentra el diseño, ejecución y dirección de las políticas digitales, infraestructuras, ciberseguridad, administración electrónica, datos e impulso del sector TIC en Andalucía, integrando efectivos TIC de consejerías y apoyándose en sociedades instrumentales como SANDETEL (Sociedad Andaluza para el Desarrollo de las Telecomunicaciones).',
        keyPoints: [
          'Órganos de gobierno de la ADA: Presidencia (titular de la Consejería de adscripción), Consejo Rector (representación de consejerías clave) y Dirección-Gerencia (órgano ejecutivo).',
          'Instrumentos operativos en Andalucía: SANDETEL (medio propio instrumental en telecomunicaciones, RCJA, soporte y proyectos), SADI/INFOCOR (contratación TIC) y el Centro de Ciberseguridad de Andalucía (CIAC).',
          'Comisión Interdepartamental de Digitalización / órganos de coordinación para alinear las demandas de todas las consejerías con la cartera de proyectos de la ADA.',
        ],
      },
      {
        title: '3. Década Digital de Europa 2030 y España Digital',
        content:
          'La Decisión (UE) 2022/2481 fija la Brújula Digital 2030 en torno a cuatro puntos cardinales con objetivos cuantificables al 2030: (1) Población con competencias digitales (≥80% con competencias básicas y 20 millones de especialistas TIC en la UE), (2) Infraestructuras digitales seguras y sostenibles (conectividad Gigabit para todos y 5G en zonas pobladas, semiconductores, nodos Edge y computación cuántica), (3) Transformación digital de empresas (75% adopción de cloud/IA/big data, 90% pymes con nivel básico de intensidad digital, duplicar unicornios) y (4) Digitalización de los servicios públicos (100% servicios clave online, 100% acceso a historial médico electrónico y 100% acceso a identificación electrónica segura - eIDAS 2.0 / EUDI Wallet).',
        keyPoints: [
          'España Digital 2026 (actualización de España Digital 2025): 10 ejes estratégicos (conectividad, 5G, ciberseguridad, economía del dato e IA, digitalización AAPP, pyme, audiovisual, competencias, derechos digitales).',
          'PERTEs y Plan de Recuperación, Transformación y Resiliencia (PRTR, Componente 11: Modernización de las AAPP).',
          'Carta de Derechos Digitales (España) y Declaración Europea sobre Derechos y Principios Digitales.',
        ],
        table: {
          headers: ['Marco Estratégico', 'Ámbito', 'Pilares / Ejes clave', 'Metas emblemáticas 2026-2030'],
          rows: [
            ['Década Digital 2030 (Decisión UE 2022/2481)', 'Unión Europea', '4 puntos cardinales: Competencias, Infraestructuras, Empresas, Servicios Públicos', '100% servicios públicos clave online, 100% eID, 80% población competencias básicas, 75% empresas IA/Cloud/Big Data'],
            ['España Digital 2026', 'España (AGE + CCAA)', '10 ejes transversales + 2 ejes estratégicos (PERTE Chip, RETECH)', '100% cobertura 100 Mbps/Gigabit, 50% servicios públicos en app móvil, liderazgo IA y ciberseguridad'],
            ['Estrategia Digital de Andalucía', 'Comunidad Autónoma', 'Administración 100% digital, Ciberseguridad, IA, Capacitación, Infraestructuras, Economía digital', 'Andalucía región 100% digital 2027/2030, Centro de Ciberseguridad (Málaga), Estrategia Andaluza de IA 2030'],
          ],
        },
      },
      {
        title: '4. Planes y estrategias de Transformación Digital en Andalucía',
        content:
          'Andalucía articula su agenda digital en varias estrategias complementarias coordinadas desde la ADA: la Estrategia de Administración Digital / Transformación Digital de la Junta de Andalucía (orientada a servicios proactivos, automatización RPA/IA, puesto de trabajo digital y nube corporativa), la Estrategia Andaluza de Ciberseguridad (2022-2025 y actualización, con el Centro de Ciberseguridad de Andalucía en Málaga y la Red de SOCs), la Estrategia Andaluza de Inteligencia Artificial 2030, el Plan de Capacitación Digital (Puntos Vuela como evolución de Guadalinfo) y el despliegue de la Red Corporativa de Telecomunicaciones de la Junta de Andalucía (RCJA).',
        keyPoints: [
          'Puntos Vuela: red de centros de acceso y capacitación digital ciudadana en municipios rurales y barrios (evolución de la red Guadalinfo).',
          'Plan de Simplificación y Agilización (Decreto-ley 3/2024): automatización de procedimientos, silencio administrativo asistido y robotización.',
          'RETECH (Redes Territoriales de Especialización Tecnológica): participación de Andalucía en nodos nacionales (ciberseguridad, IA, gemelos digitales, agrotech).',
        ],
      },
    ],
    andalusiaSpecifics:
      'La ADA (Decreto 128/2021) es el eje neurálgico de la gobernanza TIC andaluza: actúa como agencia administrativa con competencias transversales en transformación digital, seguridad TIC (CIAC en Málaga), interoperabilidad, infraestructura cloud y red corporativa (RCJA). Se apoya en SANDETEL como medio propio instrumental y se coordina con sectores especiales con gran peso propio como el Servicio Andaluz de Salud (SAS), Justicia o Educación, promoviendo la convergencia tecnológica y la contratación centralizada TIC.',
    examTrapsAndHighYield: [
      'MUY PREGUNTABLE: Decreto 128/2021, de 30 de marzo, por el que se aprueban los Estatutos de la Agencia Digital de Andalucía (ADA). Naturaleza jurídica: agencia administrativa (no agencia pública empresarial ni sociedad mercantil).',
      'SANDETEL es una sociedad mercantil del sector público andaluz (medio propio), mientras que la ADA es una agencia administrativa de la Junta.',
      'No confundir las 3 tareas del modelo de gobierno ISO/IEC 38500 (Evaluar, Dirigir, Monitorizar - EDM) con los 4 dominios de gestión de COBIT 2019 (APO, BAI, DSS, MEA).',
      'En la Década Digital 2030 (Decisión UE 2022/2481), el objetivo de especialistas TIC en la UE es de 20 millones (con convergencia de género) y el de competencias digitales básicas es al menos el 80% de la población de 16 a 74 años.',
    ],
    flashcards: [
      {
        front: '¿Qué norma aprueba los Estatutos de la Agencia Digital de Andalucía (ADA) y cuál es su naturaleza jurídica?',
        back: 'El Decreto 128/2021, de 30 de marzo. Su naturaleza jurídica es la de agencia administrativa de la Junta de Andalucía.',
      },
      {
        front: '¿Cuáles son las tres tareas del ciclo de gobierno según ISO/IEC 38500?',
        back: 'Evaluar (Evaluate), Dirigir (Direct) y Monitorizar (Monitor) — modelo EDM.',
      },
      {
        front: '¿Cuáles son los 4 puntos cardinales de la Brújula Digital / Década Digital de Europa 2030?',
        back: '1) Competencias digitales, 2) Infraestructuras digitales seguras y sostenibles, 3) Transformación digital de las empresas y 4) Digitalización de los servicios públicos.',
      },
      {
        front: '¿Qué papel juega SANDETEL respecto a la ADA y la Junta de Andalucía?',
        back: 'Es la Sociedad Andaluza para el Desarrollo de las Telecomunicaciones, sociedad mercantil del sector público andaluz que actúa como medio propio e instrumento operativo para proyectos TIC y telecomunicaciones (ej. RCJA).',
      },
      {
        front: '¿Qué diferencia a la Gobernanza TIC de la Gestión TIC según COBIT 2019?',
        back: 'La Gobernanza (dominio EDM) evalúa necesidades, fija la dirección mediante priorización y monitoriza el desempeño; la Gestión (APO, BAI, DSS, MEA) planifica, construye, ejecuta y supervisa las actividades alineadas con esa dirección.',
      },
    ],
    essayOutline: {
      introduction:
        'Exponer la importancia estratégica de la gobernanza TIC para evitar la fragmentación tecnológica y maximizar el valor público de las inversiones digitales, situando el tránsito desde modelos TIC feudales hacia la creación de la ADA y su alineamiento con España y Europa (10-12 líneas).',
      epigraphs: [
        {
          epigraph: '1. Modelos teóricos y estándares de Gobernanza TIC',
          suggestedMinutes: 20,
          maxPoints: 7,
          mustInclude: [
            'Diferencia entre Gobernanza y Gestión TIC.',
            'ISO/IEC 38500 (ciclo EDM y 6 principios) y COBIT 2019 (cascada de metas y 5 dominios).',
            'Arquetipos de Weill & Ross y modelos centralizado, descentralizado y federado.',
          ],
        },
        {
          epigraph: '2. Gobernanza e instrumentos operativos TIC en la Junta de Andalucía',
          suggestedMinutes: 25,
          maxPoints: 9,
          mustInclude: [
            'Consejería competente y Decreto 128/2021 (Estatutos de la Agencia Digital de Andalucía - ADA).',
            'Estructura orgánica de la ADA (Presidencia, Consejo Rector, Dirección-Gerencia) y competencias transversales.',
            'Instrumentos operativos: SANDETEL, CIAC (Málaga), RCJA, sistemas de contratación e infraestructuras comunes.',
          ],
        },
        {
          epigraph: '3. Marco estratégico europeo y nacional: Década Digital 2030 y España Digital',
          suggestedMinutes: 20,
          maxPoints: 7,
          mustInclude: [
            'Decisión (UE) 2022/2481 Década Digital 2030: los 4 puntos cardinales y metas cuantitativas.',
            'España Digital 2026, Plan de Digitalización de las AAPP, PRTR (C11) y RETECH.',
            'Interrelación con eIDAS 2.0 y Derechos Digitales.',
          ],
        },
        {
          epigraph: '4. Planes y estrategias de Transformación Digital en Andalucía',
          suggestedMinutes: 25,
          maxPoints: 7,
          mustInclude: [
            'Estrategia de Transformación Digital de la Junta de Andalucía y simplificación (Decreto-ley 3/2024).',
            'Estrategia Andaluza de Ciberseguridad y Estrategia Andaluza de Inteligencia Artificial 2030.',
            'Capacitación digital ciudadana e inclusión territorial: red Puntos Vuela.',
          ],
        },
      ],
      andalusiaHook:
        'Subrayar el hito que supuso la aprobación del Decreto 128/2021 creando la ADA como modelo pionero autonómico de agencia administrativa única para gobernar la digitalización integral, la ciberseguridad (CIAC) y la ejecución de fondos europeos en Andalucía.',
      conclusion:
        'Recalcar que el éxito de las agendas 2030 no depende solo de fondos o tecnologías disruptivas, sino de una gobernanza TIC sólida, medición continua de indicadores y talento público cualificado como el Cuerpo Superior Facultativo TIC.',
      oralDeliveryTips: [
        'Aprender de memoria los 4 puntos cardinales y cifras clave de Década Digital 2030 (80%, 20M especialistas, 75% empresas, 100% servicios públicos/eID/historia clínica).',
        'Dejar cristalina la distinción jurídica entre ADA (agencia administrativa, Decreto 128/2021) y SANDETEL (sociedad mercantil medio propio).',
        'Estructurar la exposición de lo general (ISO/COBIT) a lo particular (UE -> España -> Junta de Andalucía).',
      ],
    },
  },
  {
    id: 'E03',
    code: 3,
    part: 'especifico',
    block: 'B1 · Gobernanza TIC y Transformación Digital JA',
    officialTitle:
      'Administración digital en Junta de Andalucía: normativa (Leyes 39/40, RD 203/2021, Decreto 622/2019, DL 3/2024), plataformas y aplicaciones AE JA (VeAja, Carpeta Ciudadana, Notific@, Port@firmas, @firma, Bandeja, Consigna). Servicios comunes AGE-JA e interoperabilidad (Cl@ve, SIR, PID, SCSP, FACe).',
    examWeight: 'MUY ALTA',
    estimatedStudyMinutes: 240,
    executiveSummary:
      'Tema troncal de altísima rentabilidad tanto en el test como en supuestos prácticos y desarrollo escrito. Abarca el régimen jurídico de la actuación administrativa electrónica en España (Leyes 39/2015 y 40/2015 y su reglamento de desarrollo, RD 203/2021) y su aterrizaje normativo en Andalucía mediante el Decreto 622/2019 y el Decreto-ley 3/2024 de simplificación administrativa. Sobre ese marco legal se despliega el ecosistema de aplicaciones horizontales de Administración Electrónica de la Junta de Andalucía (VeAja/Ventanilla Electrónica, Carpeta Ciudadana JA, Notific@, Port@firmas, @firma/@firma-JA, Trew@, @ries, @rchivA, Bandeja, Consigna) integradas con los servicios comunes estatales de la SGAD (Cl@ve, SIR/ORVE, PID/SCSP, Apoder@, FACe, Carpeta Ciudadana Estatal) conforme al Esquema Nacional de Interoperabilidad (ENI, RD 4/2010).',
    normativeAndStandards: [
      'Ley 39/2015, de 1 de octubre (LPACAP): arts. 9-14 (identificación, firma, obligados), 16 (registros), 26-28 (documento/copia/no aportación), 40-44 (notificaciones), 70 (expediente)',
      'Ley 40/2015, de 1 de octubre (LRJSP): arts. 38-46 (sede, portal, actuación automatizada, sello, firma personal, intercambio, archivo) y 155-158 (ENI/ENS y reutilización)',
      'Real Decreto 203/2021, de 30 de marzo, Reglamento de actuación y funcionamiento del sector público por medios electrónicos',
      'Real Decreto 4/2010, de 8 de enero, Esquema Nacional de Interoperabilidad (ENI) y sus Normas Técnicas de Interoperabilidad (NTI)',
      'Decreto 622/2019, de 27 de diciembre, de administración electrónica, simplificación de procedimientos y racionalización organizativa de la Junta de Andalucía',
      'Decreto-ley 3/2024, de 6 de febrero, por el que se adoptan medidas de simplificación y racionalización administrativa para la mejora de las relaciones de los ciudadanos con la Administración de la Junta de Andalucía y el impulso de la actividad económica en Andalucía',
      'Reglamento (UE) 910/2014 (eIDAS) y su reforma Reglamento (UE) 2024/1183 (eIDAS 2.0 / EUDI Wallet)',
    ],
    sections: [
      {
        title: '1. Marco normativo: Leyes 39/40, RD 203/2021, Decreto 622/2019 y DL 3/2024',
        content:
          'Las Leyes 39/2015 y 40/2015 consolidan el derecho y obligación de relacionarse electrónicamente (personas físicas: derecho a elegir salvo excepción reglamentaria; personas jurídicas, entidades sin personalidad, profesionales colegiados, empleados públicos y representantes: obligación en art. 14.2). El RD 203/2021 desarrolla la Sede Electrónica, el Punto de Acceso General Electrónico (PAGe), la Carpeta Ciudadana, el Registro Electrónico General, el Registro de Funcionarios Habilitados (RFH), la actuación administrativa automatizada (AAA) y los sistemas de firma y notificación. En Andalucía, el Decreto 622/2019 ordena los Portales de Internet, la Sede Electrónica General de la Administración de la Junta de Andalucía, los sellos electrónicos, la Ventanilla Electrónica (VeAja) y el principio de simplificación; posteriormente, el Decreto-ley 3/2024 impulsa la automatización, los modelos normalizados dinámicos, la reducción de cargas y la interoperabilidad proactiva.',
        keyPoints: [
          'Notificaciones electrónicas (art. 43 LPACAP): puesta a disposición en Sede/DEHú; rechazo automático a los 10 días naturales sin acceso.',
          'Diferencia entre Portal de Internet (art. 39 LRJSP), Sede Electrónica (art. 38 LRJSP, titularidad responsable de integridad y veracidad) y PAGe (art. 13 RD 203/2021).',
          'Decreto 622/2019: regula el Registro Electrónico Único, el Catálogo de Procedimientos y Servicios (CPS) y distingue portal corporativo único frente a sedes electrónicas.',
        ],
      },
      {
        title: '2. Plataformas y aplicaciones corporativas de AE en la Junta de Andalucía',
        content:
          'La Junta de Andalucía dispone de un catálogo consolidado de soluciones horizontales reutilizables para todas sus consejerías y entidades instrumentales, permitiendo homogeneidad de experiencia ciudadana y cumplimiento del ENI/ENS.',
        keyPoints: [
          'VeAja (Ventanilla Electrónica de la Administración de la Junta de Andalucía): punto único para presentación telemática de solicitudes, formularios inteligentes y tramitación.',
          'Carpeta Ciudadana de la Junta de Andalucía: espacio personalizado donde ciudadanía y empresas consultan sus expedientes, citas, notificaciones, documentos y datos personales en poder de la JA.',
          'Notific@: sistema corporativo de notificaciones electrónicas de la JA (integrado con DEHú estatal y con avisos por SMS/email).',
          'Port@firmas y @firma: Port@firmas gestiona los flujos internos de firma y visto bueno de empleados/cargos públicos; @firma (y su suite/cliente móvil/Autofirma) realiza validación de certificados y firma electrónica.',
          'Bandeja (gestión de tareas/bandejas de trabajo asociadas a tramitación) y Consigna (servicio corporativo seguro para envío/almacenamiento temporal de archivos de gran tamaño sin saturar el correo).',
          'Otros pilares inseparables: @ries (Registro Electrónico Único), Trew@ (motor de tramitación de expedientes), @rchivA (archivo electrónico único bajo NTI), Compuls@ (copias auténticas electrónicas) y eCO (contratación/factura o comunicaciones según contexto, junto a PUEF para facturas).',
        ],
        table: {
          headers: ['Herramienta JA', 'Función principal', 'Equivalente / Integración AGE'],
          rows: [
            ['VeAja', 'Ventanilla Electrónica única de presentación y formularios', 'Sede Electrónica / PAGe'],
            ['Carpeta Ciudadana JA', 'Consulta unificada de expedientes, notificaciones y datos', 'Carpeta Ciudadana del Sector Público (Mi Carpeta Ciudadana)'],
            ['Notific@', 'Sistema corporativo de práctica de notificaciones telemáticas', 'Notific@ AGE / DEHú (Dirección Electrónica Habilitada Única)'],
            ['Port@firmas', 'Flujos de portafirmas electrónico para empleados y altos cargos', 'Portafirmas AGE'],
            ['@firma / Autofirma', 'Plataforma de validación de certificados y generación de firma', 'Plataforma @firma / VALIDe (SGAD)'],
            ['Bandeja', 'Gestión unificada de bandejas de entrada/tareas de tramitación', 'Integrado con Trew@ / flujos internos'],
            ['Consigna', 'Intercambio seguro de ficheros pesados con caducidad y control', 'Almacén / Consigna SGAD'],
            ['@ries / @rchivA', 'Registro Electrónico Único / Archivo Electrónico Único ENI', 'REG / SIR / ARCHIVE'],
          ],
        },
      },
      {
        title: '3. Servicios comunes AGE-JA e Interoperabilidad',
        content:
          'De acuerdo con el art. 157 de la Ley 40/2015 (reutilización de sistemas y aplicaciones) y el ENI (RD 4/2010, dimensiones organizativa, semántica, técnica y temporal), las Comunidades Autónomas consumen e integran los servicios comunes provistos por la Secretaría General de Administración Digital (SGAD) del Ministerio para la Transformación Digital y de la Función Pública.',
        keyPoints: [
          'Cl@ve: plataforma común de identificación, autenticación y firma electrónica (Cl@ve Permanente, Cl@ve Móvil/PIN, DNIe/certificado, eIDAS). Integrada en la JA (también convive con certificados FNMT, etc.).',
          'SIR (Sistema de Interconexión de Registros): intercambio electrónico de asientos registrales y documentación adjunta entre Administraciones adheridas bajo la norma SICRES 3.0; ORVE es la oficina de registro virtual web.',
          'PID / SCSP (Plataforma de Intermediación de Datos / Sustitución de Certificados en Soporte Papel): permite a la JA consultar datos de identidad (DGP), AEAT, TGSS, catastro, títulos, etc., haciendo efectivo el art. 28 LPACAP.',
          'FACe: Punto General de Entrada de Facturas Electrónicas de la AGE, interoperando con PUEF (Punto Único de Entrada de Facturas de la JA).',
          'Otros servicios clave: DEHú (Dirección Electrónica Habilitada Única), Apoder@ (Registro Electrónico de Apoderamientos), SIA (Sistema de Información Administrativa) y DIR3 (Directorio Común de Unidades Orgánicas y Oficinas).',
        ],
      },
      {
        title: '4. Novedades del Decreto-ley 3/2024 y retos operativos',
        content:
          'El Decreto-ley 3/2024 marca un punto de inflexión en Andalucía al priorizar la simplificación normativa y tecnológica: promueve la eliminación de cargas innecesarias, la declaración responsable frente a autorización previa cuando proceda, el impulso de la actuación administrativa automatizada (AAA) mediante sellos electrónicos de órgano, la asistencia a la ciudadanía mediante asistentes conversacionales/oficinas de asistencia en materia de registros y el rediseño de procedimientos desde el principio "digital by default" y "once-only".',
        keyPoints: [
          'Impulso a la Actuación Administrativa Automatizada (art. 41 LRJSP): requiere resolución previa indicando órgano competente, especificaciones y auditoría.',
          'Normalización obligatoria en el Catálogo de Procedimientos y Servicios (CPS) y codificación DIR3 para interoperar vía SIR.',
          'Adaptación progresiva al Reglamento eIDAS 2.0 (Cartera Europea de Identidad Digital - EUDI Wallet).',
        ],
      },
    ],
    andalusiaSpecifics:
      'La Junta de Andalucía cuenta con una suite propia de Administración Electrónica altamente madura (@ries, Trew@, @rchivA, Port@firmas, Notific@, VeAja, Carpeta Ciudadana, Bandeja, Consigna, Compuls@) que se conecta bidireccionalmente con los nodos estatales (SIR, DEHú, Cl@ve, SCSP/PID, DIR3, FACe) y se apoya en normativa autonómica propia avanzada: el Decreto 622/2019 (que creó la Sede Electrónica General única y racionalizó los portales) y el Decreto-ley 3/2024 de simplificación administrativa.',
    examTrapsAndHighYield: [
      'TRAMPA CLÁSICA: El plazo para que una notificación electrónica se entienda rechazada es de 10 DÍAS NATURALES desde la puesta a disposición (art. 43.2 Ley 39/2015), NO 10 días hábiles.',
      'No confundir SCSP (especificación técnica del protocolo de Sustitución de Certificados en Soporte Papel) con PID (la Plataforma de Intermediación de Datos que implementa SCSP entre organismos).',
      'Diferenciar @firma (plataforma de validación y firma) de Port@firmas (gestor de flujo de aprobaciones/firmas internas) y de Consigna (intercambio seguro de archivos grandes, NO es un gestor documental ni archivo definitivo como @rchivA).',
      'El SIR intercambia asientos registrales siguiendo el estándar SICRES 3.0 y utiliza la codificación DIR3 para identificar unidades orgánicas y oficinas de registro.',
      'El Decreto 622/2019 deroga parcialmente normativa anterior andaluza (como el Decreto 183/2003) y consagra una Sede Electrónica General de la Administración de la JA.',
    ],
    flashcards: [
      {
        front: '¿Para qué sirve la aplicación Consigna de la Junta de Andalucía?',
        back: 'Para el envío e intercambio seguro de archivos de gran tamaño entre empleados públicos y con terceros mediante enlaces temporales con control de acceso y caducidad.',
      },
      {
        front: '¿Cuál es la diferencia entre PID/SCSP y SIR?',
        back: 'PID (mediante el protocolo SCSP) sirve para consultar e intermediar datos/certificados entre administraciones evitando que el ciudadano aporte documentos (art. 28 LPACAP); SIR sirve para intercambiar asientos registrales electrónicos entre registros (SICRES 3.0).',
      },
      {
        front: '¿Cuándo se entiende rechazada una notificación puesta a disposición en Sede/DEHú según el art. 43.2 de la Ley 39/2015?',
        back: 'Cuando hayan transcurrido 10 días naturales desde la puesta a disposición de la notificación sin que se acceda a su contenido.',
      },
      {
        front: '¿Qué novedades introduce el Decreto-ley 3/2024 en Andalucía en relación con la administración digital?',
        back: 'Medidas urgentes de simplificación y racionalización administrativa: impulso a la actuación administrativa automatizada, interoperabilidad proactiva, revisión de cargas, declaraciones responsables y mejora de atención digital.',
      },
      {
        front: '¿Qué relación existe entre FACe y PUEF en la Junta de Andalucía?',
        back: 'FACe es el Punto General de Entrada de Facturas Electrónicas de la AGE y PUEF es el Punto Único de Entrada de Facturas de la Junta de Andalucía; los proveedores pueden presentar facturas en PUEF o a través de FACe interoperado con GIRO.',
      },
    ],
    essayOutline: {
      introduction:
        'Presentar la administración digital como pilar de eficacia, eficiencia y garantía jurídica (art. 103 CE), integrando el marco normativo estatal (Leyes 39/40 y RD 203/2021) con el desarrollo reglamentario y tecnológico propio de la Junta de Andalucía (10-12 líneas).',
      epigraphs: [
        {
          epigraph: '1. Marco normativo de la Administración Digital: estatal y andaluz',
          suggestedMinutes: 25,
          maxPoints: 8,
          mustInclude: [
            'Leyes 39/2015 (art. 14, 26-28, 40-44) y 40/2015 (art. 38-46, 155-158).',
            'RD 203/2021 (Reglamento de actuación por medios electrónicos) y RD 4/2010 (ENI).',
            'Decreto 622/2019 (Sede, Portales, simplificación) y Decreto-ley 3/2024 en Andalucía.',
          ],
        },
        {
          epigraph: '2. Ecosistema de plataformas y aplicaciones de AE en la Junta de Andalucía',
          suggestedMinutes: 25,
          maxPoints: 9,
          mustInclude: [
            'Interacción ciudadana: VeAja y Carpeta Ciudadana de la Junta de Andalucía.',
            'Firma, notificaciones y seguridad documental: Port@firmas, @firma, Notific@ y Compuls@.',
            'Tramitación, registro y soporte operativo: @ries, Trew@, @rchivA, Bandeja y Consigna.',
          ],
        },
        {
          epigraph: '3. Servicios comunes AGE-JA e Interoperabilidad (ENI)',
          suggestedMinutes: 25,
          maxPoints: 8,
          mustInclude: [
            'Identificación y firma: Cl@ve y eIDAS / eIDAS 2.0.',
            'Intercambio registral y datos: SIR (SICRES 3.0), DIR3, PID/SCSP y DEHú.',
            'Otros servicios comunes: FACe (y su enlace con PUEF), Apoder@ y SIA.',
          ],
        },
        {
          epigraph: '4. Retos actuales: automatización, proactividad y papel de la ADA',
          suggestedMinutes: 15,
          maxPoints: 5,
          mustInclude: [
            'Actuación administrativa automatizada (AAA) con garantías ENS/RGPD.',
            'Servicios proactivos, carpeta única y asistencia omnicanal para evitar la brecha digital.',
          ],
        },
      ],
      andalusiaHook:
        'Resaltar la arquitectura dual equilibrada de la Junta de Andalucía: autonomía operativa mediante su suite corporativa (@ries, Trew@, VeAja, Notific@, Port@firmas, Consigna, @rchivA) plenamente federada e interoperable con los nodos comunes de la SGAD (Cl@ve, SIR, PID, DEHú, FACe).',
      conclusion:
        'Concluir señalando que la verdadera transformación digital no consiste en digitalizar formularios en PDF, sino en rediseñar procedimientos de extremo a extremo (Decreto 622/2019 y DL 3/2024) apoyándose en la interoperabilidad y en servicios comunes compartidos.',
      oralDeliveryTips: [
        'Agrupar las herramientas andaluzas por bloques funcionales (ciudadano / firma-notificación / backoffice-archivo) para no recitarlas como una lista desordenada.',
        'Mencionar siempre artículos concretos de Ley 39/2015 y 40/2015 (ej. art. 14, 28, 41, 43 LPACAP; art. 38, 41, 157 LRJSP).',
        'Aclarar sin titubeos la distinción entre Port@firmas y @firma, y entre SCSP y PID.',
      ],
    },
  },
  {
    id: 'E04',
    code: 4,
    part: 'especifico',
    block: 'B1 · Gobernanza TIC y Transformación Digital JA',
    officialTitle:
      'Estrategia, objetivos y funciones del directivo de sistemas y TIC en la Administración. Herramientas planificación y control de gestión (CMI/Balanced Scorecard, KPIs, OKRs).',
    examWeight: 'ALTA',
    estimatedStudyMinutes: 150,
    executiveSummary:
      'El directivo TIC en la Administración Pública (CIO público / Subdirector / Gerente TIC) ha dejado de ser un gestor meramente técnico de infraestructuras para convertirse en un agente estratégico de transformación organizativa, eficiencia presupuestaria, gestión de riesgos y cumplimiento normativo. Debe alinear el Plan Estratégico TIC con los objetivos políticos y administrativos, dirigir equipos multidisciplinares y proveedores externos, y rendir cuentas mediante instrumentos de planificación y control de gestión: Cuadro de Mando Integral (CMI / Balanced Scorecard de Kaplan y Norton adaptado a TI), indicadores clave de desempeño y riesgo (KPIs y KRIs) y marcos ágiles de alineamiento por objetivos y resultados clave (OKRs).',
    normativeAndStandards: [
      'TREBEP (Real Decreto Legislativo 5/2015, art. 13: Personal directivo público profesional)',
      'Ley 9/2007, de 22 de octubre, de la Administración de la Junta de Andalucía (LAJA)',
      'Kaplan y Norton (1992/1996): Balanced Scorecard (Cuadro de Mando Integral) e IT Balanced Scorecard (Van Grembergen)',
      'COBIT 2019: Cascada de metas y gestión del desempeño (EDM05, APO02, APO05, MEA01)',
      'Metodología OKR (Objectives and Key Results — Andy Grove / John Doerr) y criterios SMART para KPIs',
    ],
    sections: [
      {
        title: '1. Rol y funciones del directivo de sistemas y TIC en la Administración',
        content:
          'A diferencia del CIO privado orientado a beneficio comercial o ventaja competitiva de mercado, el directivo TIC público persigue valor público: calidad del servicio a la ciudadanía, simplificación administrativa, eficiencia del gasto público, seguridad jurídica, accesibilidad y soberanía/seguridad digital. Sus funciones abarcan la formulación de la estrategia TIC, la arquitectura empresarial (EA), la gestión del portfolio de proyectos e inversiones, la relación con proveedores y contratación pública (LCSP), el liderazgo del talento interno y la coordinación interdepartamental.',
        keyPoints: [
          'Doble rol: "Run the business" (mantener la operación estable, segura y en SLA) y "Transform the business" (impulsar innovación, automatización, cloud e IA).',
          'Gestión de stakeholders complejos: consejerías usuarias, órganos de control (Intervención, Cámara de Cuentas, Protección de Datos), sindicatos y contratistas.',
          'Fuerte condicionante normativo: presupuestos anuales rígidos, LCSP, ENS, RGPD, ENI y rendición de cuentas.',
        ],
      },
      {
        title: '2. Planificación estratégica TIC y análisis de entorno',
        content:
          'La planificación estratégica de sistemas de información (PETI) parte de un diagnóstico situacional (DAFO/SWOT, análisis CAME, fuerzas del entorno PESTEL y evaluación de madurez tecnológica), define Misión, Visión y Ejes Estratégicos, y aterriza en un Plan Director o Cartera de Iniciativas plurianual con hitos, presupuesto, mapa de riesgos y plan de gestión del cambio.',
        keyPoints: [
          'Alineamiento estratégico (Modelo SAM de Henderson y Venkatraman): ajuste entre estrategia organizativa, estrategia TI, infraestructura organizativa e infraestructura TI.',
          'Gestión de la demanda y priorización del portfolio mediante matrices valor/esfuerzo o scoring multicriterio.',
          'Gestión de capacidades y talento: retención de perfil TIC en la AAPP, planes de formación y equilibrio interno vs. externalización.',
        ],
      },
      {
        title: '3. Cuadro de Mando Integral (CMI / Balanced Scorecard) e IT-BSC',
        content:
          'Desarrollado por Robert Kaplan y David Norton, el CMI equilibra indicadores financieros con indicadores no financieros en cuatro perspectivas conectadas por relaciones causa-efecto mediante mapas estratégicos: Financiera, Clientes, Procesos Internos y Aprendizaje y Crecimiento. Van Grembergen adaptó el modelo al ámbito TIC (IT Balanced Scorecard), reinterpretando las perspectivas para reflejar el valor interno de las TI en la organización.',
        keyPoints: [
          'Las 4 perspectivas en el IT-BSC adaptado al sector público: Contribución Corporativa/Valor Público (en lugar de Financiera pura), Orientación a Usuarios/Ciudadanos, Excelencia Operativa (Procesos TI) y Orientación al Futuro (Aprendizaje, arquitectura e innovación).',
          'Diferencia entre indicadores de resultado (lagging indicators, ej. % presupuesto ejecutado) e indicadores inductores o adelantados (leading indicators, ej. % personal formado o cobertura de automatización de pruebas).',
          'Alineamiento en cascada: CMI corporativo -> CMI de la Agencia/Dirección TIC -> objetivos de unidad.',
        ],
        table: {
          headers: ['Herramienta', 'Propósito principal', 'Horizonte y cadencia', 'Fortalezas / Límites'],
          rows: [
            ['CMI (Balanced Scorecard)', 'Traducir estrategia en indicadores equilibrados causa-efecto (4 perspectivas)', 'Estratégico / Anual-Trimestral', 'Evita miopía financiera; puede volverse rígido si tiene demasiados KPIs'],
            ['KPIs (Key Performance Indicators)', 'Medir el rendimiento continuo de procesos, servicios o proyectos', 'Operativo-Táctico / Diario-Mensual', 'Objetivos SMART; requiere línea base y umbral objetivo (no confundir con métricas vanidosas)'],
            ['OKRs (Objectives & Key Results)', 'Alinear equipos en objetivos cualitativos ambiciosos y resultados medibles', 'Táctico-Ágil / Trimestral', 'Fomenta agilidad y stretch goals; NO deben ligarse directamente a retribución punitiva'],
          ],
        },
      },
      {
        title: '4. KPIs, KRIs, KGIs y OKRs en la gestión TIC pública',
        content:
          'En control de gestión TIC (COBIT), conviene distinguir entre KGI (Key Goal Indicators: indican si se alcanzó la meta de negocio/servicio), KPI (Key Performance Indicators: miden cómo de bien funciona el proceso o habilitador) y KRI (Key Risk Indicators: alertan anticipadamente sobre exposición a riesgos, ej. incidentes críticos sin parchear o expiración de contratos). Los KPIs deben cumplir la regla SMART (Specific, Measurable, Achievable, Relevant, Time-bound). Por su parte, los OKRs combinan un Objetivo cualitativo inspirador ("Qué queremos lograr") con 3-5 Resultados Clave cuantitativos ("Cómo sabemos que lo logramos").',
        keyPoints: [
          'Ejemplos KPI TIC público: MTTR (Mean Time To Repair), disponibilidad de servicios críticos (% SLA), % trámites 100% digitales, % ejecución presupuestaria TIC, coste por transacción.',
          'Regla de oro de cuadro de mando: evitar la "parálisis por análisis" (máximo 15-25 KPIs estratégicos en el CMI directivo).',
          'Uso de OKRs en unidades de desarrollo ágil y transformación digital dentro de la ADA para romper silos entre producto, sistemas y negocio.',
        ],
      },
    ],
    andalusiaSpecifics:
      'En la Junta de Andalucía, las funciones de dirección estratégica TIC se concentran en la Dirección-Gerencia y las direcciones de área de la Agencia Digital de Andalucía (ADA, Decreto 128/2021), junto a las direcciones de tecnologías de entidades con peso singular (como la Dirección General de Sistemas de Información y Comunicaciones del SAS). El control de gestión se apoya en contratos-programa / planes de acción anuales de la ADA, indicadores de seguimiento de fondos europeos (FEDER/PRTR), cuadros de mando de tramitación electrónica y métricas de seguridad del CIAC.',
    examTrapsAndHighYield: [
      'OJO examen: En el CMI clásico de Kaplan y Norton las 4 perspectivas son Financiera, Clientes, Procesos Internos y Aprendizaje y Crecimiento; en el Sector Público la perspectiva Financiera suele situarse al mismo nivel o subordinada a la Misión/Valor Público, y en el IT-BSC de Van Grembergen se denomina "Contribución Corporativa" y "Orientación al Futuro".',
      'Diferenciar KPI (mide desempeño actual), KGI (mide consecución de la meta) y KRI (mide alerta temprana de riesgo).',
      'En OKRs, el "Objective" es cualitativo e inspirador y los "Key Results" son cuantitativos y verificables (no son listas de tareas/proyectos).',
      'El Modelo SAM (Strategic Alignment Model) de Henderson y Venkatraman analiza el encaje estratégico (vertical) y la integración funcional (horizontal) entre negocio y TI.',
    ],
    flashcards: [
      {
        front: '¿Cuáles son las 4 perspectivas del Cuadro de Mando Integral (CMI) de Kaplan y Norton?',
        back: '1) Perspectiva Financiera, 2) Perspectiva del Cliente, 3) Perspectiva de Procesos Internos y 4) Perspectiva de Aprendizaje y Crecimiento.',
      },
      {
        front: '¿Qué diferencia hay entre KGI, KPI y KRI en el control de gestión TIC?',
        back: 'KGI (Key Goal Indicator) mide si el proceso ha alcanzado su objetivo de resultado; KPI (Key Performance Indicator) mide el rendimiento de la ejecución del proceso; KRI (Key Risk Indicator) mide la evolución temprana de un riesgo.',
      },
      {
        front: '¿Qué significan las siglas SMART aplicadas a la definición de KPIs?',
        back: 'Specific (Específico), Measurable (Medible), Achievable (Alcanzable), Relevant (Relevante) y Time-bound (Acotado en el tiempo).',
      },
      {
        front: '¿En qué se diferencian los OKRs de los KPIs?',
        back: 'Los KPIs monitorizan de forma continua la salud y rendimiento de procesos estables ("mantener el nivel"), mientras que los OKRs fijan metas ambiciosas de cambio y alineamiento trimestral mediante un Objetivo cualitativo y Resultados Clave medibles.',
      },
    ],
    essayOutline: {
      introduction:
        'Abordar la transformación del directivo TIC en la Administración desde un perfil exclusivamente técnico hacia un líder estratégico orientado a valor público, simplificación administrativa y rendición de cuentas (10-12 líneas).',
      epigraphs: [
        {
          epigraph: '1. Estrategia y funciones del directivo TIC en la Administración Pública',
          suggestedMinutes: 25,
          maxPoints: 8,
          mustInclude: [
            'Marco del directivo público (art. 13 TREBEP) y singularidades del sector público frente al privado.',
            'Funciones clave: plan estratégico (PETI), arquitectura empresarial, gestión de cartera, contratación (LCSP), talento y gestión de riesgos/seguridad.',
            'Alineamiento estratégico negocio-TI (Modelo SAM de Henderson y Venkatraman).',
          ],
        },
        {
          epigraph: '2. Herramientas de planificación estratégica y Cuadro de Mando Integral (CMI)',
          suggestedMinutes: 25,
          maxPoints: 8,
          mustInclude: [
            'Análisis previo: DAFO/CAME, PESTEL y madurez.',
            'CMI de Kaplan y Norton: las 4 perspectivas, mapas estratégicos, relaciones causa-efecto e indicadores lagging/leading.',
            'Adaptación al sector público y al ámbito TIC (IT-BSC de Van Grembergen).',
          ],
        },
        {
          epigraph: '3. Control de gestión: KPIs, KRIs, KGIs y metodología OKR',
          suggestedMinutes: 25,
          maxPoints: 8,
          mustInclude: [
            'Diseño de KPIs bajo criterios SMART y distinción entre KPI, KGI y KRI.',
            'Metodología OKR: estructura (Objective + Key Results), ciclos trimestrales y complementariedad con el CMI.',
            'Indicadores específicos TIC: disponibilidad, MTTR, adopción digital, calidad del dato y ejecución presupuestaria.',
          ],
        },
        {
          epigraph: '4. Aplicación al modelo directivo TIC de la Junta de Andalucía',
          suggestedMinutes: 15,
          maxPoints: 6,
          mustInclude: [
            'Dirección TIC en la ADA (Decreto 128/2021) y grandes sistemas sectoriales (SAS, Educación, Hacienda).',
            'Control de gestión sobre proyectos PRTR/FEDER, acuerdos de nivel de servicio y simplificación (DL 3/2024).',
          ],
        },
      ],
      andalusiaHook:
        'Vincular el control de gestión con la realidad de la ADA y su necesidad de justificar resultados ante el Consejo Rector, la Intervención General de la Junta de Andalucía y los hitos de los fondos europeos (PRTR y FEDER) mediante KPIs trazables.',
      conclusion:
        'Resumir que "lo que no se mide no se puede gobernar": combinar el rigor del CMI/KPIs para la estabilidad operativa con la agilidad de los OKRs para la innovación permite al directivo TIC andaluz generar confianza institucional y valor ciudadano medible.',
      oralDeliveryTips: [
        'Construir un ejemplo concreto de cadena causa-efecto del CMI para la Administración (ej. formación del personal -> menor MTTR -> mayor satisfacción ciudadana).',
        'No confundir objetivos estratégicos con meras listas de tareas al explicar los OKRs.',
        'Recordar mencionar las restricciones propias del gestor público: anualidad presupuestaria, LCSP y ENS.',
      ],
    },
  },
  {
    id: 'E05',
    code: 5,
    part: 'especifico',
    block: 'B1 · Gobernanza TIC y Transformación Digital JA',
    officialTitle:
      'Reutilización información sector público (RISP) en Europa (Directiva 2019/1024, DGA, Data Act), España (Ley 37/2007) y Andalucía (Ley 1/2014, Portal Datos Abiertos JA). Papel TIC en datos abiertos y transparencia.',
    examWeight: 'ALTA',
    estimatedStudyMinutes: 165,
    executiveSummary:
      'La Reutilización de la Información del Sector Público (RISP) y los Datos Abiertos (Open Data) persiguen liberar los datos generados por las Administraciones Públicas para fomentar la transparencia democrática, la eficiencia administrativa y la creación de riqueza económica y social (Infomediación, IA y servicios de valor añadido). El marco multinivel combina la Directiva europea (UE) 2019/1024 (Directiva de Datos Abiertos y Conjuntos de Datos de Alto Valor - HVD), el Reglamento de Gobernanza de Datos (DGA, Reglamento UE 2022/868) y la Ley de Datos (Data Act, Reglamento UE 2023/2854); en España, la Ley 37/2007 (reformada por Ley 18/2015 y RDL 24/2021) y la Ley 19/2013 de Transparencia; y en Andalucía, la Ley 1/2014 de Transparencia Pública de Andalucía y el Portal de Datos Abiertos de la Junta de Andalucía, donde las TIC garantizan la apertura automatizada "open by design", la anonimización y la interoperabilidad mediante estándares como DCAT-AP y SPARQL.',
    normativeAndStandards: [
      'Directiva (UE) 2019/1024 sobre datos abiertos y reutilización de la información del sector público, y Reglamento de Ejecución (UE) 2023/138 sobre Conjuntos de Datos de Alto Valor (HVD)',
      'Reglamento (UE) 2022/868 (Data Governance Act - DGA): reutilización de datos protegidos, intermediarios de datos y altruismo de datos',
      'Reglamento (UE) 2023/2854 (Data Act): acceso justo y compartición de datos (B2B, B2C, B2G en situaciones excepcionales) y portabilidad cloud',
      'Ley 37/2007, de 16 de noviembre, sobre reutilización de la información del sector público (modificada por Ley 18/2015 y RDL 24/2021)',
      'Ley 19/2013, de 9 de diciembre, de transparencia, acceso a la información pública y buen gobierno',
      'Ley 1/2014, de 24 de junio, de Transparencia Pública de Andalucía',
      'NTI de Reutilización de recursos de la información (Resolución de 19 de febrero de 2013) y estándares W3C (DCAT-AP-ES, RDF, SPARQL, esquema 5 estrellas de Tim Berners-Lee)',
    ],
    sections: [
      {
        title: '1. Marco Europeo: Directiva 2019/1024, DGA y Data Act',
        content:
          'La Estrategia Europea de Datos articula dos grandes pilares complementarios sobre datos públicos y privados. La Directiva (UE) 2019/1024 (refundición de directivas RISP anteriores) introduce conceptos clave: datos dinámicos (actualizados en tiempo real vía API), datos de investigación financiados con fondos públicos (principio "tan abiertos como sea posible, tan cerrados como sea necesario") y Conjuntos de Datos de Alto Valor (HVD, concretados en el Reglamento de Ejecución 2023/138 en 6 categorías: geoespacial, observación de la Tierra y medio ambiente, meteorológico, estadístico, sociedades y propiedad de sociedades, y movilidad), que deben publicarse gratuitamente, en formato legible por máquina, vía API y descarga masiva. Por su parte, el Data Governance Act (DGA, Reg. 2022/868) regula la reutilización segura de datos públicos sujetos a derechos de terceros (privacidad, secreto comercial, propiedad intelectual) mediante entornos de tratamiento seguro y anonimización, crea los proveedores de servicios de intermediación de datos y fomenta el altruismo de datos. Finalmente, el Data Act (Reg. 2023/2854) regula quién puede usar los datos generados por dispositivos conectados (IoT), habilita la compartición B2G en emergencias y facilita el cambio entre proveedores cloud.',
        keyPoints: [
          'Las 6 categorías HVD del Reg. (UE) 2023/138 son de memoria obligatoria para examen tipo test.',
          'Diferencia clave: la Directiva 2019/1024 trata datos abiertos gratuitos/marginales; el DGA habilita el acceso controlado a datos protegidos sin convertirlos en open data libre.',
          'Principio general de tarificación en Directiva 2019/1024: gratuito o limitado como máximo a costes marginales de reproducción, puesta a disposición y difusión.',
        ],
        table: {
          headers: ['Norma UE', 'Naturaleza jurídica', 'Ámbito principal', 'Mecanismo técnico-jurídico clave'],
          rows: [
            ['Directiva (UE) 2019/1024', 'Directiva (transpuesta en España por RDL 24/2021)', 'Datos abiertos del sector público y empresas públicas', 'HVD (gratuitos + API + descarga masiva), datos dinámicos, datos de investigación'],
            ['Data Governance Act (2022/868)', 'Reglamento (aplicación directa)', 'Datos públicos protegidos, intermediación y altruismo', 'Entornos seguros, anonimización, Registro europeo de datos protegidos, intermediarios neutrales'],
            ['Data Act (2023/2854)', 'Reglamento (aplicación directa)', 'Datos de IoT/productos conectados, B2G y nube', 'Acceso usuario a datos IoT, cláusulas abusivas, acceso B2G excepcional, portabilidad entre clouds'],
          ],
        },
      },
      {
        title: '2. Marco Nacional (Ley 37/2007) y Marco Andaluz (Ley 1/2014)',
        content:
          'En España, la Ley 37/2007 regula el régimen jurídico de la RISP (traspuesta la Directiva 2019/1024 mediante el RDL 24/2021), estableciendo las modalidades de reutilización (sin sujeción a condiciones, sujeción a condiciones tipo mediante licencias abiertas o previa solicitud), prohibiendo acuerdos exclusivos salvo interés público revisable cada 3 años, y designando la plataforma nacional datos.gob.es (iniciativa Aporta). En Andalucía, la Ley 1/2014, de 24 de junio, de Transparencia Pública de Andalucía (pionera y más ambiciosa en varios aspectos que la ley estatal) establece la publicidad activa, el derecho de acceso a la información pública, el Consejo de Transparencia y Protección de Datos de Andalucía como órgano garante independiente, y la obligación de publicar los datos en formatos abiertos y reutilizables.',
        keyPoints: [
          'La Ley 1/2014 andaluza exige que la publicidad activa se ofrezca de forma clara, estructurada, entendible y preferentemente en formatos reutilizables.',
          'Licencias habituales en Open Data público: Creative Commons (CC BY 4.0) o avisos legales equivalentes de la NTI RISP compatibles con uso comercial y no comercial.',
          'Límites a la reutilización y transparencia: seguridad nacional, defensa, secreto estadístico, confidencialidad comercial y protección de datos personales (RGPD / LOPDGDD, art. 15 Ley 19/2013).',
        ],
      },
      {
        title: '3. Papel de las TIC en Datos Abiertos, estándares y Portal de Datos Abiertos JA',
        content:
          'Las TIC materializan la apertura de datos evitando que la transparencia sea un mero repositorio de PDFs escaneados. El modelo de 5 estrellas de Tim Berners-Lee gradúa la calidad técnica de los datos abiertos desde 1★ (disponible en la web bajo licencia abierta, ej. PDF) hasta 5★ (Linked Open Data en RDF enlazado con otros datasets mediante URIs). La NTI de Reutilización de Recursos de la Información exige metadatos normalizados basados en DCAT-AP-ES (Data Catalog Vocabulary) para federar catálogos autonómicos y locales hacia datos.gob.es y data.europa.eu.',
        keyPoints: [
          'Escala 5 estrellas Berners-Lee: 1★ Web+Licencia -> 2★ Estructurado (XLS) -> 3★ Formato abierto no propietario (CSV, JSON, XML) -> 4★ URIs/RDF/SPARQL -> 5★ Linked Data enlazado.',
          'Arquitectura técnica del Portal de Datos Abiertos de la Junta de Andalucía (basado en soluciones tipo CKAN / harvesting automático): pipelines ETL que extraen, anonimizan (k-anonimato, privacidad diferencial), catalogan en DCAT y exponen APIs REST y puntos SPARQL.',
          'Concepto "Open by design and by default" (Abierto desde el diseño y por defecto): los sistemas corporativos deben nacer preparados para exportar datasets limpios sin carga manual.',
        ],
      },
    ],
    andalusiaSpecifics:
      'Andalucía combina un marco normativo propio avanzado (Ley 1/2014 de Transparencia Pública de Andalucía y creación del Consejo de Transparencia y Protección de Datos de Andalucía) con el Portal de Datos Abiertos de la Junta de Andalucía y el Portal de la Transparencia, federados con datos.gob.es mediante DCAT-AP-ES. Destacan conjuntos de datos de alto valor autonómicos como la información geoespacial del IECA (Instituto de Estadística y Cartografía de Andalucía / DERA), datos meteorológicos y ambientales (REDIAM), datos de contratación pública, presupuestos y movilidad.',
    examTrapsAndHighYield: [
      'OJO examen: El Real Decreto-ley 24/2021 transpuso al ordenamiento español (modificando la Ley 37/2007) la Directiva (UE) 2019/1024.',
      'En el modelo de 5 estrellas de Tim Berners-Lee: 2★ es formato estructurado propietario (ej. Excel .xlsx) y 3★ es formato abierto no propietario (ej. CSV, JSON); 4★ introduce URIs/RDF (estándares W3C) y 5★ enlaza los datos con otros conjuntos (Linked Data).',
      'No confundir DGA (Reglamento 2022/868: reutilización de datos protegidos del sector público y compartición segura) con Data Act (Reglamento 2023/2854: datos generados por dispositivos IoT y portabilidad cloud).',
      'Los Conjuntos de Datos de Alto Valor (HVD) del Reglamento de Ejecución (UE) 2023/138 son exactamente 6 categorías temáticas y deben ofrecerse de forma gratuita, legible por máquina, vía API y descarga masiva.',
    ],
    flashcards: [
      {
        front: '¿Cuáles son las 6 categorías de Conjuntos de Datos de Alto Valor (HVD) según la Directiva 2019/1024 y el Reglamento (UE) 2023/138?',
        back: '1) Geoespacial, 2) Observación de la Tierra y medio ambiente, 3) Meteorológico, 4) Estadístico, 5) Sociedades y propiedad de sociedades y 6) Movilidad.',
      },
      {
        front: '¿Qué diferencia existe entre el nivel 2★ y 3★ en el esquema de 5 estrellas de Tim Berners-Lee?',
        back: '2★ usa un formato estructurado pero propietario (ej. Excel), mientras que 3★ usa un formato estructurado abierto y no propietario (ej. CSV o JSON).',
      },
      {
        front: '¿Qué estándar de metadatos exige la NTI RISP para federar catálogos de datos abiertos en España y Europa?',
        back: 'DCAT-AP-ES (perfil español del vocabulario DCAT-AP basado en RDF/W3C).',
      },
      {
        front: '¿Qué diferencia esencial hay entre la Directiva 2019/1024 y el Data Governance Act (Reglamento 2022/868)?',
        back: 'La Directiva 2019/1024 regula datos abiertos públicos libres; el DGA regula mecanismos seguros (anonimización, entornos seguros) para reutilizar datos públicos protegidos por confidencialidad, PI o datos personales.',
      },
    ],
    essayOutline: {
      introduction:
        'Contextualizar la RISP y los datos abiertos como motor de transparencia democrática, rendición de cuentas y economía del dato en Europa, España y Andalucía (10-12 líneas).',
      epigraphs: [
        {
          epigraph: '1. Marco europeo de datos y RISP: Directiva 2019/1024, DGA y Data Act',
          suggestedMinutes: 25,
          maxPoints: 9,
          mustInclude: [
            'Directiva (UE) 2019/1024: principios, datos dinámicos, datos de investigación, tarificación y los 6 HVD (Reg. 2023/138).',
            'Data Governance Act (Reg. 2022/868): datos protegidos, intermediarios y altruismo de datos.',
            'Data Act (Reg. 2023/2854): datos IoT, acceso B2G y cambio de proveedor cloud.',
          ],
        },
        {
          epigraph: '2. Regulación en España y Andalucía: Ley 37/2007 y Ley 1/2014',
          suggestedMinutes: 20,
          maxPoints: 7,
          mustInclude: [
            'Ley 37/2007 (reforma Ley 18/2015 y RDL 24/2021) y Ley 19/2013 de Transparencia; datos.gob.es.',
            'Ley 1/2014 de Transparencia Pública de Andalucía y Consejo de Transparencia y Protección de Datos de Andalucía.',
            'Modalidades de reutilización, licencias abiertas y límites (RGPD/LOPDGDD).',
          ],
        },
        {
          epigraph: '3. Papel de las TIC en datos abiertos y transparencia',
          suggestedMinutes: 25,
          maxPoints: 8,
          mustInclude: [
            'Esquema de 5 estrellas de Tim Berners-Lee y tecnologías semánticas (RDF, SPARQL, Linked Open Data).',
            'NTI RISP y estándar DCAT-AP-ES para federación automática (harvesting).',
            'Arquitectura técnica: pipelines ETL, anonimización, APIs REST, principios Open by Design.',
          ],
        },
        {
          epigraph: '4. Portal de Datos Abiertos de la Junta de Andalucía y casos sectoriales',
          suggestedMinutes: 20,
          maxPoints: 6,
          mustInclude: [
            'Funcionalidad y gobernanza del Portal de Datos Abiertos JA y Portal de Transparencia.',
            'Fuentes destacadas: IECA/DERA, REDIAM, presupuestos y contratación pública.',
          ],
        },
      ],
      andalusiaHook:
        'Destacar el valor de la integración entre el Portal de Datos Abiertos de la Junta de Andalucía y catálogos geoespaciales/estadísticos líderes como el IECA (DERA) o REDIAM bajo la tutela normativa de la Ley 1/2014.',
      conclusion:
        'Concluir que publicar PDFs no genera reutilización real: el desafío TIC en Andalucía es automatizar flujos de apertura desde el origen (APIs y 4★/5★) garantizando la anonimización y la calidad semántica.',
      oralDeliveryTips: [
        'Enumerar exactamente las 6 categorías de Datos de Alto Valor (HVD); los tribunales valoran esa precisión normativa.',
        'Dibujar la progresión 1★ a 5★ con ejemplos concretos (PDF -> XLS -> CSV/JSON -> RDF/URI -> Linked Data).',
        'Distinguir con claridad transparencia (Ley 1/2014 / Ley 19/2013) y reutilización económica/social (Ley 37/2007 / Directiva 2019/1024).',
      ],
    },
  },
  {
    id: 'E06',
    code: 6,
    part: 'especifico',
    block: 'B1 · Gobernanza TIC y Transformación Digital JA',
    officialTitle:
      'Organización y funcionamiento de un centro de SI: desarrollo, mantenimiento, sistemas, BBDD, comunicaciones, seguridad, calidad, microinformática y atención a usuarios (CAU/Service Desk).',
    examWeight: 'MEDIA',
    estimatedStudyMinutes: 150,
    executiveSummary:
      'Un Centro de Sistemas de Información (CSI) o Centro de Proceso de Datos / Área TIC corporativa articula las capacidades técnicas y operativas necesarias para concebir, construir, desplegar, operar, asegurar y dar soporte a los servicios digitales de la organización. Su estructura funcional tradicional comprende áreas especializadas —Desarrollo y Mantenimiento, Sistemas/Infraestructura, Bases de Datos (DBA), Comunicaciones/Redes, Seguridad de la Información, Calidad/QA, Microinformática (Puesto de Trabajo) y Atención a Usuarios (CAU / Service Desk)— que hoy evolucionan hacia equipos transversales DevSecOps, SRE (Site Reliability Engineering) y centros de soporte multinivel (N1/N2/N3) orientados por ITIL 4.',
    normativeAndStandards: [
      'ITIL 4 (Service Desk, Gestión de Incidentes, Problemas, Cambios, Despliegues)',
      'ISO/IEC 20000-1 (Gestión de Servicios de TI)',
      'Métrica v3 (Planificación, Desarrollo y Mantenimiento de SI en las AAPP) y marcos ágiles / DevSecOps',
      'ISO/IEC 25000 (SQuaRE) / ISO 9001 (Calidad del Software y Procesos)',
      'ENS (RD 311/2022) e ISO/IEC 27001 (Seguridad y segregación de funciones)',
    ],
    sections: [
      {
        title: '1. Estructura funcional de un Centro de Sistemas de Información (CSI)',
        content:
          'Aunque cada organismo adapta su organigrama, un CSI maduro requiere una clara separación de responsabilidades (incluida la segregación de entornos desarrollo/preproducción/producción exigida por auditoría y ENS) en ocho grandes funciones interdependientes.',
        keyPoints: [
          'Desarrollo (Ingeniería del SW): análisis, diseño, codificación, integración continua (CI) y evolución de aplicaciones.',
          'Mantenimiento: correctivo, adaptativo, perfectivo y preventivo (según ISO/IEC 14764 y Métrica v3).',
          'Sistemas e Infraestructura: administración de servidores, virtualización, almacenamiento, cloud, copias de seguridad y CPD.',
          'Administración de Bases de Datos (DBA): diseño físico, tuning, disponibilidad, replicación, backups lógicos y seguridad de datos.',
          'Comunicaciones y Redes: LAN/WAN, Wi-Fi, VPN, DNS/DHCP, balanceadores, telefonía IP y enlaces corporativos.',
          'Seguridad (Ciberseguridad / SOC): hardening, gestión de vulnerabilidades, IAM, monitorización SIEM, respuesta a incidentes y cumplimiento ENS.',
          'Calidad (QA / Testing): pruebas funcionales, rendimiento, seguridad (SAST/DAST), accesibilidad (RD 1112/2018) y estándares.',
          'Microinformática y CAU/Service Desk: gestión del ciclo de vida del puesto (PC, portátil, móvil, impresión, VDI) y punto único de contacto (SPOC) con los usuarios.',
        ],
        table: {
          headers: ['Área del CSI', 'Responsabilidades clave', 'Perfiles típicos', 'Tendencia moderna'],
          rows: [
            ['Desarrollo y Mantenimiento', 'Ciclo de vida SW, APIs, evolución, deuda técnica', 'Analistas, Arquitectos SW, Desarrolladores', 'DevSecOps, CI/CD, Microservicios, Low-Code'],
            ['Sistemas y BBDD', 'Cómputo, SO, Cloud, SGBD, backups, HA', 'SysAdmins, Cloud Engineers, DBAs', 'IaC (Terraform), Kubernetes, SRE, DBaaS'],
            ['Comunicaciones y Seguridad', 'Conectividad, perímetro, SOC, ENS, IAM', 'Ingenieros de Red, Analistas SOC, CISO/RPO', 'Zero Trust, SASE, Automatización SOAR'],
            ['Calidad (QA)', 'Pruebas, accesibilidad, métricas de código', 'QA Engineers, Testers automatización', 'Shift-Left Testing, pruebas continuas'],
            ['Microinformática y CAU', 'Puesto de trabajo, UEM/MDM, soporte N1/N2', 'Técnicos Microinformática, Agentes Service Desk', 'ITSM autoservicio, DEX, UEM, soporte remoto'],
          ],
        },
      },
      {
        title: '2. Organización del CAU / Service Desk y niveles de soporte',
        content:
          'El Centro de Atención a Usuarios (CAU) o Service Desk constituye el Punto Único de Contacto (SPOC) entre el CSI y los usuarios finales (empleados públicos o ciudadanía/gestores). Su objetivo es restaurar la operación normal lo antes posible y canalizar peticiones de servicio mediante herramientas ITSM (ej. Jira Service Management, Remedy, ServiceNow, GLPI/iTop). Se estructura en niveles escalonados para maximizar la resolución en primer contacto (FCR) y proteger el tiempo de los especialistas.',
        keyPoints: [
          'Nivel 0 (Autoservicio): portales FAQ, chatbots, restablecimiento automático de contraseñas, catálogos de peticiones.',
          'Nivel 1 (CAU / Front-office): registro, categorización, priorización (Impacto × Urgencia), diagnóstico inicial y resolución de incidencias frecuentes (~60-75%).',
          'Nivel 2 (Soporte especializado): técnicos de sistemas, redes, microinformática avanzada o funcional de aplicaciones.',
          'Nivel 3 (Expertos / Ingeniería / Fabricantes): DBAs senior, arquitectos, desarrolladores o soporte del proveedor externo.',
        ],
      },
      {
        title: '3. Evolución operativa: Silos tradicionales vs. DevSecOps y SRE',
        content:
          'El modelo clásico de "muro de confusión" entre Desarrollo (que busca velocidad de cambio) y Sistemas/Operaciones (que busca estabilidad) genera retrasos, fallos en pase a producción y fricción. La respuesta moderna combina DevSecOps (integración continua, despliegue continuo, seguridad embebida desde el diseño y automatización de infraestructura como código) con SRE (Site Reliability Engineering, presupuestos de error, SLI/SLO y reducción del trabajo manual repetitivo o "toil"). En las AAPP, esta agilidad convive con la exigencia normativa de control de cambios y segregación de funciones.',
        keyPoints: [
          'Segregación de entornos obligatoria: Desarrollo -> Integración/QA -> Preproducción -> Producción (sin acceso directo de desarrolladores a datos reales de producción).',
          'Turnos de operación 24x7 / guardias localizadas para sistemas críticos (ej. emergencias 112, sanidad SAS, registros electrónicos).',
          'Métricas clave del CAU: FCR (First Contact Resolution), MTTR (Mean Time To Resolve), tasa de abandono, CSAT y cumplimiento de SLA.',
        ],
      },
    ],
    andalusiaSpecifics:
      'En la Junta de Andalucía, la gestión de estos centros se articula de forma centralizada a través de la ADA (integrando centros corporativos de procesos de datos y el Centro de Atención a Usuarios corporativo / CEGES en algunos ámbitos como el SAS, junto a redes de soporte microinformático provinciales y centros de operaciones de red y ciberseguridad como el SOC del CIAC en Málaga). Se combina personal funcionario propio (A1.2019, A2.2012, C1.2003) con contratos de servicios gestionados (factorías de software, CAU N1/N2 y operación de sistemas) bajo supervisión pública.',
    examTrapsAndHighYield: [
      'OJO examen: Diferenciar claramente los 4 tipos de mantenimiento software (ISO/IEC 14764 / Métrica v3): Correctivo (arreglar errores), Adaptativo (adaptar a nuevo entorno hardware/SO/norma), Perfectivo (añadir nuevas funcionalidades o mejorar rendimiento) y Preventivo (mejorar mantenibilidad futura / refactorizar).',
      'En un esquema de soporte multinivel, el SPOC (Single Point of Contact) es el Service Desk / CAU (Nivel 1), nunca deben saltar los usuarios directamente al Nivel 3.',
      'La prioridad de un ticket en el CAU se calcula habitualmente en función de la matriz Impacto × Urgencia (ITIL).',
      'Segregación de funciones (ENS / auditoría): quien desarrolla una aplicación no debe tener permisos de despliegue directo ni acceso privilegiado sin control en producción.',
    ],
    flashcards: [
      {
        front: '¿Cuáles son los 4 tipos de mantenimiento de software según la norma ISO/IEC 14764?',
        back: 'Correctivo (corregir fallos), Adaptativo (adaptar a cambios de entorno/normativa), Perfectivo (mejorar prestaciones o añadir funcionalidades) y Preventivo (reducir riesgo futuro y mejorar mantenibilidad).',
      },
      {
        front: '¿Qué significa SPOC y FCR en la gestión de un CAU / Service Desk?',
        back: 'SPOC = Single Point of Contact (punto único de contacto del usuario con TI); FCR = First Contact Resolution (porcentaje de incidencias resueltas en el primer contacto sin escalado).',
      },
      {
        front: '¿Cómo se distribuyen los niveles de soporte (N0 a N3) en un Centro de SI?',
        back: 'N0: autoservicio/chatbots; N1: CAU/registro y resolución básica; N2: soporte técnico/funcional especializado; N3: ingeniería profunda, DBAs, desarrollo o fabricante.',
      },
      {
        front: '¿Por qué es obligatoria la segregación entre entornos de desarrollo, preproducción y producción?',
        back: 'Para garantizar estabilidad operativa, integridad de los datos reales, protección de datos personales (RGPD) y control interno frente a accesos no autorizados o cambios no aprobados (ENS y auditoría).',
      },
    ],
    essayOutline: {
      introduction:
        'Definir el Centro de Sistemas de Información (CSI) como el motor operativo y técnico que materializa los servicios digitales de la organización, explicando la necesidad de equilibrar especialización funcional, seguridad (ENS) y agilidad operativa (10-12 líneas).',
      epigraphs: [
        {
          epigraph: '1. Organización interna y áreas técnicas de un Centro de SI',
          suggestedMinutes: 25,
          maxPoints: 9,
          mustInclude: [
            'Desarrollo y Mantenimiento (los 4 tipos de mantenimiento y Métrica v3/DevSecOps).',
            'Sistemas/CPD/Cloud, Bases de Datos (DBA) y Comunicaciones.',
            'Calidad (QA, pruebas y accesibilidad) y Seguridad (hardening, SOC, segregación de entornos).',
          ],
        },
        {
          epigraph: '2. Microinformática y Centro de Atención a Usuarios (CAU / Service Desk)',
          suggestedMinutes: 25,
          maxPoints: 8,
          mustInclude: [
            'Gestión del puesto de trabajo digital (UEM, parcheo, VDI, ciclo de vida hardware).',
            'El CAU como SPOC: proceso de atención, matriz Impacto × Urgencia.',
            'Soporte escalonado N0-N1-N2-N3 y métricas clave (FCR, MTTR, SLA, CSAT).',
          ],
        },
        {
          epigraph: '3. Funcionamiento moderno: procesos ITSM, DevSecOps y SRE',
          suggestedMinutes: 25,
          maxPoints: 8,
          mustInclude: [
            'Separación de entornos (DES-PRE-PRO) y gestión de cambios.',
            'Integración DevSecOps y cultura SRE (SLI/SLO, presupuestos de error, automatización).',
            'Colaboración entre personal funcionario y factorías/servicios externos contratados.',
          ],
        },
        {
          epigraph: '4. Particularidades en la Administración de la Junta de Andalucía',
          suggestedMinutes: 15,
          maxPoints: 5,
          mustInclude: [
            'Convergencia de servicios TIC en la ADA, puesto digital corporativo y CAU/soporte provincial.',
            'Operación crítica en sectores como Salud (SAS/CEGES), Justicia, Educación y Hacienda.',
          ],
        },
      ],
      andalusiaHook:
        'Destacar la complejidad de operar en Andalucía un parque de cientos de miles de puestos de trabajo distribuidos territorialmente en las 8 provincias (centros educativos, hospitales, delegaciones territoriales), combinando CAU unificado con soporte presencial provincial.',
      conclusion:
        'Subrayar que la eficacia de un CSI reside en la coordinación fluida entre todas sus áreas mediante procesos claros (ITIL), automatización y una atención centrada en la experiencia del usuario interno y del ciudadano.',
      oralDeliveryTips: [
        'Dedicar igual cuidado a las áreas "invisibles" (DBA, QA, Seguridad) que a las visibles (Desarrollo y CAU).',
        'Definir siempre correctamente los 4 tipos de mantenimiento SW y los niveles N0-N3 del CAU.',
        'Mencionar el papel de dirección y control de los funcionarios A1.2019 cuando el soporte N1/N2 o desarrollo está parcialmente externalizado.',
      ],
    },
  },
  {
    id: 'E07',
    code: 7,
    part: 'especifico',
    block: 'B1 · Gobernanza TIC y Transformación Digital JA',
    officialTitle:
      'Dirección y gestión proyectos TI: planificación estratégica, recursos, seguimiento, cuadros mando, toma decisiones. Técnicas predictivas (Gantt, PERT/CPM, PMBOK, PRINCE2) y gestión valor ganado (EVM).',
    examWeight: 'MUY ALTA',
    estimatedStudyMinutes: 195,
    executiveSummary:
      'La dirección y gestión de proyectos TI aplica conocimientos, habilidades, herramientas y técnicas para alcanzar los objetivos del proyecto dentro de las restricciones de alcance, tiempo, coste, calidad, recursos y riesgo (triple restricción ampliada). Coexisten enfoques predictivos o en cascada (PMBOK 6ª/7ª ed., PRINCE2, diagramas de Gantt, redes PERT/CPM con cálculo de camino crítico y holguras) con enfoques adaptativos/ágiles (Scrum, Kanban) e híbridos, cada vez más frecuentes en proyectos públicos. Para el control cuantitativo objetivo de desviaciones de plazo y coste destaca la Gestión del Valor Ganado (EVM - Earned Value Management), evaluando PV, EV, AC, CV, SV, CPI, SPI y estimaciones a la conclusión (EAC/ETC).',
    normativeAndStandards: [
      'PMI PMBOK Guide (6ª edición: 5 grupos de procesos × 10 áreas de conocimiento; 7ª edición: 12 principios y 8 dominios de desempeño)',
      'PRINCE2 (Projects IN Controlled Environments, Axelos/PeopleCert): 7 principios, 7 temas/prácticas y 7 procesos',
      'ISO 21502: Directrices para la dirección y gestión de proyectos',
      'Métrica v3 (Proceso de Planificación de SI y Gestión de Proyectos)',
      'Estándar PMI Practice Standard for Earned Value Management (EVM)',
    ],
    sections: [
      {
        title: '1. Ciclo de vida, planificación estratégica del proyecto y gestión de recursos',
        content:
          'Un proyecto es un esfuerzo temporal emprendido para crear un producto, servicio o resultado único. Desde la planificación estratégica (cartera/portfolio y programas) se aprueban los proyectos alineados con los objetivos de la organización, elaborando el Acta de Constitución (Project Charter) y descomponiendo el alcance mediante la EDT/WBS (Estructura de Desglose del Trabajo, regla del 100%). La gestión de recursos incluye estimación de esfuerzos (puntos función, COCOMO, juicio de expertos, estimación por tres puntos PERT), matriz de asignación de responsabilidades (RACI: Responsible, Accountable, Consulted, Informed) y nivelación de recursos.',
        keyPoints: [
          'En RACI solo puede haber exactamente una "A" (Accountable / Aprobador último) por cada actividad o entregable.',
          'Fórmula estimación PERT (3 puntos): t_e = (O + 4M + P) / 6, con desviación típica sigma = (P - O) / 6.',
          'Diferencia entre Portfolio (alineamiento estratégico), Programa (proyectos relacionados con sinergia) y Proyecto.',
        ],
      },
      {
        title: '2. Técnicas predictivas: Gantt, PERT/CPM, PMBOK y PRINCE2',
        content:
          'Los diagramas de Gantt (Henry Gantt) representan gráficamente las tareas frente al tiempo, dependencias (FS, SS, FF, SF) e hitos (duración 0). Las técnicas de grafos PERT (probabilístico, 3 estimaciones) y CPM (determinístico, Critical Path Method) determinan la duración mínima del proyecto identificando el Camino Crítico (secuencia de actividades con holgura total = 0; cualquier retraso en una tarea crítica retrasa el fin del proyecto). En cuanto a marcos metodológicos, PMBOK (PMI) es un cuerpo de conocimientos descriptivo orientado a procesos (6ª ed.) y principios/dominios (7ª ed.), mientras que PRINCE2 es un método prescriptivo basado en el Caso de Negocio continuo y la gestión por excepción.',
        keyPoints: [
          'Holgura Total (Total Float) = LS - ES = LF - EF. Holgura Libre (Free Float) = tiempo que una tarea puede retrasarse sin retrasar el ES de ninguna sucesora.',
          'Compresión del cronograma: Crashing (añadir recursos aumentando coste) vs. Fast Tracking (solapar tareas secuenciales aumentando riesgo/retrabajo).',
          'Los 7 Principios de PRINCE2: Justificación comercial continua, Aprender de la experiencia, Roles y responsabilidades definidos, Gestión por fases, Gestión por excepción, Enfoque en los productos y Adaptación al entorno.',
        ],
        table: {
          headers: ['Marco / Técnica', 'Enfoque principal', 'Elementos distintivos', 'Uso óptimo en AAPP'],
          rows: [
            ['PMBOK (PMI)', 'Guía de buenas prácticas y dominios de desempeño', 'EDT/WBS, Acta Constitución, Registro Riesgos, 49 procesos (v6) / 8 dominios (v7)', 'Proyectos complejos con múltiples contratistas y control formal'],
            ['PRINCE2', 'Metodología estructurada orientada a gobernanza', 'Business Case continuo, Junta de Proyecto, Tolerancias y Gestión por Excepción', 'Ideal en AAPP por separación clara entre Junta directiva y Jefe de Proyecto'],
            ['Diagrama de Gantt', 'Visualización temporal de tareas e hitos', 'Barras temporales, dependencias, línea base vs. progreso real', 'Seguimiento ejecutivo, comunicación y pliegos de contratación'],
            ['PERT / CPM', 'Cálculo matemático de ruta crítica y holguras', 'Pasada adelante (ES/EF), pasada atrás (LS/LF), holgura total/libre', 'Planificación de migraciones críticas, despliegues y obras TIC'],
          ],
        },
      },
      {
        title: '3. Gestión del Valor Ganado (EVM - Earned Value Management)',
        content:
          'El método EVM integra alcance, cronograma y coste en un único sistema cuantitativo objetivo para medir el desempeño y proyectar el resultado final del proyecto. Parte de tres magnitudes base en la fecha de corte: PV (Planned Value / BCWS), EV (Earned Value / BCWP) y AC (Actual Cost / ACWP), comparándolas frente al BAC (Budget At Completion).',
        keyPoints: [
          'Varianzas (positivo = favorable, negativo = desfavorable): CV = EV - AC (Cost Variance); SV = EV - PV (Schedule Variance).',
          'Índices (> 1 favorable, < 1 desfavorable): CPI = EV / AC (eficiencia en coste); SPI = EV / PV (eficiencia en plazo).',
          'Pronósticos (Forecasting): EAC = BAC / CPI (si la tendencia de CPI continúa); EAC = AC + (BAC - EV) (si el desvío fue atípico); ETC = EAC - AC; VAC = BAC - EAC.',
          'TCPI (To-Complete Performance Index) = (BAC - EV) / (BAC - AC): rendimiento futuro necesario para cumplir el presupuesto.',
        ],
        table: {
          headers: ['Métrica EVM', 'Fórmula', 'Interpretación favorable', 'Interpretación desfavorable'],
          rows: [
            ['CV (Varianza de Coste)', 'EV - AC', 'CV > 0 (bajo presupuesto)', 'CV < 0 (sobrecoste)'],
            ['SV (Varianza de Cronograma)', 'EV - PV', 'SV > 0 (adelantado)', 'SV < 0 (retrasado)'],
            ['CPI (Índice Desempeño Coste)', 'EV / AC', 'CPI > 1 (eficiente)', 'CPI < 1 (ineficiente, gasta más de lo ganado)'],
            ['SPI (Índice Desempeño Plazo)', 'EV / PV', 'SPI > 1 (avanza más rápido)', 'SPI < 1 (retraso respecto al plan)'],
            ['EAC (Est. a la Conclusión)', 'BAC / CPI (típico)', 'EAC <= BAC', 'EAC > BAC (desviación esperada)'],
          ],
        },
      },
      {
        title: '4. Seguimiento, cuadros de mando de proyecto y toma de decisiones',
        content:
          'El seguimiento efectivo combina hitos verificables (entregables aceptados, no mero % subjetivo de avance), informes de estado (Stoplight / RAG: Red-Amber-Green), análisis de riesgos activos (matriz Probabilidad × Impacto y cálculo EMV = P × I), registro de problemas/impedimentos y control integrado de cambios (CCB - Change Control Board). En entornos públicos sometidos a la LCSP, cualquier modificación del alcance, plazo o presupuesto requiere estricta trazabilidad administrativa para evitar modificaciones contractuales irregulares.',
        keyPoints: [
          'Enfoque híbrido en AAPP: gobierno predictivo por fases e hitos contractuales (PRINCE2/PMBOK) combinado con iteraciones Scrum/Kanban en la construcción del software.',
          'Gestión de riesgos: estrategias ante amenazas (Evitar, Transferir, Mitigar, Aceptar) y ante oportunidades (Explotar, Compartir, Mejorar, Aceptar).',
        ],
      },
    ],
    andalusiaSpecifics:
      'En la Junta de Andalucía, la dirección de proyectos TI por parte de personal A1.2019 se ejerce frecuentemente actuando como Responsable del Contrato (art. 62 LCSP) frente a adjudicatarios externos, combinando metodologías propias de la ADA (oficina técnica de proyectos / PMO, gestión de demanda corporativa y estándares de calidad/ENS) con entregas incrementales adaptadas al control presupuestario y fiscalización de la Intervención General.',
    examTrapsAndHighYield: [
      'CLÁSICO DE TEST Y SUPUESTO: Si EV = 80.000 €, PV = 100.000 € y AC = 90.000 €, entonces CV = -10.000 € (sobrecoste), SV = -20.000 € (retraso), CPI = 0,89 y SPI = 0,80. ¡EV SIEMPRE va primero en las restas (EV-AC, EV-PV) y en el numerador de los índices (EV/AC, EV/PV)!',
      'En PERT, la varianza de una actividad es [(P - O) / 6]^2, y la varianza del proyecto es la suma de las varianzas de las actividades del camino crítico (NO se suman las desviaciones típicas directamente).',
      'Diferencia entre Crashing (añade recursos -> sube coste, riesgo moderado) y Fast Tracking (ejecuta en paralelo actividades secuenciales -> no añade coste inicial, sube riesgo de retrabajo).',
      'En PRINCE2, la "gestión por excepción" significa que cada nivel delega autoridad dentro de unas tolerancias (tiempo, coste, alcance, calidad, riesgo, beneficio) y solo escala si se prevé superarlas.',
    ],
    flashcards: [
      {
        front: '¿Cómo se calculan CV, SV, CPI y SPI en EVM?',
        back: 'CV = EV - AC; SV = EV - PV; CPI = EV / AC; SPI = EV / PV. (El Valor Ganado EV siempre va primero o en el numerador).',
      },
      {
        front: '¿Cuál es la fórmula PERT de duración esperada y desviación estándar?',
        back: 't_e = (O + 4M + P) / 6; desviación típica sigma = (P - O) / 6.',
      },
      {
        front: '¿Qué diferencia hay entre Holgura Total y Holgura Libre en CPM?',
        back: 'Holgura Total es lo que puede retrasarse una tarea sin retrasar el fin del proyecto (LS - ES). Holgura Libre es lo que puede retrasarse sin retrasar el inicio temprano (ES) de ninguna tarea sucesora.',
      },
      {
        front: '¿Qué son Crashing y Fast Tracking en la compresión de cronogramas?',
        back: 'Crashing añade recursos a tareas críticas (aumenta coste); Fast Tracking solapa fases o tareas que normalmente eran secuenciales (aumenta el riesgo).',
      },
      {
        front: '¿Cuáles son las 4 estrategias de respuesta ante riesgos negativos (amenazas) en PMBOK?',
        back: 'Evitar (eliminar la amenaza), Transferir (trasladar impacto a tercero, ej. seguro/penalización), Mitigar (reducir probabilidad o impacto) y Aceptar (activa con reserva o pasiva).',
      },
    ],
    essayOutline: {
      introduction:
        'Presentar la dirección de proyectos TI como disciplina crítica para transformar iniciativas estratégicas en servicios públicos tangibles dentro de restricciones estrictas de plazo, presupuesto, calidad y legalidad contractual (10-12 líneas).',
      epigraphs: [
        {
          epigraph: '1. Fundamentos, planificación estratégica del proyecto y gestión de recursos',
          suggestedMinutes: 20,
          maxPoints: 6,
          mustInclude: [
            'Relación Portfolio-Programa-Proyecto y Acta de Constitución.',
            'EDT/WBS (regla del 100%), estimaciones (PERT) y matriz RACI.',
          ],
        },
        {
          epigraph: '2. Técnicas predictivas de planificación: Gantt, PERT/CPM, PMBOK y PRINCE2',
          suggestedMinutes: 25,
          maxPoints: 9,
          mustInclude: [
            'Diagrama de Gantt, dependencias e hitos; redes PERT/CPM, camino crítico y holguras (total/libre).',
            'Técnicas de compresión (Crashing y Fast Tracking).',
            'Comparativa PMBOK (procesos/dominios) vs. PRINCE2 (principios, Business Case, gestión por excepción).',
          ],
        },
        {
          epigraph: '3. Seguimiento cuantitativo mediante Gestión del Valor Ganado (EVM)',
          suggestedMinutes: 25,
          maxPoints: 9,
          mustInclude: [
            'Conceptos base: PV, EV, AC y BAC.',
            'Varianzas (CV, SV) e índices de desempeño (CPI, SPI) con interpretación.',
            'Proyecciones a futuro (EAC, ETC, VAC, TCPI) y cuadros de mando / control de cambios.',
          ],
        },
        {
          epigraph: '4. Toma de decisiones y singularidades de la gestión TI en la Junta de Andalucía',
          suggestedMinutes: 20,
          maxPoints: 6,
          mustInclude: [
            'Gestión de riesgos (matriz P×I, estrategias) y control de cambios en contratos públicos (LCSP, Responsable del Contrato).',
            'Modelos híbridos (marco predictivo en gobernanza/PMO de la ADA + ejecución ágil) y cuadros de mando directivos.',
          ],
        },
      ],
      andalusiaHook:
        'Vincular la figura del jefe de proyecto TI en la Junta de Andalucía con el rol legal de Responsable del Contrato (art. 62 LCSP) dentro de la PMO de la ADA, donde EVM y PRINCE2 aportan objetividad frente a desviaciones de adjudicatarios externos.',
      conclusion:
        'Recalcar que ninguna herramienta sustituye al juicio directivo, pero la combinación de planificación rigurosa (PERT/WBS), control objetivo (EVM) y gobernanza adaptada (PRINCE2/híbrido) minimiza el fracaso de los grandes proyectos TI públicos.',
      oralDeliveryTips: [
        'Incluir un mini ejemplo numérico resuelto de EVM (PV, EV, AC -> CV, SV, CPI, SPI, EAC) durante el desarrollo escrito/oral: impresiona enormemente al tribunal.',
        'Explicar claramente por qué el camino crítico puede cambiar si se consumen holguras o se aplica Crashing.',
        'Conectar la gestión de cambios con las restricciones de modificación contractual de la LCSP.',
      ],
    },
  },
  {
    id: 'E08',
    code: 8,
    part: 'especifico',
    block: 'B1 · Gobernanza TIC y Transformación Digital JA',
    officialTitle:
      'Planificación y control TIC: gestión servicios e infraestructuras, valor negocio, SLAs/OLAs, gestión incidencias/problemas, marcos ITIL 4 y COBIT 2019, métricas.',
    examWeight: 'MUY ALTA',
    estimatedStudyMinutes: 195,
    executiveSummary:
      'La planificación y control TIC garantiza que las infraestructuras y servicios tecnológicos entreguen valor continuo al negocio/ciudadanía de forma fiable, segura y coste-eficiente. Dos marcos internacionales lideran este ámbito de forma complementaria: COBIT 2019 (ISACA), orientado al gobierno y gestión integral de la Información y Tecnología en la empresa (cascada de metas, 40 objetivos en 5 dominios EDM/APO/BAI/DSS/MEA y componentes del sistema de gobierno), e ITIL 4 (Axelos), estándar de facto para la Gestión de Servicios de TI (ITSM), basado en la co-creación de valor, el Sistema de Valor del Servicio (SVS), la Cadena de Valor del Servicio (SVC), 7 principios guía, 4 dimensiones y 34 prácticas (destacando gestión de incidentes, problemas, cambios, nivel de servicio y disponibilidad). La articulación operativa exige acuerdos formalizados (SLA, OLA, UC) respaldados por métricas cuantitativas.',
    normativeAndStandards: [
      'ITIL 4 Foundation / Managing Professional (Axelos): SVS, SVC, 4 dimensiones, 7 principios guía y 34 prácticas',
      'ISO/IEC 20000-1:2018: Sistema de Gestión de Servicios (SGS) de TI',
      'COBIT 2019 (ISACA): Framework Introduction & Methodology / Governance & Management Objectives',
      'ISO/IEC 38500 (Gobernanza de TI) y DevOps / SRE (SLI, SLO, Error Budgets)',
    ],
    sections: [
      {
        title: '1. ITIL 4: Sistema de Valor del Servicio, Principios y Dimensiones',
        content:
          'ITIL 4 evoluciona desde los procesos rígidos en ciclo de vida de ITIL v3 hacia un enfoque holístico centrado en la co-creación de valor. El núcleo es el Sistema de Valor del Servicio (SVS), integrado por: Oportunidad/Demanda (entrada), Principios Guía, Gobernanza, Cadena de Valor del Servicio (SVC), Prácticas (34 prácticas agrupadas en generales, de servicio y técnicas), Mejora Continua y Valor (salida). La SVC contiene 6 actividades interconectadas: Planificar, Mejorar, Involucrar (Engage), Diseño y Transición, Obtener/Construir, y Entregar y Soportar. Todo ello debe equilibrar las 4 Dimensiones de la gestión del servicio: (1) Organizaciones y personas, (2) Información y tecnología, (3) Socios y proveedores, y (4) Flujos de valor y procesos (afectados por factores externos PESTLE).',
        keyPoints: [
          'Los 7 Principios Guía de ITIL 4: Enfocarse en el valor; Empezar donde se está; Progresar iterativamente con retroalimentación; Colaborar y promover visibilidad; Pensar y trabajar holísticamente; Mantenerlo simple y práctico; Optimizar y automatizar.',
          'Diferencia entre Incident Management (restaurar el servicio normal lo antes posible), Problem Management (investigar y eliminar la causa raíz de uno o más incidentes; Error Conocido en KEDB) y Change Enablement (antes Change Management: cambios estándar, normales y de emergencia).',
        ],
        table: {
          headers: ['Concepto ITSM / ITIL 4', 'Definición y propósito', 'Ejemplo práctico en Administración'],
          rows: [
            ['Incidente', 'Interrupción no planificada o reducción de calidad de un servicio', 'Caída de Port@firmas o lentitud extrema en VeAja'],
            ['Problema', 'Causa o causa potencial de uno o más incidentes', 'Fuga de memoria en servidor de aplicaciones Java que tumba Port@firmas cada lunes'],
            ['Error Conocido (Known Error)', 'Problema analizado con causa raíz identificada y solución temporal (workaround)', 'Reiniciar pool cada 12h hasta aplicar parche v4.2 registrado en KEDB'],
            ['Petición de servicio (Service Request)', 'Solicitud estándar predefinida de un usuario (no es fallo)', 'Alta de usuario en GIRO o solicitud de certificado de empleado'],
            ['Habilitación del cambio (Change)', 'Adición, modificación o eliminación de cualquier elemento que pueda afectar a los servicios', 'Actualización de versión del SGBD (cambio normal evaluado por CAB)'],
          ],
        },
      },
      {
        title: '2. Acuerdos de Nivel de Servicio: SLA, OLA y UC',
        content:
          'El control de los servicios TIC requiere compromisos medibles entre proveedor y cliente. El SLA (Service Level Agreement) es el acuerdo formal entre el proveedor TIC y el cliente/negocio que define servicios, niveles de disponibilidad, tiempos de respuesta/resolución (TR/TRS) y penalizaciones o créditos. Para cumplir el SLA, el proveedor TI establece OLAs (Operational Level Agreements) internos entre sus propios equipos (ej. Redes con Sistemas y DBA) y UCs (Underpinning Contracts) con proveedores externos (ej. operadora de telecomunicaciones o fabricante de hardware). En ingeniería SRE moderna se complementa con SLI (indicador medido), SLO (objetivo interno más estricto que el SLA) y Presupuesto de Error.',
        keyPoints: [
          'Regla de alineamiento: los OLA y UC deben tener objetivos iguales o más exigentes que el SLA comprometido con el cliente.',
          'Diferencia entre Tiempo de Respuesta (desde notificación hasta atención inicial) y Tiempo de Resolución (hasta restauración del servicio).',
          'Disponibilidad (%) = [(Tiempo total acordado - Tiempo de indisponibilidad) / Tiempo total acordado] × 100. Un 99,9% anual equivale a ~8,76 horas de caída al año; un 99,99% a ~52,6 minutos.',
        ],
      },
      {
        title: '3. Marco COBIT 2019: Gobierno y Gestión de I&T',
        content:
          'COBIT 2019 (Control Objectives for Information and Related Technologies) es un marco integral de gobierno y gestión de la información y tecnología empresarial publicado por ISACA. Se basa en 6 principios para un sistema de gobierno y 3 principios para un marco de gobierno, utiliza una cascada de metas (Necesidades de partes interesadas -> Metas empresariales -> Metas de alineamiento -> Objetivos de gobierno y gestión) y organiza 40 objetivos en 5 dominios: EDM (Evaluar, Dirigir y Monitorizar: 5 objetivos de Gobierno) y 4 dominios de Gestión: APO (Alinear, Planificar y Organizar: 14), BAI (Construir, Adquirir e Implementar: 11), DSS (Entregar, Dar Servicio y Soporte: 6) y MEA (Monitorizar, Evaluar y Valorar: 4). Incluye además áreas prioritarias (Focus Areas) y factores de diseño para adaptar el sistema de gobierno.',
        keyPoints: [
          'Los 7 componentes de un sistema de gobierno COBIT 2019: Procesos; Estructuras organizativas; Principios, políticas y marcos; Información; Cultura, ética y comportamiento; Personas, habilidades y competencias; Servicios, infraestructura y aplicaciones.',
          'COBIT 2019 adopta niveles de capacidad (0 a 5, basado en CMMI) para procesos individuales y niveles de madurez para áreas focales.',
          'Complementariedad: COBIT define QUÉ controlar y gobernar a nivel corporativo; ITIL detalla CÓMO operar y prestar los servicios TI.',
        ],
        table: {
          headers: ['Dominio COBIT 2019', 'Naturaleza', 'Nº Objetivos', 'Foco principal'],
          rows: [
            ['EDM (Evaluar, Dirigir, Monitorizar)', 'Gobierno', '5', 'Valor, riesgos, recursos y partes interesadas'],
            ['APO (Alinear, Planificar, Organizar)', 'Gestión', '14', 'Estrategia, arquitectura, portfolio, presupuesto, RRHH, calidad, seguridad'],
            ['BAI (Construir, Adquirir, Implementar)', 'Gestión', '11', 'Requisitos, soluciones, cambios, capacidad, activos, proyectos'],
            ['DSS (Entregar, Dar Servicio, Soporte)', 'Gestión', '6', 'Operaciones, incidencias/peticiones, problemas, continuidad, seguridad'],
            ['MEA (Monitorizar, Evaluar, Valorar)', 'Gestión', '4', 'Desempeño, control interno, cumplimiento normativo y aseguramiento'],
          ],
        },
      },
      {
        title: '4. Métricas de fiabilidad, capacidad y control de infraestructuras',
        content:
          'Para gobernar el rendimiento de servicios e infraestructuras se emplean métricas estandarizadas de fiabilidad (MTBF: Mean Time Between Failures; MTTR: Mean Time To Repair/Restore; MTTF: Mean Time To Failure; MTTA: Mean Time To Acknowledge), métricas de capacidad y utilización (CPU, IOPS, ancho de banda, saturación) y métricas de gestión de cambios (tasa de cambios fallidos, cambios de emergencia). La relación de disponibilidad teórica viene dada por A = MTBF / (MTBF + MTTR).',
        keyPoints: [
          'MTBF = MTTF + MTTR (en sistemas reparables, aunque en la práctica suele aproximarse al tiempo medio entre fallos).',
          'Métricas DORA (DevOps Research and Assessment): Frecuencia de despliegue, Lead Time for Changes, Change Failure Rate y Time to Restore Service (MTTR).',
        ],
      },
    ],
    andalusiaSpecifics:
      'La Junta de Andalucía aplica los principios de ITIL y COBIT tanto en la operación interna de la ADA como en la redacción de Pliegos de Prescripciones Técnicas (PPT) para contratos de operación, mantenimiento y CAU. Es habitual exigir ANS/SLAs estrictos (ej. disponibilidad 99,9% en ventanillas críticas como VeAja o @ries, tiempos de respuesta N1/N2/N3 y penalidades económicas vinculadas al incumplimiento mensual de indicadores), así como sistemas ITSM corporativos y el cumplimiento de ISO 20000 en proveedores críticos.',
    examTrapsAndHighYield: [
      'CLÁSICO: No confundir SLA (Acuerdo de Nivel de Servicio con el cliente/negocio), OLA (Acuerdo de Nivel Operacional entre equipos internos del mismo proveedor TI) y UC (Underpinning Contract o contrato de soporte con un proveedor externo).',
      'En ITIL 4, el "Incidente" busca restaurar el servicio lo más rápido posible (incluso con un workaround); el "Problema" busca la causa raíz y su solución definitiva.',
      'En COBIT 2019 hay 40 objetivos (5 de Gobierno en EDM + 35 de Gestión en APO/BAI/DSS/MEA), mientras que COBIT 5 tenía 37 procesos. Además, COBIT 2019 usa CMMI (niveles 0-5) en lugar de ISO 15504.',
      'Disponibilidad: 99,9% ("tres nueves") ≈ 8,76 horas de parada al año (~43,8 min/mes); 99,99% ("cuatro nueves") ≈ 52,6 minutos al año.',
      'En ITIL 4 son 4 dimensiones, 7 principios guía, 6 actividades de la SVC y 34 prácticas.',
    ],
    flashcards: [
      {
        front: '¿Qué diferencia existe entre SLA, OLA y UC en gestión de servicios TI?',
        back: 'SLA es el acuerdo con el cliente/negocio; OLA es el acuerdo operativo entre equipos internos de TI para sustentar el SLA; UC (Underpinning Contract) es el contrato con un proveedor externo.',
      },
      {
        front: '¿Cuál es la diferencia fundamental entre Gestión de Incidentes y Gestión de Problemas en ITIL 4?',
        back: 'Incidentes busca restaurar la operación normal del servicio lo antes posible (minimizando impacto); Problemas investiga la causa raíz de uno o más incidentes para prevenir recurrencias o documentar workarounds (Error Conocido).',
      },
      {
        front: '¿Cuáles son los 5 dominios de COBIT 2019 y cuántos objetivos contiene cada uno?',
        back: 'EDM (5, Gobierno), APO (14, Gestión), BAI (11, Gestión), DSS (6, Gestión) y MEA (4, Gestión). Total: 40 objetivos.',
      },
      {
        front: '¿Qué indican MTBF, MTTR y MTTA?',
        back: 'MTBF: tiempo medio entre fallos; MTTR: tiempo medio de reparación/restauración; MTTA: tiempo medio hasta el acuse/reconocimiento del incidente. Disponibilidad A = MTBF / (MTBF + MTTR).',
      },
      {
        front: '¿Cuáles son las 4 dimensiones de la gestión del servicio en ITIL 4?',
        back: '1) Organizaciones y personas, 2) Información y tecnología, 3) Socios y proveedores, 4) Flujos de valor y procesos.',
      },
    ],
    essayOutline: {
      introduction:
        'Exponer cómo la entrega de valor TIC sostenido exige pasar de actuaciones reactivas a un sistema planificado y controlado de servicios e infraestructuras, combinando el marco de gobierno COBIT 2019 con el marco de gestión de servicios ITIL 4 (10-12 líneas).',
      epigraphs: [
        {
          epigraph: '1. Planificación, control y valor de negocio de servicios e infraestructuras TIC',
          suggestedMinutes: 20,
          maxPoints: 6,
          mustInclude: [
            'Alineamiento con el valor de negocio y ciclo de mejora continua.',
            'Acuerdos de servicio: jerarquía y contenido de SLA, OLA y UC (y relación con SLI/SLO).',
          ],
        },
        {
          epigraph: '2. Marco ITIL 4 y procesos operativos críticos (Incidentes, Problemas, Cambios)',
          suggestedMinutes: 25,
          maxPoints: 9,
          mustInclude: [
            'Arquitectura ITIL 4: SVS, 4 Dimensiones, 7 Principios Guía y Cadena de Valor (SVC).',
            'Gestión de Incidentes vs. Problemas (KEDB, workaround) vs. Habilitación del Cambio (estándar, normal, emergencia) y ISO/IEC 20000.',
          ],
        },
        {
          epigraph: '3. Marco COBIT 2019 y sinergia con ITIL',
          suggestedMinutes: 25,
          maxPoints: 8,
          mustInclude: [
            'Principios, cascada de metas y 7 componentes del sistema de gobierno.',
            'Los 5 dominios y 40 objetivos (EDM, APO, BAI, DSS, MEA) y evaluación por niveles de capacidad CMMI.',
            'Complementariedad COBIT (qué gobernar/controlar) + ITIL (cómo operar servicios).',
          ],
        },
        {
          epigraph: '4. Métricas de control TIC y aplicación práctica en la Junta de Andalucía',
          suggestedMinutes: 20,
          maxPoints: 7,
          mustInclude: [
            'Fórmulas y significado de disponibilidad (99,9%/99,99%), MTBF, MTTR, MTTA, FCR y métricas DORA.',
            'Aplicación de SLAs en pliegos LCSP y centros de operación/CAU de la ADA.',
          ],
        },
      ],
      andalusiaHook:
        'Destacar el uso de Acuerdos de Nivel de Servicio (ANS/SLA) e indicadores cuantitativos en los pliegos de contratación pública de la Junta de Andalucía (LCSP) para controlar servicios críticos externalizados (CAU, mantenimiento de sistemas, RCJA y SOC).',
      conclusion:
        'Concluir que COBIT 2019 e ITIL 4 no compiten sino que se potencian: la gobernanza sin prácticas operativas queda en papel mojado, y la operación sin métricas ni acuerdos claros deviene en ineficiencia.',
      oralDeliveryTips: [
        'Dibujar claramente la relación triangular Cliente --(SLA)--> TI --(OLA)--> Equipos internos / TI --(UC)--> Proveedores externos.',
        'Recordar las cifras exactas de COBIT 2019 (40 objetivos, 5 dominios, 7 componentes) e ITIL 4 (4 dimensiones, 7 principios, 6 actividades SVC, 34 prácticas).',
        'Añadir la fórmula de disponibilidad A = MTBF / (MTBF + MTTR) con el equivalente en horas de caída para 99,9% y 99,99%.',
      ],
    },
  },
  {
    id: 'E09',
    code: 9,
    part: 'especifico',
    block: 'B1 · Gobernanza TIC y Transformación Digital JA',
    officialTitle:
      'Auditoría informática: concepto, contenidos, administración, planeamiento, organización, infraestructura técnica y prácticas operativas (ISACA, COBIT, ISO 19011, auditoría ENS).',
    examWeight: 'ALTA',
    estimatedStudyMinutes: 165,
    executiveSummary:
      'La auditoría informática (o auditoría de sistemas de información) es el examen objetivo, sistemático e independiente de las evidencias relativas a los sistemas de información, controles internos, procesos y cumplimiento normativo de una organización, con el fin de emitir una opinión técnica sobre su eficacia, eficiencia, fiabilidad y seguridad. Se rige por marcos profesionales como ITAF (ISACA), el estándar de auditoría de sistemas de gestión ISO 19011, los requisitos de evaluación de conformidad ISO/IEC 17021 / 27006, el marco de control COBIT y, de manera obligatoria en las Administraciones Públicas españolas, las auditorías bienales de seguridad exigidas por el Esquema Nacional de Seguridad (ENS, art. 31 RD 311/2022 y Guía CCN-STIC-802).',
    normativeAndStandards: [
      'ISACA ITAF (Information Technology Assurance Framework) y Certificación CISA',
      'UNE-EN ISO 19011:2018: Directrices para la auditoría de los sistemas de gestión',
      'Real Decreto 311/2022, de 3 de mayo, Esquema Nacional de Seguridad (art. 31 Auditoría de la seguridad y Anexo III) y Guía CCN-STIC-802',
      'COBIT 2019 (MEA02/MEA03/MEA04) y Marco de Control Interno COSO',
      'Reglamento (UE) 2016/679 (RGPD) y LOPDGDD (auditorías de protección de datos / EIPD)',
      'Ley Orgánica 2/1982 (Tribunal de Cuentas) y Ley 1/1988 de la Cámara de Cuentas de Andalucía / Intervención General de la Junta de Andalucía (IGJA)',
    ],
    sections: [
      {
        title: '1. Concepto, tipología, principios y administración de la función de auditoría',
        content:
          'La auditoría informática evalúa si los activos de información están salvaguardados, si los datos mantienen su integridad, si el sistema opera eficientemente y si cumple las leyes y políticas aplicables. Por su origen puede ser interna (función independiente dentro de la organización, tercera línea de defensa según el modelo de las Tres Líneas del IIA) o externa (realizada por terceros acreditados u órganos de control externo como la Cámara de Cuentas). Por su objeto abarca auditoría de controles generales de TI (ITGC), controles de aplicación, auditoría de seguridad/técnica (pentesting, revisión de configuración), auditoría de desarrollo/proyectos, auditoría de cumplimiento (ENS, RGPD) y auditoría forense.',
        keyPoints: [
          'Principios de auditoría según ISO 19011 (7 principios): Integridad, Presentación imparcial, Debido cuidado profesional, Confidencialidad, Independencia, Enfoque basado en la evidencia y Enfoque basado en riesgos.',
          'Modelo de las Tres Líneas (IIA): 1ª línea (gestión operativa/propietarios del riesgo), 2ª línea (cumplimiento, riesgos, seguridad ENS) y 3ª línea (Auditoría Interna independiente).',
          'Tipos de controles evaluados: Preventivos, Detectivos y Correctivos (además de disuasorios o compensatorios).',
        ],
      },
      {
        title: '2. Planeamiento, metodología y ejecución (ISACA / ISO 19011)',
        content:
          'El proceso de auditoría se estructura en fases secuenciales rigurosas: (1) Planificación basada en riesgos (definición de alcance, objetivos, criterios, equipo y programa de auditoría), (2) Trabajo de campo y obtención de evidencias (entrevistas, revisión documental, observación, muestreo estadístico o de juicio, pruebas sustantivas y pruebas de cumplimiento/controles, uso de CAATs - Computer Assisted Audit Techniques), (3) Evaluación de hallazgos y calificación de deficiencias, (4) Elaboración del Informe de Auditoría (opinión: favorable/limpia, con salvedades, desfavorable o denegada; recomendaciones clasificadas por criticidad), y (5) Seguimiento de planes de acción/remediación.',
        keyPoints: [
          'Pruebas de cumplimiento (¿funciona el control?) vs. Pruebas sustantivas (¿es exacto/integro el dato o transacción?).',
          'Evidencia de auditoría: debe ser suficiente (cantidad) y competente/apropiada (calidad, relevancia y fiabilidad). Jerarquía: evidencia directa observada por el auditor > confirmaciones externas > documentos internos.',
          'Uso de CAATs (ej. ACL, IDEA, scripts SQL/Python, analizadores de logs, escáneres de vulnerabilidades) para auditar el 100% de poblaciones de datos en lugar de pequeñas muestras.',
        ],
        table: {
          headers: ['Tipo de prueba / técnica', 'Finalidad', 'Ejemplo práctico en AAPP'],
          rows: [
            ['Prueba de cumplimiento (o de control)', 'Verificar si un control existe y se aplica de forma efectiva', 'Comprobar sobre 30 altas de usuarios si todas tienen autorización firmada del responsable'],
            ['Prueba sustantiva', 'Verificar la integridad, exactitud y validez directa de transacciones o saldos', 'Cruzar nóminas pagadas en GIRO con registros activos de personal para detectar pagos duplicados'],
            ['CAAT (Técnica asistida por ordenador)', 'Análisis masivo automatizado de ficheros, logs o configuraciones', 'Script que revisa el 100% de cuentas en Active Directory con contraseña que no expira o sin MFA'],
          ],
        },
      },
      {
        title: '3. Infraestructura técnica de la auditoría informática',
        content:
          'El auditor informático no puede limitarse a revisar papel o políticas: necesita herramientas técnicas especializadas y entornos controlados para verificar la realidad operativa. Esto incluye analizadores de vulnerabilidades y configuración (compliance scanners contra guías CCN-STIC o benchmarks CIS), herramientas de análisis de red y tráfico, herramientas SIEM/análisis de logs, software CAAT de análisis masivo de datos, kits forenses (adquisición bit a bit con bloqueo de escritura y cálculo de hash SHA-256 para cadena de custodia) y plataformas GRC (Governance, Risk & Compliance) como INES / PILAR / CARMEN.',
        keyPoints: [
          'Cadena de custodia en auditoría forense: preservación íntegra mediante hashes criptográficos (SHA-256) y actas detalladas de recogida.',
          'Importancia de verificar "lo configurado" frente a "lo documentado" (drift de configuración).',
        ],
      },
      {
        title: '4. Auditoría del Esquema Nacional de Seguridad (ENS, RD 311/2022)',
        content:
          'El art. 31 del RD 311/2022 (ENS) establece la obligatoriedad de someter los sistemas de información a una auditoría ordinaria regular al menos cada DOS AÑOS (y de forma extraordinaria siempre que se realicen modificaciones sustanciales en la adecuación al ENS). Según la categoría del sistema (Anexo I): los sistemas de categoría BÁSICA pueden sustituir la auditoría por una autoevaluación documentada; los sistemas de categoría MEDIA y ALTA requieren auditoría formal (con evidencias detalladas según la Guía CCN-STIC-802). Para la obtención de la Certificación de Conformidad con el ENS (obligatoria en categoría Media y Alta, especialmente para proveedores externos), la auditoría debe ser realizada por una entidad acreditada por ENAC bajo ISO/IEC 17021 / 17065.',
        keyPoints: [
          'Periodicidad ENS: cada 2 años (ordinaria) y tras modificaciones sustanciales (extraordinaria).',
          'Categoría BÁSICA -> Declaración de Conformidad (basta autoevaluación). Categoría MEDIA y ALTA -> Auditoría formal y Certificación de Conformidad (Distintivo ENS).',
          'Dictamen de auditoría ENS (Guía CCN-STIC-802): clasifica no conformidades en Mayores, Menores u Observaciones, y requiere un plan de acciones correctivas.',
        ],
      },
    ],
    andalusiaSpecifics:
      'En la Junta de Andalucía convergen tres planos de auditoría TIC: (1) las auditorías de cumplimiento ENS y seguridad técnica supervisadas por el Centro de Ciberseguridad de Andalucía (CIAC) y la ADA, utilizando herramientas metodológicas CCN como PILAR/INES/LUCIA; (2) el control financiero, de legalidad y de sistemas de información (ej. GIRO) ejercido por la Intervención General de la Junta de Andalucía (IGJA); y (3) la fiscalización externa por la Cámara de Cuentas de Andalucía, que audita regularmente sistemas informáticos críticos, contratación TIC y adecuación al ENS.',
    examTrapsAndHighYield: [
      'CLÁSICO ENS (RD 311/2022, art. 31): La auditoría regular del ENS se realiza al menos cada DOS AÑOS (antes en RGPD/LOPD antigua también se hablaba de 2 años, ¡no confundir!). En categoría BÁSICA basta autoevaluación; en MEDIA y ALTA es obligatoria auditoría formal.',
      'No confundir "prueba de cumplimiento" (prueba el control) con "prueba sustantiva" (prueba la transacción o dato en sí).',
      'El auditor informático debe mantener independencia y objetividad: NUNCA debe diseñar ni implementar los controles o sistemas que posteriormente vaya a auditar.',
      'En el muestreo de auditoría, el riesgo de muestreo puede reducirse aumentando el tamaño de la muestra o usando CAATs sobre el 100% de la población, pero el riesgo ajeno al muestreo (error humano del auditor) no desaparece con mayor muestra.',
    ],
    flashcards: [
      {
        front: '¿Cada cuánto tiempo exige el art. 31 del ENS (RD 311/2022) realizar una auditoría de seguridad ordinaria?',
        back: 'Al menos cada dos años, y con carácter extraordinario siempre que se produzcan modificaciones sustanciales en el sistema de información que puedan repercutir en el cumplimiento de las medidas.',
      },
      {
        front: '¿Qué categorías de sistemas ENS permiten sustituir la auditoría por una autoevaluación?',
        back: 'Únicamente los sistemas de categoría BÁSICA (que emiten Declaración de Conformidad). Los de categoría MEDIA y ALTA exigen auditoría formal y Certificación de Conformidad.',
      },
      {
        front: '¿Qué diferencia existe entre una prueba de cumplimiento y una prueba sustantiva?',
        back: 'La prueba de cumplimiento verifica si los controles internos existen y operan eficazmente; la prueba sustantiva verifica directamente la exactitud, integridad y validez de los datos o transacciones.',
      },
      {
        front: '¿Cuáles son los 7 principios de auditoría establecidos por ISO 19011:2018?',
        back: 'Integridad, presentación imparcial, debido cuidado profesional, confidencialidad, independencia, enfoque basado en la evidencia y enfoque basado en riesgos.',
      },
    ],
    essayOutline: {
      introduction:
        'Definir la auditoría informática como instrumento esencial de aseguramiento, transparencia y gobernanza para verificar la fiabilidad, seguridad y cumplimiento de los sistemas de información públicos (10-12 líneas).',
      epigraphs: [
        {
          epigraph: '1. Concepto, tipología, principios y organización de la auditoría informática',
          suggestedMinutes: 20,
          maxPoints: 7,
          mustInclude: [
            'Concepto, objetivos (integridad, salvaguarda, eficacia, eficiencia, cumplimiento) y modelo de las Tres Líneas.',
            'Auditoría interna vs. externa y clasificación por objeto (ITGC, aplicaciones, seguridad, forense).',
            'Los 7 principios de ISO 19011 e independencia del auditor (ITAF/ISACA).',
          ],
        },
        {
          epigraph: '2. Planeamiento, metodología y prácticas operativas (ISACA / COBIT / ISO 19011)',
          suggestedMinutes: 25,
          maxPoints: 8,
          mustInclude: [
            'Fases del trabajo de auditoría: planificación basada en riesgos, ejecución, informe y seguimiento.',
            'Tipos de controles (preventivos, detectivos, correctivos), pruebas de cumplimiento vs. sustantivas y calidad de la evidencia.',
            'Tipos de opinión de auditoría y papel de COBIT (MEA) como criterio de referencia.',
          ],
        },
        {
          epigraph: '3. Infraestructura técnica de la auditoría y auditoría del ENS',
          suggestedMinutes: 25,
          maxPoints: 9,
          mustInclude: [
            'Herramientas CAATs, análisis de logs/SIEM, escáneres de configuración/vulnerabilidades, cadena de custodia forense.',
            'Auditoría ENS (art. 31 RD 311/2022 y Guía CCN-STIC-802): periodicidad bienal/extraordinaria y distinción Básica vs. Media/Alta.',
            'Certificación de conformidad ENS e informes de hallazgos (no conformidades mayores/menores).',
          ],
        },
        {
          epigraph: '4. La auditoría informática en la Junta de Andalucía',
          suggestedMinutes: 20,
          maxPoints: 6,
          mustInclude: [
            'Actuación del CIAC/ADA en conformidad ENS y auditorías técnicas.',
            'Intervención General de la Junta de Andalucía (IGJA) y fiscalización externa de la Cámara de Cuentas de Andalucía.',
          ],
        },
      ],
      andalusiaHook:
        'Resaltar el papel dual en Andalucía del CIAC/ADA en el aseguramiento técnico del ENS (mediante herramientas del CCN como PILAR/INES) y de la Cámara de Cuentas / IGJA en la auditoría de sistemas económico-financieros (GIRO) y contratación TIC.',
      conclusion:
        'Cerrar subrayando que auditar no es entorpecer la gestión ni buscar culpables, sino aportar certeza independiente basada en evidencias y fomentar la mejora continua de los controles y de la seguridad de los servicios públicos.',
      oralDeliveryTips: [
        'Citar expresamente el artículo 31 del RD 311/2022 (ENS) y la Guía CCN-STIC-802.',
        'Explicar un ejemplo claro de CAAT y diferenciar prueba de cumplimiento de sustantiva.',
        'Recordar siempre la regla de oro de independencia: el auditor no implanta controles.',
      ],
    },
  },
  {
    id: 'E10',
    code: 10,
    part: 'especifico',
    block: 'B1 · Gobernanza TIC y Transformación Digital JA',
    officialTitle:
      'Protección jurídica programas de ordenador (TRLPI RDL 1/1996). Comprobación legalidad SW. Código abierto y SW Libre (GPL, LGPL, AGPL, Apache 2.0, MIT, BSD, EUPL). Aplicaciones entorno ofimático y servidores web (Apache HTTP, Nginx, IIS).',
    examWeight: 'ALTA',
    estimatedStudyMinutes: 180,
    executiveSummary:
      'Tema mixto de gran peso práctico que combina tres bloques: (1) la protección jurídica de los programas de ordenador en España mediante los derechos de autor regulados en el Título VII del Libro I del TRLPI (RDL 1/1996, arts. 95-104) —y NO mediante patentes de software salvo invenciones implementadas en ordenador con efecto técnico—, junto a las técnicas de comprobación de legalidad y gestión de activos software (SAM / ISO 19770); (2) las cuatro libertades del Software Libre (FSF) y el modelo Open Source (OSI), con taxonomía detallada de licencias permisivas (MIT, BSD, Apache 2.0) vs. copyleft fuerte/débil/en red (GPL, LGPL, AGPL, EUPL) y el art. 157 LRJSP sobre compartición de fuentes entre AAPP; y (3) las aplicaciones de entorno ofimático (LibreOffice/ODF, Microsoft 365/OOXML, suites colaborativas) y servidores web (Apache HTTP Server, Nginx y Microsoft IIS), contrastando sus arquitecturas de concurrencia.',
    normativeAndStandards: [
      'Real Decreto Legislativo 1/1996, de 12 de abril, Texto Refundido de la Ley de Propiedad Intelectual (TRLPI): Título VII del Libro I (arts. 95 a 104) y art. 270 del Código Penal',
      'Directiva 2009/24/CE sobre protección jurídica de programas de ordenador y Ley 24/2015 de Patentes (art. 4.4 exclusión de programas de ordenador "como tales")',
      'Ley 40/2015 (LRJSP), art. 157 (Reutilización de sistemas y aplicaciones de propiedad de la Administración) y art. 16 ENI (RD 4/2010: estándares abiertos)',
      'Licencias FSF / OSI y EUPL v1.2 (European Union Public Licence)',
      'ISO/IEC 19770 (Software Asset Management - SAM) y SPDX (ISO/IEC 5962) / SBOM',
      'Estándares documentales ISO/IEC 26300 (ODF) e ISO/IEC 29500 (OOXML)',
    ],
    sections: [
      {
        title: '1. Protección jurídica de los programas de ordenador (TRLPI RDL 1/1996) y legalidad SW',
        content:
          'En Europa y España, los programas de ordenador se protegen mediante Propiedad Intelectual (derechos de autor como obras literarias) y no por patente, conforme al art. 95-104 del TRLPI (RDL 1/1996). Se protege la expresión del programa (código fuente, código objeto, documentación preparatoria y manuales de uso), pero NO las ideas o principios en que se basan sus elementos o interfaces (art. 96.4). La titularidad de un programa creado por un trabajador asalariado (o funcionario) en el ejercicio de sus funciones o siguiendo instrucciones corresponde exclusivamente al empresario/Administración, salvo pacto en contrario (art. 97.4). La duración de los derechos de explotación es toda la vida del autor + 70 años tras su muerte (o 70 años desde la divulgación si el titular es persona jurídica, art. 98). Entre los límites legales (art. 100) destacan la copia de seguridad necesaria para la utilización y la descompilación estrictamente indispensable para lograr interoperabilidad (nunca para crear un programa sustancialmente similar). La comprobación de legalidad del software en la AAPP se realiza mediante inventarios SAM (ISO/IEC 19770), auditorías de licenciamiento (CALs, núcleos, suscripciones), verificación de SBOM (Software Bill of Materials) y control de incompatibilidades de licencias.',
        keyPoints: [
          'Las ideas, algoritmos matemáticos y lenguajes de programación NO son protegibles por TRLPI; sí lo es su implementación/código concreto.',
          'Duración: 70 años tras la muerte del autor persona física, o 70 años desde la divulgación lícita para personas jurídicas.',
          'Código Penal (art. 270): tipifica el plagio/distribución sin autorización y la elusión de medidas tecnológicas de protección; exige diligencia estricta en la AAPP.',
        ],
      },
      {
        title: '2. Software Libre, Código Abierto y taxonomía de licencias (GPL, LGPL, AGPL, Apache, MIT, BSD, EUPL)',
        content:
          'La Free Software Foundation (Richard Stallman) define Software Libre mediante 4 libertades esenciales: (0) ejecutar el programa con cualquier propósito, (1) estudiar cómo funciona y adaptarlo (requiere código fuente), (2) redistribuir copias, y (3) mejorar el programa y publicar las mejoras. La Open Source Initiative (OSI) enfatiza criterios prácticos de distribución abierta (10 criterios OSD). Según las obligaciones al redistribuir obras derivadas, las licencias se dividen en permisivas (permiten cerrar el código derivado) y copyleft (exigen mantener la misma licencia en las obras derivadas). La EUPL (European Union Public Licence) es la licencia copyleft creada por la Comisión Europea, compatible explícitamente con varias licencias (GPL, EPL, CeCILL) y redactada en todas las lenguas oficiales de la UE, muy utilizada en las AAPP europeas y españolas (Centro de Transferencia de Tecnología - CTT).',
        keyPoints: [
          'GPL (v2/v3): copyleft fuerte; obliga a liberar bajo GPL el código derivado y programas que enlacen estática o dinámicamente con él.',
          'LGPL (Lesser GPL): copyleft débil; pensada para bibliotecas, permite enlazar desde software propietario sin obligar a abrir este último (si se respetan requisitos de re-enlazado).',
          'AGPL (Affero GPL v3): copyleft en red; cierra el "vacío SaaS/cloud", obligando a entregar el código fuente modificado incluso si el software solo se ofrece como servicio en red sin distribuir binarios.',
          'MIT y BSD (2-cláusulas/3-cláusulas): muy permisivas; basta conservar el aviso de copyright y exención de garantía; permiten uso en software propietario.',
          'Apache License 2.0: permisiva, añade concesión expresa de patentes (patent grant) y cláusula de represalia por litigio de patentes, además de exigir archivo NOTICE.',
        ],
        table: {
          headers: ['Licencia', 'Tipo / Copyleft', 'Concesión patentes expresa', 'Uso en SaaS activa liberación', 'Compatibilidad con software propietario'],
          rows: [
            ['MIT / BSD', 'Permisiva', 'No explícita', 'No', 'Sí (basta mantener copyright)'],
            ['Apache 2.0', 'Permisiva', 'Sí (con cláusula represalia)', 'No', 'Sí (respetando NOTICE)'],
            ['LGPL v2.1/v3', 'Copyleft débil', 'Sí en v3', 'No', 'Sí como biblioteca enlazada dinámicamente'],
            ['GPL v2 / v3', 'Copyleft fuerte', 'Sí en v3', 'No (solo distribución)', 'No en obra derivada/enlazada'],
            ['AGPL v3', 'Copyleft fuerte en red', 'Sí', 'SÍ (interacción por red)', 'No'],
            ['EUPL v1.2', 'Copyleft (UE / AAPP)', 'Sí (en ámbito UE)', 'Sí (comunicación al público/SaaS)', 'Permite compatibilidad hacia GPL/EPL en lista anexa'],
          ],
        },
      },
      {
        title: '3. Aplicaciones de entorno ofimático en la Administración',
        content:
          'El puesto de trabajo administrativo depende de suites ofimáticas (procesador de textos, hoja de cálculo, presentaciones, correo/agenda y edición PDF). En la AAPP conviven entornos propietarios como Microsoft 365 / Office (formato OOXML .docx/.xlsx/.pptx, ISO/IEC 29500) y alternativas libres como LibreOffice (formato nativo abierto ODF .odt/.ods/.odp, ISO/IEC 26300) o suites colaborativas web (Collabora Online, OnlyOffice, Nextcloud). El ENI (RD 4/2010) y la NTI de Catálogo de Estándares promueven el uso de formatos abiertos (ODF, PDF/A para archivo a largo plazo) para garantizar la independencia tecnológica y la preservación documental.',
        keyPoints: [
          'PDF/A (ISO 19005): subconjunto de PDF obligatorio para preservación y archivo electrónico a largo plazo (autocontenido, fuentes embebidas, sin JS ni cifrado).',
          'Diferencia entre ODF (estándar nativo abierto impulsado por OASIS/LibreOffice) y OOXML (estándar ECMA/ISO de Microsoft).',
        ],
      },
      {
        title: '4. Servidores Web: Apache HTTP Server, Nginx y Microsoft IIS',
        content:
          'Los servidores web atienden peticiones HTTP/HTTPS sirviendo contenido estático o actuando como proxy inverso y pasarela hacia servidores de aplicaciones. Sus modelos de concurrencia definen su escalabilidad frente al problema C10K.',
        keyPoints: [
          'Apache HTTP Server: multiplataforma, modular (mod_ssl, mod_rewrite, mod_proxy), configuración por directorio (.htaccess) y arquitectura MPM (Multi-Processing Modules): Prefork (procesos, no thread-safe), Worker (hilos) y Event (asíncrono para keep-alive).',
          'Nginx: arquitectura asíncrona dirigida por eventos (event-driven, non-blocking I/O) con un proceso maestro y pocos workers de un solo hilo capaces de gestionar decenas de miles de conexiones concurrentes con mínimo consumo de RAM. Excelente como proxy inverso, balanceador y caché HTTP; no usa .htaccess.',
          'Microsoft IIS (Internet Information Services): integrado en Windows Server (procesamiento en kernel mediante HTTP.sys + Worker Processes w3wp.exe organizados en Application Pools aislados), gestión gráfica/PowerShell y soporte nativo para .NET/ASP.NET e integración Windows/Kerberos.',
        ],
        table: {
          headers: ['Servidor Web', 'Licencia / Plataforma', 'Modelo de concurrencia', 'Rasgo distintivo'],
          rows: [
            ['Apache HTTP Server', 'Apache 2.0 / Multiplataforma', 'MPM: Prefork, Worker, Event', 'Modularidad extrema y archivos distribuidos .htaccess'],
            ['Nginx', 'BSD 2-cláusulas / Multiplataforma', 'Event-driven asíncrono no bloqueante (master + workers)', 'Bajo consumo de memoria, altísima concurrencia, proxy inverso ideal'],
            ['Microsoft IIS', 'Propietario / Windows Server', 'Kernel HTTP.sys + Application Pools (w3wp.exe)', 'Aislamiento por AppPools, integración nativa .NET y Active Directory'],
          ],
        },
      },
    ],
    andalusiaSpecifics:
      'La Junta de Andalucía ha sido históricamente referente en software libre en España (iniciativas como Guadalinex, portal de software libre / repositorio de aplicaciones de la JA y cesión al CTT estatal bajo licencias como EUPL o GPL). En sus sistemas corporativos utiliza extensivamente Apache HTTP y Nginx como proxies inversos y balanceadores frontales (junto a IIS en aplicaciones .NET heredadas), y combina LibreOffice (con formato ODF/PDF-A en tramitación @rchivA) y herramientas colaborativas/ofimáticas corporativas en el puesto de trabajo gestionado por la ADA.',
    examTrapsAndHighYield: [
      'OJO examen: En España, los programas de ordenador se protegen por DERECHO DE AUTOR (TRLPI RDL 1/1996, arts. 95-104), NO por patente (Ley 24/2015 excluye el SW "como tal"). La duración para personas jurídicas es 70 años desde divulgación (o muerte del autor + 70 años si persona física).',
      'Diferencia entre GPL y AGPL: AGPL obliga a entregar el código fuente modificado incluso cuando el software se explota exclusivamente en red / SaaS sin distribuir binarios.',
      'La licencia Apache 2.0 es permisiva (no copyleft), pero a diferencia de MIT/BSD incluye concesión expresa de patentes.',
      'En servidores web: Nginx NO soporta archivos .htaccess (por diseño, para evitar I/O de disco en cada petición); Apache sí soporta .htaccess. En Apache MPM, Prefork usa procesos independientes (necesario si el módulo no es thread-safe como mod_php antiguo), mientras que Event optimiza conexiones keep-alive.',
      'La libertad 0 de la FSF empieza en 0 (ejecutar con cualquier propósito), la 1 es estudiar/modificar, la 2 redistribuir copias y la 3 publicar mejoras.',
    ],
    flashcards: [
      {
        front: '¿Cómo protege el ordenamiento jurídico español los programas de ordenador y qué plazo establece el TRLPI?',
        back: 'Mediante derechos de autor (Propiedad Intelectual, arts. 95-104 RDL 1/1996), no por patente. Plazo: vida del autor + 70 años (persona física) o 70 años desde la divulgación lícita (persona jurídica).',
      },
      {
        front: '¿Qué diferencia existe entre GPLv3, LGPLv3 y AGPLv3?',
        back: 'GPLv3 tiene copyleft fuerte al distribuirse; LGPLv3 permite enlazar bibliotecas con software propietario; AGPLv3 extiende la obligación de liberar el código fuente cuando los usuarios interactúan por red (SaaS).',
      },
      {
        front: '¿Qué ventaja aporta la licencia EUPL en las Administraciones Públicas?',
        back: 'Está redactada en todas las lenguas oficiales de la UE, adaptada al derecho europeo, tiene copyleft con cláusula de compatibilidad explícita hacia GPL/EPL/CeCILL y cubre distribución en red/SaaS.',
      },
      {
        front: '¿En qué se diferencia el modelo de concurrencia de Nginx respecto a Apache HTTP (Prefork/Worker)?',
        back: 'Nginx usa una arquitectura dirigida por eventos asíncrona y no bloqueante (un master y pocos workers de un solo hilo) frente al modelo multiproceso/multihilo de Apache (MPM Prefork/Worker/Event), consumiendo mucha menos RAM bajo alta concurrencia.',
      },
      {
        front: '¿Qué es PDF/A y por qué es obligatorio en el archivo electrónico administrativo?',
        back: 'Es el estándar ISO 19005 basado en PDF para preservación a largo plazo: exige fuentes embebidas, prohíbe contenido dinámico (JavaScript), referencias externas y cifrado dependiente de terceros.',
      },
    ],
    essayOutline: {
      introduction:
        'Situar la gestión jurídica del software, la apuesta por estándares y código abierto (art. 157 LRJSP) y las piezas de infraestructura básica (ofimática y servidores web) como pilares de soberanía tecnológica, legalidad y eficiencia en las AAPP (10-12 líneas).',
      epigraphs: [
        {
          epigraph: '1. Protección jurídica de programas de ordenador (TRLPI) y comprobación de legalidad',
          suggestedMinutes: 25,
          maxPoints: 8,
          mustInclude: [
            'RDL 1/1996 (arts. 95-104): objeto de protección (código, documentación; exclusión de ideas), titularidad laboral/funcionarial (art. 97.4), duración (70 años) y límites (copia seguridad, descompilación interoperabilidad).',
            'Exclusión de patentabilidad del SW como tal (Ley 24/2015) y tutela penal (art. 270 CP).',
            'Comprobación de legalidad: SAM (ISO 19770), auditorías de licencias y SBOM/SPDX.',
          ],
        },
        {
          epigraph: '2. Código abierto y Software Libre: libertades y taxonomía de licencias',
          suggestedMinutes: 25,
          maxPoints: 9,
          mustInclude: [
            '4 libertades FSF (0-3) y criterios OSI; distinción Software Libre vs. Open Source.',
            'Permisivas (MIT, BSD, Apache 2.0 con concesión de patentes) vs. Copyleft (LGPL, GPL, AGPL para SaaS, EUPL v1.2).',
            'Art. 157 LRJSP, NTI de reutilización de aplicaciones y CTT.',
          ],
        },
        {
          epigraph: '3. Aplicaciones ofimáticas y estándares documentales en la Administración',
          suggestedMinutes: 15,
          maxPoints: 5,
          mustInclude: [
            'Suites ofimáticas (LibreOffice, Microsoft 365, colaborativas web) y formatos abiertos (ODF ISO 26300, OOXML ISO 29500, PDF/A ISO 19005).',
            'Mandato de neutralidad e interoperabilidad del ENI.',
          ],
        },
        {
          epigraph: '4. Servidores web corporativos: Apache HTTP, Nginx y Microsoft IIS',
          suggestedMinutes: 25,
          maxPoints: 8,
          mustInclude: [
            'Arquitecturas y modelos de concurrencia: Apache (MPM Prefork/Worker/Event, .htaccess), Nginx (event-driven asíncrono, proxy inverso/balanceo) e IIS (HTTP.sys, AppPools w3wp.exe).',
            'Criterios de selección en la Junta de Andalucía y seguridad básica (TLS, cabeceras, hardening).',
          ],
        },
      ],
      andalusiaHook:
        'Resaltar la trayectoria andaluza en software libre y compartición de fuentes (Guadalinex, repositorio corporativo de la JA en colaboración con el CTT bajo EUPL/GPL) y el uso habitual de Nginx/Apache HTTP como frontales seguros en la Nube Corporativa de la Junta de Andalucía.',
      conclusion:
        'Enfatizar que el cuerpo A1.2019 debe dominar tanto el plano técnico (servidores web y estándares) como el jurídico (TRLPI y compatibilidad de licencias) para evitar infracciones de propiedad intelectual o "contaminación" involuntaria de licencias copyleft.',
      oralDeliveryTips: [
        'Dejar claro desde el primer minuto que el software en España se protege por Propiedad Intelectual (TRLPI) y NO por patente.',
        'Ordenar las licencias de más permisiva a más restrictiva en copyleft: MIT/BSD -> Apache 2.0 -> LGPL -> EUPL/GPL -> AGPL.',
        'Al comparar Apache, Nginx e IIS, centrar el argumento en su arquitectura interna de procesos/hilos/eventos.',
      ],
    },
  },
  {
    id: 'E11',
    code: 11,
    part: 'especifico',
    block: 'B1 · Gobernanza TIC y Transformación Digital JA',
    officialTitle:
      'Contratación bienes y servicios TIC en AAPP: régimen europeo, nacional (LCSP) y andaluz. Mecanismos contratación TIC JA (INFOCOR, Acuerdos Marco, Orden contratación TIC, sistemas dinámicos). Factura electrónica (Ley 25/2013, FACe, PUEF Junta de Andalucía, Facturae).',
    examWeight: 'MUY ALTA',
    estimatedStudyMinutes: 225,
    executiveSummary:
      'La contratación pública TIC representa el principal vehículo de ejecución presupuestaria de los proyectos digitales de la Junta de Andalucía, por lo que dominar su régimen jurídico y operativo es vital para el Cuerpo A1.2019 (como redactor de Pliegos de Prescripciones Técnicas - PPT y Responsable del Contrato). Parte de las Directivas europeas de 2014 (2014/24/UE) transpuestas en la Ley 9/2017 de Contratos del Sector Público (LCSP), completadas en Andalucía por normativa autonómica específica: el Decreto 39/2011 de organización de la contratación, la Orden de contratación de bienes y servicios informáticos, el sistema de información corporativo INFOCOR, los Acuerdos Marco de homologación de la Dirección General de Patrimonio / ADA y los Sistemas Dinámicos de Adquisición (SDA). En el cierre del ciclo económico se integra la facturación electrónica obligatoria (Ley 25/2013), el formato estructurado Facturae (XML) y la interoperabilidad entre FACe (AGE) y el PUEF (Punto Único de Entrada de Facturas de la Junta de Andalucía) conectado con GIRO.',
    normativeAndStandards: [
      'Directiva 2014/24/UE sobre contratación pública y Directiva 2014/55/UE relativa a la facturación electrónica en la contratación pública',
      'Ley 9/2017, de 8 de noviembre, de Contratos del Sector Público (LCSP) y Ley 14/2013 / modificaciones de umbrales SARA vigentes (Orden HFP)',
      'Decreto 39/2011, de 22 de febrero, por el que se establece la organización administrativa para la gestión de la contratación de la Administración de la JA y el Registro de Contratos',
      'Orden de la Consejería competente en materia de contratación TIC / Decreto 128/2021 (informe preceptivo de la ADA en contratación TIC y uso de INFOCOR)',
      'Ley 25/2013, de 27 de diciembre, de impulso de la factura electrónica y creación del registro contable de facturas en el Sector Público',
      'Orden HAP/1074/2014 (FACe) y Orden de 29 de enero de 2015 por la que se regula el Punto General de Entrada de Facturas Electrónicas de la Comunidad Autónoma de Andalucía (PUEF)',
      'Formato Facturae v3.2.2 / v3.2.1 (XML con firma XAdES) y norma europea EN 16931',
    ],
    sections: [
      {
        title: '1. Régimen europeo y nacional (LCSP): tipos, procedimientos y umbrales TIC',
        content:
          'La LCSP (Ley 9/2017) regula la contratación pública bajo los principios de libertad de acceso, publicidad, transparencia, igualdad de trato, integridad, libre competencia y mejor relación calidad-precio. En el ámbito TIC predominan dos tipos contractuales: contrato de SUMINISTRO (art. 16: adquisición o arrendamiento de equipos hardware, licencias estándar de software; OJO: la adquisición de programas de ordenador desarrollados a medida se considera contrato de SERVICIOS) y contrato de SERVICIOS (art. 17: desarrollo a medida, mantenimiento, soporte, consultoría, hosting/cloud gestionado). Cuando un contrato incluye prestaciones mixtas (ej. suministro hardware + servicio de implantación), prima la prestación de mayor valor económico (art. 18). Los procedimientos de adjudicación incluyen Abierto (ordinario, simplificado y simplificado abreviado/supersimplificado), Restringido, Licitación con Negociación, Negociado sin Publicidad (ej. exclusividad técnica/propiedad intelectual art. 168), Diálogo Competitivo y Asociación para la Innovación.',
        keyPoints: [
          'Distinción crítica LCSP (arts. 16-17): licencia estándar ("off-the-shelf") = Suministro; software desarrollado a medida = Servicios.',
          'Contratos menores (art. 118 LCSP): < 15.000 € (IVA excluido) en suministros y servicios (duración máx. 1 año, no prorrogable).',
          'Contratos SARA (Sujetos a Regulación Armonizada): umbrales bienales revisados por la UE (en 2024-2025: 143.000 € en AGE y 221.000 € en CCAA/EELL para suministros y servicios). Recurso especial en materia de contratación a partir de > 100.000 € en suministros/servicios.',
          'Prohibición de cesión ilegal de trabajadores en servicios TIC (art. 308.2 LCSP y Disposición Adicional): los pliegos deben medir entregables/SLAs y evitar dirección jerárquica directa de empleados de la contrata.',
        ],
        table: {
          headers: ['Procedimiento LCSP', 'Uso típico en TIC', 'Límites / Rasgos clave'],
          rows: [
            ['Abierto (Ordinario)', 'Grandes desarrollos, SOC, redes, infraestructura CPD', 'Cualquier licitador capacitado; criterios calidad-precio (mín. 51% calidad en servicios intelectuales/SW)'],
            ['Abierto Simplificado / Supersimplificado', 'Servicios/suministros ágiles de cuantía intermedia/baja', 'Simplificado: < umbral SARA (y criterios juicio valor <= 25% o 45% en prestaciones intelectuales); Supersimplificado: < 60.000 € (bienes/servicios), 100% fórmulas'],
            ['Negociado sin Publicidad (art. 168)', 'Renovación mantenimiento con propietario exclusivo de código/patente', 'Exige acreditación rigurosa de exclusividad técnica o derechos exclusivos'],
            ['Asociación para la Innovación / Diálogo Competitivo', 'Soluciones de IA, gemelos digitales o I+D sin solución previa en mercado', 'Permite definir solución técnica con licitadores o co-desarrollar I+D+i'],
          ],
        },
      },
      {
        title: '2. Mecanismos de contratación TIC en la Junta de Andalucía',
        content:
          'Para evitar adquisiciones redundantes, incompatibles o inseguras entre consejerías, la Junta de Andalucía despliega controles e instrumentos centralizados específicos. La Agencia Digital de Andalucía (ADA) ejerce el informe técnico preceptivo y la coordinación de los expedientes TIC tramitados a través de la aplicación corporativa INFOCOR (Sistema de Información para la Contratación Informática), enlazada con el sistema de contratación SIREC / eCO / GIRO. Además, la racionalización técnica de la contratación (arts. 218-230 LCSP) se articula mediante Acuerdos Marco corporativos (homologación de microinformática, licencias, servicios de desarrollo/factorías y comunicaciones) y Sistemas Dinámicos de Adquisición (SDA), completamente electrónicos y abiertos durante su vigencia a nuevos proveedores cualificados.',
        keyPoints: [
          'INFOCOR: herramienta corporativa de la JA para el registro, solicitud de informe preceptivo TIC (conforme a la Orden de contratación informática) y seguimiento de bienes y servicios informáticos.',
          'Acuerdos Marco (AM): cierran un número limitado de adjudicatarios durante su vigencia (máx. 4 años salvo excepciones); las contrataciones basadas pueden adjudicarse con o sin segunda licitación según pliego.',
          'Sistemas Dinámicos de Adquisición (SDA): 100% electrónicos, permiten incorporar nuevos operadores económicos en cualquier momento que cumplan los criterios de solvencia, ideales para mercados TIC cambiantes (ej. cloud o microinformática).',
          'Cláusulas obligatorias en pliegos TIC JA: cumplimiento del ENS (Certificación de Conformidad Media/Alta si aplica), ENI, RGPD (encargado del tratamiento), accesibilidad RD 1112/2018 y cesión de código fuente al patrimonio de la JA.',
        ],
      },
      {
        title: '3. Factura electrónica: Ley 25/2013, FACe, PUEF Junta de Andalucía y Facturae',
        content:
          'La Ley 25/2013, de 27 de diciembre, obliga a las sociedades anónimas, limitadas, UTEs, personas jurídicas y demás entidades del art. 4 a expedir y remitir factura electrónica cuando contraten con las Administraciones Públicas (con facultad reglamentaria de excluir las de importe hasta 5.000 €). El formato técnico oficial es Facturae (XML estructurado, v3.2.x, firmado electrónicamente con XAdES) y requiere la triple codificación DIR3 obligatoria: Oficina Contable, Órgano Gestor y Unidad Tramitadora. En Andalucía, el PUEF (Punto Único de Entrada de Facturas Electrónicas) recibe las facturas electrónicas dirigidas a la Junta y sus entes instrumentales, estando plenamente interoperado con FACe (AGE) y conectado con el sistema económico-financiero GIRO para su anotación en el Registro Contable de Facturas.',
        keyPoints: [
          'Tripleta DIR3 obligatoria en toda factura electrónica pública: Oficina Contable (OC), Órgano Gestor (OG) y Unidad Tramitadora (UT).',
          'Estados de la factura en FACe / PUEF: Registrada -> Registrada en RCF (Registro Contable de Facturas) -> Contabilizada obligación reconocida -> Pagada (o Rechazada/Anulada).',
          'Plazo general de pago AAPP (LCSP art. 198.4): 30 días naturales desde la fecha de aprobación de certificaciones/conformidad (la Administración dispone de 30 días para dar conformidad tras la entrega).',
        ],
        table: {
          headers: ['Elemento Facturación Electrónica', 'Ámbito / Estándar', 'Función clave'],
          rows: [
            ['Ley 25/2013', 'Estatal (todas las AAPP)', 'Obligatoriedad e-factura > 5.000 € (según orden/reglamento), Registro Contable de Facturas'],
            ['Facturae (v3.2.2)', 'Formato XML + firma XAdES', 'Estándar estructurado español interoperable con EN 16931 europea (UBL/CII)'],
            ['FACe', 'Punto General Entrada Facturas AGE', 'Ventanilla estatal usable por CCAA adheridas o interoperadas'],
            ['PUEF (JA)', 'Junta de Andalucía', 'Punto Único de Entrada de Facturas de la JA integrado con GIRO y FACe'],
          ],
        },
      },
    ],
    andalusiaSpecifics:
      'La Junta de Andalucía combina la Ley 9/2017 (LCSP) y el Decreto 39/2011 con mecanismos TIC propios: gestión de expedientes en SIREC/eCO, supervisión técnica obligatoria por la ADA a través de INFOCOR en virtud de la Orden autonómica de contratación informática, grandes Acuerdos Marco de homologación (ej. microinformática, software, RCJA) y el PUEF conectado en tiempo real con el ERP corporativo GIRO.',
    examTrapsAndHighYield: [
      'TRAMPA LCSP (arts. 16 y 17): Adquirir licencias de software estándar es contrato de SUMINISTRO; encargar desarrollo de software a medida es contrato de SERVICIOS.',
      'En los contratos de servicios que tengan por objeto prestaciones de carácter intelectual (como consultoría, arquitectura o desarrollo de software complejo, art. 145.4 LCSP), los criterios relacionados con la CALIDAD deben representar al menos el 51% de la puntuación total.',
      'Umbral contrato menor servicios/suministros: inferior a 15.000 € (IVA excluido); duración máxima 1 año sin prórroga. Recurso Especial en materia de contratación: contratos de servicios/suministros de valor estimado > 100.000 €.',
      'En Facturae/FACe/PUEF los tres códigos DIR3 obligatorios son: Oficina Contable, Órgano Gestor y Unidad Tramitadora (¡no confundir con código CPV de licitación ni con códigos IBAN!).',
      'Diferencia entre Acuerdo Marco (cerrado a nuevos licitadores durante su vigencia) y Sistema Dinámico de Adquisición - SDA (abierto permanentemente a nuevas empresas que cumplan solvencia).',
    ],
    flashcards: [
      {
        front: '¿Un contrato de licencias estándar de software es de suministro o de servicios según la LCSP? ¿Y un desarrollo a medida?',
        back: 'Las licencias estándar ("paquete") son contrato de SUMINISTRO (art. 16 LCSP). Los programas de ordenador desarrollados a medida son contrato de SERVICIOS (art. 17 LCSP).',
      },
      {
        front: '¿Qué porcentaje mínimo de ponderación debe tener la calidad en criterios de adjudicación de prestaciones intelectuales (art. 145.4 LCSP)?',
        back: 'Al menos el 51% de la puntuación asignable en la valoración de las ofertas.',
      },
      {
        front: '¿Qué diferencia operativa existe entre un Acuerdo Marco y un Sistema Dinámico de Adquisición (SDA)?',
        back: 'El Acuerdo Marco cierra la lista de empresas homologadas al adjudicarse inicialmente; el SDA es íntegramente electrónico y permanece abierto durante toda su vigencia para incorporar nuevos proveedores que acrediten solvencia.',
      },
      {
        front: '¿Qué tres códigos DIR3 son obligatorios en una factura electrónica Facturae remitida al PUEF o FACe?',
        back: 'Oficina Contable (OC), Órgano Gestor (OG) y Unidad Tramitadora (UT).',
      },
      {
        front: '¿Qué es INFOCOR en la Junta de Andalucía?',
        back: 'El sistema de información corporativo utilizado en la Junta de Andalucía para tramitar, informar preceptivamente (por la ADA) y controlar los expedientes de contratación de bienes y servicios informáticos.',
      },
    ],
    essayOutline: {
      introduction:
        'Destacar que la contratación TIC pública equilibra el rigor procedimental de la LCSP (transparencia, concurrencia, control del gasto) con las peculiaridades de un mercado tecnológico cambiante y la necesidad de racionalización corporativa en la Junta de Andalucía (10-12 líneas).',
      epigraphs: [
        {
          epigraph: '1. Régimen jurídico europeo y nacional de la contratación TIC (LCSP)',
          suggestedMinutes: 25,
          maxPoints: 8,
          mustInclude: [
            'Directiva 2014/24/UE y Ley 9/2017 (LCSP): principios y calificación (Suministro vs. Servicios en software estándar vs. a medida).',
            'Procedimientos (Abierto, Simplificado, Negociado art. 168, Diálogo, Asociación Innovación), contratos menores (<15.000 €), umbrales SARA y recurso especial (>100.000 €).',
            'Criterios de calidad (≥51% en prestaciones intelectuales), ANS/SLAs y prevención de cesión ilegal de trabajadores (art. 308).',
          ],
        },
        {
          epigraph: '2. Técnicas de racionalización y mecanismos de contratación TIC en Andalucía',
          suggestedMinutes: 20,
          maxPoints: 7,
          mustInclude: [
            'Decreto 39/2011, Orden de contratación informática e informe técnico preceptivo de la ADA.',
            'INFOCOR y plataformas de licitación electrónica (SIREC).',
            'Acuerdos Marco de homologación, Sistemas Dinámicos de Adquisición (SDA) y cláusulas obligatorias (ENS, ENI, RGPD, accesibilidad).',
          ],
        },
        {
          epigraph: '3. Factura electrónica: Ley 25/2013, Facturae, FACe y PUEF de la Junta de Andalucía',
          suggestedMinutes: 25,
          maxPoints: 8,
          mustInclude: [
            'Ley 25/2013 y Directiva 2014/55/UE: sujetos obligados, umbral reglamentario (5.000 €) y Registro Contable de Facturas.',
            'Estándar técnico Facturae (XML + firma XAdES) y tripleta DIR3 (OC, OG, UT).',
            'Funcionamiento e interoperabilidad de FACe y PUEF (Orden 29/01/2015) conectado a GIRO.',
          ],
        },
        {
          epigraph: '4. Rol práctico del Cuerpo A1.2019 en el ciclo contractual TIC',
          suggestedMinutes: 20,
          maxPoints: 7,
          mustInclude: [
            'Redacción de PPT neutrales tecnológicamente (art. 126 LCSP), cálculo de presupuesto base y valor estimado.',
            'Dirección y seguimiento como Responsable del Contrato (art. 62 LCSP): recepción, conformidad y penalidades.',
          ],
        },
      ],
      andalusiaHook:
        'Poner en valor cómo la combinación de INFOCOR + informe preceptivo de la ADA + PUEF/GIRO dota a la Junta de Andalucía de trazabilidad integral desde la necesidad tecnológica inicial hasta el pago electrónico de la factura.',
      conclusion:
        'Concluir resaltando que una buena contratación TIC exige excelencia técnica en los pliegos (neutralidad, métricas SLA, seguridad ENS) y estricto cumplimiento de la LCSP para evitar recursos, bloqueos o dependencias cautivas de proveedor.',
      oralDeliveryTips: [
        'Citar siempre los artículos clave LCSP: 16 (suministro), 17 (servicios), 62 (responsable contrato), 118 (menor), 126 (prescripciones técnicas), 145.4 (51% calidad), 168 (exclusividad), 308 (no cesión ilegal).',
        'No olvidar el umbral de 15.000 € para contratos menores de servicios/suministros ni los 3 códigos DIR3 de la factura electrónica.',
        'Explicar claramente la utilidad del SDA frente al Acuerdo Marco tradicional en compras TIC.',
      ],
    },
  },
  {
    id: 'E12',
    code: 12,
    part: 'especifico',
    block: 'B2 · Infraestructura, Cloud, Sistemas y SGBD',
    officialTitle:
      'Dispositivos personales PC y móviles, conectividad, virtualización puestos trabajo (VDI/DaaS), seguridad y gestión (MDM/EMM/UEM, BYOD/COPE/COBO, EDR).',
    examWeight: 'ALTA',
    estimatedStudyMinutes: 165,
    executiveSummary:
      'El puesto de trabajo digital moderno ha evolucionado del PC estático conectado a una LAN corporativa hacia un ecosistema híbrido y ubicuo compuesto por portátiles, smartphones, tablets y clientes ligeros, conectados mediante Wi-Fi 6/6E/7, 5G y VPN/ZTNA. Para ofrecer experiencia uniforme, continuidad y control de datos corporativos se despliegan arquitecturas de virtualización de escritorio y aplicaciones (VDI on-premise y DaaS en la nube), gobernadas por plataformas unificadas de gestión de dispositivos (evolución MDM -> EMM -> UEM) bajo distintos modelos de propiedad (BYOD, CYOD, COPE, COBO) y protegidas en profundidad mediante cifrado de disco, MFA/FIDO2 y detección y respuesta en endpoint (EDR/XDR).',
    normativeAndStandards: [
      'Guías CCN-STIC sobre seguridad en puesto de trabajo y dispositivos móviles (CCN-STIC-821 / 822 / 806 / 450)',
      'ENS (RD 311/2022): medidas [mp.eq] Protección de los equipos y [mp.com] Protección de las comunicaciones',
      'Protocolos de virtualización de escritorio: RDP (Microsoft), PCoIP / Blast Extreme (VMware/Omnissa), HDX/ICA (Citrix), SPICE (KVM)',
      'Estándares inalámbricos IEEE 802.11ax (Wi-Fi 6/6E), 802.11be (Wi-Fi 7), WPA3-Enterprise (802.1X/EAP-TLS) y 3GPP 5G',
      'FIDO2 / WebAuthn y TPM 2.0 (Trusted Platform Module)',
    ],
    sections: [
      {
        title: '1. Dispositivos personales PC y móviles, y tecnologías de conectividad',
        content:
          'El parque de puesto de trabajo abarca estaciones de trabajo, portátiles corporativos (con chip criptográfico TPM 2.0 para arranque seguro UEFI Secure Boot y cifrado BitLocker/LUKS), clientes ligeros/cero (thin/zero clients) y dispositivos móviles (smartphones y tablets iOS/Android). La conectividad segura exige autenticación fuerte de red mediante IEEE 802.1X (EAP-TLS con certificados de dispositivo/usuario sobre RADIUS), redes Wi-Fi con cifrado WPA3-Enterprise (SAE/GCMP-256), telefonía móvil 4G/5G corporativa (APN privado) y periféricos/puertos estandarizados (USB-C/Thunderbolt con políticas de bloqueo de almacenamiento USB no autorizado para evitar fugas de información y malware).',
        keyPoints: [
          'TPM 2.0 + Secure Boot + BitLocker/FileVault protegen los datos en reposo frente a robo o pérdida física del equipo.',
          'En conectividad remota, la transición va desde VPN IPsec/SSL tradicionales hacia acceso Zero Trust (ZTNA) por aplicación y postura del dispositivo.',
        ],
      },
      {
        title: '2. Virtualización de puestos de trabajo (VDI y DaaS)',
        content:
          'La Infraestructura de Escritorios Virtuales (VDI - Virtual Desktop Infrastructure) ejecuta los escritorios (Windows/Linux) en máquinas virtuales centralizadas en el CPD corporativo, entregando únicamente píxeles, audio y eventos de teclado/ratón al dispositivo final mediante protocolos optimizados (HDX/ICA, Blast Extreme, PCoIP, RDP). Puede ser VDI persistente (asigna siempre la misma VM al usuario) o no persistente (clones instantáneos/enlazados efímeros que se restauran al cerrar sesión y separan los datos de perfil con FSLogix/AppVolumes). Cuando la infraestructura y plano de control los opera un proveedor nube se denomina DaaS (Desktop as a Service, ej. Azure Virtual Desktop, Amazon WorkSpaces). También existe publicación de aplicaciones remotas (RDSH / Citrix Virtual Apps) sin escritorio completo.',
        keyPoints: [
          'Ventajas VDI/DaaS: los datos corporativos nunca residen en el endpoint remoto (clave en teletrabajo y BYOD), parcheo centralizado de imágenes maestras ("golden image") y elasticidad.',
          'Riesgos/Retos: "Boot storm" (tormenta de arranques a primera hora), dependencia de latencia de red, sobrecoste de licenciamiento VDA/CAL y dimensionamiento exigente de IOPS en almacenamiento.',
        ],
        table: {
          headers: ['Modalidad', 'Dónde reside el escritorio/cómputo', 'Persistencia / Uso típico', 'Pros y Contras'],
          rows: [
            ['PC / Portátil tradicional gestionado', 'En local (endpoint)', 'Totalmente persistente; movilidad offline', 'Funciona sin red; mayor riesgo de pérdida/fuga si falta cifrado'],
            ['VDI Persistente (On-Premise)', 'CPD propio (VM dedicada por usuario)', 'Mantiene cambios locales entre sesiones', 'Alta personalización; mayor consumo de disco y backup individual'],
            ['VDI No Persistente (Pooled)', 'CPD propio (clones desde Golden Image)', 'Efímero; perfil montado aparte (FSLogix)', 'Máxima seguridad e higiene, mínimo disco; menor personalización'],
            ['DaaS (Desktop as a Service)', 'Cloud pública / híbrida gestionada', 'Pago por uso / escalado rápido (picos, externos)', 'Menor CAPEX y despliegue rápido; mayor OPEX y dependencia WAN/cloud'],
          ],
        },
      },
      {
        title: '3. Modelos de gestión y propiedad: MDM, EMM, UEM y BYOD/COPE/COBO',
        content:
          'La gestión del ciclo de vida del puesto ha convergido desde herramientas separadas (SCCM/MECM para PCs y MDM solo para móviles) hacia plataformas UEM (Unified Endpoint Management, ej. Microsoft Intune, Omnissa Workspace ONE, Ivanti/MobileIron). La evolución conceptual fue: MDM (Mobile Device Management: políticas de PIN, borrado remoto, perfiles Wi-Fi/VPN) -> MAM (Mobile Application Management: contenedorización solo de apps corporativas) -> EMM (Enterprise Mobility Management: MDM + MAM + MCM contenido) -> UEM (gestión unificada de móviles, Windows, macOS, Linux e IoT desde una consola). Respecto a la propiedad del dispositivo destacan cuatro modelos: BYOD (Bring Your Own Device: equipo del empleado, alta privacidad, exige contenedorización MAM o VDI), CYOD (Choose Your Own Device: empleado elige dentro de catálogo aprobado), COPE (Corporately Owned, Personally Enabled: propiedad de la organización con uso personal permitido y separación por perfil de trabajo) y COBO (Corporately Owned, Business Only: propiedad corporativa de uso exclusivamente profesional, máximo control).',
        keyPoints: [
          'Android Enterprise (Work Profile para BYOD/COPE vs. Fully Managed para COBO) y Apple Business Manager (Supervised Mode / DEP) son esenciales en AAPP.',
          'Diferencia clave: MDM controla todo el dispositivo; MAM solo gestiona y cifra el contenedor de aplicaciones corporativas (ideal en BYOD para respetar privacidad LOPDGDD).',
        ],
      },
      {
        title: '4. Seguridad avanzada en el endpoint: EDR, XDR y postura Zero Trust',
        content:
          'Los antivirus tradicionales basados en firmas estáticas son insuficientes frente a ransomware polimórfico, ataques "fileless" (en memoria/PowerShell) y Living-off-the-Land (LotL). Los sistemas EDR (Endpoint Detection and Response) despliegan un agente ligero que monitoriza telemetría continua de procesos, registros, red y memoria, detecta comportamientos anómalos mediante heurística/ML, permite aislar el equipo de la red con un clic, matar procesos y realizar caza de amenazas (threat hunting) y análisis forense. XDR (Extended Detection and Response) correlaciona telemetría de endpoints con red, correo, identidad y cloud. Además, el control de aplicaciones (whitelisting como AppLocker/WDAC) y la eliminación de privilegios de administrador local reducen drásticamente la superficie de ataque.',
        keyPoints: [
          'Micro-Carmen / CCN-CERT: en AAPP españolas es frecuente la integración de EDR con herramientas del CCN como MICROCLAUDIA (protección frente a ransomware) y envío de telemetría al SOC.',
          'Principio de mínimo privilegio en el puesto: el usuario estándar NO debe tener permisos de administrador local (uso de soluciones EPM/LAPS para elevación puntual auditada).',
        ],
      },
    ],
    andalusiaSpecifics:
      'Tras el impulso masivo del teletrabajo regulado en la Junta de Andalucía, la ADA ha estandarizado el Puesto de Trabajo Digital Corporativo combinando portátiles gestionados con cifrado de disco, UEM/MDM para flota móvil, escritorios virtuales VDI/DaaS para acceso seguro de personal y colaboradores externos sin exponer datos fuera del CPD/Nube Corporativa, doble factor de autenticación (MFA) y despliegue masivo de sensores EDR monitorizados desde el Centro de Ciberseguridad de Andalucía (CIAC) y la herramienta MICROCLAUDIA del CCN.',
    examTrapsAndHighYield: [
      'OJO examen: Diferenciar los 4 modelos de propiedad: BYOD (propio del empleado), CYOD (empleado elige de catálogo autorizado), COPE (propiedad de la empresa/AAPP con permiso de uso personal) y COBO (propiedad corporativa uso 100% exclusivo profesional).',
      'Diferenciar MDM (gestiona el dispositivo completo), MAM (gestiona/aísla únicamente las aplicaciones corporativas mediante contenedor, ideal para BYOD) y UEM (unifica PCs, portátiles y móviles en una única consola).',
      'En VDI, el "boot storm" o "login storm" ocurre cuando miles de usuarios arrancan o inician sesión simultáneamente a las 8:00-9:00, saturando los IOPS del almacenamiento si no se dimensiona con caché/NVMe/clones optimizados.',
      'EDR NO es un simple antivirus por firmas: analiza comportamiento en tiempo real, registra telemetría forense y permite aislamiento remoto de red del endpoint comprometido.',
    ],
    flashcards: [
      {
        front: '¿Qué diferencia existe entre COPE, COBO y BYOD?',
        back: 'BYOD: dispositivo propiedad del empleado; COPE: propiedad de la organización pero habilitado también para uso personal (perfil separado); COBO: propiedad de la organización para uso exclusivamente laboral.',
      },
      {
        front: '¿Qué distingue a VDI de DaaS?',
        back: 'En VDI la organización aloja y administra la infraestructura de virtualización de escritorios (hipervisores, broker, almacenamiento) en su propio CPD; en DaaS el proveedor cloud gestiona la infraestructura y el plano de control como servicio.',
      },
      {
        front: '¿Por qué MAM suele preferirse a MDM completo en escenarios BYOD?',
        back: 'Porque MAM solo controla y cifra el contenedor de aplicaciones y datos corporativos sin invadir ni poder borrar los datos personales del teléfono privado del trabajador.',
      },
      {
        front: '¿Qué aporta un EDR frente a un antivirus tradicional (EPP)?',
        back: 'Monitorización continua de comportamiento y memoria (ataques sin ficheros), visibilidad forense de la cadena de ataque, caza de amenazas (threat hunting) y capacidad de aislar el host comprometido de la red.',
      },
    ],
    essayOutline: {
      introduction:
        'Contextualizar la transformación del puesto de trabajo público hacia la movilidad y el teletrabajo seguro, donde el perímetro tradicional ha desaparecido y el endpoint se convierte en la primera línea de productividad y defensa (10-12 líneas).',
      epigraphs: [
        {
          epigraph: '1. Dispositivos personales y conectividad segura en la organización',
          suggestedMinutes: 20,
          maxPoints: 7,
          mustInclude: [
            'Tipología de dispositivos (PC, portátil, thin/zero client, smartphones/tablets) y hardware de seguridad (TPM 2.0, Secure Boot).',
            'Conectividad: Wi-Fi 6/7 con WPA3-Enterprise y 802.1X/EAP-TLS, 5G, VPN vs. ZTNA y control de periféricos.',
          ],
        },
        {
          epigraph: '2. Virtualización de puestos de trabajo: VDI y DaaS',
          suggestedMinutes: 25,
          maxPoints: 8,
          mustInclude: [
            'Arquitectura VDI (broker, hipervisor, golden image, perfiles FSLogix) y protocolos (HDX, Blast, PCoIP, RDP).',
            'VDI persistente vs. no persistente y DaaS (cloud).',
            'Ventajas (seguridad, teletrabajo, mantenimiento) y retos técnicos (boot storm, IOPS, latencia, licencias).',
          ],
        },
        {
          epigraph: '3. Gestión unificada y modelos de propiedad (MDM/EMM/UEM y BYOD/COPE/COBO)',
          suggestedMinutes: 25,
          maxPoints: 8,
          mustInclude: [
            'Evolución MDM -> MAM -> EMM -> UEM y capacidades clave (contenedorización, cumplimiento, borrado selectivo).',
            'Comparativa BYOD, CYOD, COPE y COBO con implicaciones jurídicas (privacidad/LOPDGDD).',
          ],
        },
        {
          epigraph: '4. Seguridad del endpoint (EDR/XDR) y aplicación en la Junta de Andalucía',
          suggestedMinutes: 20,
          maxPoints: 7,
          mustInclude: [
            'Cifrado en reposo, MFA/FIDO2, supresión de admin local, AppLocker/WDAC y EDR/XDR (MICROCLAUDIA).',
            'Modelo de Puesto de Trabajo Digital Corporativo en la Junta de Andalucía / ADA / CIAC.',
          ],
        },
      ],
      andalusiaHook:
        'Destacar cómo la Junta de Andalucía articula el teletrabajo y el soporte provincial mediante el Puesto Digital Corporativo de la ADA, combinando VDI para acceso seguro desde equipos heterogéneos con UEM en móviles y sensores EDR conectados al CIAC y MICROCLAUDIA.',
      conclusion:
        'Concluir que el puesto de trabajo moderno exige equilibrar experiencia de usuario fluida con seguridad Zero Trust: asumir que el dispositivo puede ser robado o comprometido y proteger datos e identidad con cifrado, UEM, VDI y EDR.',
      oralDeliveryTips: [
        'Tener muy claros los acrónimos y saber desglosar cada letra (VDI, DaaS, MDM, MAM, EMM, UEM, BYOD, COPE, COBO, EDR, XDR).',
        'Mencionar el aspecto legal del BYOD en España (privacidad del trabajador, art. 87-90 LOPDGDD y desconexión digital).',
        'Citar siempre el fenómeno de "boot storm" como reto técnico clásico en VDI.',
      ],
    },
  },
  {
    id: 'E13',
    code: 13,
    part: 'especifico',
    block: 'B2 · Infraestructura, Cloud, Sistemas y SGBD',
    officialTitle:
      'Sistemas altas prestaciones (HPC, clusters, Top500, arquitecturas paralelas), Grid Computing, Mainframe (z/OS, LPAR, CICS, batch).',
    examWeight: 'MEDIA',
    estimatedStudyMinutes: 150,
    executiveSummary:
      'Este tema cubre las arquitecturas de cómputo de gran escala orientadas a resolver dos necesidades distintas: por un lado, el cómputo científico e intensivo (HPC - High Performance Computing y Grid Computing), medido en FLOPS (benchmark LINPACK / lista Top500), basado en arquitecturas paralelas (taxonomía de Flynn: SIMD, MIMD, clusters Beowulf, supercomputación GPU/aceleradores, interconexiones de baja latencia InfiniBand y modelos MPI/OpenMP/CUDA); y por otro, el procesamiento transaccional masivo de altísima fiabilidad y E/S (Mainframe IBM Z), fundamentado en particionamiento hardware (LPAR), el sistema operativo z/OS, monitores transaccionales como CICS/IMS, procesamiento por lotes (Batch con JCL) y almacenamiento VSAM/DB2.',
    normativeAndStandards: [
      'Taxonomía de Flynn (SISD, SIMD, MISD, MIMD) y Leyes de Amdahl y Gustafson',
      'Ranking Top500 (benchmark HPL - High Performance Linpack) y Green500 (eficiencia energética FLOPS/W)',
      'Estándares paralelos: MPI (Message Passing Interface), OpenMP, CUDA/ROCm, InfiniBand/RoCE, sistemas de ficheros paralelos (Lustre, GPFS/Spectrum Scale)',
      'Arquitectura IBM Z Mainframe: z/Architecture, PR/SM (LPAR), z/OS, CICS, IMS, JCL, JES2/JES3, Sysplex paralelo',
      'Red Española de Supercomputación (RES) y EuroHPC JU (MareNostrum 5, LUMI, etc.)',
    ],
    sections: [
      {
        title: '1. Arquitecturas paralelas, Leyes de escalado y HPC / Clusters / Top500',
        content:
          'La computación de altas prestaciones (HPC) busca maximizar la potencia de cálculo en coma flotante (FLOPS: Giga, Tera, Peta, ExaFLOPS = 10^18 operaciones/s) para simulaciones climáticas, genómica, dinámica de fluidos o entrenamiento de modelos masivos de IA. Según la taxonomía de Michael Flynn (1966), los ordenadores se clasifican por flujos de instrucciones y datos en SISD (secuencial clásico), SIMD (un flujo de instrucción sobre múltiples datos: procesadores vectoriales y GPUs), MISD (raro/tolerancia a fallos) y MIMD (múltiples instrucciones sobre múltiples datos: multiprocesadores de memoria compartida SMP/NUMA y clusters de memoria distribuida). La Ley de Amdahl fija el límite teórico de aceleración (speedup) en función de la fracción secuencial no paralelizable del código: S = 1 / ((1 - P) + P/N), mientras que la Ley de Gustafson muestra que al escalar el tamaño del problema con el número de procesadores se mantiene alta eficiencia.',
        keyPoints: [
          'Clusters HPC (arquitectura Beowulf): nodos x86/ARM + aceleradores GPU conectados por redes de ultrabaja latencia y RDMA (InfiniBand HDR/NDR o Slingshot), almacenamiento paralelo (Lustre, GPFS) y planificadores de trabajos (Slurm, PBS).',
          'Programación paralela: memoria compartida (OpenMP con directivas e hilos) vs. memoria distribuida (MPI mediante paso de mensajes) vs. aceleradores (CUDA/OpenCL).',
          'Lista Top500: publicada semestralmente (junio y noviembre), ordena los supercomputadores mundiales por Rmax obtenido en el benchmark LINPACK (resolución de sistemas lineales densos). En Europa destaca EuroHPC (ej. MareNostrum 5 en BSC Barcelona).',
        ],
        table: {
          headers: ['Paradigma', 'Acoplamiento y Red', 'Cargas típicas', 'Ejemplos / Tecnologías'],
          rows: [
            ['HPC / Supercomputación', 'Fuertemente acoplado, nodos homogéneos, baja latencia (InfiniBand)', 'Simulación física, clima, CFD, entrenamiento LLM/IA', 'Top500, Slurm, MPI, OpenMP, GPUs, Lustre'],
            ['Grid Computing', 'Débilmente acoplado, heterogéneo y geográficamente distribuido (WAN)', 'Problemas "embarrassingly parallel" / alto throughput (HTC)', 'WLCG (CERN), BOINC, Globus Toolkit, EGI'],
            ['Mainframe (IBM Z)', 'Procesamiento centralizado redundante con subsistema I/O dedicado (canales/FICON)', 'Transacciones críticas OLTP masivas y procesos Batch corporativos', 'z/OS, LPAR, CICS, DB2, COBOL, JCL, Coupling Facility'],
          ],
        },
      },
      {
        title: '2. Grid Computing',
        content:
          'El Grid Computing (Ian Foster) coordina recursos heterogéneos y autónomos pertenecientes a múltiples dominios administrativos conectados por redes de área extensa (WAN) para resolver problemas científicos masivos de alto rendimiento agregado (HTC - High Throughput Computing), como el análisis de colisiones del LHC en el CERN (Worldwide LHC Computing Grid). Utiliza middleware (historicamente Globus Toolkit) para gestionar autenticación federada (certificados X.509/proxies), descubrimiento de recursos y planificación de tareas independientes ("bag of tasks") sin comunicación estrecha entre nodos. Hoy coexiste y converge en parte con federaciones cloud científicas y contenedores.',
        keyPoints: [
          'Diferencia clave HPC vs. Grid: HPC exige nodos homogéneos, red ultrarrápida y baja latencia para tareas fuertemente acopladas; Grid integra recursos heterogéneos dispersos para tareas independientes con alta latencia aceptable.',
          'Diferencia Grid vs. Cloud: Grid se orienta a compartir recursos entre instituciones para cómputo científico colaborativo; Cloud ofrece elasticidad bajo demanda como servicio (IaaS/PaaS) con virtualización multitenant y facturación.',
        ],
      },
      {
        title: '3. Arquitectura Mainframe: z/OS, LPAR, CICS y procesamiento Batch',
        content:
          'El Mainframe (paradigma IBM Z) no busca récord de FLOPS científicos, sino fiabilidad extrema (RAS: Reliability, Availability, Serviceability — disponibilidad superior a cinco nueves 99,999%), seguridad criptográfica por hardware (tarjetas Crypto Express / cifrado generalizado) y capacidad masiva de Entrada/Salida simultánea mediante procesadores especializados de E/S (SAP/canales FICON) que descargan a las CPUs centrales (CPs, junto a procesadores especializados zIIP para Java/DB2/XML o IFL para Linux). Mediante el hipervisor firmware PR/SM (Processor Resource/Systems Manager), una máquina física se divide en LPARs (Logical Partitions) aisladas con certificación EAL5+, ejecutando sistemas como z/OS, z/VM o Linux on Z. Varias LPARs/máquinas se agrupan en Parallel Sysplex mediante Coupling Facility para lograr tolerancia a fallos y compartición de datos en tiempo real.',
        keyPoints: [
          'z/OS: sistema operativo insignia de 64 bits de IBM Z; organiza datos en Data Sets (secuenciales PS, particionados PDS/PDSE y VSAM: KSDS, ESDS, RRDS) y planifica trabajos mediante JES2/JES3.',
          'CICS (Customer Information Control System): monitor transaccional OLTP de altísimo rendimiento que gestiona miles de transacciones por segundo concurrentes (banca, hacienda, sanidad) escritas típicamente en COBOL, PL/I o Java.',
          'Batch (procesamiento por lotes): ejecución diferida nocturna o programada de millones de registros (nóminas, liquidaciones, cierres contables) definida mediante scripts JCL (Job Control Language: sentencias JOB, EXEC, DD).',
        ],
      },
    ],
    andalusiaSpecifics:
      'En Andalucía coexisten ambos mundos en el ámbito público y universitario/científico: por un lado, la Junta de Andalucía ha operado históricamente sistemas centrales y cargas transaccionales masivas de carácter corporativo (gestión tributaria/recaudación, nóminas, grandes bases de datos administrativas), muchas en proceso de modernización progresiva hacia arquitecturas abiertas y nube corporativa; por otro, el ecosistema científico andaluz cuenta con el Centro Informático Científico de Andalucía (CICA) y nodos universitarios de supercomputación HPC (como Albaicín en la UGR o recursos integrados en la Red Española de Supercomputación - RES).',
    examTrapsAndHighYield: [
      'OJO examen: La Ley de Amdahl asume tamaño de problema FIJO (y demuestra el cuello de botella de la parte secuencial); la Ley de Gustafson asume tiempo de ejecución fijo escalando el tamaño del problema.',
      'El benchmark oficial que ordena el ranking Top500 es HPL (High Performance Linpack), midiendo FLOPS (coma flotante), NO MIPS.',
      'Diferenciar los motores especializados en Mainframe IBM Z: CP (propósito general), IFL (Integrated Facility for Linux), zIIP (descarga de Java, DB2, IPSec, XML a menor coste de licencia software) y Coupling Facility (Sysplex).',
      'En JCL (z/OS Batch) las tres sentencias básicas son JOB (identifica el trabajo), EXEC (programa o procedimiento a ejecutar) y DD (Data Definition: asigna los datasets de entrada/salida).',
      'CICS es el monitor transaccional interactivo (OLTP); JES2/JES3 es el subsistema de entrada/planificación de trabajos Batch.',
    ],
    flashcards: [
      {
        front: '¿Qué establece la Ley de Amdahl y qué fórmula la expresa?',
        back: 'Limita la aceleración máxima (Speedup) de un programa paralelo según su fracción paralelizable P y número de procesadores N: S = 1 / ((1 - P) + P/N). Si el 10% es secuencial, el speedup nunca superará 10x ni con infinitos CPUs.',
      },
      {
        front: '¿Qué benchmark y métrica se utilizan para elaborar la lista Top500?',
        back: 'El benchmark High Performance Linpack (HPL), que mide el rendimiento sostenido (Rmax) en operaciones de coma flotante por segundo (FLOPS).',
      },
      {
        front: '¿Qué diferencia existe entre HPC (Cluster) y Grid Computing?',
        back: 'HPC usa nodos homogéneos fuertemente acoplados con red de muy baja latencia (InfiniBand) para cálculo paralelo comunicante (MPI); Grid federa recursos heterogéneos y geográficamente dispersos para tareas independientes (HTC).',
      },
      {
        front: '¿Qué son PR/SM, LPAR, CICS y JCL en un entorno Mainframe IBM Z?',
        back: 'PR/SM es el hipervisor hardware (Tipo 1 firmware) que crea particiones lógicas aisladas (LPAR); CICS es el monitor transaccional OLTP; JCL (Job Control Language) es el lenguaje de control para lanzar trabajos Batch.',
      },
    ],
    essayOutline: {
      introduction:
        'Distinguir las dos grandes familias de computación de gran escala: la supercomputación paralela (HPC y Grid) enfocada al cálculo intensivo en FLOPS, y el Mainframe orientado a fiabilidad extrema y procesamiento transaccional/batch masivo (10-12 líneas).',
      epigraphs: [
        {
          epigraph: '1. Arquitecturas paralelas y sistemas de altas prestaciones (HPC, Clusters, Top500)',
          suggestedMinutes: 25,
          maxPoints: 8,
          mustInclude: [
            'Taxonomía de Flynn (SISD, SIMD, MISD, MIMD) y arquitecturas SMP/NUMA vs. memoria distribuida.',
            'Leyes de Amdahl y Gustafson.',
            'Clusters HPC (nodos, GPU, InfiniBand/RDMA, Slurm, Lustre), MPI vs. OpenMP y ranking Top500/Green500 (EuroHPC).',
          ],
        },
        {
          epigraph: '2. Grid Computing: concepto, middleware y comparativa con HPC y Cloud',
          suggestedMinutes: 25,
          maxPoints: 8,
          mustInclude: [
            'Definición y arquitectura en capas (fabric, conectividad, recurso, colectiva, aplicación).',
            'Cargas HTC, seguridad federada y ejemplos (WLCG/CERN).',
            'Comparativa clara entre HPC, Grid y Cloud Computing.',
          ],
        },
        {
          epigraph: '3. Entorno Mainframe: arquitectura IBM Z, z/OS, LPAR, CICS y Batch',
          suggestedMinutes: 25,
          maxPoints: 9,
          mustInclude: [
            'Rasgos RAS, canales FICON, procesadores especializados (CP, IFL, zIIP) y Parallel Sysplex.',
            'Virtualización por firmware PR/SM y LPAR.',
            'z/OS, datasets (VSAM), monitor transaccional CICS (OLTP) y procesamiento Batch (JES2/JES3, JCL).',
          ],
        },
        {
          epigraph: '4. Situación y convergencia en la Administración Pública y Andalucía',
          suggestedMinutes: 15,
          maxPoints: 5,
          mustInclude: [
            'Modernización de sistemas heredados (rehosting/refactoring) hacia nube corporativa.',
            'Ecosistema HPC andaluz: CICA, universidades andaluzas y Red Española de Supercomputación.',
          ],
        },
      ],
      andalusiaHook:
        'Citar la dualidad en Andalucía entre los centros de cálculo científico regional (CICA y nodos HPC universitarios) y los grandes sistemas transaccionales/batch administrativos que evolucionan hacia arquitecturas híbridas gobernadas por la ADA.',
      conclusion:
        'Concluir que no existe una arquitectura universalmente superior: la elección entre HPC, Grid, Cloud o Mainframe depende de si el cuello de botella es el cómputo en coma flotante comunicado, el throughput distribuido o la integridad transaccional/E-S crítica.',
      oralDeliveryTips: [
        'Escribir correctamente la fórmula de la Ley de Amdahl y poner un ejemplo rápido (si P=0,9, S_max=10).',
        'No confundir FLOPS (HPC) con TPS/IOPS (Mainframe).',
        'Recordar las tres sentencias JCL (JOB, EXEC, DD) para dar nivel técnico real en el bloque Mainframe.',
      ],
    },
  },
  {
    id: 'E14',
    code: 14,
    part: 'especifico',
    block: 'B2 · Infraestructura, Cloud, Sistemas y SGBD',
    officialTitle:
      'Equipos departamentales y servidores, seguridad. CPD: diseño, implantación y gestión (TIA-942 Tiers I-IV, EN 50600, PUE/DCiE, climatización, SAI, extinción). SDDC y Alta Disponibilidad (clústeres activo-activo/pasivo, balanceo).',
    examWeight: 'MUY ALTA',
    estimatedStudyMinutes: 195,
    executiveSummary:
      'Los Centros de Proceso de Datos (CPD) constituyen el corazón físico donde operan los servidores corporativos (rack, blade, hiperconvergentes HCI) y se garantiza la continuidad de los servicios públicos digitales. Su diseño y operación se rige por estándares internacionales como ANSI/TIA-942 (clasificación Rated 1 a 4 / Tiers I-IV de Uptime Institute según redundancia N, N+1, 2N, 2(N+1) y disponibilidad hasta 99,995%) y la norma europea EN 50600 (enfoque holístico de clases de disponibilidad y granularidad). La gestión de infraestructura física (DCIM) abarca suministro eléctrico redundante (SAI/UPS, grupos electrógenos, doble acometida), climatización eficiente (contención de pasillos fríos/calientes, free cooling, métricas PUE y DCiE), cableado estructurado y detección temprana (VESDA) con extinción por agentes limpios (FM-200, Novec 1230, gases inertes). Lógicamente, evoluciona hacia Centros de Datos Definidos por Software (SDDC: cómputo, almacenamiento SDS y red SDN virtualizados) y clústeres de Alta Disponibilidad (activo-activo / activo-pasivo) con balanceadores L4/L7.',
    normativeAndStandards: [
      'ANSI/TIA-942-B/C (Telecommunications Infrastructure Standard for Data Centers) y Uptime Institute Tier Classification (Tier I a IV)',
      'Serie EN 50600 (UNE-EN 50600): Instalaciones e infraestructuras de Centros de Datos (clases de disponibilidad 1-4, seguridad física y eficiencia)',
      'The Green Grid: Métricas PUE (Power Usage Effectiveness) y DCiE (Data Center Infrastructure Efficiency)',
      'ENS (RD 311/2022): medidas [mp.if] Protección de las instalaciones y [mp.s] Protección de los servicios; ISO/IEC 27001 (A.7 Seguridad física)',
      'ASHRAE TC 9.9 (Directrices térmicas para entornos de procesamiento de datos: 18-27 °C recomendados)',
    ],
    sections: [
      {
        title: '1. Equipos departamentales, servidores y seguridad física/hardware',
        content:
          'Frente a los antiguos equipos departamentales aislados bajo mesas de oficina (alto riesgo físico, ruido y falta de backups), los servidores empresariales se consolidan en racks estandarizados (unidades U = 1,75 pulgadas; armarios 42U) en formatos Rack (1U/2U/4U), Blade (chasis compartido de alimentación, refrigeración y switches embebidos, alta densidad) e Infraestructura Hiperconvergente (HCI: integra cómputo, almacenamiento SDS y red en nodos x86 gestionados por software). La seguridad física y hardware del servidor incluye control de acceso biométrico/tarjeta, sensores de intrusión de chasis, fuentes de alimentación y ventiladores redundantes hot-swap, memoria ECC, RAID en discos de arranque, procesadores con cifrado de memoria (SEV/SGX/TDX), TPM 2.0 y red de gestión fuera de banda (OOB: iLO, iDRAC, IPMI) aislada en VLAN de administración dedicada.',
        keyPoints: [
          'La interfaz OOB (iLO/iDRAC/BMC) NUNCA debe exponerse a redes de usuario ni a Internet; debe vivir en una red de gestión estrictamente segmentada y con MFA.',
          'Diferencia entre escalado vertical (Scale-Up: añadir más CPU/RAM a un servidor) y horizontal (Scale-Out: añadir más nodos al clúster).',
        ],
      },
      {
        title: '2. Diseño, implantación y gestión del CPD: TIA-942, EN 50600, energía, clima y extinción',
        content:
          'Un CPD robusto exige emplazamiento seguro (lejos de zonas inundables, sísmicas o rutas aéreas), compartimentación cortafuegos (RF-120), suelo técnico elevado o techo técnico para distribución ordenada de aire/cableado, doble acometida eléctrica, Sistemas de Alimentación Ininterrumpida (SAI/UPS de doble conversión online que aíslan microcortes y armónicos) respaldados por grupos electrógenos diésel con autonomía mínima de 48-72 horas y depósitos de combustible. La climatización sigue recomendaciones ASHRAE (18-27 °C, 40-60% humedad relativa) con pasillos fríos/calientes confinados y técnicas de free cooling o refrigeración líquida para racks de alta densidad (IA). La protección contra incendios combina detección precoz por aspiración (VESDA) con extinción automática mediante agentes gaseosos limpios (no conductores y sin residuo: gases inertes como IG-541/Inergen o químicos como Novec 1230/FK-5-1-12, sustituyendo al prohibido Halón).',
        keyPoints: [
          'Tiers (Uptime) / Rated (TIA-942): Tier I (básico, N, sin redundancia, 99,671%), Tier II (componentes redundantes N+1, ruta única, 99,741%), Tier III (mantenimiento concurrente, N+1 componentes + doble ruta de distribución aunque una activa, 99,982%), Tier IV (tolerante a fallos 2N o 2(N+1), rutas múltiples activas simultáneas, 99,995%).',
          'Métrica PUE = Potencia Total del CPD / Potencia de los Equipos TI (ideal teórico = 1,0; CPDs eficientes actuales ~1,2 - 1,4; legacy > 2,0). DCiE = 1 / PUE (en %).',
          'Norma europea EN 50600: a diferencia de TIA-942 (que da una nota global limitada por el eslabón más débil), permite definir clases independientes (1 a 4) para alimentación, refrigeración y cableado, además de niveles de protección física y sostenibilidad.',
        ],
        table: {
          headers: ['Nivel Tier / Rated', 'Redundancia', 'Mantenimiento sin parada', 'Tolerancia a fallo no planificado', 'Disponibilidad anual aprox.'],
          rows: [
            ['Tier I (Básico)', 'N (sin redundancia)', 'No', 'No', '99,671% (~28,8 h caída/año)'],
            ['Tier II (Componentes redundantes)', 'N+1 en equipos (1 ruta distribución)', 'No (ruta única)', 'Parcial (fallo de ruta paraliza)', '99,741% (~22,0 h caída/año)'],
            ['Tier III (Mantenimiento concurrente)', 'N+1 + 2 rutas (1 activa, 1 pasiva)', 'SÍ (mantenimiento concurrente)', 'Parcial (ante fallo grave en ruta activa)', '99,982% (~1,6 h caída/año)'],
            ['Tier IV (Tolerante a fallos)', '2N o 2(N+1) (2 rutas activas)', 'SÍ', 'SÍ (un fallo único en cualquier punto no afecta)', '99,995% (~26 min caída/año)'],
          ],
        },
      },
      {
        title: '3. SDDC (Centro de Datos Definido por Software) y Alta Disponibilidad (HA)',
        content:
          'El SDDC (Software-Defined Data Center) abstrae mediante software todos los recursos físicos de infraestructura: cómputo (virtualización/hipervisores), almacenamiento (SDS: vSAN, Ceph) y redes (SDN: VXLAN, EVPN, microsegmentación con NSX/ACI/OVN), automatizando el aprovisionamiento mediante APIs e Infraestructura como Código (IaC). Sobre esa base se construye la Alta Disponibilidad (HA) eliminando Puntos Únicos de Fallo (SPOF) mediante clústeres de servidores y balanceadores de carga.',
        keyPoints: [
          'Clúster Activo-Pasivo (Failover): un nodo atiende tráfico mientras el secundario espera en standby (latente o caliente); ante fallo detectado por heartbeat, asume IP virtual y recursos (esencial mecanismo STONITH / fencing para evitar Split-Brain).',
          'Clúster Activo-Activo: todos los nodos atienden carga simultáneamente repartida por balanceadores (Round Robin, Least Connections, Hash IP), ofreciendo HA y escalabilidad.',
          'Balanceo de carga L4 (capa transporte TCP/UDP, muy rápido, ej. LVS/HAProxy TCP) vs. L7 (capa aplicación HTTP/HTTPS: terminación TLS, WAF, enrutamiento por URL/cookie, Sticky Sessions). Global Server Load Balancing (GSLB) vía DNS/Anycast entre dos CPDs geográficos.',
        ],
      },
    ],
    andalusiaSpecifics:
      'La Junta de Andalucía ha acometido un profundo proceso de consolidación y racionalización de decenas de pequeñas salas de servidores dispersas por consejerías hacia grandes CPDs corporativos de alta disponibilidad (Nube Corporativa de la Junta de Andalucía, gestionada por la ADA y apoyada en infraestructura principal y de respaldo geográfico interconectada por la RCJA de alta capacidad), reduciendo drásticamente el consumo energético (PUE), mejorando el cumplimiento físico del ENS y desplegando arquitecturas hiperconvergentes y SDDC.',
    examTrapsAndHighYield: [
      'CLÁSICO DE TEST: Si un CPD tiene Potencia Total = 1.500 kW y Potencia Equipos TI = 1.000 kW, PUE = 1,5 y DCiE = 1/1,5 = 66,7%. ¡El PUE SIEMPRE es >= 1, nunca menor que 1!',
      'Diferencia clave Tier III vs. Tier IV: Tier III garantiza MANTENIMIENTO CONCURRENTE (puedes sacar de servicio un equipo/ruta para mantener sin cortar el servicio), pero solo Tier IV es TOLERANTE A FALLOS (2 rutas activas simultáneas, soporta fallo imprevisto sin caída).',
      'En clústeres HA, el problema de "Split-Brain" (cerebro dividido: ambos nodos creen que el otro cayó e intentan montar a la vez los mismos datos, corrompiéndolos) se previene con quórum (número impar de nodos/testigo) y STONITH ("Shoot The Other Node In The Head" / fencing).',
      'Los SAI/UPS más recomendados para CPD crítico son los de Doble Conversión Online (AC->DC->AC permanente, tiempo de conmutación 0 ms).',
      'NUNCA usar agua tradicional (rociadores húmedos directos sobre racks energizados) como primera extinción en salas TI críticas; se usan agentes limpios gaseosos o agua nebulizada específica, previa detección VESDA.',
    ],
    flashcards: [
      {
        front: '¿Cómo se calculan PUE y DCiE y cuál es su valor óptimo teórico?',
        back: 'PUE = Potencia Total del CPD / Potencia TI (óptimo = 1,0). DCiE = (Potencia TI / Potencia Total) × 100 = 1/PUE (óptimo = 100%).',
      },
      {
        front: '¿Qué diferencia esencial existe entre un CPD Tier III y un Tier IV?',
        back: 'Tier III ofrece mantenimiento concurrente (una ruta activa y otra pasiva, redundancia N+1); Tier IV es tolerante a fallos (doble ruta activa 2N o 2(N+1) capaz de absorber un fallo imprevisto sin interrupción, 99,995%).',
      },
      {
        front: '¿Qué es el fenómeno Split-Brain en un clúster HA y cómo se evita?',
        back: 'Ocurre cuando se pierde la comunicación heartbeat entre nodos y ambos asumen el rol activo simultáneamente, pudiendo corromper datos compartidos. Se evita mediante mecanismos de quórum/testigo (witness) y fencing (STONITH).',
      },
      {
        front: '¿Qué tres pilares conforman un Centro de Datos Definido por Software (SDDC)?',
        back: 'Virtualización de cómputo (hipervisores), almacenamiento definido por software (SDS) y redes definidas por software (SDN), todo orquestado mediante automatización/APIs.',
      },
      {
        front: '¿Qué diferencia hay entre balanceo de carga L4 y L7?',
        back: 'L4 opera en capa de transporte (IP/puerto TCP-UDP) con mínima latencia sin inspeccionar el payload; L7 opera en capa de aplicación (HTTP/HTTPS), permitiendo terminación SSL, inspección de cabeceras/URLs, cookies de sesión y WAF.',
      },
    ],
    essayOutline: {
      introduction:
        'Presentar el CPD como la infraestructura física y lógica crítica que sustenta la disponibilidad, seguridad e integridad de los servicios digitales de la Administración, evolucionando hacia modelos eficientes (Green IT) y definidos por software (SDDC) (10-12 líneas).',
      epigraphs: [
        {
          epigraph: '1. Equipos departamentales, servidores empresariales y seguridad hardware',
          suggestedMinutes: 20,
          maxPoints: 7,
          mustInclude: [
            'Evolución desde servidores departamentales a formatos Rack, Blade e Hiperconvergencia (HCI).',
            'Seguridad física/hardware (TPM, ECC, fuentes redundantes, OOB iLO/iDRAC en VLAN aislada) y ENS ([mp.if]).',
          ],
        },
        {
          epigraph: '2. Diseño, implantación y gestión del CPD (TIA-942, EN 50600, PUE y subsistemas)',
          suggestedMinutes: 25,
          maxPoints: 8,
          mustInclude: [
            'Estándares TIA-942 / Uptime (Tiers I-IV: N, N+1, mantenimiento concurrente, tolerancia a fallos) y EN 50600.',
            'Subsistema eléctrico (doble acometida, SAI doble conversión online, grupo electrógeno), climatización (ASHRAE, pasillos fríos/calientes, free cooling) y extinción (VESDA, agentes limpios).',
            'Eficiencia energética: fórmulas e interpretación de PUE y DCiE.',
          ],
        },
        {
          epigraph: '3. SDDC y Alta Disponibilidad (clústeres y balanceo de carga)',
          suggestedMinutes: 25,
          maxPoints: 8,
          mustInclude: [
            'Pilares del SDDC (Cómputo, SDS, SDN + automatización/IaC).',
            'Clústeres Activo-Pasivo vs. Activo-Activo, heartbeat, prevención de Split-Brain (quórum/STONITH).',
            'Balanceo L4 vs. L7 y GSLB multi-CPD.',
          ],
        },
        {
          epigraph: '4. Consolidación de CPDs y alta disponibilidad en la Junta de Andalucía',
          suggestedMinutes: 20,
          maxPoints: 7,
          mustInclude: [
            'Consolidación de salas departamentales hacia los CPDs corporativos de la ADA / Nube Corporativa JA.',
            'Resiliencia geográfica, interconexión vía RCJA y cumplimiento ENS en servicios críticos (SAS, @ries, GIRO).',
          ],
        },
      ],
      andalusiaHook:
        'Resaltar la estrategia de consolidación impulsada por la ADA para erradicar salas técnicas precarias en consejerías y delegaciones, centralizando las cargas en CPDs corporativos de alta disponibilidad y eficiencia energética (bajo PUE).',
      conclusion:
        'Recalcar que la verdadera alta disponibilidad no se logra duplicando máquinas aisladas, sino eliminando todo Punto Único de Fallo desde la acometida eléctrica y la climatización hasta la capa de aplicación y el respaldo multisede.',
      oralDeliveryTips: [
        'Dibujar una tabla mental clara de Tier I a IV con su redundancia y disponibilidad exacta.',
        'Explicar el concepto de mantenimiento concurrente (Tier III) frente a tolerancia a fallos (Tier IV) con un ejemplo de corte en una línea eléctrica.',
        'Incluir siempre PUE = P_Total / P_TI y explicar por qué el aire acondicionado y las pérdidas de SAI suben el numerador.',
      ],
    },
  },
  {
    id: 'E15',
    code: 15,
    part: 'especifico',
    block: 'B2 · Infraestructura, Cloud, Sistemas y SGBD',
    officialTitle:
      'Cloud Computing: modelos IaaS/PaaS/SaaS/FaaS/CaaS; nubes privada/pública/híbrida/multicloud; iniciativas europeas (Gaia-X), nacionales (Nube SARA) y andaluzas (Nube Corporativa JA); CDN; seguridad en la nube y SASE (SD-WAN + SSE: CASB, SWG, ZTNA, FWaaS).',
    examWeight: 'MUY ALTA',
    estimatedStudyMinutes: 210,
    executiveSummary:
      'El Cloud Computing (definido por el NIST SP 800-145 con 5 características esenciales, 3 modelos de servicio clásicos ampliados a CaaS/FaaS y 4 modelos de despliegue) ha transformado la provisión TIC hacia el aprovisionamiento elástico bajo demanda. En el sector público adquiere matices críticos de soberanía del dato, cumplimiento ENS/RGPD y evitar el bloqueo de proveedor (vendor lock-in), articulándose en Europa con Gaia-X, en España con Nube SARA y en Andalucía con la Nube Corporativa de la Junta de Andalucía (modelo híbrido gobernado por la ADA). Complementan esta arquitectura las redes de distribución de contenido (CDN) y el paradigma moderno de seguridad en la nube y borde de red SASE (Secure Access Service Edge de Gartner), que converge conectividad SD-WAN con el conjunto de seguridad SSE (CASB, SWG, ZTNA y FWaaS) bajo el modelo de responsabilidad compartida.',
    normativeAndStandards: [
      'NIST SP 800-145 (The NIST Definition of Cloud Computing)',
      'CCN-STIC-823 (Utilización de servicios en la nube en el ámbito del ENS) y certificación ENS de proveedores Cloud',
      'Reglamento (UE) 2023/2854 (Data Act): requisitos de interoperabilidad y eliminación de barreras para cambio de proveedor cloud (switching)',
      'Iniciativa Europea Gaia-X y European Cloud Rulebook / EUCS',
      'Gartner SASE (Secure Access Service Edge) y SSE (Security Service Edge); CSA (Cloud Security Alliance - Cloud Controls Matrix)',
    ],
    sections: [
      {
        title: '1. Fundamentos NIST, modelos de servicio (IaaS/PaaS/SaaS/CaaS/FaaS) y despliegue',
        content:
          'Según NIST SP 800-145, el Cloud Computing presenta 5 características esenciales: autoservicio bajo demanda, amplio acceso a la red, agrupación de recursos multitenant (resource pooling), elasticidad rápida y servicio medido (pago por uso). Los modelos de servicio determinan qué capas gestiona el proveedor y cuáles el cliente (modelo de responsabilidad compartida): en IaaS (Infraestructura: VMs, almacenamiento, red; el cliente gestiona SO y apps); en CaaS (Contenedores como servicio: clústeres Kubernetes gestionados como EKS/AKS/GKE/OpenShift); en PaaS (Plataforma de ejecución, runtimes, BBDD gestionadas; el cliente solo despliega su código y datos); en FaaS / Serverless (ejecución efímera de funciones disparadas por eventos sin gestionar servidores ni escalado, ej. AWS Lambda); y en SaaS (aplicación completa lista para uso final, ej. M365, herramientas ITSM). En cuanto a despliegue: nube privada (exclusiva para una organización, on-premise u hospedada), nube pública (infraestructura multiinquilino comercial de hiperescalares), nube comunitaria (compartida por entidades con intereses/requisitos comunes, ej. Nube SARA para AAPP), nube híbrida (orquestación de privada + pública) y multicloud (uso deliberado de varios proveedores públicos para resiliencia o evitar lock-in).',
        keyPoints: [
          'En el modelo de responsabilidad compartida, el cliente SIEMPRE es responsable último de sus datos, identidades/permisos (IAM) y configuración correcta ("el proveedor asegura LA nube; el cliente asegura EN la nube").',
          'Reglamento Data Act (UE 2023/2854): obliga a los proveedores cloud a eliminar comisiones de salida (egress fees) de forma progresiva hasta 2027 para facilitar la portabilidad multicloud.',
        ],
        table: {
          headers: ['Modelo de Servicio', 'Gestiona el Proveedor', 'Gestiona el Cliente / AAPP', 'Ejemplo'],
          rows: [
            ['On-Premise tradicional', 'Nada (solo CPD si es colocation)', 'Todo: hardware, red, virtualización, SO, middleware, datos, app', 'Servidores físicos propios en CPD'],
            ['IaaS', 'Hardware, red física, almacenamiento base, hipervisor', 'SO, parches OS, middleware, runtime, aplicaciones, datos, IAM', 'EC2, Azure VMs, OpenStack / VMware Cloud privada'],
            ['CaaS', 'Infraestructura + plano de control Kubernetes/orquestación', 'Imágenes de contenedores, manifiestos, configuración red/secretos, datos', 'OpenShift gestionado, AKS, EKS, GKE'],
            ['PaaS', 'Hardware, virtualización, SO, middleware y runtime/DB engine', 'Código de la aplicación, lógica de negocio y datos', 'App Service, Cloud SQL, Heroku'],
            ['FaaS (Serverless)', 'Todo el runtime y autoescalado a cero por evento', 'Solo el código de la función y configuración de disparadores/permisos', 'AWS Lambda, Azure Functions'],
            ['SaaS', 'Toda la pila hasta la aplicación funcionando', 'Configuración funcional, usuarios/roles (IAM) y datos introducidos', 'Microsoft 365, Google Workspace, Salesforce'],
          ],
        },
      },
      {
        title: '2. Iniciativas europeas (Gaia-X), nacionales (Nube SARA) y andaluzas (Nube Corporativa JA)',
        content:
          'Ante la hegemonía de hiperescalares extraeuropeos (AWS, Azure, GCP) y las tensiones jurídicas tras las sentencias Schrems I/II sobre transferencias internacionales de datos (CLOUD Act frente a RGPD), Europa impulsa Gaia-X: NO es un hiperescalador único, sino un marco federado abierto de reglas comunes, identidad descentralizada, portabilidad e interoperabilidad (Data Spaces) que garantiza soberanía digital y cumplimiento europeo. En España, la SGAD opera Nube SARA (nube privada comunitaria de las AAPP españolas sobre la Red SARA, compatible con ENS Alto) junto al Catálogo de Servicios Cloud homologados para AAPP. En Andalucía, la ADA despliega la Nube Corporativa de la Junta de Andalucía, plataforma cloud privada/híbrida corporativa que aloja sistemas críticos y aplicaciones de consejerías bajo gestión unificada, automatización (IaaS/CaaS/PaaS) y cumplimiento nativo del ENS.',
        keyPoints: [
          'Gaia-X se apoya en tres pilares: Servicios de Federación (identidad, catálogo, cumplimiento), Espacios de Datos (Data Spaces) e Infraestructura federada interoperable.',
          'CCN-STIC-823 exige que cualquier servicio cloud público contratado por una AAPP española cuente con Certificación de Conformidad ENS acorde a la categoría del sistema manejado (Básica/Media/Alta) y cifrado con claves bajo control del organismo cuando proceda.',
        ],
      },
      {
        title: '3. CDN (Content Delivery Network), Seguridad Cloud y arquitectura SASE',
        content:
          'Las CDN (ej. Cloudflare, Akamai, CloudFront) distribuyen réplicas cacheadas de contenido estático y dinámico en nodos Edge cercanos geográficamente al usuario final, reduciendo latencia, descargando los servidores origen y absorbiendo ataques DDoS volumétricos junto con WAF en el borde. Por su parte, la dispersión de usuarios en teletrabajo y aplicaciones en múltiples clouds hace obsoleto el modelo de seguridad perimetral "castillo y foso" (todo el tráfico pasa por el CPD central vía VPN). Gartner definió SASE (Secure Access Service Edge) como la convergencia en la nube de capacidades de red WAN (SD-WAN) y un paquete unificado de seguridad de borde denominado SSE (Security Service Edge), compuesto por cuatro pilares: CASB, SWG, ZTNA y FWaaS.',
        keyPoints: [
          'SWG (Secure Web Gateway): filtra navegación web saliente contra URLs maliciosas, malware y Shadow IT, inspeccionando TLS.',
          'CASB (Cloud Access Security Broker): punto de control entre usuarios y apps SaaS/cloud para visibilidad de Shadow IT, DLP (prevención de fuga de datos), cumplimiento y políticas de acceso.',
          'ZTNA (Zero Trust Network Access): sustituye a la VPN tradicional otorgando acceso granular por aplicación (nunca a toda la subred) verificado en cada sesión por identidad + postura del dispositivo.',
          'FWaaS (Firewall as a Service): firewall de nueva generación (NGFW) entregado como servicio cloud sin hardware local en cada sede.',
        ],
        table: {
          headers: ['Componente SASE', 'Capa (SD-WAN / SSE)', 'Función principal'],
          rows: [
            ['SD-WAN', 'Red (WAN)', 'Enrutamiento inteligente definido por software sobre múltiples enlaces (MPLS, fibra, 5G)'],
            ['SWG', 'Seguridad (SSE)', 'Proxy seguro web: filtrado URL, inspección TLS, antimalware en navegación'],
            ['CASB', 'Seguridad (SSE)', 'Control y DLP sobre aplicaciones SaaS/Cloud y detección de Shadow IT'],
            ['ZTNA', 'Seguridad (SSE)', 'Acceso remoto Zero Trust aplicación a aplicación sin exponer red interna'],
            ['FWaaS', 'Seguridad (SSE)', 'Inspección NGFW/IPS centralizada en la nube para todo el tráfico'],
          ],
        },
      },
    ],
    andalusiaSpecifics:
      'La Nube Corporativa de la Junta de Andalucía (operada bajo gobernanza de la ADA) constituye el eje de alojamiento moderno de la Administración andaluza, complementada con capacidades multicloud/híbridas para cargas específicas (analítica, picos de demanda en procesos masivos como escolarización o ayudas, y servicios SaaS corporativos). Todas las integraciones externas exigen certificación ENS (CCN-STIC-823), aislamiento en la RCJA y protección perimetral mediante CDN/WAF y evolución hacia arquitecturas Zero Trust y SASE para las sedes periféricas de la Junta.',
    examTrapsAndHighYield: [
      'OJO examen: En NIST SP 800-145, los 5 atributos esenciales son: autoservicio bajo demanda, amplio acceso a red, agrupación de recursos, elasticidad rápida y servicio medido. ¡No confundir "multitenancy" con los 5 atributos (es parte de resource pooling)!',
      'Gaia-X NO es un proveedor de nube europeo único al estilo AWS; es un marco federado de estándares, reglas de confianza, soberanía e interoperabilidad.',
      'Diferenciar los componentes de SSE dentro de SASE: SASE = SD-WAN + SSE; SSE = CASB + SWG + ZTNA + FWaaS (además de DLP/RBI).',
      'Según CCN-STIC-823 y el ENS, contratar un proveedor cloud certificado NO exime a la Administración de su responsabilidad de configurar correctamente identidades, redes virtuales, backups y cifrado (Modelo de Responsabilidad Compartida).',
      'Nube SARA es la nube comunitaria privada de las AAPP españolas operada por la SGAD sobre la Red SARA.',
    ],
    flashcards: [
      {
        front: '¿Cuáles son las 5 características esenciales del Cloud Computing según NIST SP 800-145?',
        back: '1) Autoservicio bajo demanda, 2) Amplio acceso a la red, 3) Agrupación de recursos (resource pooling), 4) Elasticidad rápida y 5) Servicio medido.',
      },
      {
        front: '¿Qué es SASE y qué dos grandes bloques lo integran?',
        back: 'Secure Access Service Edge (Gartner): converge capacidades de conectividad de red (SD-WAN) con servicios de seguridad en el borde cloud (SSE: SWG, CASB, ZTNA y FWaaS).',
      },
      {
        front: '¿Qué función cumple un CASB (Cloud Access Security Broker)?',
        back: 'Actúa como intermediario de seguridad entre usuarios y proveedores SaaS/Cloud para descubrir Shadow IT, aplicar políticas DLP, cifrado y control de acceso.',
      },
      {
        front: '¿Cuál es la misión de la iniciativa europea Gaia-X?',
        back: 'Crear una infraestructura de datos y servicios cloud federada, abierta e interoperable basada en valores europeos de soberanía del dato, portabilidad, transparencia y cumplimiento normativo.',
      },
      {
        front: '¿Qué exige la guía CCN-STIC-823 para el uso de servicios Cloud en el sector público español?',
        back: 'Que el proveedor disponga de Certificación de Conformidad con el ENS de categoría igual o superior a la del sistema, análisis de riesgos específico, acuerdos de nivel y control de claves/ubicación de datos.',
      },
    ],
    essayOutline: {
      introduction:
        'Explicar el paso de infraestructuras estáticas on-premise hacia el paradigma Cloud como habilitador de elasticidad y agilidad, destacando las tensiones específicas del sector público (soberanía del dato, ENS, lock-in) (10-12 líneas).',
      epigraphs: [
        {
          epigraph: '1. Taxonomía Cloud: características NIST, modelos de servicio y modelos de despliegue',
          suggestedMinutes: 25,
          maxPoints: 8,
          mustInclude: [
            'NIST SP 800-145: 5 características esenciales.',
            'Modelos de servicio (IaaS, CaaS, PaaS, FaaS, SaaS) y matriz de responsabilidad compartida.',
            'Modelos de despliegue (Privada, Pública, Comunitaria, Híbrida, Multicloud) y portabilidad (Data Act).',
          ],
        },
        {
          epigraph: '2. Estrategias públicas Cloud: Gaia-X, Nube SARA y Nube Corporativa de la Junta de Andalucía',
          suggestedMinutes: 25,
          maxPoints: 8,
          mustInclude: [
            'Gaia-X: federación europea, Data Spaces y soberanía digital.',
            'Nube SARA en España y requisitos ENS para Cloud (CCN-STIC-823).',
            'Nube Corporativa de la Junta de Andalucía (ADA): consolidación e integración híbrida.',
          ],
        },
        {
          epigraph: '3. Redes CDN y Seguridad Cloud (SASE, SSE, Zero Trust)',
          suggestedMinutes: 20,
          maxPoints: 7,
          mustInclude: [
            'CDN: caché en Edge, reducción de latencia, mitigación DDoS/WAF.',
            'Arquitectura SASE: SD-WAN + SSE (CASB, SWG, ZTNA, FWaaS) frente a VPN/perímetro clásico.',
          ],
        },
        {
          epigraph: '4. Riesgos clave (lock-in, FinOps, cumplimiento) y decisiones de arquitectura en JA',
          suggestedMinutes: 20,
          maxPoints: 7,
          mustInclude: [
            'Control de costes cloud (FinOps), prevención de vendor lock-in (contenedores, IaC, estándares abiertos).',
            'Criterios para decidir qué cargas van a Nube Corporativa privada y cuáles a nube pública certificada ENS.',
          ],
        },
      ],
      andalusiaHook:
        'Destacar el papel de la Nube Corporativa de la Junta de Andalucía (ADA) como nube privada/híbrida soberana de referencia para sistemas de información autonómicos, enlazada con la RCJA y los servicios comunes Nube SARA.',
      conclusion:
        'Cerrar enfatizando que "ir a la nube" no es un fin en sí mismo ni delega la responsabilidad de seguridad: requiere gobierno FinOps, portabilidad (contenedores/IaC), cumplimiento ENS (CCN-STIC-823) y arquitecturas modernas Zero Trust/SASE.',
      oralDeliveryTips: [
        'Dejar cristalina la ecuación SASE = SD-WAN + SSE (CASB + SWG + ZTNA + FWaaS).',
        'Distinguir con precisión CaaS (Kubernetes gestionado) de PaaS y FaaS (Serverless).',
        'Mencionar el Reglamento Data Act y CCN-STIC-823 para aportar visión normativa actualizada A1.',
      ],
    },
  },
  {
    id: 'E16',
    code: 16,
    part: 'especifico',
    block: 'B2 · Infraestructura, Cloud, Sistemas y SGBD',
    officialTitle:
      'Sistemas almacenamiento grandes y departamentales (DAS, NAS, SAN, FC, iSCSI, NVMe-oF, RAID 0/1/5/6/10). Información multimedia. Virtualización almacenamiento (SDS, Ceph). Copias de seguridad (completa, incremental, diferencial, 3-2-1, RPO/RTO, deduplicación, inmutabilidad).',
    examWeight: 'MUY ALTA',
    estimatedStudyMinutes: 195,
    executiveSummary:
      'El almacenamiento corporativo debe equilibrar capacidad, rendimiento (IOPS, throughput, latencia), disponibilidad y coste a lo largo del ciclo de vida del dato. Se organiza en arquitecturas físicas (DAS conectado directamente, NAS a nivel de fichero vía NFS/SMB, SAN a nivel de bloque sobre Fibre Channel, iSCSI o NVMe-oF, y almacenamiento de objetos S3/Swift para datos no estructurados y multimedia) protegidas por niveles RAID (0, 1, 5, 6, 10) o Erasure Coding. Lógicamente, el Almacenamiento Definido por Software (SDS, con Ceph como paradigma abierto unificado) abstrae discos heterogéneos en pools elásticos. Finalmente, la resiliencia ante fallos, borrado humano y ransomware se sustenta en estrategias de copia de seguridad (completa, incremental, diferencial, sintética), la regla 3-2-1-1-0 con copias inmutables (WORM / air-gap), deduplicación y métricas de continuidad RPO y RTO.',
    normativeAndStandards: [
      'Protocolos de almacenamiento: SCSI/SAS, SATA, NVMe / NVMe-oF (RDMA/TCP/FC), Fibre Channel (FC), iSCSI, NFSv4, SMB 3.x, HTTP/S3',
      'Niveles RAID estándar (Patterson, Gibson, Katz) y Erasure Coding',
      'Ceph (RADOS, RBD bloques, CephFS ficheros, RGW objetos S3)',
      'ENS (RD 311/2022): medidas [mp.info.6] Copias de seguridad y [op.cont] Continuidad del servicio',
      'ISO 22301 (Gestión de Continuidad de Negocio): BIA, RPO, RTO, MTD/MTPD',
    ],
    sections: [
      {
        title: '1. Arquitecturas de almacenamiento: DAS, NAS, SAN, Objetos y RAID',
        content:
          'Existen cuatro paradigmas básicos según la forma de acceso y conexión: DAS (Direct Attached Storage: discos conectados directamente al bus/controladora del servidor sin red intermedia, mínima latencia pero sin compartición); NAS (Network Attached Storage: servidor dedicado que expone almacenamiento a nivel de FICHERO sobre red IP mediante protocolos NFS en Linux/UNIX o SMB/CIFS en Windows); SAN (Storage Area Network: red dedicada de alta velocidad que presenta volúmenes a nivel de BLOQUE como discos locales al servidor vía Fibre Channel -FC con HBA y WWN-, iSCSI sobre Ethernet TCP/IP, o el ultrarrápido NVMe-oF -NVMe over Fabrics-); y Object Storage (almacenamiento de objetos en espacio plano con metadatos enriquecidos e identificador único accedido vía API REST HTTP/S3, óptimo para multimedia, backups y Data Lakes). Para tolerancia a fallos físicos de discos en cabinas All-Flash NVMe o híbridas se emplea RAID o Erasure Coding.',
        keyPoints: [
          'RAID 0 (Striping): máximo rendimiento y 100% capacidad, CERO redundancia (si falla 1 disco se pierde todo). Mín. 2 discos.',
          'RAID 1 (Mirroring): espejo exacto, capacidad útil 50% (N/2), tolera fallo de 1 disco (en par). Mín. 2 discos.',
          'RAID 5 (Striping + Paridad distribuida simple): capacidad útil (N-1)/N, tolera fallo de 1 disco. Mín. 3 discos. Penalización de escritura = 4 (2 lecturas + 2 escrituras). ¡Peligro de fallo de segundo disco durante reconstrucción en discos HDD grandes (URE)!',
          'RAID 6 (Striping + Doble paridad P+Q): capacidad útil (N-2)/N, tolera fallo simultáneo de hasta 2 discos. Mín. 4 discos. Penalización de escritura = 6.',
          'RAID 10 (1+0, Stripe de espejos): excelente rendimiento aleatorio (IOPS para BBDD) sin penalización de cálculo de paridad, capacidad útil 50%, mín. 4 discos.',
        ],
        table: {
          headers: ['Arquitectura', 'Nivel acceso', 'Protocolos principales', 'Uso típico'],
          rows: [
            ['DAS', 'Bloque (directo)', 'SATA, SAS, PCIe/NVMe', 'Nodos locales, cacheo, HCI (SDS sobre DAS)'],
            ['NAS', 'Fichero (compartido)', 'NFS, SMB/CIFS', 'Carpetas departamentales, repositorios documentales, VMs pequeñas'],
            ['SAN', 'Bloque (en red)', 'Fibre Channel (FC), FCoE, iSCSI, NVMe-oF', 'SGBD críticos (OLTP), clústeres virtualización VMware/KVM'],
            ['Object Storage', 'Objeto (API HTTP)', 'S3, Swift', 'Información multimedia, archivos históricos, Data Lake, backups inmutables'],
          ],
        },
      },
      {
        title: '2. Información multimedia y almacenamiento a gran escala',
        content:
          'Los contenidos multimedia (vídeo de juicios en Justicia, imagen médica DICOM en Sanidad, grabaciones educativas, ortofotos SIG/GIS) representan ficheros pesados no estructurados de alto crecimiento y acceso secuencial (streaming/descarga). Suelen gestionarse mediante Object Storage (S3) o sistemas de ficheros paralelos/distribuidos combinados con políticas de Tiering automatizado (ILM - Information Lifecycle Management): nivel Tier 0/1 All-Flash NVMe para datos calientes, Tier 2 SAS/NAS para datos templados y almacenamiento de objetos/cinta LTO-9 para archivo frío de bajo coste por TB.',
        keyPoints: [
          'En almacenamiento de objetos y grandes volúmenes multimedia suele sustituirse el RAID tradicional por Erasure Coding (ej. Reed-Solomon k+m), logrando alta durabilidad (>11 nueves) con menor sobrecarga espacial que la replicación 3x.',
        ],
      },
      {
        title: '3. Virtualización del almacenamiento: SDS y Ceph',
        content:
          'El Almacenamiento Definido por Software (SDS - Software-Defined Storage) desacopla el software de control de almacenamiento del hardware propietario de cabinas cerradas, permitiendo agregar discos locales de servidores estándar (commodity x86) en un pool distribuido, elástico y resiliente gestionado por APIs. Ceph es el estándar de código abierto líder en SDS (integrado estrechamente con OpenStack y Kubernetes/Rook): su núcleo es RADOS (Reliable Autonomic Distributed Object Store) usando el algoritmo CRUSH (que calcula determinísticamente dónde ubicar copias/fragmentos sin tabla central de metadatos evitando cuellos de botella). Expone tres interfaces unificadas sobre el mismo cluster: RBD (bloques), CephFS (ficheros POSIX) y RGW (objetos S3/Swift).',
        keyPoints: [
          'Componentes Ceph: OSDs (Object Storage Daemons, uno por disco), MONs (Monitores del estado del clúster con quórum Paxos), MGR (gestión) y MDS (metadatos solo para CephFS).',
          'CRUSH permite definir dominios de fallo (disco, host, rack, sala) para que las réplicas nunca caigan en el mismo rack.',
        ],
      },
      {
        title: '4. Copias de seguridad, RPO/RTO y defensa antiransomware',
        content:
          'Las copias de seguridad (backups) constituyen la última línea de defensa ante desastres, errores humanos o cifrado por ransomware (no confundir backup con replicación síncrona ni con RAID: un borrado o ransomware se replica al instante). Los tipos principales son: Completa/Full (copia todo y resetea el bit de archivo), Incremental (copia solo lo cambiado desde el último backup de cualquier tipo y resetea el bit -> copia rápida, restauración lenta en cadena), Diferencial (copia todo lo cambiado desde el último Full sin resetear el bit -> copia creciente, restauración más rápida: último Full + último Diferencial) e Incremental Perpetua / Sintética. Para acelerar backups y reducir espacio se aplican compresión y deduplicación (en origen o en destino, por bloques de tamaño fijo o variable).',
        keyPoints: [
          'Regla 3-2-1-1-0: al menos 3 copias de los datos, en 2 medios/soportes distintos, 1 copia fuera de las instalaciones (off-site), 1 copia offline/air-gapped o INMUTABLE (WORM: Write Once Read Many, imposible de cifrar o borrar ni siquiera por un administrador comprometido hasta expirar retención) y 0 errores verificados mediante pruebas periódicas de restauración.',
          'RPO (Recovery Point Objective): pérdida máxima de datos tolerable medida en tiempo hacia atrás (ej. RPO=15 min -> backups/snapshots cada 15 min).',
          'RTO (Recovery Time Objective): tiempo máximo tolerable de caída del servicio desde el desastre hasta la restauración operativa.',
        ],
        table: {
          headers: ['Tipo de Backup', 'Qué respalda', 'Velocidad copia / Espacio', 'Complejidad restauración'],
          rows: [
            ['Completa (Full)', 'Todos los datos seleccionados', 'Lenta / Máximo espacio', 'Muy rápida (1 solo juego de copia)'],
            ['Incremental', 'Solo cambios desde la última copia (Full o Incremental)', 'Muy rápida / Mínimo espacio', 'Lenta y frágil (Full + TODAS las incrementales en orden)'],
            ['Diferencial', 'Todos los cambios desde la última copia Full', 'Media-creciente / Espacio medio', 'Rápida (Último Full + ÚLTIMA Diferencial)'],
          ],
        },
      },
    ],
    andalusiaSpecifics:
      'La Junta de Andalucía gestiona petabytes de datos administrativos y multimedia (destacando imagen médica DICOM en Diraya/SAS y grabaciones audiovisuales en Justicia/e-Fidelius), combinando cabinas SAN All-Flash de alto rendimiento para SGBD transaccionales con almacenamiento de objetos S3 / SDS (Ceph/OpenStack en nube privada) y un sistema corporativo de respaldo multicapa con copias remotas entre CPDs e inmutabilidad WORM conforme al ENS ([mp.info.6]).',
    examTrapsAndHighYield: [
      'CLÁSICO DE TEST: Si tienes 6 discos de 4 TB cada uno: en RAID 0 = 24 TB; RAID 10 = 12 TB (50%); RAID 5 = 20 TB ((N-1)/N); RAID 6 = 16 TB ((N-2)/N).',
      'RAID NO ES BACKUP: RAID protege contra fallo físico de disco, NO contra borrado accidental, corrupción lógica de SGBD ni ransomware.',
      'Diferencia Incremental vs. Diferencial: si falla la cadena el jueves tras Full el domingo: con Incremental necesitas Domingo + Lunes + Martes + Miércoles + Jueves (5 cintas); con Diferencial solo necesitas Domingo + Jueves (2 cintas).',
      'Diferencia RPO vs. RTO: RPO mira hacia el pasado (cuántos datos pierdo en tiempo); RTO mira hacia el futuro (cuánto tardo en volver a dar servicio). Ambos se determinan en el BIA (Business Impact Analysis).',
      'En Ceph, la característica diferenciadora es el algoritmo CRUSH que elimina el servidor central de localización de bloques.',
    ],
    flashcards: [
      {
        front: '¿Qué diferencia existe entre NAS, SAN y Object Storage?',
        back: 'NAS sirve ficheros compartidos (NFS/SMB); SAN sirve volúmenes de bloques en red dedicada (FC, iSCSI, NVMe-oF); Object Storage sirve objetos con metadatos en espacio plano vía API HTTP (S3).',
      },
      {
        front: '¿Cuántos discos como mínimo requieren RAID 5, RAID 6 y RAID 10 y cuántos fallos toleran?',
        back: 'RAID 5: mín. 3 discos, tolera 1 fallo; RAID 6: mín. 4 discos, tolera 2 fallos simultáneos; RAID 10: mín. 4 discos, tolera al menos 1 fallo (y hasta N/2 si están en distintos espejos).',
      },
      {
        front: '¿Qué significa la regla 3-2-1-1-0 en copias de seguridad?',
        back: '3 copias de los datos, en 2 medios/almacenamientos distintos, 1 fuera del CPD principal (offsite), 1 inmutable/air-gapped frente a ransomware, y 0 errores tras verificar la restauración.',
      },
      {
        front: '¿Qué diferencia hay entre RPO y RTO?',
        back: 'RPO (Recovery Point Objective) es el volumen máximo de pérdida de datos admisible expresado en tiempo; RTO (Recovery Time Objective) es el tiempo máximo admisible de indisponibilidad tras un incidente.',
      },
      {
        front: '¿Para qué sirve el algoritmo CRUSH en Ceph?',
        back: 'Para calcular de manera pseudoaleatoria y determinista la ubicación de los datos en los OSDs distribuidos sin depender de una tabla centralizada de metadatos, evitando cuellos de botella.',
      },
    ],
    essayOutline: {
      introduction:
        'Presentar el almacenamiento como el sustrato crítico donde confluyen rendimiento transaccional, crecimiento exponencial de datos no estructurados/multimedia y resiliencia frente a fallos físicos y ciberataques (ransomware) (10-12 líneas).',
      epigraphs: [
        {
          epigraph: '1. Arquitecturas de almacenamiento (DAS, NAS, SAN, Objetos) y niveles RAID',
          suggestedMinutes: 25,
          maxPoints: 9,
          mustInclude: [
            'Comparativa DAS, NAS (NFS/SMB), SAN (FC, iSCSI, NVMe-oF) y Object Storage (S3).',
            'Niveles RAID 0, 1, 5, 6 y 10 (capacidad útil, penalización escritura, tolerancia a fallos) y Erasure Coding.',
          ],
        },
        {
          epigraph: '2. Almacenamiento multimedia y Virtualización (SDS / Ceph)',
          suggestedMinutes: 15,
          maxPoints: 5,
          mustInclude: [
            'Tratamiento de datos multimedia/no estructurados y políticas ILM/Tiering.',
            'Almacenamiento Definido por Software (SDS) y arquitectura Ceph (RADOS, CRUSH, RBD/CephFS/RGW).',
          ],
        },
        {
          epigraph: '3. Estrategias de copias de seguridad, continuidad (RPO/RTO) e inmutabilidad',
          suggestedMinutes: 25,
          maxPoints: 8,
          mustInclude: [
            'Modalidades: Completa, Incremental, Diferencial y Sintética (ventajas en ventana de backup y restauración).',
            'Deduplicación/compresión, regla 3-2-1-1-0, inmutabilidad WORM/air-gap antiransomware.',
            'Métricas RPO/RTO, pruebas de restauración y mandato ENS ([mp.info.6]).',
          ],
        },
        {
          epigraph: '4. Escenarios de almacenamiento y respaldo en la Junta de Andalucía',
          suggestedMinutes: 25,
          maxPoints: 8,
          mustInclude: [
            'Cargas críticas: cabinas All-Flash SAN para SGBD (GIRO, Diraya) vs. almacenamiento S3 para imagen médica (DICOM), juicios y archivo @rchivA.',
            'Replicación geográfica entre CPDs corporativos de la ADA y copias inmutables verificadas.',
          ],
        },
      ],
      andalusiaHook:
        'Poner ejemplos reales de la Junta de Andalucía que ilustren la necesidad de distintos tiers: SAN de ultrabaja latencia para transacciones de GIRO o historia clínica en Diraya, frente a almacenamiento masivo de objetos/ILM para estudios radiológicos DICOM del SAS o grabaciones judiciales.',
      conclusion:
        'Concluir recordando las dos máximas de oro de un ingeniero de sistemas: "RAID no es backup" y "una copia de seguridad que nunca se ha probado restaurar no es una copia, es un acto de fe".',
      oralDeliveryTips: [
        'Construir rápidamente una tabla con RAID 0, 1, 5, 6, 10 indicando discos mínimos, espacio útil y fallos soportados.',
        'Recalcar que iSCSI y NVMe-oF/TCP permiten SAN de bajo coste o altísimo rendimiento sobre Ethernet, frente al FC tradicional dedicado.',
        'Destacar la inmutabilidad (WORM/Object Lock) como requisito indispensable hoy contra el ransomware.',
      ],
    },
  },
  {
    id: 'E17',
    code: 17,
    part: 'especifico',
    block: 'B2 · Infraestructura, Cloud, Sistemas y SGBD',
    officialTitle:
      'Sistemas multiusuario, servidores datos y aplicaciones. Virtualización servidores (Hipervisores Tipo 1/2, KVM, VMware, Hyper-V, contenedores OCI/Docker, orquestación Kubernetes/OpenShift).',
    examWeight: 'MUY ALTA',
    estimatedStudyMinutes: 210,
    executiveSummary:
      'Los servidores de aplicaciones y datos han transitado desde sistemas multiusuario monolíticos en tiempo compartido hacia plataformas virtualizadas y nativas en la nube (Cloud Native). El tema contrapone los dos grandes paradigmas de virtualización de servidores: (1) virtualización hardware mediante máquinas virtuales (VMs) con hipervisores Tipo 1 bare-metal (VMware ESXi, KVM/QEMU, Microsoft Hyper-V, Xen) frente a Tipo 2 hosted (VirtualBox, VMware Workstation), analizando sus técnicas (paravirtualización, asistida por hardware Intel VT-x/AMD-V) y migración en vivo; y (2) virtualización a nivel de sistema operativo mediante contenedores (estándares OCI, Docker, containerd, cgroups y namespaces del kernel Linux) y su orquestación a gran escala con Kubernetes y plataformas empresariales como Red Hat OpenShift.',
    normativeAndStandards: [
      'Open Container Initiative (OCI): Runtime Spec, Image Spec y Distribution Spec',
      'Cloud Native Computing Foundation (CNCF): Kubernetes (K8s), containerd, CRI-O, Prometheus, Istio',
      'Red Hat OpenShift Container Platform (basado en Kubernetes + CRI-O + SELinux + CI/CD integrado)',
      'Estándares de máquinas virtuales: OVF/OVA, VMDK, VHDX, QCOW2',
      'Guías CCN-STIC sobre seguridad en virtualización y contenedores (CCN-STIC-884 / seguridad en Kubernetes y Docker)',
    ],
    sections: [
      {
        title: '1. Sistemas multiusuario, servidores de aplicaciones y datos',
        content:
          'Un sistema multiusuario permite que múltiples usuarios y sesiones concurrentes compartan recursos de CPU, memoria y E/S con aislamiento lógico, planificación equitativa y control de accesos. Sobre el sistema operativo operan los servidores de aplicaciones (plataformas que alojan lógica de negocio gestionando pools de hilos, conexiones JDBC, transacciones distribuidas JTA, seguridad y mensajería: ej. Jakarta EE con WildFly/JBoss, Tomcat, WebLogic, Node.js, .NET Kestrel) y servidores de datos dedicados (SGBD transaccionales y cachés en memoria como Redis). Para optimizar densidad, aislamiento y portabilidad entre entornos (DES/PRE/PRO), estas cargas se despliegan en máquinas virtuales o contenedores.',
        keyPoints: [
          'Diferencia entre servidor web (HTTP estático/proxy inverso: Nginx/Apache) y contenedor/servidor de aplicaciones (ejecuta lógica Java/.NET/Python, ej. WildFly, Tomcat, WebLogic).',
          'Aislamiento de cargas (multi-tenancy) y consolidación de servidores para eliminar la infrautilización histórica del 10-15% en hardware físico dedicado.',
        ],
      },
      {
        title: '2. Virtualización de servidores: Hipervisores Tipo 1 vs. Tipo 2 (KVM, VMware, Hyper-V)',
        content:
          'Según la clasificación de Goldberg y Popek (1974), un hipervisor (VMM - Virtual Machine Monitor) abstrae el hardware físico permitiendo ejecutar múltiples sistemas operativos invitados (Guest OS) aislados con su propio kernel. Se dividen en Tipo 1 (Bare-Metal: se ejecuta directamente sobre el hardware físico sin SO huésped previo, máximo rendimiento y seguridad en producción) y Tipo 2 (Hosted: corre como una aplicación sobre un SO anfitrión convencional como Windows/Linux/macOS, uso en escritorio/laboratorio). Técnicamente se implementa mediante traducción binaria, paravirtualización (el guest OS sabe que está virtualizado y usa hypercalls y drivers VirtIO/VMware Tools) y virtualización asistida por hardware (extensiones CPU Intel VT-x / AMD-V, SLAT/EPT para memoria y SR-IOV para tarjetas de red).',
        keyPoints: [
          'VMware ESXi (vSphere/vCenter): hipervisor Tipo 1 propietario líder corporativo; funciones vMotion (migración en vivo sin parada), HA, DRS (balanceo automático de VMs en el clúster).',
          'KVM (Kernel-based Virtual Machine): integrado en el kernel Linux principal (convierte a Linux en hipervisor Tipo 1); usa QEMU para emulación de dispositivos y drivers VirtIO. Base de OpenStack, Proxmox VE, oVirt y nubes públicas.',
          'Microsoft Hyper-V: hipervisor Tipo 1 microkernel; arquitectura de partición raíz (parent partition) y particiones hijas; Live Migration y formato VHDX.',
        ],
        table: {
          headers: ['Criterio', 'Máquina Virtual (Hipervisor Tipo 1)', 'Contenedor (OCI / Docker)'],
          rows: [
            ['Qué aísla', 'Hardware virtual completo (vCPU, vRAM, BIOS/UEFI)', 'Procesos a nivel de Sistema Operativo (comparte kernel del host)'],
            ['Sistema Operativo', 'Cada VM incluye su propio Kernel y SO completo (GBs)', 'No incluye Kernel propio; solo binarios y librerías de usuario (MBs)'],
            ['Tiempo arranque y densidad', 'Segundos / minutos; menor densidad por overhead de SO', 'Milisegundos / pocos segundos; densidad muy superior'],
            ['Seguridad y aislamiento', 'Aislamiento fuerte por hardware (VT-x/AMD-V), ideal multi-tenant hostil', 'Aislamiento por kernel (namespaces, cgroups, seccomp, SELinux); requiere hardening adicional'],
            ['Uso típico', 'Sistemas legacy, mezcla Windows+Linux, cargas monolíticas o SGBD pesados', 'Microservicios, CI/CD, APIs cloud-native, escalado rápido'],
          ],
        },
      },
      {
        title: '3. Contenedores (OCI / Docker) y Orquestación (Kubernetes / OpenShift)',
        content:
          'Los contenedores empaquetan una aplicación y todas sus dependencias en una imagen inmutable en capas (OverlayFS / UnionFS) que se ejecuta como proceso aislado compartiendo el kernel Linux del anfitrión gracias a tres pilares del kernel: Namespaces (aislamiento de vista: PID, NET, MNT, IPC, UTS, USER), cgroups (Control Groups: limitación y contabilidad de CPU, RAM, I/O) y mecanismos de seguridad (Capabilities, Seccomp, AppArmor/SELinux). La Open Container Initiative (OCI) estandarizó el formato de imagen y el runtime (runc), desacoplando Docker Engine de runtimes ligeros como containerd o CRI-O. Para gestionar miles de contenedores en producción distribuida se utiliza Kubernetes (K8s): arquitectura maestro-trabajador con Control Plane (API Server, etcd almacén clave-valor distribuido, Scheduler, Controller Manager) y Worker Nodes (kubelet, kube-proxy, container runtime), operando de forma declarativa sobre Pods (unidad mínima desplegable, uno o más contenedores que comparten IP/red y volúmenes), Deployments, Services (ClusterIP, NodePort, LoadBalancer), Ingress y PersistentVolumes.',
        keyPoints: [
          'Kubernetes sigue un patrón declarativo ("estado deseado" en YAML): los controladores reconcilian continuamente el estado real con el deseado (auto-sanación / self-healing y autoescalado HPA).',
          'Red Hat OpenShift añade sobre Kubernetes estándar capacidades empresariales listas para producción: CRI-O por defecto, seguridad estricta out-of-the-box (no permite ejecutar contenedores como root por defecto, SELinux enforced), Route/Ingress integrado, catálogo de operadores, registro interno y pipelines Tekton/ArgoCD.',
        ],
      },
    ],
    andalusiaSpecifics:
      'La Nube Corporativa de la Junta de Andalucía combina virtualización tradicional con hipervisores Tipo 1 (VMware vSphere y plataformas KVM/OpenStack) para sistemas heredados y grandes servidores de aplicaciones corporativos (Java EE/WildFly, WebLogic, IIS), junto con plataformas empresariales de contenedores basadas en Kubernetes / Red Hat OpenShift para los nuevos desarrollos modulares, microservicios de Administración Electrónica y despliegues automatizados CI/CD impulsados por la ADA.',
    examTrapsAndHighYield: [
      'OJO examen: Aunque KVM es un módulo del kernel Linux, se considera hipervisor TIPO 1 (bare-metal), NO Tipo 2, porque el kernel Linux actúa directamente como hipervisor sobre el hardware.',
      'En Kubernetes, la unidad mínima de despliegue y planificación NO es el Contenedor sino el POD, y el estado del clúster se almacena en una base de datos clave-valor distribuida llamada etcd (usa consenso Raft).',
      'Diferenciar Namespaces (aíslan lo que un proceso PUEDE VER: procesos, red, ficheros) de cgroups (limitan lo que un proceso PUEDE CONSUMIR: CPU, RAM, disco).',
      'Kubernetes eliminó el soporte directo de dockershim a partir de v1.24 en favor de la interfaz CRI (Container Runtime Interface) con runtimes OCI como containerd o CRI-O.',
      'La migración en vivo de una VM sin corte de servicio entre hosts físicos requiere almacenamiento compartido (o migración simultánea de disco) y se denomina vMotion (VMware) o Live Migration (Hyper-V/KVM).',
    ],
    flashcards: [
      {
        front: '¿Qué diferencia fundamental hay entre un hipervisor Tipo 1 y uno Tipo 2?',
        back: 'Tipo 1 (Bare-Metal: ESXi, KVM, Hyper-V) se ejecuta directamente sobre el hardware físico; Tipo 2 (Hosted: VirtualBox, VMware Workstation) se ejecuta como aplicación sobre un sistema operativo anfitrión convencional.',
      },
      {
        front: '¿Qué tres mecanismos del kernel Linux hacen posibles los contenedores?',
        back: 'Namespaces (aislamiento de visibilidad: PID, red, montajes, usuarios), cgroups (cuotas y límites de recursos CPU/RAM) y controles de seguridad/MAC (seccomp, capabilities, SELinux/AppArmor).',
      },
      {
        front: '¿Qué componentes forman el Control Plane de Kubernetes?',
        back: 'kube-apiserver (puerta de entrada REST), etcd (almacén distribuido clave-valor del estado), kube-scheduler (asigna Pods a nodos) y kube-controller-manager (bucles de reconciliación).',
      },
      {
        front: '¿Cuál es la unidad mínima de despliegue en Kubernetes y qué diferencia aporta OpenShift sobre K8s base?',
        back: 'La unidad mínima es el Pod. OpenShift añade seguridad endurecida por defecto (impide root en contenedores, SELinux), runtime CRI-O, registro integrado, consola, OAuth y herramientas CI/CD/GitOps empresariales.',
      },
    ],
    essayOutline: {
      introduction:
        'Trazar la evolución desde servidores físicos monolíticos dedicados hacia la consolidación por hipervisores y la agilidad portátil de los contenedores orquestados, pilares de la Nube Corporativa pública (10-12 líneas).',
      epigraphs: [
        {
          epigraph: '1. Sistemas multiusuario, servidores de aplicaciones y fundamentos de virtualización',
          suggestedMinutes: 20,
          maxPoints: 7,
          mustInclude: [
            'Sistemas multiusuario y servidores de aplicaciones/datos (pools, JTA, separación web vs. app).',
            'Técnicas de virtualización: traducción binaria, paravirtualización (VirtIO) y asistencia hardware (VT-x/AMD-V, EPT, SR-IOV).',
          ],
        },
        {
          epigraph: '2. Virtualización de servidores: Hipervisores Tipo 1/2, VMware, KVM y Hyper-V',
          suggestedMinutes: 25,
          maxPoints: 8,
          mustInclude: [
            'Hipervisores Tipo 1 (ESXi, KVM, Hyper-V) vs. Tipo 2 (VirtualBox, Workstation).',
            'Funcionalidades empresariales: migración en vivo (vMotion/Live Migration), HA, balanceo DRS y formatos (OVF, QCOW2, VMDK, VHDX).',
          ],
        },
        {
          epigraph: '3. Contenedores OCI/Docker y Orquestación (Kubernetes y OpenShift)',
          suggestedMinutes: 25,
          maxPoints: 9,
          mustInclude: [
            'Diferencia arquitectónica VM vs. Contenedor; estándares OCI (runc, containerd, CRI-O) y base Linux (namespaces, cgroups, OverlayFS).',
            'Arquitectura Kubernetes (Control Plane: API Server, etcd, Scheduler, Controller Manager; Workers: kubelet, kube-proxy; objetos: Pod, Deployment, Service, Ingress).',
            'Aportación empresarial de OpenShift (seguridad non-root, SELinux, DevSecOps).',
          ],
        },
        {
          epigraph: '4. Convivencia VM-Contenedores y arquitectura en la Junta de Andalucía',
          suggestedMinutes: 20,
          maxPoints: 6,
          mustInclude: [
            'Criterios de convivencia (VMs para SGBD pesados/legacy; contenedores K8s/OpenShift para microservicios y APIs).',
            'Seguridad ENS en contenedores/virtualización (CCN-STIC) y despliegue en la Nube Corporativa de la ADA.',
          ],
        },
      ],
      andalusiaHook:
        'Destacar cómo la ADA aplica un enfoque pragmático de convivencia entre clústeres de virtualización tradicionales (para grandes plataformas heredadas y SGBD) y clústeres OpenShift/Kubernetes para nuevos servicios ciudadanos y automatización CI/CD.',
      conclusion:
        'Concluir señalando que los contenedores no sustituyen por completo a las máquinas virtuales: de hecho, en producción cloud y empresarial suelen ejecutarse clústeres Kubernetes sobre máquinas virtuales (y Kata Containers o microVMs como Firecracker fusionan la velocidad del contenedor con el aislamiento hardware).',
      oralDeliveryTips: [
        'Dejar clara la distinción de capas: en VM se virtualiza el hardware (cada VM lleva su kernel); en Contenedor se virtualiza el SO (comparten el kernel del host).',
        'No confundir Docker (herramienta/ecosistema) con OCI (estándar de imagen y runtime) ni con Kubernetes (orquestador).',
        'Mencionar etcd y el patrón declarativo/reconciliación como clave del funcionamiento interno de Kubernetes.',
      ],
    },
  },
  {
    id: 'E18',
    code: 18,
    part: 'especifico',
    block: 'B2 · Infraestructura, Cloud, Sistemas y SGBD',
    officialTitle:
      'Procesamiento cooperativo, arquitectura Cliente-Servidor (2, 3, N capas) y arquitectura SOA (SOAP, WSDL, ESB, API Gateway, REST, event-driven).',
    examWeight: 'ALTA',
    estimatedStudyMinutes: 165,
    executiveSummary:
      'El procesamiento cooperativo distribuye el cómputo entre nodos autónomos que colaboran para completar una carga de trabajo, evolucionando desde la arquitectura Cliente-Servidor en 2 capas (cliente pesado + SGBD) hacia arquitecturas en 3 y N capas (presentación, lógica de negocio, acceso a datos y mensajería) que garantizan escalabilidad, mantenibilidad y seguridad. Para integrar sistemas heterogéneos entre organismos nació SOA (Service-Oriented Architecture), tradicionalmente materializada mediante servicios web WS-* (SOAP/XML, contratos WSDL, directorios UDDI y orquestación mediante un Bus de Servicios Empresarial ESB). En la última década, SOA ha evolucionado hacia APIs RESTful ligeras (JSON/OpenAPI), microservicios gobernados por API Gateways (sin lógica pesada en el bus: "smart endpoints, dumb pipes") y arquitecturas dirigidas por eventos (EDA - Event-Driven Architecture) con brokers como Apache Kafka o RabbitMQ.',
    normativeAndStandards: [
      'W3C / OASIS: SOAP 1.2, WSDL 1.1/2.0, WS-Security, WS-Addressing, UDDI',
      'REST (Roy Fielding, 2000), HTTP/1.1-HTTP/2-HTTP/3, JSON (RFC 8259) y OpenAPI Specification (Swagger 3.x) / AsyncAPI',
      'gRPC (HTTP/2 + Protocol Buffers) y GraphQL',
      'ENI (RD 4/2010) y NTI de Protocolos de intermediación de datos (SCSP: mensajería XML/SOAP interoperable)',
    ],
    sections: [
      {
        title: '1. Procesamiento cooperativo y Arquitectura Cliente-Servidor (2, 3 y N capas)',
        content:
          'Frente al modelo centralizado de terminal tonto conectado al host, el procesamiento cooperativo reparte funciones entre procesos cliente (que solicitan servicios) y servidor (que los proveen). Según el reparto de las tres funciones lógicas (Presentación, Lógica de Negocio y Datos) —modelo clásico de Gartner—, en 2 capas (Two-Tier) el cliente ejecuta presentación y gran parte de la lógica conectando directamente al SGBD (cliente pesado/fat client, ej. antiguas apps VB6/Oracle Forms; sufre problemas de despliegue en puestos, falta de escalabilidad en conexiones DB y exposición de reglas/credenciales). En 3 capas (Three-Tier) se introduce un nivel intermedio (servidor de aplicaciones) que centraliza la lógica de negocio y el pool de conexiones al SGBD, permitiendo clientes ligeros (navegador web). Las arquitecturas N-capas añaden niveles diferenciados (proxies/WAF, CDN, APIs, caché distribuida, colas asíncronas, servicios externos), reforzando la separación de responsabilidades y el escalado independiente.',
        keyPoints: [
          'Cliente ligero (thin client) vs. Cliente pesado (fat/rich client) vs. SPA (Single Page Application en navegador comunicándose por API JSON).',
          'Regla de oro de seguridad: nunca exponer el servidor de datos (capa 3) directamente al cliente ni a la DMZ.',
        ],
      },
      {
        title: '2. Arquitectura Orientada a Servicios (SOA clásica): SOAP, WSDL y ESB',
        content:
          'SOA es un estilo arquitectónico basado en servicios débilmente acoplados, reutilizables, con contrato explícito e independientes de la plataforma/lenguaje. La primera generación (SOA tradicional / WS-*) se sustentó en estándares XML rigurosos: SOAP (Simple Object Access Protocol: sobre XML con Envelope, Header y Body sobre HTTP/JMS), WSDL (Web Services Description Language: contrato XML tipado que describe operaciones, mensajes, bindings y endpoints), UDDI (registro/directorio para descubrimiento, poco exitoso en la práctica) y especificaciones WS-* (WS-Security para firma XML y cifrado a nivel de mensaje, WS-ReliableMessaging). La integración centralizada se articulaba mediante un ESB (Enterprise Service Bus), que realizaba enrutamiento, transformación XSLT, mediación de protocolos y orquestación BPEL.',
        keyPoints: [
          'Antipatrón histórico del ESB: concentrar demasiada lógica de negocio dentro del bus ("monolito distribuido" difícil de escalar y mantener).',
          'Ventaja de WS-Security en SOAP: seguridad extremo a extremo a nivel de mensaje (XML Signature / XML Encryption) incluso atravesando múltiples intermediarios, no solo punto a punto como TLS.',
        ],
        table: {
          headers: ['Criterio', 'SOA clásico (SOAP + ESB)', 'APIs REST + API Gateway', 'Event-Driven (EDA)'],
          rows: [
            ['Formato / Protocolo', 'XML (SOAP Envelope) sobre HTTP/JMS', 'JSON (típico) sobre HTTP/1.1-2-3 (verbos GET/POST/PUT/DELETE)', 'Eventos JSON/Avro/Protobuf sobre Kafka, AMQP (RabbitMQ), MQTT'],
            ['Contrato', 'WSDL + XSD estricto', 'OpenAPI (Swagger) / JSON Schema', 'AsyncAPI / Schema Registry'],
            ['Acoplamiento', 'Medio-Bajo (mediado por ESB central)', 'Bajo (cliente-servidor sin estado stateless)', 'Muy bajo (productor ignora consumidores: pub/sub)'],
            ['Componente mediador', 'ESB (lógica, transformación XSLT, orquestación)', 'API Gateway (enrutado ligero, auth OAuth2/JWT, rate-limiting)', 'Event Broker / Mesh (persistencia log o colas)'],
            ['Caso ideal en AAPP', 'Interoperabilidad formal SCSP/PID, banca/AEAT legacy', 'Portales web, apps móviles, Carpeta Ciudadana, integración SaaS', 'Auditoría en tiempo real, sincronización entre sistemas JA, notificaciones'],
          ],
        },
      },
      {
        title: '3. Evolución moderna: REST, API Gateway, Microservicios y Event-Driven (EDA)',
        content:
          'Roy Fielding (2000) formuló REST (Representational State Transfer) aprovechando la semántica nativa de HTTP: recursos identificados por URIs, operaciones uniformes (GET seguro e idempotente; PUT/DELETE idempotentes; POST no idempotente), representaciones (JSON/XML), comunicación sin estado (stateless) y caché HTTP. Frente al pesado ESB, las arquitecturas modernas de APIs y microservicios siguen el lema "smart endpoints and dumb pipes": la lógica reside en los servicios y el API Gateway actúa como fachada única (reverse proxy especializado en autenticación OAuth2/OIDC/JWT, control de cuota/rate limiting, caché, trazabilidad y versiones de API). Complementariamente, la Arquitectura Dirigida por Eventos (EDA) sustituye llamadas síncronas bloqueantes por publicación asíncrona de eventos de dominio en brokers (Apache Kafka, RabbitMQ), combinando patrones de Coreografía (cada servicio reacciona a eventos sin director central) frente a Orquestación (un coordinador dirige el flujo).',
        keyPoints: [
          'Diferencia entre Orquestación (flujo centralizado tipo SAGA orchestrator o BPEL) y Coreografía (flujo descentralizado por eventos).',
          'Idempotencia en APIs REST: GET, HEAD, PUT y DELETE deben poder repetirse múltiples veces con el mismo efecto sobre el recurso (crítico ante reintentos de red); POST NO es idempotente por defecto.',
          'Alternativas especializadas actuales: gRPC (binario HTTP/2 + Protobuf para altísimo rendimiento interno entre microservicios) y GraphQL (consultas flexibles evitando over/under-fetching).',
        ],
      },
    ],
    andalusiaSpecifics:
      'En la Junta de Andalucía coexisten ambas generaciones arquitectónicas: los intercambios formales tradicionales con la AGE y entidades externas (como SCSP/PID, @firma, SIR o pasarelas tributarias) siguen usando intensivamente servicios web SOAP/XML con firma WS-Security, mientras que la nueva arquitectura corporativa de la ADA (Carpeta Ciudadana, VeAja, aplicaciones móviles y nueva plataforma de interoperabilidad) apuesta por APIs REST/OpenAPI gobernadas por un API Gateway corporativo y buses de eventos (Kafka/RabbitMQ) para desacoplar grandes sistemas como GIRO, @ries, Trew@ o Diraya.',
    examTrapsAndHighYield: [
      'CLÁSICO DE TEST REST: ¿Qué métodos HTTP son seguros (no modifican estado) e idempotentes? GET, HEAD y OPTIONS son seguros e idempotentes; PUT y DELETE NO son seguros (modifican/borran), pero SÍ son idempotentes; POST NO es ni seguro ni idempotente.',
      'Diferenciar API Gateway (gestión ligera de tráfico en borde: auth, rate limit, enrutamiento, sin lógica de negocio compleja) de ESB (bus pesado con transformación XML/XSLT y orquestación interna).',
      'En el modelo de madurez de Richardson para REST: Nivel 0 (POX/RPC sobre HTTP POST único), Nivel 1 (Recursos/URIs), Nivel 2 (Verbos HTTP y códigos de estado correctos), Nivel 3 (HATEOAS: hipermedios guiando acciones).',
      'Diferenciar Coreografía (cada servicio escucha eventos y actúa sin coordinador central) de Orquestación (un orquestador central invoca o coordina los pasos del flujo).',
    ],
    flashcards: [
      {
        front: '¿Por qué la arquitectura de 3 capas supera las limitaciones de la arquitectura Cliente-Servidor en 2 capas?',
        back: 'Porque centraliza la lógica de negocio y el pool de conexiones en un servidor intermedio (capa de aplicación), facilitando mantenimiento/despliegue, escalabilidad, reutilización y seguridad al no exponer el SGBD al cliente.',
      },
      {
        front: '¿Qué métodos HTTP estándar son idempotentes y cuáles seguros?',
        back: 'Seguros (e idempotentes): GET, HEAD, OPTIONS. Idempotentes (pero no seguros): PUT y DELETE. Ni seguro ni idempotente: POST (y PATCH tampoco suele garantizar idempotencia).',
      },
      {
        front: '¿Qué diferencia existe entre SOAP y REST?',
        back: 'SOAP es un protocolo basado exclusivamente en XML con contrato WSDL rígido, seguridad a nivel de mensaje (WS-Security) e independiente del transporte; REST es un estilo arquitectónico ligado a HTTP que usa recursos/URIs, verbos estándar, stateless y formatos ligeros como JSON.',
      },
      {
        front: '¿Qué diferencia hay entre un ESB y un API Gateway?',
        back: 'El ESB se orienta a integración interna pesada (transformación de datos, mediación de protocolos y orquestación); el API Gateway es una fachada ligera de borde orientada a exponer APIs REST/GraphQL aplicando seguridad (OAuth2/JWT), throttling, caché y enrutado.',
      },
      {
        front: '¿Qué diferencia hay entre Orquestación y Coreografía en arquitecturas orientadas a servicios/eventos?',
        back: 'En la Orquestación existe un coordinador central que dirige cada paso del proceso; en la Coreografía no hay director central, sino que cada servicio reacciona autónomamente a los eventos emitidos por otros.',
      },
    ],
    essayOutline: {
      introduction:
        'Explicar la evolución arquitectónica del software distribuido desde la rigidez de las aplicaciones cliente-servidor en 2 capas hasta la flexibilidad desacoplada de SOA, las APIs RESTful y las arquitecturas basadas en eventos (10-12 líneas).',
      epigraphs: [
        {
          epigraph: '1. Procesamiento cooperativo y arquitectura Cliente-Servidor (2, 3 y N capas)',
          suggestedMinutes: 20,
          maxPoints: 7,
          mustInclude: [
            'Procesamiento cooperativo y modelo lógico de Gartner (Presentación, Lógica, Datos).',
            '2 capas (cliente pesado, limitaciones) vs. 3 capas (capa negocio/pools) vs. N capas (DMZ, caché, APIs, mensajería).',
          ],
        },
        {
          epigraph: '2. Arquitectura SOA clásica: principios y pila de estándares (SOAP, WSDL, ESB)',
          suggestedMinutes: 25,
          maxPoints: 8,
          mustInclude: [
            'Principios SOA (contrato explícito, bajo acoplamiento, reutilización, abstracción).',
            'SOAP (Envelope/Header/Body), WSDL, UDDI, WS-Security y rol/riesgos del ESB (antipatrón monolito distribuido).',
          ],
        },
        {
          epigraph: '3. Evolución hacia APIs REST, API Gateway, gRPC y Event-Driven Architecture (EDA)',
          suggestedMinutes: 25,
          maxPoints: 9,
          mustInclude: [
            'REST (Roy Fielding): stateless, verbos HTTP (seguridad/idempotencia), niveles Richardson, OpenAPI.',
            'API Gateway vs. ESB ("smart endpoints, dumb pipes") y OAuth2/JWT.',
            'Arquitectura dirigida por eventos (Kafka/RabbitMQ): Pub/Sub, Coreografía vs. Orquestación, AsyncAPI.',
          ],
        },
        {
          epigraph: '4. Convivencia de arquitecturas de integración en la Junta de Andalucía',
          suggestedMinutes: 20,
          maxPoints: 6,
          mustInclude: [
            'Servicios SOAP/WS-Security en interoperabilidad estatal (SCSP/PID, SIR, @firma).',
            'Despliegue de APIs REST corporativas, API Gateway y mensajería de eventos en la ADA.',
          ],
        },
      ],
      andalusiaHook:
        'Destacar que un arquitecto TIC de la Junta de Andalucía debe saber convivir con SOAP/XML (impuesto por normas de interoperabilidad como SCSP/PID o pasarelas clásicas) mientras diseña los nuevos sistemas corporativos sobre REST/OpenAPI, API Gateway y buses de eventos.',
      conclusion:
        'Concluir que no se trata de modas tecnológicas, sino de elegir el acoplamiento adecuado: contratos estrictos SOAP para intercambios legales transorganizacionales, REST para consumo web/móvil y EDA para desacoplar procesos asíncronos de alto volumen.',
      oralDeliveryTips: [
        'Dejar clara la tabla de verbos HTTP (seguros vs. idempotentes), pregunta recurrente de test y oral.',
        'Explicar el antipatrón de meter lógica de negocio compleja en el ESB.',
        'Diferenciar claramente Coreografía vs. Orquestación.',
      ],
    },
  },
  {
    id: 'E19',
    code: 19,
    part: 'especifico',
    block: 'B2 · Infraestructura, Cloud, Sistemas y SGBD',
    officialTitle:
      'Sistemas operativos: gestión procesos, memoria, E/S, archivos. UNIX-LINUX (kernel, namespaces/cgroups, systemd, LVM, permisos ACL/SELinux). Microsoft Windows Server/Client (Active Directory, GPO, PowerShell). SO móviles (Android, iOS).',
    examWeight: 'ALTA',
    estimatedStudyMinutes: 195,
    executiveSummary:
      'El Sistema Operativo (SO) actúa como gestor de recursos hardware y máquina extendida para las aplicaciones mediante cuatro subsistemas nucleares: gestión de procesos/hilos (planificación CPU, sincronización, interbloqueos), gestión de memoria (paginación, segmentación, memoria virtual, TLB), gestión de E/S (drivers, interrupciones, DMA, buffering) y sistemas de archivos (inodos, journaling, VFS). El tema profundiza en los dos grandes ecosistemas corporativos: UNIX/Linux (kernel monolítico modular, espacio de usuario, namespaces/cgroups, init moderno systemd, almacenamiento lógico flexible LVM y control de acceso DAC/ACL/MAC con SELinux/AppArmor) y Microsoft Windows Server/Client (kernel híbrido, Active Directory Domain Services con Kerberos/LDAP, Directivas de Grupo GPO y automatización PowerShell), cerrando con los sistemas operativos móviles Android (basado en Linux + ART + sandbox por UID) e iOS (XNU/Darwin + firma obligatoria de código + Secure Enclave).',
    normativeAndStandards: [
      'POSIX (IEEE 1003) y Filesystem Hierarchy Standard (FHS) en Linux',
      'Guías de bastión/hardening CCN-STIC sobre Linux (RHEL/Ubuntu/Debian) y Windows Server / Active Directory',
      'Protocolos de directorio y autenticación Microsoft: LDAP, Kerberos v5, SMB 3.1.1, DNS dinámico',
      'Control de acceso: DAC (Discretionary), ACL POSIX y MAC (Mandatory Access Control: SELinux / AppArmor)',
    ],
    sections: [
      {
        title: '1. Funciones nucleares del SO: procesos, memoria, E/S y sistemas de archivos',
        content:
          'Un SO separa la ejecución en modo núcleo (Kernel Mode, anillo 0 con acceso total al hardware) y modo usuario (User Mode, anillo 3 sin privilegios, que accede al kernel mediante llamadas al sistema / syscalls). La gestión de procesos diferencia el proceso (unidad de asignación de recursos con PCB y espacio de direcciones propio) del hilo (thread: unidad mínima de planificación de CPU que comparte memoria/código del proceso). El planificador (scheduler) aplica algoritmos como Round-Robin, Prioridades con envejecimiento o CFS/EEVDF en Linux. Para evitar interbloqueos (Deadlock: exige simultáneamente las 4 condiciones de Coffman: exclusión mutua, retención y espera, no expropiación y espera circular), se emplean prevención, evitación (Banquero) o detección. La gestión de memoria virtual emplea paginación multinivel, MMU y caché TLB, sufriendo "thrashing" (hiperpaginación) si faltan marcos físicos. La E/S usa DMA (Direct Memory Access) para transferir bloques sin ocupar continuamente la CPU. Finalmente, los sistemas de archivos modernos (ext4, XFS, Btrfs, ZFS, NTFS, APFS) emplean journaling o Copy-on-Write (CoW) para garantizar consistencia tras apagones.',
        keyPoints: [
          'Las 4 condiciones necesarias de Coffman para un Deadlock: Exclusión mutua, Retención y espera (Hold & Wait), No expropiación (No preemption) y Espera circular.',
          'Diferencia entre Fragmentación Interna (espacio desperdiciado dentro de una página o bloque asignado) y Externa (huecos libres dispersos entre bloques contiguos, típica de segmentación pura).',
          'En sistemas UNIX/POSIX, el inodo (inode) almacena metadatos y punteros a bloques de datos, pero NO almacena el nombre del fichero (el nombre y el número de inodo están en el directorio).',
        ],
      },
      {
        title: '2. Ecosistema UNIX-Linux: kernel, systemd, LVM, permisos ACL y SELinux',
        content:
          'Linux posee un kernel monolítico pero modular (módulos .ko cargables en caliente con modprobe) y separa claramente el kernel del espacio de usuario (GNU, systemd). En servidores modernos, systemd (PID 1) sustituyó a SysVinit permitiendo arranque paralelo de servicios mediante sockets, gestión de dependencias ("units": .service, .target, .mount, .timer) y registro unificado binario (journald). Para almacenamiento flexible utiliza LVM (Logical Volume Manager): Physical Volumes (PV) -> Volume Groups (VG) -> Logical Volumes (LV), permitiendo redimensionar particiones en caliente y crear snapshots. En seguridad combina permisos clásicos DAC (rwx para propietario/grupo/otros + bits especiales SUID/SGID/Sticky Bit), ACLs POSIX extendidas (getfacl/setfacl para múltiples usuarios/grupos) y MAC (Mandatory Access Control) mediante SELinux (etiquetado de contexto tipo/rol/usuario que impide que un demonio comprometido como httpd lea archivos fuera de su contexto, incluso siendo root) o AppArmor (basado en rutas).',
        keyPoints: [
          'Bits especiales UNIX: SUID (4000, ejecuta con privilegios del propietario del fichero), SGID (2000, hereda grupo en directorios o ejecuta como grupo), Sticky Bit (1000, p. ej. en /tmp, solo el dueño o root puede borrar su propio archivo).',
          'LVM permite añadir discos físicos en caliente a un VG y extender el LV + filesystem (resize2fs / xfs_growfs) sin reiniciar.',
          'Comandos esenciales A1: systemctl, journalctl, ip/ss, lvs/vgs/pvs, getenforce/sestatus, lsblk.',
        ],
        table: {
          headers: ['Aspecto', 'UNIX / Linux', 'Microsoft Windows Server / Client'],
          rows: [
            ['Arquitectura Kernel', 'Monolítico modular (syscall POSIX)', 'Kernel híbrido (Executive, HAL, microkernel, drivers Win32k)'],
            ['Sistema de Archivos típico', 'ext4, XFS (journaling), Btrfs/ZFS (CoW)', 'NTFS (journaling, MFT, ACLs ricas), ReFS'],
            ['Arranque y servicios', 'systemd (PID 1, units, journald)', 'Windows Service Control Manager (SCM), Registro de Windows'],
            ['Seguridad y control acceso', 'DAC (rwx) + POSIX ACL + MAC (SELinux/AppArmor)', 'SIDs + ACLs detalladas NTFS + BitLocker + Defender/AppLocker'],
            ['Gestión corporativa', 'Ansible, Puppet/Salt, FreeIPA/SSSD, Bash/Python', 'Active Directory (AD DS), GPOs, Kerberos/LDAP, PowerShell'],
          ],
        },
      },
      {
        title: '3. Microsoft Windows Server/Client: Active Directory, GPO y PowerShell',
        content:
          'En entornos corporativos de puesto de trabajo e infraestructura Windows, el núcleo de gestión es Active Directory Domain Services (AD DS). Organiza objetos (usuarios, equipos, grupos) en una estructura jerárquica de Bosques (Forests), Árboles, Dominios y Unidades Organizativas (OUs), utilizando DNS como localizador indispensable (registros SRV), LDAP para consultas de directorio y Kerberos v5 (tickets TGT y TGS) para autenticación única (SSO) por defecto en dominio (evitando NTLM heredado). Las GPOs (Group Policy Objects) permiten aplicar de forma centralizada configuraciones de seguridad, scripts, restricciones y despliegue de software sobre sitios, dominios u OUs (orden de precedencia LSDOU: Local -> Site -> Domain -> OU). La automatización y administración avanzada se realiza con PowerShell, un shell orientado a objetos .NET (piping de objetos en lugar de texto plano como en Bash) mediante cmdlets Verbo-Sustantivo (Get-ADUser, Set-Item).',
        keyPoints: [
          'Precedencia de aplicación de GPOs: LSDOU (Local, Sitio, Dominio, OU hija sobrescribe a la padre, salvo opción "Exigido/Enforced" o bloqueo de herencia).',
          'Kerberos v5 exige sincronización horaria estricta (máx. 5 minutos de deriva por defecto mediante NTP/W32Time) para evitar ataques de replay.',
          'Diferencia Bash vs. PowerShell: Bash pasa flujos de texto entre tuberías (grep/awk/sed); PowerShell pasa objetos estructurados con propiedades y métodos.',
        ],
      },
      {
        title: '4. Sistemas operativos móviles: Android e iOS',
        content:
          'Los sistemas operativos móviles adaptan el diseño tradicional al consumo de batería, pantallas táctiles y un modelo de seguridad centrado en aplicaciones potencialmente no confiables ("zero trust hacia las apps"). Android (Google/AOSP) utiliza un kernel Linux modificado (gestión de energía wakelocks, binder IPC), ejecuta aplicaciones en el runtime ART (compilación AOT/JIT sobre bytecode DEX), asigna un UID Linux distinto a cada app para aislar sus datos en sandbox propio, aplica SELinux en modo enforcing y separa perfiles personales y de trabajo (Android Enterprise). iOS (Apple) se basa en el kernel híbrido XNU (Darwin: Mach + BSD), impone firma criptográfica obligatoria de todo binario ejecutado, sandbox estricto por aplicación, cifrado por hardware ligado al chip Secure Enclave y permisos granulares de privacidad gestionados desde el sistema.',
        keyPoints: [
          'En Android cada aplicación corre bajo su propio UID de Linux y directorio privado, no pudiendo leer datos de otra app salvo mediante mecanismos explícitos (Content Providers / Intents) con permisos.',
          'En iOS el arranque seguro (Secure Boot Chain) verifica criptográficamente desde la BootROM hasta el kernel iOS, impidiendo ejecución de código no firmado (salvo jailbreak).',
        ],
      },
    ],
    andalusiaSpecifics:
      'En la Junta de Andalucía, el parque de servidores corporativos de la ADA y Nube Corporativa se asienta mayoritariamente sobre distribuciones Linux empresariales (RHEL, Rocky/Alma, Debian/Ubuntu) gobernadas con systemd, LVM, SELinux y automatización Ansible, junto con servidores Windows Server/Active Directory para gestión centralizada de identidades de empleados públicos (Directorio Corporativo), mensajería y aplicaciones .NET/IIS. En los puestos cliente convive el escritorio corporativo Windows gestionado por GPO/Intune con despliegues Linux corporativos en entornos específicos (educación/centros) y flotas móviles Android Enterprise / iOS bajo UEM.',
    examTrapsAndHighYield: [
      'CLÁSICO UNIX/LINUX: Un archivo con permiso 1777 (como /tmp) tiene el Sticky Bit activado: cualquiera puede crear archivos, pero solo el propietario del archivo, el propietario del directorio o root puede borrarlo/renombrarlo.',
      'En Linux, si borras un fichero abierto por un proceso, el nombre desaparece del directorio pero el espacio en disco NO se libera hasta que el proceso cierre el descriptor de fichero (su inodo sigue referenciado).',
      'En Active Directory, el protocolo de autenticación preferente por defecto es KERBEROS v5 (requiere relojes sincronizados < 5 min), mientras que NTLM es legacy vulnerable a ataques Pass-the-Hash y Relay.',
      'En GPOs de Windows, recuerda el orden LSDOU: gana la última política aplicada (OU más interna), salvo que una GPO superior esté marcada como "Exigido" (Enforced).',
      'En Linux, LVM organiza el almacenamiento de abajo arriba en: Disco/Partición -> PV (Physical Volume) -> VG (Volume Group) -> LV (Logical Volume) -> Sistema de Archivos.',
    ],
    flashcards: [
      {
        front: '¿Cuáles son las 4 condiciones de Coffman necesarias para que ocurra un interbloqueo (Deadlock)?',
        back: '1) Exclusión mutua, 2) Retención y espera (hold and wait), 3) No expropiación de recursos y 4) Espera circular.',
      },
      {
        front: '¿Cuál es el orden de jerarquía en LVM (Logical Volume Manager) en Linux?',
        back: 'Dispositivo físico -> Physical Volume (PV) -> Volume Group (VG) -> Logical Volume (LV) -> Sistema de archivos (ext4/XFS).',
      },
      {
        front: '¿Qué diferencia existe entre DAC (rwx) y MAC (SELinux) en Linux?',
        back: 'En DAC el propietario de un objeto decide los permisos; en MAC (SELinux) el sistema impone una política centralizada obligatoria basada en contextos/etiquetas de seguridad que ni siquiera el usuario root o un servicio comprometido puede saltarse.',
      },
      {
        front: '¿En qué orden se aplican las Directivas de Grupo (GPO) en Active Directory (LSDOU)?',
        back: 'Local -> Site (Sitio) -> Domain (Dominio) -> Organizational Unit (OU, de padre a hija). En caso de conflicto gana la última aplicada, salvo regla "Exigido" (Enforced).',
      },
      {
        front: '¿Qué diferencia clave distingue a PowerShell de Bash en automatización de sistemas?',
        back: 'Bash manipula flujos de texto plano entre tuberías, mientras que PowerShell pasa objetos .NET completos estructurados con propiedades y métodos.',
      },
    ],
    essayOutline: {
      introduction:
        'Definir el sistema operativo como capa mediadora esencial entre el hardware y los servicios digitales, destacando sus cuatro funciones universales y su concreción en entornos Linux, Windows y móviles en la Administración Pública (10-12 líneas).',
      epigraphs: [
        {
          epigraph: '1. Funciones nucleares del SO: procesos, memoria, E/S y archivos',
          suggestedMinutes: 20,
          maxPoints: 7,
          mustInclude: [
            'Modo kernel vs. usuario (syscalls), procesos vs. hilos, planificación y condiciones de Deadlock (Coffman).',
            'Memoria virtual (paginación, MMU, TLB, thrashing), E/S (DMA/interrupciones) y sistemas de archivos (inodos, journaling, CoW).',
          ],
        },
        {
          epigraph: '2. Ecosistema UNIX-Linux en servidores corporativos',
          suggestedMinutes: 25,
          maxPoints: 8,
          mustInclude: [
            'Kernel monolítico modular, namespaces y cgroups como base de contenedores.',
            'systemd (units, journald) y almacenamiento dinámico LVM (PV/VG/LV, snapshots).',
            'Seguridad multicapa: DAC (rwx + SUID/SGID/Sticky), ACL POSIX y MAC (SELinux/AppArmor).',
          ],
        },
        {
          epigraph: '3. Microsoft Windows Server/Client y sistemas operativos móviles',
          suggestedMinutes: 25,
          maxPoints: 8,
          mustInclude: [
            'Kernel híbrido Windows, NTFS y Active Directory (bosques, dominios, OUs, DNS, LDAP, Kerberos v5).',
            'GPOs (orden LSDOU) y automatización orientada a objetos con PowerShell.',
            'Arquitectura y seguridad de Android (Linux + ART + UID sandbox) e iOS (XNU + firma obligatoria + Secure Enclave).',
          ],
        },
        {
          epigraph: '4. Bastionado, operación y despliegue en la Junta de Andalucía',
          suggestedMinutes: 20,
          maxPoints: 7,
          mustInclude: [
            'Guías CCN-STIC de bastionado Linux/Windows/AD (supresión de NTLM, Tiering AD, parches).',
            'Uso en la Junta de Andalucía: servidores Linux en Nube Corporativa, Directorio Activo corporativo y parque móvil UEM.',
          ],
        },
      ],
      andalusiaHook:
        'Destacar la coexistencia ordenada en la Junta de Andalucía entre la plataforma Linux empresarial (base de servidores de aplicaciones, contenedores OpenShift y Nube Corporativa) y la infraestructura Microsoft Active Directory para la gestión de identidad y puestos de trabajo de decenas de miles de empleados públicos.',
      conclusion:
        'Concluir resaltando que, independientemente de la plataforma (Linux, Windows o móvil), el principio rector de un administrador A1 es el mínimo privilegio, la automatización reproducible (Ansible/PowerShell) y el bastionado continuo conforme a las guías CCN-STIC.',
      oralDeliveryTips: [
        'Recordar siempre mencionar las 4 condiciones de Coffman y explicar la diferencia entre proceso e hilo.',
        'Explicar un ejemplo práctico de cómo SELinux frena la escalada o movimiento lateral incluso si un servicio web es vulnerado.',
        'En Active Directory, citar siempre Kerberos + DNS + LDAP + GPO (LSDOU).',
      ],
    },
  },
  {
    id: 'E20',
    code: 20,
    part: 'especifico',
    block: 'B2 · Infraestructura, Cloud, Sistemas y SGBD',
    officialTitle:
      'SGBD: arquitectura ANSI/SPARC (3 niveles), modelo relacional Codd y normalización (1FN-BCNF-4FN-5FN), SQL (DDL/DML/DCL/TCL), ODBC/JDBC. NoSQL (clave-valor, columnar, documental, grafos) y multidimensionales (OLAP, estrella/copo nieve). Transacciones ACID, concurrencia (2PL, MVCC), recuperación (WAL/ARIES), integridad. BBDD centralizadas, distribuidas (CAP, PACELC, 2PC, Raft) y federadas.',
    examWeight: 'MUY ALTA',
    estimatedStudyMinutes: 240,
    executiveSummary:
      'Tema fundamental y densísimo sobre Sistemas Gestores de Bases de Datos (SGBD). Abarca la arquitectura clásica ANSI/SPARC en 3 niveles (externo, conceptual, interno) para garantizar independencia lógica y física de los datos; el modelo relacional de Edgar F. Codd (tuplas, atributos, claves, álgebra relacional, reglas de Codd), las formas normales (1FN, 2FN, 3FN, Boyce-Codd/BCNF, 4FN, 5FN) y el estándar SQL (DDL, DML, DCL, TCL) junto a las interfaces ODBC/JDBC. Frente a los SGBD relacionales OLTP se analizan los SGBD multidimensionales orientados a análisis (OLAP: ROLAP/MOLAP/HOLAP, esquemas en estrella y copo de nieve) y el ecosistema NoSQL (clave-valor, columnar ancho, documental y grafos). En el motor interno se estudian las propiedades ACID, control de concurrencia (2PL estricto, niveles de aislamiento ANSI y MVCC multiversión), recuperación ante fallos mediante registros WAL y algoritmo ARIES, e integridad referencial. Cierra con arquitecturas distribuidas: fragmentación/replicación, teoremas CAP y PACELC, protocolo de confirmación en dos fases (2PC), algoritmos de consenso (Raft/Paxos) y bases de datos federadas.',
    normativeAndStandards: [
      'Arquitectura ANSI/X3/SPARC (1975): Tres niveles de abstracción e independencia de datos',
      'Modelo Relacional de E.F. Codd (1970) y sus 12 reglas (0 a 12); Normalización (Codd, Boyce, Fagin)',
      'Estándar SQL (ISO/IEC 9075: SQL:1999, SQL:2003, SQL:2016, SQL:2023): DDL, DML, DCL, TCL y niveles de aislamiento',
      'Interfaces de conectividad: ODBC (Open Group/Microsoft) y JDBC (Java API, tipos de drivers 1-4)',
      'Teorema CAP (Eric Brewer / Gilbert & Lynch) y Teorema PACELC (Daniel Abadi)',
      'Algoritmo de recuperación ARIES (C. Mohan) y consenso distribuido Raft (Ongaro & Ousterhout) / Paxos',
    ],
    sections: [
      {
        title: '1. Arquitectura ANSI/SPARC, Modelo Relacional, Normalización y SQL/ODBC/JDBC',
        content:
          'La arquitectura ANSI/SPARC (1975) divide el SGBD en tres niveles: Nivel Externo (vistas personalizadas para usuarios/aplicaciones), Nivel Conceptual (esquema lógico global de entidades, atributos, relaciones y restricciones) y Nivel Interno (almacenamiento físico, índices B+Tree/Hash, particiones y bloques en disco). Esto proporciona Independencia Lógica (cambiar el esquema conceptual sin romper vistas externas) e Independencia Física (cambiar índices o discos sin alterar el esquema lógico). El modelo relacional (Codd) representa datos en relaciones (tablas) manipuladas mediante álgebra relacional (selección, proyección, unión, diferencia, producto cartesiano, join) y cálculo relacional. La normalización elimina anomalías de inserción, borrado y actualización mediante dependencias funcionales y multivaluadas. El lenguaje SQL se agrupa en DDL (CREATE, ALTER, DROP, TRUNCATE), DML (SELECT, INSERT, UPDATE, DELETE, MERGE), DCL (GRANT, REVOKE) y TCL (COMMIT, ROLLBACK, SAVEPOINT). El acceso programático agnóstico se realiza vía ODBC (C/C++ estandarizado) o JDBC (Java, recomendándose drivers Tipo 4 Thin 100% Java nativos por protocolo de red).',
        keyPoints: [
          'Formas Normales: 1FN (valores atómicos, sin grupos repetitivos); 2FN (en 1FN y cada atributo no primo depende funcionalmente de forma COMPLETA de toda clave candidata); 3FN (en 2FN y sin dependencias transitivas de atributos no primos); BCNF (todo determinante es una superclave); 4FN (sin dependencias multivaluadas no triviales); 5FN (sin dependencias de unión/join).',
          'TRUNCATE es DDL (libera páginas rápido y suele hacer commit implícito, no permite WHERE), mientras que DELETE es DML (fila a fila, con WHERE, registrable para ROLLBACK).',
          'Regla de Oro de Boyce-Codd (BCNF): "Cada atributo debe depender de la clave, toda la clave y nada más que la clave".',
        ],
        table: {
          headers: ['Forma Normal', 'Qué elimina', 'Condición técnica exacta'],
          rows: [
            ['1FN', 'Atributos multivaluados / tablas anidadas', 'Todos los valores de dominio son atómicos'],
            ['2FN', 'Dependencias parciales de parte de clave compuesta', '1FN + todo atributo no primo depende completamente de cada clave candidata'],
            ['3FN', 'Dependencias transitivas entre atributos no primos', '2FN + ningún atributo no primo depende transitivamente de una clave'],
            ['BCNF', 'Anomalías con claves candidatas solapadas', 'Para toda dependencia funcional X->Y no trivial, X es superclave'],
            ['4FN', 'Dependencias multivaluadas independientes', 'BCNF + sin dependencias multivaluadas X->>Y no triviales'],
            ['5FN (PJ/NF)', 'Dependencias de unión (join)', 'Toda dependencia de join está implicada por las claves candidatas'],
          ],
        },
      },
      {
        title: '2. Bases de Datos NoSQL y Multidimensionales (OLAP)',
        content:
          'Ante datos masivos semiestructurados/no estructurados o necesidades de escalado horizontal masivo surgieron las bases de datos NoSQL ("Not Only SQL"), clasificadas en cuatro familias: (1) Clave-Valor (Redis, DynamoDB: altísima velocidad en O(1) para caché y sesiones); (2) Columnar / Familias de Columnas (Apache Cassandra, HBase: diseñadas para escritura masiva distribuida y consultas por rangos de columnas); (3) Documentales (MongoDB, Couchbase: almacenan documentos JSON/BSON con esquema flexible e índices secundarios); y (4) Grafos (Neo4j: nodos, aristas y propiedades con "index-free adjacency", ideales para detección de fraude, rutas y redes sociales). Por otro lado, los sistemas de Business Intelligence emplean bases multidimensionales OLAP frente a los sistemas operacionales OLTP: estructuran hechos numéricos (tablas de hechos) rodeados de dimensiones descriptivas en esquema en Estrella (dimensiones desnormalizadas -> menos joins, consultas más rápidas) o Copo de Nieve (dimensiones normalizadas -> menos redundancia, más joins). Modos: MOLAP (cubos precalculados propietarios), ROLAP (sobre tablas relacionales) y HOLAP (híbrido).',
        keyPoints: [
          'OLTP (SGBD relacional clásico, transacciones cortas, 3FN, lecturas/escrituras concurrentes) vs. OLAP (análisis histórico masivo, lecturas complejas agregadas, esquema estrella/copo nieve).',
          'BASE (Basically Available, Soft state, Eventually consistent) es el modelo relajado de consistencia de muchos sistemas NoSQL frente al modelo ACID estricto.',
        ],
        table: {
          headers: ['Familia NoSQL', 'Estructura de datos', 'Motores representativos', 'Caso de uso óptimo'],
          rows: [
            ['Clave-Valor', 'Par Key -> Value opaco', 'Redis, Memcached, DynamoDB', 'Caché en memoria, gestión de sesiones, contadores'],
            ['Columnar (Wide-Column)', 'Keyspace -> Column Family -> RowKey + Columnas', 'Apache Cassandra, HBase, ScyllaDB', 'Series temporales, telemetría IoT, mensajería masiva'],
            ['Documental', 'Documentos jerárquicos JSON / BSON', 'MongoDB, CouchDB, DocumentDB', 'Catálogos variables, expedientes heterogéneos, CMS'],
            ['Grafos', 'Nodos + Aristas dirigidas + Propiedades', 'Neo4j, Amazon Neptune', 'Detección de fraude en ayudas/subvenciones, análisis de redes'],
          ],
        },
      },
      {
        title: '3. Transacciones ACID, Concurrencia (2PL, MVCC) y Recuperación (WAL/ARIES)',
        content:
          'Una transacción es una unidad lógica de trabajo atómica que cumple propiedades ACID: Atomicidad (todo o nada), Consistencia (pasa de un estado válido a otro cumpliendo reglas de integridad), Aislamiento/Isolation (ejecución concurrente equivalente a ejecución serie) y Durabilidad (los cambios confirmados sobreviven a fallos). El estándar SQL define 4 niveles de aislamiento frente a 3 anomalías clásicas (Lectura sucia, Lectura no repetible, Lectura fantasma): Read Uncommitted, Read Committed, Repeatable Read y Serializable. Para garantizar aislamiento sin bloqueos excesivos, los motores combinan 2PL estricto (Two-Phase Locking: fase de crecimiento de bloqueos S/X y fase de liberación al commit/rollback, expuesto a deadlocks) con MVCC (Multi-Version Concurrency Control, usado en PostgreSQL, Oracle e InnoDB/MySQL: "los lectores nunca bloquean a los escritores ni los escritores a los lectores" leyendo snapshots consistentes). La durabilidad y atomicidad se garantizan mediante WAL (Write-Ahead Logging: escribir el cambio en el log secuencial de transacciones antes de modificar páginas en disco) y el algoritmo ARIES en 3 fases tras un fallo: Análisis -> REDO (rehace historia hasta el fallo) -> UNDO (deshace transacciones no confirmadas).',
        keyPoints: [
          'Niveles SQL: Read Uncommitted (permite las 3 anomalías); Read Committed (evita lectura sucia); Repeatable Read (evita sucia y no repetible, permite fantasma en estándar SQL aunque MVCC de PostgreSQL la evita); Serializable (evita todas).',
          'En WAL siempre se aplica la regla "Force log at commit" y escritura del log previa a la página de datos (Undo/Redo logging).',
          'Integridad en SGBD: de entidad (PK no nula ni repetida), referencial (FK coincide con PK existente o es NULL, acciones ON DELETE CASCADE/RESTRICT/SET NULL) y de dominio/usuario (CHECK, UNIQUE, Triggers).',
        ],
      },
      {
        title: '4. Bases de datos centralizadas, distribuidas (CAP, PACELC, 2PC, Raft) y federadas',
        content:
          'Una BBDD distribuida almacena datos en múltiples nodos físicos interconectados manteniendo transparencia de localización, fragmentación (horizontal, vertical o híbrida) y replicación (síncrona vs. asíncrona), frente a una BBDD federada (sistemas autónomos y heterogéneos preexistentes que colaboran bajo un esquema federado global sin perder control local). El Teorema CAP (Brewer) establece que ante una Partición de red (P) —inevitable en sistemas distribuidos— un sistema solo puede garantizar Consistencia linealizable (C) o Disponibilidad total (A), dando lugar a sistemas CP (ej. HBase, MongoDB, etcd) o AP (ej. Cassandra, DynamoDB). Daniel Abadi amplió esto con PACELC: si hay Partición (P) elige entre A o C; si NO hay partición (E - Else), elige entre Latencia (L) o Consistencia (C) (ej. Cassandra es PA/EL; DynamoDB configurable; Spanner es PC/EC gracias a relojes atómicos TrueTime). Para transacciones distribuidas ACID entre varios nodos se emplea el protocolo bloqueante 2PC (Two-Phase Commit: fase de preparación/voto y fase de decisión/commit, con punto único de fallo si cae el coordinador) o consensos tolerantes a fallos de nodo sin coordinador único como Paxos y Raft (elección de líder y replicación de log por mayoría/quórum).',
        keyPoints: [
          'Regla de quórum en Raft/Paxos: con 2f + 1 nodos (ej. 3 o 5) tolera el fallo simultáneo de hasta f nodos (1 o 2). Por eso los clústeres de consenso siempre tienen número IMPAR de votantes.',
          'Diferencia clave Distribuida vs. Federada: la distribuida nace diseñada como un único sistema homogéneo/fragmentado; la federada integra bases independientes ya existentes de distintos departamentos/organismos.',
        ],
      },
    ],
    andalusiaSpecifics:
      'La Junta de Andalucía opera uno de los parques de SGBD más complejos de la Administración española: grandes bases de datos relacionales corporativas (Oracle Database, PostgreSQL y MariaDB/MySQL en sistemas como GIRO, @ries, Trew@, Séneca y Diraya), plataformas BI/OLAP corporativas (Data Warehouses con esquemas en estrella para seguimiento presupuestario, sanitario y educativo), cachés clave-valor (Redis) en portales de alta concurrencia y bases de datos documentales/grafos en analítica antifraude y expedientes no estructurados dentro de la Nube Corporativa JA.',
    examTrapsAndHighYield: [
      'CLÁSICO NORMALIZACIÓN: Una tabla puede estar en 3FN y NO estar en BCNF únicamente cuando existen múltiples claves candidatas compuestas y solapadas y un atributo no clave determina a parte de otra clave candidata.',
      'En SQL, TRUNCATE TABLE es DDL (elimina todas las filas de golpe sin disparar triggers por fila y en muchos SGBD hace commit implícito), mientras que DELETE es DML.',
      'OJO CAP: Un sistema distribuido NO puede elegir "CA" en presencia de particiones de red porque las particiones ocurren en la realidad; por eso CAP fuerza a elegir CP o AP durante una partición.',
      'En el algoritmo ARIES de recuperación tras caída: primero Análisis, segundo REDO (incluso de transacciones abortadas para repetir historia) y tercero UNDO (deshace las no confirmadas en orden inverso).',
      'En MVCC, "los lectores no bloquean a los escritores y los escritores no bloquean a los lectores", evitando el bloqueo mutuo clásico del 2PL pesimista en cargas mixtas.',
    ],
    flashcards: [
      {
        front: '¿Cuáles son los 3 niveles de la arquitectura ANSI/SPARC y qué dos independencias proporcionan?',
        back: 'Nivel Externo (vistas), Nivel Conceptual (esquema lógico global) y Nivel Interno (almacenamiento físico). Garantizan Independencia Lógica (externo-conceptual) e Independencia Física (conceptual-interno).',
      },
      {
        front: '¿Qué diferencia exactamente a la 3FN de la Forma Normal de Boyce-Codd (BCNF)?',
        back: 'En 3FN ningún atributo no primo depende transitivamente de una clave; en BCNF TODO determinante de cualquier dependencia funcional no trivial debe ser una superclave (cierra anomalías cuando hay claves candidatas compuestas solapadas).',
      },
      {
        front: '¿Qué indica el Teorema PACELC frente al Teorema CAP?',
        back: 'CAP dice que ante partición (P) eliges A o C; PACELC añade que incluso en operación normal sin particiones (E - Else), debes elegir entre menor Latencia (L) o mayor Consistencia (C).',
      },
      {
        front: '¿Cuáles son las 3 fases del algoritmo de recuperación ARIES?',
        back: '1) Análisis (identifica páginas sucias y transacciones activas al caer), 2) REDO (rehace todas las operaciones del WAL desde el RedoLSN para restaurar estado exacto) y 3) UNDO (deshace las transacciones no confirmadas).',
      },
      {
        front: '¿Qué diferencia existe entre una BBDD distribuida y una BBDD federada?',
        back: 'La distribuida está diseñada como un sistema unificado con datos fragmentados/replicados bajo control global; la federada integra múltiples SGBD heterogéneos y autónomos preexistentes mediante un esquema común.',
      },
    ],
    essayOutline: {
      introduction:
        'Destacar los SGBD como columna vertebral de la persistencia, integridad y analítica de los sistemas de información, abarcando desde los fundamentos relacionales de Codd hasta las arquitecturas distribuidas y NoSQL modernas (10-12 líneas).',
      epigraphs: [
        {
          epigraph: '1. Arquitectura ANSI/SPARC, Modelo Relacional, Normalización y SQL/conectividad',
          suggestedMinutes: 25,
          maxPoints: 8,
          mustInclude: [
            'ANSI/SPARC 3 niveles e independencias lógica y física.',
            'Modelo relacional de Codd y normalización completa (1FN, 2FN, 3FN, BCNF, 4FN, 5FN).',
            'SQL (DDL/DML/DCL/TCL) e interfaces estándar ODBC/JDBC (drivers Tipo 4).',
          ],
        },
        {
          epigraph: '2. Ecosistema NoSQL y Bases de Datos Multidimensionales (OLAP)',
          suggestedMinutes: 20,
          maxPoints: 7,
          mustInclude: [
            'Familias NoSQL (Clave-Valor, Columnar, Documental, Grafos) y modelo BASE.',
            'OLTP vs. OLAP; modelos ROLAP/MOLAP/HOLAP y esquemas en Estrella vs. Copo de Nieve.',
          ],
        },
        {
          epigraph: '3. Motor transaccional: ACID, Concurrencia, Integridad y Recuperación',
          suggestedMinutes: 25,
          maxPoints: 8,
          mustInclude: [
            'Propiedades ACID, anomalías y 4 niveles de aislamiento SQL.',
            'Control de concurrencia: 2PL estricto (deadlocks) frente a MVCC.',
            'Integridad (entidad/referencial/dominio) y recuperación WAL + algoritmo ARIES (Análisis/REDO/UNDO).',
          ],
        },
        {
          epigraph: '4. Bases de datos centralizadas, distribuidas (CAP/PACELC/2PC/Raft) y federadas en JA',
          suggestedMinutes: 20,
          maxPoints: 7,
          mustInclude: [
            'Centralizadas vs. Distribuidas (fragmentación/replicación) vs. Federadas.',
            'Teoremas CAP y PACELC; confirmación 2PC vs. consenso Raft/Paxos.',
            'Panorama SGBD en la Junta de Andalucía (Oracle/PostgreSQL en GIRO/Diraya, Data Warehouses y NoSQL).',
          ],
        },
      ],
      andalusiaHook:
        'Vincular la teoría de SGBD con los sistemas críticos de la Junta de Andalucía: transacciones ACID estrictas (PostgreSQL/Oracle) en GIRO, @ries o Diraya, esquemas en estrella OLAP para cuadros de mando sanitarios/presupuestarios y bases documentales/grafos para análisis antifraude.',
      conclusion:
        'Concluir defendiendo el paradigma de "Persistencia Políglota": ningún SGBD único domina todos los casos de uso; la excelencia del arquitecto A1 radica en elegir relacional ACID para el dato transaccional autoritativo y OLAP/NoSQL/distribuido donde aporte valor real.',
      oralDeliveryTips: [
        'Por la gran extensión del tema, controlar rigurosamente el reloj (25/20/25/20) para no quedarse sin tiempo para CAP, PACELC, ARIES y distribuidas.',
        'Llevar preparada una frase precisa para cada forma normal (1FN a 5FN) y para las 3 anomalías de aislamiento SQL.',
        'Recordar citar siempre MVCC y WAL/ARIES como muestra de conocimiento profundo del motor interno.',
      ],
    },
  },
];
