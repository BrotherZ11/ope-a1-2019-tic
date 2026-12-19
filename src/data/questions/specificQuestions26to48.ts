import type { Question } from '../../types/ope';

export const SPECIFIC_QUESTIONS_26_48: Question[] = [
  // ==================== E26 · Ciberseguridad de los SI (7 preguntas) ====================
  {
    id: 'ESP_Q_2601',
    category: 'especifico',
    topicId: 'E26',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'En la edición vigente del OWASP Top 10 (2021) para aplicaciones web, ¿qué categoría pasó a ocupar la primera posición (A01) desplazando a las inyecciones?',
    options: [
      'A01: Broken Access Control (Pérdida de control de acceso).',
      'A01: Cryptographic Failures (Fallos criptográficos).',
      'A01: Server-Side Request Forgery (SSRF).',
      'A01: Security Misconfiguration (Configuración de seguridad incorrecta).',
    ],
    correctIndex: 0,
    explanation:
      'En OWASP Top 10:2021, Broken Access Control subió del quinto al primer puesto (A01), mientras que Injection bajó al puesto A03 y Cryptographic Failures ocupó el A02. SSRF fue la categoría nueva incorporada en A10.',
    reference: 'OWASP Top 10:2021',
  },
  {
    id: 'ESP_Q_2602',
    category: 'especifico',
    topicId: 'E26',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'Respecto a los estándares definitivos de criptografía post-cuántica (PQC) publicados por el NIST en agosto de 2024, ¿qué pareja estándar-algoritmo base es correcta?',
    options: [
      'FIPS 203 (ML-KEM) está basado en SPHINCS+ para firma digital.',
      'FIPS 204 (ML-DSA) está basado en CRYSTALS-Dilithium para firma digital sobre retículos.',
      'FIPS 205 (SLH-DSA) está basado en CRYSTALS-Kyber para encapsulación de claves.',
      'FIPS 203 (ML-KEM) sustituye directamente a AES-256 frente al algoritmo de Grover.',
    ],
    correctIndex: 1,
    explanation:
      'En agosto de 2024 el NIST publicó FIPS 203 ML-KEM (basado en CRYSTALS-Kyber, encapsulación de claves), FIPS 204 ML-DSA (basado en CRYSTALS-Dilithium, firma digital sobre retículos) y FIPS 205 SLH-DSA (basado en SPHINCS+, firma sin estado basada en hash). AES-256 sigue siendo seguro frente al algoritmo de Grover.',
    reference: 'NIST FIPS 203, FIPS 204 y FIPS 205 (2024)',
  },
  {
    id: 'ESP_Q_2603',
    category: 'especifico',
    topicId: 'E26',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué diferencia fundamental existe entre el modelo de control de acceso obligatorio (MAC) de Bell-LaPadula y el modelo de Biba?',
    options: [
      'Bell-LaPadula protege la disponibilidad ("no delete down") y Biba protege la trazabilidad.',
      'Bell-LaPadula es un modelo discrecional (DAC) y Biba es un modelo basado en atributos (ABAC).',
      'Bell-LaPadula protege la confidencialidad ("no read up, no write down") y Biba protege la integridad ("no read down, no write up").',
      'Ambos prohíben leer hacia niveles superiores y escribir hacia niveles inferiores.',
    ],
    correctIndex: 2,
    explanation:
      'El modelo Bell-LaPadula garantiza la confidencialidad multinivel impidiendo filtrar secretos hacia abajo ("no read up, no write down"). El modelo de Biba es su dual para la integridad, evitando contaminar niveles altos con datos no fiables ("no read down, no write up").',
    reference: 'Modelos formales de control de acceso MAC',
  },
  {
    id: 'ESP_Q_2604',
    category: 'especifico',
    topicId: 'E26',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En un ciclo de desarrollo seguro (SSDLC), ¿qué herramienta de seguridad tiene como objetivo principal identificar vulnerabilidades conocidas y conflictos de licencias en las librerías y dependencias de terceros (y generar un SBOM)?',
    options: [
      'SAST (Static Application Security Testing).',
      'DAST (Dynamic Application Security Testing).',
      'WAF (Web Application Firewall).',
    'SCA (Software Composition Analysis).',
      ],
    correctIndex: 3,
    explanation:
      'SCA analiza las dependencias open source y librerías de terceros frente a bases CVE y verifica licencias, generando el inventario SBOM (Software Bill of Materials). SAST analiza código fuente propio y DAST prueba la aplicación en ejecución.',
    reference: 'OWASP SAMM / NIST SSDF SP 800-218',
  },
  {
    id: 'ESP_Q_2605',
    category: 'especifico',
    topicId: 'E26',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Cómo afecta la computación cuántica mediante el algoritmo de Grover a un cifrado simétrico AES-128 frente a AES-256?',
    options: [
      'Reduce aproximadamente a la mitad la seguridad efectiva en bits, dejando AES-128 en ~64 bits efectivos (insuficiente) y AES-256 en ~128 bits efectivos (seguro).',
      'Rompe completamente ambos en tiempo polinómico al igual que el algoritmo de Shor con RSA.',
      'Duplica el tiempo necesario para descifrar AES-256 respecto a la búsqueda clásica.',
      'Solo afecta al modo ECB, siendo AES-GCM inmune incluso con claves de 128 bits.',
    ],
    correctIndex: 0,
    explanation:
      'El algoritmo de Grover proporciona una aceleración cuadrática sobre búsqueda no estructurada (O(2^(n/2))), reduciendo a la mitad la seguridad efectiva en bits: AES-128 baja a 64 bits (vulnerable), mientras AES-256 conserva 128 bits de seguridad post-cuántica.',
    reference: 'CCN-STIC 807 / Criptografía Post-Cuántica',
  },
  {
    id: 'ESP_Q_2606',
    category: 'especifico',
    topicId: 'E26',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En el estándar CVSS v4.0 (Common Vulnerability Scoring System), ¿qué cambio estructural relevante se introduce respecto a CVSS v3.1?',
    options: [
      'La escala numérica pasa de 0-10 a 0-100 para evitar decimales.',
      'Se sustituye el grupo de métricas "Temporal" por el grupo "Threat" y se añade el grupo "Supplemental" (informativo sin afectar al score).',
      'Se eliminan las métricas ambientales y se mantienen únicamente las métricas base.',
      'Solo aplica a vulnerabilidades de red y excluye aplicaciones web y hardware.',
    ],
    correctIndex: 1,
    explanation:
      'CVSS v4.0 mantiene la escala 0.0-10.0, refina las métricas Base, sustituye las antiguas métricas Temporales por "Threat" (explotabilidad actual), conserva "Environmental" y añade métricas "Supplemental" (como Automatable, Recovery, Safety) que no alteran la puntuación numérica.',
    reference: 'FIRST CVSS v4.0 Specification',
  },
  {
    id: 'ESP_Q_2607',
    category: 'especifico',
    topicId: 'E26',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Para almacenar de forma segura hashes de contraseñas de usuarios en una base de datos corporativa conforme a las recomendaciones actuales de OWASP, ¿qué algoritmo debe seleccionarse?',
    options: [
      'SHA-256 simple sin sal por ser resistente a colisiones.',
      'HMAC-SHA512 con clave maestra única compartida y sin salt por usuario.',
      'Argon2id (o en su defecto scrypt / bcrypt) con salt aleatoria única por usuario y factor de trabajo configurable.',
      'AES-256-CBC con vector de inicialización estático.',
    ],
    correctIndex: 2,
    explanation:
      'Los hashes rápidos como SHA-256 permiten ataques masivos por GPU/ASIC. OWASP recomienda funciones de derivación lentas resistentes a memoria y CPU como Argon2id (ganador de la Password Hashing Competition), usando salt única por credencial.',
    reference: 'OWASP Password Storage Cheat Sheet / ASVS',
  },

  // ==================== E27 · Servicios esenciales, IC, BCP/DRP y conservación (7 preguntas) ====================
  {
    id: 'ESP_Q_2701',
    category: 'especifico',
    topicId: 'E27',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'De acuerdo con el Real Decreto 704/2011, que desarrolla la Ley 8/2011 de Protección de Infraestructuras Críticas (LPIC), una vez aprobado el Plan de Seguridad del Operador (PSO), ¿de qué plazo dispone el operador crítico para presentar el Plan de Protección Específico (PPE) de cada infraestructura?',
    options: [
      '3 meses.',
      '12 meses.',
    '6 meses.',
      '4 meses.',
      ],
    correctIndex: 3,
    explanation:
      'Según el RD 704/2011: tras la designación como operador crítico, cuenta con 3 meses para designar al Responsable de Seguridad y Enlace y 6 meses para presentar el PSO; una vez aprobado el PSO, dispone de 4 meses para elaborar cada PPE.',
    reference: 'Ley 8/2011 (LPIC) y RD 704/2011, arts. 22-26',
  },
  {
    id: 'ESP_Q_2702',
    category: 'especifico',
    topicId: 'E27',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'En un Análisis de Impacto en el Negocio (BIA) conforme a ISO 22301, si el Período Máximo Tolerable de Interrupción (MTD) de un servicio crítico es de 6 horas y el Tiempo de Recuperación del Trabajo (WRT) necesario para validar e incorporar datos pendientes es de 2 horas, ¿qué límite máximo debe tener el RTO?',
    options: [
      'RTO <= 4 horas.',
      'RTO <= 6 horas.',
      'RTO <= 8 horas.',
      'RTO <= 2 horas.',
    ],
    correctIndex: 0,
    explanation:
      'En planificación de continuidad debe cumplirse siempre la inecuación RTO + WRT <= MTD. Por tanto, RTO <= MTD - WRT = 6 - 2 = 4 horas.',
    reference: 'ISO 22301 / NIST SP 800-34',
  },
  {
    id: 'ESP_Q_2703',
    category: 'especifico',
    topicId: 'E27',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué parámetro de continuidad de negocio determina directamente la frecuencia máxima aceptable entre copias de seguridad o puntos de replicación de una base de datos?',
    options: [
      'RTO (Recovery Time Objective).',
      'RPO (Recovery Point Objective).',
      'WRT (Work Recovery Time).',
      'MTBF (Mean Time Between Failures).',
    ],
    correctIndex: 1,
    explanation:
      'El RPO mide la pérdida máxima tolerable de datos medida en tiempo hacia atrás desde el instante del fallo, por lo que condiciona directamente la periodicidad de backups o replicación (RPO=0 exige replicación síncrona).',
    reference: 'ISO 22301 / ISO 27031',
  },
  {
    id: 'ESP_Q_2704',
    category: 'especifico',
    topicId: 'E27',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Respecto a la Directiva (UE) 2022/2557 (Directiva CER) sobre resiliencia de entidades críticas, señale la afirmación correcta:',
    options: [
      'Se limita exclusivamente a proteger contra ciberataques, dejando los desastres naturales fuera de ámbito.',
      'Exime a los Estados miembros de realizar evaluaciones nacionales de riesgos.',
      'Sustituye a la Directiva 2008/114/CE ampliando el foco de la mera protección física puntual hacia la resiliencia integral frente a todo tipo de riesgos en 11 sectores.',
      'Se aplica únicamente a infraestructuras nucleares y energéticas.',
    ],
    correctIndex: 2,
    explanation:
      'La Directiva CER (UE) 2022/2557 deroga la Directiva 2008/114/CE y amplía de 2 sectores (energía y transporte) a 11 sectores la obligación de resiliencia frente a riesgos naturales, accidentes, sabotajes, amenazas híbridas y emergencias, en sinergia con NIS2.',
    reference: 'Directiva (UE) 2022/2557 (CER)',
  },
  {
    id: 'ESP_Q_2705',
    category: 'especifico',
    topicId: 'E27',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En una estrategia moderna de copias de seguridad "3-2-1-1-0" frente a ransomware, ¿qué representa el segundo dígito "1"?',
    options: [
      '1 copia almacenada en la nube pública sin cifrado.',
      '1 única copia completa al año y el resto incrementales.',
    '1 hora como RTO máximo de restauración.',
      '1 copia offline (air-gapped) o inmutable (WORM/Object Lock) protegida frente a borrado o cifrado malicioso.',
      ],
    correctIndex: 3,
    explanation:
      'La regla 3-2-1-1-0 exige: 3 copias totales, en 2 tipos de soporte/medios distintos, 1 copia fuera de las instalaciones (off-site), 1 copia offline/air-gapped o inmutable (WORM) y 0 errores tras verificación automática de restauración.',
    reference: 'Guías CCN-STIC / Mejores prácticas Backup y DRP',
  },
  {
    id: 'ESP_Q_2706',
    category: 'especifico',
    topicId: 'E27',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'En el modelo de referencia OAIS (ISO 14721) para la conservación de información digital a largo plazo, ¿cómo se denominan los tres paquetes de información que estructuran el ciclo de ingreso, archivo y consulta?',
    options: [
      'SIP (Submission), AIP (Archival) y DIP (Dissemination).',
      'BCP, DRP y BIA.',
      'XAdES, CAdES y PAdES.',
      'EIP, RPO y MTD.',
    ],
    correctIndex: 0,
    explanation:
      'OAIS (ISO 14721) define el SIP (paquete de transferencia entregado por el productor), el AIP (paquete de archivo preservado a largo plazo con sus metadatos de representación y procedencia) y el DIP (paquete de difusión entregado al consumidor).',
    reference: 'ISO 14721 (Modelo de referencia OAIS)',
  },
  {
    id: 'ESP_Q_2707',
    category: 'especifico',
    topicId: 'E27',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué característica define a un "sitio templado" (Warm Site) en un Plan de Recuperación ante Desastres (DRP)?',
    options: [
      'Dispone únicamente de espacio físico, energía y climatización sin servidores ni comunicaciones instaladas.',
      'Mantiene hardware, red y software base instalados y listos, pero requiere restaurar datos desde copias recientes (RTO de horas a 1-2 días).',
      'Opera en paralelo activo-activo con replicación síncrona en tiempo real y RTO cercano a cero.',
      'Consiste en almacenar cintas magnéticas en una caja de seguridad bancaria.',
    ],
    correctIndex: 1,
    explanation:
      'El sitio frío carece de equipamiento; el sitio templado cuenta con hardware y red preparados pero sin datos replicados en vivo; el sitio caliente tiene datos replicados en tiempo casi real; el activo-activo procesa producción en ambos CPDs.',
    reference: 'ISO/IEC 27031 / NIST SP 800-34',
  },

  // ==================== E28 · Ciclo de vida de los SI (7 preguntas) ====================
  {
    id: 'ESP_Q_2801',
    category: 'especifico',
    topicId: 'E28',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'En la metodología MÉTRICA v3, ¿cuáles son exactamente las cuatro interfaces transversales que interactúan con los procesos principales?',
    options: [
      'Gestión de Proyectos (GP), Gestión de Riesgos (GR), Seguridad (SEG) y Calidad (CAL).',
      'Planificación (PSI), Viabilidad (EVS), Construcción (CSI) y Mantenimiento (MSI).',
      'Gestión de Proyectos (GP), Seguridad (SEG), Aseguramiento de la Calidad (CAL) y Gestión de la Configuración (GC).',
      'Seguridad (SEG), Accesibilidad (ACC), Calidad (CAL) y Pruebas (PRU).',
    ],
    correctIndex: 2,
    explanation:
      'Métrica v3 cuenta con 3 procesos (PSI, Desarrollo —EVS, ASI, DSI, CSI, IAS— y MSI) y exactamente 4 interfaces: Gestión de Proyectos (GP), Seguridad (SEG), Aseguramiento de la Calidad (CAL) y Gestión de la Configuración (GC). La gestión de riesgos forma parte de GP.',
    reference: 'Métrica v3 — Estructura de Procesos e Interfaces',
  },
  {
    id: 'ESP_Q_2802',
    category: 'especifico',
    topicId: 'E28',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'Según la Guía de Scrum vigente (revisión 2020), ¿qué compromiso está asociado específicamente a cada uno de los tres artefactos de Scrum?',
    options: [
      'Product Backlog -> Definition of Ready; Sprint Backlog -> Velocity; Increment -> Release Plan.',
      'Product Backlog -> Sprint Goal; Sprint Backlog -> Product Goal; Increment -> Acceptance Criteria.',
    'Product Backlog -> Roadmap; Sprint Backlog -> Burndown Chart; Increment -> Sprint Review.',
      'Product Backlog -> Product Goal; Sprint Backlog -> Sprint Goal; Increment -> Definition of Done.',
      ],
    correctIndex: 3,
    explanation:
      'La Guía Scrum 2020 introdujo un compromiso formal por artefacto para reforzar transparencia y foco: Product Goal (Product Backlog), Sprint Goal (Sprint Backlog) y Definition of Done (Increment).',
    reference: 'The Scrum Guide (Schwaber & Sutherland, 2020)',
  },
  {
    id: 'ESP_Q_2803',
    category: 'especifico',
    topicId: 'E28',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En el modelo de ciclo de vida en V, ¿con qué fase de especificación o diseño del brazo izquierdo se corresponden las Pruebas de Sistema del brazo derecho?',
    options: [
      'Con el Análisis Funcional / Diseño Arquitectónico del sistema completo.',
    'Con el Diseño Detallado de módulos.',
      'Con la Especificación de Requisitos de Usuario / Requisitos iniciales (validación por cliente).',
      'Con la fase de Codificación.',
      ],
    correctIndex: 0,
    explanation:
      'En el modelo en V clásico: Requisitos de Usuario <-> Pruebas de Aceptación; Análisis/Diseño Arquitectónico del Sistema <-> Pruebas de Sistema; Diseño Detallado <-> Pruebas de Integración; Codificación <-> Pruebas Unitarias.',
    reference: 'Modelos de ciclo de vida del software (Modelo en V)',
  },
  {
    id: 'ESP_Q_2804',
    category: 'especifico',
    topicId: 'E28',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'En un tablero Kanban, ¿qué diferencia existe entre las métricas Lead Time y Cycle Time?',
    options: [
      'Lead Time mide solo las horas de programación pura y Cycle Time incluye las reuniones.',
      'Lead Time mide el tiempo total desde que la petición entra en la cola/solicitud hasta su entrega al cliente; Cycle Time mide desde que el equipo empieza a trabajar activamente en ella hasta finalizarla.',
      'Cycle Time es siempre mayor o igual que Lead Time.',
      'Lead Time se calcula en Story Points y Cycle Time en número de desarrolladores.',
    ],
    correctIndex: 1,
    explanation:
      'Lead Time abarca todo el tiempo de espera + trabajo desde el compromiso/solicitud del cliente hasta la entrega; Cycle Time es el subintervalo desde que pasa a "In Progress" hasta "Done". Por tanto, Lead Time >= Cycle Time.',
    reference: 'Método Kanban / Métricas de flujo',
  },
  {
    id: 'ESP_Q_2805',
    category: 'especifico',
    topicId: 'E28',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Cuál de los siguientes NO es uno de los cuatro valores textuales del Manifiesto por el Desarrollo Ágil de Software (2001)?',
    options: [
      'Individuos e interacciones sobre procesos y herramientas.',
      'Software funcionando sobre documentación extensiva.',
      'Eliminación total de la planificación frente a entregas diarias.',
      'Respuesta ante el cambio sobre seguir un plan.',
    ],
    correctIndex: 2,
    explanation:
      'Los 4 valores del Manifiesto Ágil son: individuos e interacciones sobre procesos y herramientas; software funcionando sobre documentación extensiva; colaboración con el cliente sobre negociación contractual; y respuesta ante el cambio sobre seguir un plan.',
    reference: 'Manifesto for Agile Software Development (2001)',
  },
  {
    id: 'ESP_Q_2806',
    category: 'especifico',
    topicId: 'E28',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En el marco de escalado ágil SAFe (Scaled Agile Framework), ¿cómo se denomina el equipo de equipos ágiles (típicamente 50-125 personas) que planifica, se compromete y entrega conjuntamente en ciclos de Program Increment (PI)?',
    options: [
      'Scrum of Scrums Cluster.',
      'Feature Tribe.',
    'Nexus Integration Team.',
      'Agile Release Train (ART).',
      ],
    correctIndex: 3,
    explanation:
      'En SAFe, múltiples equipos Scrum/Kanban se alinean dentro de un Agile Release Train (ART), sincronizado en Program Increments (PI, habitualmente de 8-12 semanas) mediante el evento PI Planning.',
    reference: 'Scaled Agile Framework (SAFe)',
  },
  {
    id: 'ESP_Q_2807',
    category: 'especifico',
    topicId: 'E28',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En el modelo de ciclo de vida en Espiral propuesto por Barry Boehm, ¿cuál es el objetivo del segundo cuadrante de cada iteración?',
    options: [
      'Evaluar alternativas, identificar y resolver riesgos mediante prototipos o simulaciones.',
      'Codificar e integrar el producto del nivel siguiente.',
      'Planificar el contrato de mantenimiento.',
      'Determinar los objetivos y restricciones iniciales de la fase.',
    ],
    correctIndex: 0,
    explanation:
      'Los 4 cuadrantes de la espiral de Boehm son: 1) Determinar objetivos, alternativas y restricciones; 2) Evaluar alternativas, identificar y resolver riesgos; 3) Desarrollar y verificar el producto del nivel siguiente; 4) Planificar las fases siguientes.',
    reference: 'Barry Boehm (1988) — A Spiral Model of Software Development',
  },

  // ==================== E29 · Planificación estratégica de SI (7 preguntas) ====================
  {
    id: 'ESP_Q_2901',
    category: 'especifico',
    topicId: 'E29',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'En el proceso PSI (Plan de Sistemas de Información) de Métrica v3, ¿cuántas actividades lo componen y en cuál de ellas se define la cartera de proyectos, prioridades, calendario y presupuesto (Plan de Acción)?',
    options: [
      '7 actividades; se define en PSI 5.',
      '9 actividades; se define en PSI 8 (Definición del Plan de Acción).',
      '10 actividades; se define en PSI 10.',
      '6 actividades; se define en EVS 3.',
    ],
    correctIndex: 1,
    explanation:
      'El proceso PSI de Métrica v3 consta de 9 actividades (PSI 1 a PSI 9). La cartera de proyectos, prioridades y hoja de ruta presupuestaria se formalizan en PSI 8 (Definición del Plan de Acción), aprobándose en PSI 9.',
    reference: 'Métrica v3 — Proceso PSI',
  },
  {
    id: 'ESP_Q_2902',
    category: 'especifico',
    topicId: 'E29',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'Según la norma ISO/IEC 38500 sobre Gobierno Corporativo de las TI, ¿cuáles son las tres tareas principales que debe ejercer el órgano de gobierno sobre la organización?',
    options: [
      'Planificar, Construir y Operar (PCO).',
      'Analizar, Diseñar y Mantener (ADM).',
      'Evaluar, Dirigir y Monitorizar (EDM).',
      'Controlar, Auditar y Sancionar (CAS).',
    ],
    correctIndex: 2,
    explanation:
      'ISO/IEC 38500 establece que el órgano de gobierno gobierna las TI mediante tres tareas cíclicas: Evaluar (uso actual y futuro de las TI), Dirigir (preparación e implantación de planes y políticas) y Monitorizar (conformidad y rendimiento frente a planes), bajo 6 principios.',
    reference: 'ISO/IEC 38500:2015',
  },
  {
    id: 'ESP_Q_2903',
    category: 'especifico',
    topicId: 'E29',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En la Matriz de Cartera de Aplicaciones de McFarlan, ¿en qué cuadrante se clasifican aquellos sistemas que son críticos para la operativa diaria actual pero que no aportan una ventaja competitiva o diferenciación estratégica futura?',
    options: [
      'Aplicaciones Estratégicas.',
      'Aplicaciones de Alto Potencial (Cambio de Turno).',
      'Aplicaciones de Soporte.',
    'Aplicaciones Fábrica (Operacionales clave).',
      ],
    correctIndex: 3,
    explanation:
      'La matriz de McFarlan cruza dependencia operativa actual vs impacto estratégico futuro: Fábrica (alta dependencia actual, bajo impacto estratégico futuro, ej. nóminas); Estratégicas (alto/alto); Alto Potencial (bajo actual/alto futuro); Soporte (bajo/bajo).',
    reference: 'Matriz de McFarlan (Planificación Estratégica SI)',
  },
  {
    id: 'ESP_Q_2904',
    category: 'especifico',
    topicId: 'E29',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En el marco COBIT 2019, ¿qué cuatro dominios agrupan los 35 objetivos de Gestión (separados del dominio de Gobierno EDM)?',
    options: [
      'APO (Alinear, Planificar, Organizar), BAI (Construir, Adquirir, Implementar), DSS (Entregar, Dar Servicio, Soporte) y MEA (Monitorizar, Evaluar, Valorar).',
      'PSI, ASI, DSI y MSI.',
      'PLAN, DO, CHECK y ACT.',
      'NEGOCIO, DATOS, APLICACIONES y TECNOLOGÍA.',
    ],
    correctIndex: 0,
    explanation:
      'COBIT 2019 separa el dominio de Gobierno EDM (5 objetivos) de cuatro dominios de Gestión: APO (14 objetivos), BAI (11 objetivos), DSS (6 objetivos) y MEA (4 objetivos), sumando 40 objetivos de gobierno y gestión.',
    reference: 'ISACA COBIT 2019 Framework',
  },
  {
    id: 'ESP_Q_2905',
    category: 'especifico',
    topicId: 'E29',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'El Modelo de Alineamiento Estratégico (SAM) de Henderson y Venkatraman relaciona cuatro dominios mediante dos dimensiones clave denominadas:',
    options: [
      'Cohesión modular y acoplamiento tecnológico.',
      'Ajuste estratégico (vertical) e integración funcional (horizontal).',
      'Eficacia financiera y eficiencia operativa.',
      'Gobierno corporativo y arquitectura de datos.',
    ],
    correctIndex: 1,
    explanation:
      'El SAM de Henderson y Venkatraman vincula Estrategia de Negocio, Estrategia de TI, Infraestructura/Procesos Organizativos e Infraestructura/Procesos de SI mediante Ajuste Estratégico (coherencia externo-interno) e Integración Funcional (coherencia negocio-TI).',
    reference: 'Henderson & Venkatraman — Strategic Alignment Model (SAM)',
  },
  {
    id: 'ESP_Q_2906',
    category: 'especifico',
    topicId: 'E29',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En una matriz CAME derivada de un análisis DAFO estratégico para definir un Plan de Sistemas, ¿qué acción corresponde a las Debilidades internas detectadas?',
    options: [
      'Mantener las debilidades.',
      'Explotar las debilidades.',
      'Corregir las debilidades.',
      'Afrontar las debilidades.',
    ],
    correctIndex: 2,
    explanation:
      'La regla mnemotécnica CAME vincula: Corregir Debilidades, Afrontar Amenazas, Mantener Fortalezas y Explotar Oportunidades.',
    reference: 'Análisis estratégico DAFO / CAME',
  },
  {
    id: 'ESP_Q_2907',
    category: 'especifico',
    topicId: 'E29',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Según el método de Arquitectura Empresarial TOGAF, ¿cuáles son los cuatro dominios arquitectónicos principales abordados por el ADM (Architecture Development Method)?',
    options: [
      'Red, Cómputo, Almacenamiento y Seguridad.',
      'Organizativa, Semántica, Técnica y Temporal.',
    'Estrategia, Táctica, Operación y Retirada.',
      'Arquitectura de Negocio, de Datos, de Aplicaciones y Tecnológica.',
      ],
    correctIndex: 3,
    explanation:
      'TOGAF ADM estructura la Arquitectura Empresarial en cuatro dominios (BDAT): Business (Negocio), Data (Datos), Application (Aplicaciones) y Technology (Tecnológica).',
    reference: 'The Open Group TOGAF Standard',
  },

  // ==================== E30 · Análisis funcional (7 preguntas) ====================
  {
    id: 'ESP_Q_3001',
    category: 'especifico',
    topicId: 'E30',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'En un diagrama de Casos de Uso de UML 2.5, ¿cuál es la notación y dirección exacta de una relación `<<extend>>` entre el caso de uso base "Tramitar Solicitud" y el caso de uso opcional "Adjuntar Alegación Extemporánea"?',
    options: [
      'Flecha discontinua desde "Adjuntar Alegación Extemporánea" (extensor) hacia "Tramitar Solicitud" (base), etiquetada con <<extend>>.',
      'Flecha continua desde "Tramitar Solicitud" hacia "Adjuntar Alegación Extemporánea".',
      'Flecha discontinua desde "Tramitar Solicitud" hacia "Adjuntar Alegación Extemporánea", etiquetada con <<extend>>.',
      'Triángulo hueco apuntando al caso extensor.',
    ],
    correctIndex: 0,
    explanation:
      'A diferencia de <<include>> (donde la flecha discontinua va del base al incluido), en <<extend>> el caso extensor depende del base, por lo que la flecha discontinua apunta DESDE el caso extensor HACIA el caso base.',
    reference: 'OMG UML 2.5.1 — Use Cases',
  },
  {
    id: 'ESP_Q_3002',
    category: 'especifico',
    topicId: 'E30',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'En los criterios INVEST de Bill Wake para evaluar la calidad de una historia de usuario, ¿qué significan respectivamente las letras "I" y "S"?',
    options: [
      'Incremental y Simple.',
      'Independent (Independiente) y Small (Pequeña).',
      'Integrable y Segura.',
      'Iterativa y Escalable (Scalable).',
    ],
    correctIndex: 1,
    explanation:
      'INVEST significa Independent (independiente), Negotiable (negociable), Valuable (valiosa), Estimable (estimable), Small (pequeña para completarse en un sprint) y Testable (comprobable).',
    reference: 'Bill Wake — INVEST criteria',
  },
  {
    id: 'ESP_Q_3003',
    category: 'especifico',
    topicId: 'E30',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué norma internacional vigente unificó y sustituyó al clásico estándar IEEE 830 sobre Especificación de Requisitos Software (ERS)?',
    options: [
      'ISO/IEC 25012.',
      'ISO/IEC 19761.',
      'ISO/IEC/IEEE 29148.',
      'IEEE 1471.',
    ],
    correctIndex: 2,
    explanation:
      'La norma ISO/IEC/IEEE 29148 (Ingeniería de sistemas y software — Procesos del ciclo de vida — Ingeniería de requisitos) sustituyó a IEEE 830-1998 e IEEE 1233.',
    reference: 'ISO/IEC/IEEE 29148:2018',
  },
  {
    id: 'ESP_Q_3004',
    category: 'especifico',
    topicId: 'E30',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En el desarrollo guiado por comportamiento (BDD) con sintaxis Gherkin, ¿qué cláusula describe el estado o contexto inicial previo antes de que el usuario realice la acción evaluada?',
    options: [
      'When.',
      'Then.',
      'Feature.',
    'Given.',
      ],
    correctIndex: 3,
    explanation:
      'En Gherkin, Given establece las precondiciones/contexto inicial, When describe el evento o acción principal del actor y Then especifica el resultado esperado verificable.',
    reference: 'BDD / Gherkin Reference',
  },
  {
    id: 'ESP_Q_3005',
    category: 'especifico',
    topicId: 'E30',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Un pliego exige un requisito no funcional de disponibilidad anual del 99,99 % ("cuatro nueves") para la Sede Electrónica. ¿A qué tiempo máximo de indisponibilidad anual equivale aproximadamente?',
    options: [
      'Unos 52,6 minutos al año.',
      'Unas 8,76 horas al año.',
      'Unas 87,6 horas al año.',
      'Unos 3,15 segundos al año.',
    ],
    correctIndex: 0,
    explanation:
      'Un año tiene 525.600 minutos (8.760 horas). El 0,01 % de indisponibilidad equivale a 52,56 minutos al año (99,9 % equivale a ~8,76 horas; 99 % a ~87,6 horas).',
    reference: 'Requisitos No Funcionales — Disponibilidad (SLA)',
  },
  {
    id: 'ESP_Q_3006',
    category: 'especifico',
    topicId: 'E30',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En el método de priorización de requisitos MoSCoW, ¿qué representa la categoría "Should have"?',
    options: [
      'Requisitos críticos sin los cuales la entrega fracasa legal o funcionalmente.',
      'Requisitos importantes y de alto valor que deben incluirse si es posible, pero no bloquean la puesta en marcha si existe una alternativa temporal.',
      'Requisitos descartados explícitamente para la versión actual.',
      'Requisitos únicamente de rendimiento hardware.',
    ],
    correctIndex: 1,
    explanation:
      'MoSCoW clasifica en: Must have (obligatorio e innegociable), Should have (importante pero no vital para el lanzamiento mínimo), Could have (deseable si sobra capacidad) y Won’t have (fuera del alcance actual).',
    reference: 'Técnicas de priorización de requisitos (MoSCoW)',
  },
  {
    id: 'ESP_Q_3007',
    category: 'especifico',
    topicId: 'E30',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué concepto formuló Ron Jeffries mediante las "3 Cs" de una historia de usuario?',
    options: [
      'Code, Compile, Commit.',
      'Cohesion, Coupling, Complexity.',
      'Card (Tarjeta), Conversation (Conversación) y Confirmation (Confirmación / Criterios de aceptación).',
      'Context, Contract, Component.',
    ],
    correctIndex: 2,
    explanation:
      'Las 3 Cs (Card, Conversation, Confirmation) recuerdan que la tarjeta física/digital es solo un recordatorio para mantener una conversación continua que cristaliza en criterios de aceptación verificables (Confirmación).',
    reference: 'Ron Jeffries — Essential XP: Card, Conversation, Confirmation',
  },

  // ==================== E31 · Análisis del dominio (7 preguntas) ====================
  {
    id: 'ESP_Q_3101',
    category: 'especifico',
    topicId: 'E31',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'En un Diagrama de Clases UML, si un "Expediente" posee "AnotacionesInternas" que se crean exclusivamente dentro del expediente y desaparecen automáticamente si el expediente es destruido, ¿qué relación y notación debe emplearse?',
    options: [
      'Agregación, con rombo hueco en el lado de AnotacionesInternas.',
      'Dependencia, con flecha discontinua hacia Expediente.',
    'Composición, con rombo relleno en el lado de AnotacionesInternas.',
      'Composición, con rombo relleno en el lado de Expediente.',
      ],
    correctIndex: 3,
    explanation:
      'Tanto en agregación como en composición, el rombo se coloca SIEMPRE en el lado del "Todo" (Expediente). Al existir propiedad exclusiva y dependencia fuerte de ciclo de vida (muerte en cascada), corresponde Composición (rombo relleno).',
    reference: 'OMG UML 2.5.1 — Associations (Aggregation & Composition)',
  },
  {
    id: 'ESP_Q_3102',
    category: 'especifico',
    topicId: 'E31',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'En Domain-Driven Design (DDD) táctico, ¿qué regla de consistencia rige las relaciones entre distintos Agregados?',
    options: [
      'Un agregado solo debe referenciar a otros agregados mediante el identificador (ID) de su Aggregate Root, y la consistencia entre agregados distintos tiende a ser eventual mediante eventos de dominio.',
      'Un agregado puede modificar directamente las entidades internas de otro agregado en una misma transacción síncrona siempre que compartan tabla.',
      'Un agregado nunca puede contener Value Objects.',
      'Todos los agregados de un Bounded Context deben heredar de una única clase Entity raíz.',
    ],
    correctIndex: 0,
    explanation:
      'En DDD, el Agregado es la frontera de consistencia transaccional inmediata. Para mantener el desacoplamiento y evitar bloqueos de BD, las referencias entre agregados distintos se hacen por ID (no por referencia directa de objeto) y se coordinan preferentemente con consistencia eventual.',
    reference: 'Eric Evans / Vaughn Vernon — Implementing Domain-Driven Design',
  },
  {
    id: 'ESP_Q_3103',
    category: 'especifico',
    topicId: 'E31',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En un Context Map de DDD estratégico, ¿qué patrón describe la colocación de una capa traductora en el contexto consumidor para proteger su propio modelo de dominio frente a un sistema externo o legado con un modelo incompatible?',
    options: [
      'Shared Kernel.',
      'Anticorruption Layer (ACL).',
      'Conformist.',
      'Partnership.',
    ],
    correctIndex: 1,
    explanation:
      'La Anticorruption Layer (ACL) aísla y traduce los modelos externos al Lenguaje Ubicuo interno para impedir que la estructura del sistema legado contamine el nuevo dominio. En Conformist, en cambio, se adopta tal cual el modelo del proveedor.',
    reference: 'Eric Evans — Domain-Driven Design (Strategic Design)',
  },
  {
    id: 'ESP_Q_3104',
    category: 'especifico',
    topicId: 'E31',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En el Modelo Entidad-Relación Extendido (EER), una jerarquía de especialización de "EmpleadoPúblico" en "FuncionarioCarrera", "PersonalLaboral" y "Eventual" donde toda persona empleada debe pertenecer obligatoriamente a exactamente uno de los subtipos, ¿qué restricciones presenta?',
    options: [
      'Parcial y Solapada (o).',
      'Parcial y Disjunta (d).',
      'Total y Disjunta (d).',
      'Total y Solapada (o).',
    ],
    correctIndex: 2,
    explanation:
      '"Todo elemento pertenece obligatoriamente al menos a un subtipo" implica participación Total (doble línea); "exactamente uno" (no puede ser dos a la vez) implica Disjunción (d).',
    reference: 'Elmasri & Navathe — Modelo EER',
  },
  {
    id: 'ESP_Q_3105',
    category: 'especifico',
    topicId: 'E31',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En un modelo Entidad-Relación clásico de Chen, ¿qué caracteriza a una Entidad Débil?',
    options: [
      'Carece de atributos propios.',
      'Solo participa en relaciones N:M.',
      'Es aquella que ha sido desnormalizada en 1FN.',
    'No posee clave primaria suficiente para identificarse por sí sola, por lo que depende existencial e identificativamente de una entidad fuerte mediante una relación identificadora y una clave parcial (discriminante).',
      ],
    correctIndex: 3,
    explanation:
      'Una entidad débil (dibujada con doble rectángulo) requiere combinar la clave primaria de su entidad propietaria (fuerte) con su propio discriminante o clave parcial, manteniendo participación total en la relación identificadora.',
    reference: 'Peter Chen / Elmasri & Navathe — Modelo E-R',
  },
  {
    id: 'ESP_Q_3106',
    category: 'especifico',
    topicId: 'E31',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En DDD, ¿qué diferencia conceptual clave distingue a una Entidad de un Value Object?',
    options: [
      'La Entidad se define por una identidad continua (ID) aunque cambien sus atributos; el Value Object carece de identidad propia, se define por la igualdad estructural de sus valores y es inmutable.',
      'La Entidad es inmutable y el Value Object siempre es mutable.',
      'El Value Object siempre se mapea a su propia tabla con clave primaria autoincremental en SQL.',
      'Las Entidades solo existen en el front-end.',
    ],
    correctIndex: 0,
    explanation:
      'En DDD, un Value Object (ej. DirecciónPostal, ImporteMonetario, NIF) es inmutable y dos instancias con los mismos atributos son iguales; una Entidad (ej. Ciudadano, Expediente) mantiene su identidad aunque cambie de estado o atributos.',
    reference: 'DDD — Entidades y Value Objects',
  },
  {
    id: 'ESP_Q_3107',
    category: 'especifico',
    topicId: 'E31',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En un Diagrama de Clases UML, ¿qué símbolo de visibilidad precede a un atributo o método accesible únicamente desde la propia clase y sus subclases?',
    options: [
      '+ (público).',
      '# (protegido).',
      '- (privado).',
      '~ (paquete).',
    ],
    correctIndex: 1,
    explanation:
      'La notación de visibilidad estándar en UML es: `+` público, `-` privado, `#` protegido (clase y subclases) y `~` paquete.',
    reference: 'OMG UML 2.5.1 — VisibilityKind',
  },

  // ==================== E32 · Análisis dinámico (7 preguntas) ====================
  {
    id: 'ESP_Q_3201',
    category: 'especifico',
    topicId: 'E32',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'Según las reglas sintácticas de los Diagramas de Flujo de Datos (DFD) de Métrica v3, ¿cuál de las siguientes conexiones está permitida?',
    options: [
      'Un flujo directo desde una Entidad Externa hacia un Almacén de Datos.',
      'Un flujo directo entre dos Almacenes de Datos para sincronización.',
      'Un flujo desde un Proceso hacia un Almacén de Datos (escritura) o viceversa (lectura).',
    'Un flujo directo entre dos Entidades Externas fuera del sistema.',
      ],
    correctIndex: 2,
    explanation:
      'En DFD solo pueden existir flujos que tengan un Proceso en al menos uno de sus extremos. Están prohibidos flujos directos Entidad-Entidad, Almacén-Almacén y Entidad-Almacén.',
    reference: 'Métrica v3 — Técnica Diagrama de Flujo de Datos (DFD)',
  },
  {
    id: 'ESP_Q_3202',
    category: 'especifico',
    topicId: 'E32',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'En BPMN 2.0, ¿qué diferencia existe entre una pasarela convergente paralela (AND, `+`) y una pasarela convergente inclusiva (OR, `O`)?',
    options: [
      'La pasarela AND solo espera al primer flujo que llegue; la pasarela OR espera a todos los flujos posibles definidos en el modelo.',
      'La pasarela OR nunca puede actuar como punto de convergencia.',
    'No existe ninguna diferencia en convergencia, solo en divergencia.',
      'La pasarela AND sincroniza esperando obligatoriamente a TODOS los flujos entrantes conectados; la pasarela OR sincroniza esperando únicamente a los flujos que fueron activados en la bifurcación previa.',
      ],
    correctIndex: 3,
    explanation:
      'Si una bifurcación condicional previa activó solo 2 de 3 ramas, una pasarela convergente AND (+) provocaría un bloqueo (deadlock) esperando la tercera rama inactiva; en cambio, la pasarela convergente OR (O) sincroniza inteligentemente solo los tokens activos.',
    reference: 'OMG BPMN 2.0.2 — Gateways',
  },
  {
    id: 'ESP_Q_3203',
    category: 'especifico',
    topicId: 'E32',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En un modelo BPMN 2.0 con múltiples participantes representados en distintos Pools, ¿cómo debe conectarse una tarea del Pool "Ciudadano" con un evento de inicio de mensaje del Pool "Junta de Andalucía"?',
    options: [
      'Mediante un flujo de mensaje (línea discontinua con círculo abierto en origen y punta abierta en destino).',
      'Mediante un flujo de secuencia (línea continua con punta de flecha rellena).',
      'Mediante una asociación de datos (línea punteada sin flecha).',
      'Está prohibido conectar elementos pertenecientes a distintos Pools.',
    ],
    correctIndex: 0,
    explanation:
      'En BPMN 2.0, los flujos de secuencia nunca pueden cruzar los límites de un Pool (sí pueden cruzar Lanes dentro del mismo Pool). La comunicación entre distintos Pools se representa exclusivamente mediante flujos de mensaje.',
    reference: 'OMG BPMN 2.0.2 — Collaboration / Pools',
  },
  {
    id: 'ESP_Q_3204',
    category: 'especifico',
    topicId: 'E32',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En un Diagrama de Secuencia UML 2.5, ¿qué operador de fragmento combinado representa múltiples secuencias de interacción que pueden ejecutarse de forma concurrente?',
    options: [
      'alt.',
      'par.',
      'opt.',
      'loop.',
    ],
    correctIndex: 1,
    explanation:
      'Los operadores estándar incluyen: `alt` (alternativas mutuamente excluyentes), `opt` (opcional), `loop` (bucle), `par` (ejecución paralela de operandos), `break` (excepción/salida) y `ref` (referencia a otro diagrama).',
    reference: 'OMG UML 2.5.1 — CombinedFragment',
  },
  {
    id: 'ESP_Q_3205',
    category: 'especifico',
    topicId: 'E32',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Respecto al Diagrama de Contexto (Nivel 0) de un DFD en Métrica v3, ¿cuál de las siguientes afirmaciones es correcta?',
    options: [
      'Descompone el sistema en entre 5 y 9 subprocesos principales.',
      'Incluye los almacenes principales de la base de datos corporativa.',
      'Muestra un único proceso que representa todo el sistema, las entidades externas y los flujos de datos entre ellos, sin incluir almacenes internos.',
      'Equivale exactamente al Diagrama de Despliegue UML.',
    ],
    correctIndex: 2,
    explanation:
      'El DFD Nivel 0 (Diagrama de Contexto) contiene exactamente un único proceso (el sistema global) rodeado de todas las entidades externas con las que intercambia flujos, delimitando la frontera del sistema sin mostrar almacenes internos.',
    reference: 'Métrica v3 — DFD Nivel 0',
  },
  {
    id: 'ESP_Q_3206',
    category: 'especifico',
    topicId: 'E32',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En un Diagrama de Máquina de Estados UML, ¿en qué momento se ejecuta una acción etiquetada como `exit / liberarRecursos()` dentro de un estado?',
    options: [
      'Continuamente mientras el objeto permanece en el estado.',
      'Justo antes de entrar en el estado desde cualquier transición entrante.',
      'Únicamente cuando el sistema se apaga por error crítico.',
    'Cuando el objeto abandona dicho estado por cualquier transición saliente.',
      ],
    correctIndex: 3,
    explanation:
      'En los estados UML: `entry /` se ejecuta al entrar al estado; `do /` es la actividad continua mientras se permanece en el estado; `exit /` se ejecuta al salir del estado sin importar qué transición saliente lo haya desencadenado.',
    reference: 'OMG UML 2.5.1 — StateMachine',
  },
  {
    id: 'ESP_Q_3207',
    category: 'especifico',
    topicId: 'E32',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En BPMN 2.0, si tras enviar una solicitud a un servicio externo el proceso debe elegir entre dos rutas según qué ocurra primero —recibir la respuesta por mensaje o cumplirse un temporizador de 48 horas—, ¿qué elemento debe emplearse?',
    options: [
      'Pasarela Basada en Eventos (Event-Based Gateway).',
      'Pasarela Exclusiva basada en Datos (XOR).',
      'Pasarela Paralela (AND).',
      'Subproceso Ad-Hoc.',
    ],
    correctIndex: 0,
    explanation:
      'La Pasarela Basada en Eventos (rombo con pentágono doble) ramifica el flujo no por datos internos sino por el primer evento externo intermedio (mensaje, señal o temporizador) que acontezca.',
    reference: 'OMG BPMN 2.0.2 — Event-Based Gateway',
  },

  // ==================== E33 · Diseño arquitectónico (7 preguntas) ====================
  {
    id: 'ESP_Q_3301',
    category: 'especifico',
    topicId: 'E33',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué pareja de niveles representa respectivamente el MEJOR tipo de cohesión y el PEOR tipo de acoplamiento en el diseño modular del software?',
    options: [
      'Mejor cohesión: Coincidental; Peor acoplamiento: De Datos.',
      'Mejor cohesión: Funcional; Peor acoplamiento: De Contenido.',
      'Mejor cohesión: Temporal; Peor acoplamiento: De Estampado.',
      'Mejor cohesión: Lógica; Peor acoplamiento: De Control.',
    ],
    correctIndex: 1,
    explanation:
      'La escala de cohesión de mejor a peor es: Funcional > Secuencial > Comunicacional > Procedimental > Temporal > Lógica > Coincidental. La de acoplamiento de mejor (más débil) a peor (más fuerte) es: De Datos < De Estampado < De Control < Externo < Común < De Contenido.',
    reference: 'Métrica v3 / Yourdon & Constantine — Diseño Estructurado',
  },
  {
    id: 'ESP_Q_3302',
    category: 'especifico',
    topicId: 'E33',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'En los patrones de diseño GoF (Gang of Four), ¿qué diferencia estructural o de intención distingue principalmente a Proxy de Decorator?',
    options: [
      'Decorator es un patrón de comportamiento y Proxy es creacional.',
      'Proxy cambia la interfaz del objeto destino mientras Decorator la mantiene intacta.',
      'Ambos implementan la misma interfaz que el objeto real, pero Decorator añade responsabilidades dinámicamente de forma apilable y Proxy controla el acceso al objeto real (seguridad, caché, carga diferida, remoto).',
      'Proxy utiliza siempre herencia múltiple y Decorator solo funciones estáticas.',
    ],
    correctIndex: 2,
    explanation:
      'Adapter cambia la interfaz; Decorator y Proxy preservan la misma interfaz del objeto envuelto, diferenciándose por intención: Decorator enriquece/añade funcionalidad en tiempo de ejecución; Proxy intermedia para controlar el acceso.',
    reference: 'Gamma et al. — Design Patterns (GoF)',
  },
  {
    id: 'ESP_Q_3303',
    category: 'especifico',
    topicId: 'E33',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'En una arquitectura de microservicios, ¿qué patrón resuelve de forma fiable la consistencia atómica entre actualizar una tabla en la base de datos local y emitir el correspondiente evento de dominio a un bróker como Apache Kafka sin emplear transacciones distribuidas XA/2PC?',
    options: [
      'Patrón Singleton.',
      'Patrón Backend for Frontend (BFF).',
    'Patrón Flyweight.',
      'Patrón Transactional Outbox.',
      ],
    correctIndex: 3,
    explanation:
      'El patrón Transactional Outbox persiste los cambios de dominio y el evento en una tabla `outbox` dentro de la misma transacción ACID local; un proceso asíncrono separado (polling o CDC como Debezium) publica posteriormente los eventos al bróker garantizando entrega "at-least-once".',
    reference: 'Chris Richardson — Microservices Patterns',
  },
  {
    id: 'ESP_Q_3304',
    category: 'especifico',
    topicId: 'E33',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué principio SOLID establece que "los módulos de alto nivel no deben depender de los módulos de bajo nivel; ambos deben depender de abstracciones"?',
    options: [
      'Dependency Inversion Principle (DIP).',
    'Open/Closed Principle (OCP).',
      'Interface Segregation Principle (ISP).',
      'Liskov Substitution Principle (LSP).',
      ],
    correctIndex: 0,
    explanation:
      'El principio de Inversión de Dependencias (DIP, la D de SOLID) fundamenta arquitecturas desacopladas como Hexagonal y Clean Architecture.',
    reference: 'Robert C. Martin — Principios SOLID',
  },
  {
    id: 'ESP_Q_3305',
    category: 'especifico',
    topicId: 'E33',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En una máquina de estados del patrón Circuit Breaker, ¿en qué estado se encuentra el disyuntor cuando, tras vencer el temporizador de espera de un corte previo, permite pasar un número limitado de peticiones de prueba para comprobar si el servicio destino vuelve a responder correctamente?',
    options: [
      'Closed.',
      'Half-Open (Semiabierto).',
      'Open.',
      'Fallback.',
    ],
    correctIndex: 1,
    explanation:
      'El Circuit Breaker opera en Closed (flujo normal), Open (fallo inmediato sin llamar al destino al superar umbral) y Half-Open (deja pasar peticiones sonda tras el timeout; si tienen éxito vuelve a Closed, si fallan regresa a Open).',
    reference: 'Martin Fowler / Michael Nygard — Release It!',
  },
  {
    id: 'ESP_Q_3306',
    category: 'especifico',
    topicId: 'E33',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué caracteriza a la Arquitectura Hexagonal (Puertos y Adaptadores) propuesta por Alistair Cockburn?',
    options: [
      'Exige exactamente seis microservicios comunicados por SOAP.',
      'Prohíbe el uso de bases de datos relacionales.',
      'Sitúa el dominio en el centro aislando la lógica de negocio de frameworks y bases de datos mediante puertos (interfaces) implementados o invocados por adaptadores externos.',
      'Acopla directamente los controladores REST con las entidades JPA.',
    ],
    correctIndex: 2,
    explanation:
      'La Arquitectura Hexagonal distingue puertos primarios/driving (API de entrada al dominio) y puertos secundarios/driven (interfaces de persistencia/mensajería definidas por el dominio), implementados por adaptadores intercambiables en el exterior.',
    reference: 'Alistair Cockburn — Hexagonal Architecture',
  },
  {
    id: 'ESP_Q_3307',
    category: 'especifico',
    topicId: 'E33',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En el patrón de diseño Saga para transacciones distribuidas de larga duración en microservicios, ¿cómo se revierten los pasos ya confirmados localmente si falla un paso intermedio?',
    options: [
      'Mediante un bloqueo distribuido Two-Phase Commit (2PC) en todas las bases de datos.',
      'No es posible deshacer pasos previos porque Saga exige aislamiento serializable global.',
    'Reiniciando los contenedores implicados mediante Kubernetes.',
      'Ejecutando transacciones compensatorias semánticas inversas en orden reverso para los pasos previos completados.',
      ],
    correctIndex: 3,
    explanation:
      'En Saga no hay rollback ACID global ni aislamiento (I); cuando un paso falla, el orquestador o la coreografía dispara acciones compensatorias (p. ej. "AnularReservaCredito") sobre los pasos anteriores.',
    reference: 'Patrón Saga — Microservices Patterns',
  },

  // ==================== E34 · Arquitectura y tecnologías web (7 preguntas) ====================
  {
    id: 'ESP_Q_3401',
    category: 'especifico',
    topicId: 'E34',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'Según la semántica estándar del protocolo HTTP (RFC 9110), ¿cuál de los siguientes conjuntos de métodos es idempotente pero NO seguro (es decir, modifica el estado del servidor pero repetir la misma petición produce el mismo estado final)?',
    options: [
      'PUT y DELETE.',
      'POST y PATCH.',
      'GET y HEAD.',
      'OPTIONS y TRACE.',
    ],
    correctIndex: 0,
    explanation:
      'GET, HEAD y OPTIONS son seguros e idempotentes. PUT y DELETE modifican o eliminan el recurso (no son seguros), pero son idempotentes (repetir el reemplazo o borrado deja el mismo estado). POST no es ni seguro ni idempotente.',
    reference: 'RFC 9110 — HTTP Semantics (Safe & Idempotent Methods)',
  },
  {
    id: 'ESP_Q_3402',
    category: 'especifico',
    topicId: 'E34',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué nivel del Modelo de Madurez de Richardson para APIs REST corresponde a la incorporación de controles hipermedia (HATEOAS) en las respuestas para descubrir dinámicamente las acciones siguientes?',
    options: [
      'Nivel 0.',
      'Nivel 3.',
    'Nivel 2.',
      'Nivel 1.',
      ],
    correctIndex: 1,
    explanation:
      'El Modelo de Richardson define: Nivel 0 (POX/único endpoint), Nivel 1 (Recursos con URIs diferenciadas), Nivel 2 (Verbos HTTP y códigos de estado semánticos) y Nivel 3 (HATEOAS - Hypermedia As The Engine Of Application State).',
    reference: 'Richardson Maturity Model (REST)',
  },
  {
    id: 'ESP_Q_3403',
    category: 'especifico',
    topicId: 'E34',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En una aplicación Java que utiliza JPA/Hibernate, ¿en qué consiste el conocido "problema de las consultas N+1" y cuál es una solución estándar adecuada?',
    options: [
      'Perder la conexión JDBC tras N+1 minutos; se resuelve usando Tomcat.',
      'Crear N+1 tablas temporales por cada usuario conectado; se resuelve aumentando el heap JVM.',
      'Ejecutar 1 consulta para recuperar N entidades padre y N consultas adicionales al acceder en bucle a una colección asociada Lazy; se resuelve con `JOIN FETCH` o `@EntityGraph`.',
      'Tener más de N+1 controladores REST en un mismo paquete.',
    ],
    correctIndex: 2,
    explanation:
      'El problema N+1 degrada gravemente la latencia al disparar cientos de SELECT individuales por relaciones `@OneToMany` cargadas en modo Lazy durante un recorrido. `JOIN FETCH` en JPQL o `@EntityGraph` cargan el grafo necesario en una sola consulta.',
    reference: 'Jakarta Persistence (JPA) / Hibernate Performance',
  },
  {
    id: 'ESP_Q_3404',
    category: 'especifico',
    topicId: 'E34',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Para la comunicación interna síncrona de muy baja latencia y alto volumen entre microservicios, ¿qué ventaja técnica principal ofrece gRPC frente a REST tradicional sobre HTTP/1.1 + JSON?',
    options: [
      'Utiliza exclusivamente texto plano XML legible por humanos.',
      'No requiere definir ningún tipo de contrato previo entre cliente y servidor.',
    'Permite cachear automáticamente todas las respuestas POST en cualquier CDN.',
      'Se apoya en multiplexación sobre HTTP/2 y serialización binaria compacta mediante Protocol Buffers (`.proto`), reduciendo tamaño de carga y permitiendo streaming bidireccional.',
      ],
    correctIndex: 3,
    explanation:
      'gRPC usa HTTP/2 (multiplexación en una conexión TCP, compresión de cabeceras HPACK, streaming bidireccional) y Protocol Buffers (binario tipado a partir de contratos `.proto`), logrando latencia y consumo de red muy inferiores a JSON.',
    reference: 'gRPC & Protocol Buffers Architecture',
  },
  {
    id: 'ESP_Q_3405',
    category: 'especifico',
    topicId: 'E34',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Si una aplicación web necesita recibir en tiempo real el flujo unidireccional de tokens generados por un LLM desde el servidor al navegador aprovechando infraestructura HTTP estándar y reconexión automática nativa, ¿qué tecnología es más directa?',
    options: [
      'Server-Sent Events (SSE / EventSource).',
      'Polling síncrono bloqueante con XML-RPC.',
      'Protocolo FTP pasivo.',
      'gRPC-Web sin proxy sobre HTTP/1.0.',
    ],
    correctIndex: 0,
    explanation:
      'SSE (`text/event-stream`) mantiene una conexión HTTP unidireccional servidor->cliente muy ligera y con reconexión automática nativa, frente a WebSockets que es bidireccional full-duplex sobre TCP tras handshake Upgrade.',
    reference: 'W3C / WHATWG Server-Sent Events vs WebSockets',
  },
  {
    id: 'ESP_Q_3406',
    category: 'especifico',
    topicId: 'E34',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En el desarrollo de una Progressive Web App (PWA), ¿qué elemento ejecuta en un hilo separado como proxy de red programable permitiendo estrategias de caché offline y notificaciones push?',
    options: [
      'LocalStorage.',
      'Service Worker (bajo contexto seguro HTTPS).',
      'CSS Grid Layout.',
      'Shadow DOM.',
    ],
    correctIndex: 1,
    explanation:
      'El Service Worker es un script en segundo plano independiente del DOM que intercepta peticiones `fetch`, gestiona la Cache API offline y recibe eventos push, requiriendo obligatoriamente HTTPS (salvo `localhost`).',
    reference: 'W3C Service Workers / PWA',
  },
  {
    id: 'ESP_Q_3407',
    category: 'especifico',
    topicId: 'E34',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué problema típico de las APIs REST tradicionales resuelve GraphQL mediante su esquema tipado y consultas declarativas?',
    options: [
      'El cifrado automático de claves privadas en el navegador.',
      'La sustitución completa de bases de datos relacionales por grafos RDF.',
      'El over-fetching (recibir más campos de los necesarios) y el under-fetching (necesitar múltiples viajes HTTP para recopilar datos relacionados).',
      'La ejecución de transacciones ACID distribuidas entre navegadores.',
    ],
    correctIndex: 2,
    explanation:
      'GraphQL permite al cliente especificar en una única petición exacta qué campos y relaciones del grafo necesita, eliminando tanto el exceso de datos devueltos (over-fetching) como las múltiples llamadas encadenadas (under-fetching).',
    reference: 'GraphQL Specification',
  },

  // ==================== E35 · Accesibilidad y usabilidad (7 preguntas) ====================
  {
    id: 'ESP_Q_3501',
    category: 'especifico',
    topicId: 'E35',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'De acuerdo con el Real Decreto 1112/2018 sobre accesibilidad de los sitios web y aplicaciones para dispositivos móviles del sector público, ¿de qué plazo máximo dispone la Administración para responder a una solicitud de información accesible o queja formulada por un ciudadano?',
    options: [
      '10 días naturales.',
      '15 días hábiles.',
      '30 días naturales.',
    '20 días hábiles.',
      ],
    correctIndex: 3,
    explanation:
      'El artículo 10.2 del RD 1112/2018 establece que la Administración debe responder a las solicitudes de información accesible y quejas en el plazo de 20 días hábiles desde su recepción.',
    reference: 'RD 1112/2018, art. 10.2',
  },
  {
    id: 'ESP_Q_3502',
    category: 'especifico',
    topicId: 'E35',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'En las pautas WCAG 2.2 (W3C, octubre 2023), ¿qué criterio de conformidad de versiones anteriores fue eliminado y qué nuevo criterio de nivel AA exige un tamaño mínimo de área interactiva (puntero) de al menos 24×24 píxeles CSS?',
    options: [
      'Se eliminó 4.1.1 Procesamiento (Parsing); se añadió 2.5.8 Target Size (Minimum).',
      'Se eliminó 1.1.1 Contenido no textual; se añadió 2.5.8 Target Size (Minimum).',
      'Se eliminó 2.4.7 Foco visible; se añadió 3.3.8 Accessible Authentication.',
      'Se eliminó 4.1.2 Nombre, función, valor; se añadió 3.2.6 Consistent Help.',
    ],
    correctIndex: 0,
    explanation:
      'WCAG 2.2 eliminó el criterio obsoleto 4.1.1 Parsing (al estar garantizado por los navegadores HTML5 actuales) e incorporó 9 criterios nuevos, entre ellos 2.5.8 Target Size (Minimum) (24×24 CSS px, nivel AA) y 3.3.8 Accessible Authentication (Minimum) (AA).',
    reference: 'W3C WCAG 2.2 (2023)',
  },
  {
    id: 'ESP_Q_3503',
    category: 'especifico',
    topicId: 'E35',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'Para cumplir el nivel AA de WCAG 2.1 / 2.2 (referenciado en la norma UNE-EN 301549 exigida por el RD 1112/2018), ¿qué relación de contraste mínima debe existir entre un texto de tamaño normal y su fondo?',
    options: [
      '3 : 1.',
      '4,5 : 1.',
      '7 : 1.',
      '2 : 1.',
    ],
    correctIndex: 1,
    explanation:
      'El criterio 1.4.3 (Contraste mínimo, nivel AA) exige al menos 4,5:1 para texto normal y 3:1 para texto grande (>=18 pt o >=14 pt negrita). El nivel AAA (1.4.6) sube a 7:1 y 4,5:1 respectivamente.',
    reference: 'WCAG 2.1/2.2 — Criterio 1.4.3 (AA)',
  },
  {
    id: 'ESP_Q_3504',
    category: 'especifico',
    topicId: 'E35',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En WCAG 2.2, el criterio 3.3.8 "Accessible Authentication (Minimum)" (nivel AA) impide exigir pruebas de función cognitiva (como recordar contraseñas complejas o resolver puzles/CAPTCHAs cognitivos) salvo que exista al menos un mecanismo alternativo, como:',
    options: [
      'Bloquear el pegado (`paste`) en el campo de contraseña para obligar a teclearla.',
      'Reducir la contraseña obligatoriamente a 4 dígitos numéricos.',
      'Permitir copiar/pegar y gestores de contraseñas, autenticación mediante objeto/passkey/biometría o reconocimiento de objetos/contenido propio del usuario.',
      'Mostrar la contraseña en texto plano en la URL.',
    ],
    correctIndex: 2,
    explanation:
      'Para no discriminar a personas con discapacidad cognitiva o de memoria, 3.3.8 (AA) prohíbe pruebas cognitivas salvo si se ofrece mecanismo alternativo (gestores de contraseñas habilitando pegar, WebAuthn/passkeys, enlace mágico) o reconocimiento de objetos/imágenes propias.',
    reference: 'WCAG 2.2 — Criterio 3.3.8 (AA)',
  },
  {
    id: 'ESP_Q_3505',
    category: 'especifico',
    topicId: 'E35',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Cuál de las siguientes NO forma parte de las 10 heurísticas de usabilidad de Jakob Nielsen?',
    options: [
      'Visibilidad del estado del sistema.',
      'Reconocer antes que recordar.',
      'Ayudar a los usuarios a reconocer, diagnosticar y recuperarse de errores.',
    'Aseguramiento criptográfico del canal de transporte.',
      ],
    correctIndex: 3,
    explanation:
      'Las 10 heurísticas de Nielsen evalúan la usabilidad de la interfaz (visibilidad estado, mundo real, control y libertad, consistencia, prevención de errores, reconocer vs recordar, flexibilidad, diseño minimalista, recuperación de errores, ayuda/documentación); no incluyen seguridad criptográfica de red.',
    reference: 'Jakob Nielsen — 10 Usability Heuristics',
  },
  {
    id: 'ESP_Q_3506',
    category: 'especifico',
    topicId: 'E35',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué norma europea y española recoge los requisitos técnicos de accesibilidad aplicables no solo a sitios web y apps móviles sino también a documentos ofimáticos, terminales físicos y software de escritorio del sector público (y del European Accessibility Act)?',
    options: [
      'UNE-EN 301549.',
      'UNE 0079.',
      'ISO/IEC 29119.',
      'RFC 8446.',
    ],
    correctIndex: 0,
    explanation:
      'La norma armonizada europea UNE-EN 301549 (desarrollada por ETSI/CEN/CENELEC) da presunción de conformidad tanto al RD 1112/2018 (Directiva 2016/2102) como a la Directiva 2019/882 (European Accessibility Act / Ley 11/2023).',
    reference: 'UNE-EN 301549 / RD 1112/2018',
  },
  {
    id: 'ESP_Q_3507',
    category: 'especifico',
    topicId: 'E35',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Para evaluar cuantitativamente la usabilidad percibida por usuarios tras realizar tareas sobre un prototipo o sede electrónica mediante una encuesta estandarizada de 10 ítems en escala Likert (puntuación 0 a 100), ¿qué instrumento se utiliza habitualmente?',
    options: [
      'CVSS (Common Vulnerability Scoring System).',
      'SUS (System Usability Scale).',
      'COCOMO II.',
      'MAGERIT.',
    ],
    correctIndex: 1,
    explanation:
      'SUS (System Usability Scale, John Brooke) es el cuestionario estándar rápido de 10 afirmaciones alternando tono positivo y negativo que arroja una puntuación normalizada de 0 a 100 (referencia media ~68).',
    reference: 'John Brooke — System Usability Scale (SUS)',
  },

  // ==================== E36 · Adaptación a Protección de Datos (7 preguntas) ====================
  {
    id: 'ESP_Q_3601',
    category: 'especifico',
    topicId: 'E36',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'Según la Disposición Adicional Primera de la Ley Orgánica 3/2018 (LOPDGDD), ¿qué marco técnico de seguridad están obligadas a aplicar las entidades enumeradas en el art. 77.1 (sector público) y sus proveedores privados vinculados a los tratamientos?',
    options: [
      'Las medidas de nivel alto del derogado Real Decreto 1720/2007.',
      'Únicamente la certificación privada PCI-DSS.',
      'Las medidas de seguridad correspondientes al Esquema Nacional de Seguridad (ENS).',
      'Ninguno en concreto si disponen de un aviso de privacidad web.',
    ],
    correctIndex: 2,
    explanation:
      'La Disposición Adicional 1ª de la LOPDGDD establece taxativamente que los responsables enumerados en el art. 77.1 (todo el sector público) y los terceros privados que presten servicios o sistemas a dichos sujetos deberán aplicar las medidas de seguridad del ENS.',
    reference: 'LOPDGDD (LO 3/2018), Disposición Adicional Primera',
  },
  {
    id: 'ESP_Q_3602',
    category: 'especifico',
    topicId: 'E36',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'Si en una aplicación corporativa de la Junta de Andalucía se produce una brecha de seguridad que afecta a datos personales y supone un ALTO riesgo para los derechos y libertades de los ciudadanos, ¿qué obligaciones de notificación aplican según los arts. 33 y 34 del RGPD?',
    options: [
      'Notificar a la autoridad de control en 30 días y no informar nunca a los afectados.',
      'Publicar el volcado completo de los registros afectados en el Portal de Transparencia.',
    'Comunicar únicamente al proveedor de la nube y esperar al cierre de la auditoría bienal.',
      'Notificar a la autoridad de control competente (AEPD / CTPD Andalucía) en máximo 72 horas y comunicar sin dilación indebida a los interesados afectados.',
      ],
    correctIndex: 3,
    explanation:
      'El art. 33 RGPD obliga a notificar a la autoridad de control sin dilación indebida y a ser posible en máximo 72 horas (salvo que sea improbable que entrañe riesgo); el art. 34 obliga además a comunicar a los interesados sin dilación indebida cuando sea probable un ALTO riesgo.',
    reference: 'RGPD (UE) 2016/679, arts. 33 y 34',
  },
  {
    id: 'ESP_Q_3603',
    category: 'especifico',
    topicId: 'E36',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué particularidad impone el artículo 31.2 de la LOPDGDD (en relación con el art. 6 bis de la Ley 19/2013) respecto al Registro de Actividades de Tratamiento (RAT) del artículo 30 del RGPD en las Administraciones Públicas?',
    options: [
      'Debe hacerse público por medios electrónicos un inventario de sus actividades de tratamiento indicando su base legal y finalidad.',
      'Las Administraciones Públicas están exentas de llevar un RAT si tienen menos de 250 empleados.',
      'Debe enviarse mensualmente en papel al Boletín Oficial del Estado.',
      'Solo incluye tratamientos realizados con papel, excluyendo bases de datos electrónicas.',
    ],
    correctIndex: 0,
    explanation:
      'Mientras en el sector privado el RAT es un documento interno, en el sector público (art. 77.1 LOPDGDD) es obligatorio hacer público por medios electrónicos el inventario de actividades de tratamiento (art. 31.2 LOPDGDD y art. 6 bis Ley 19/2013).',
    reference: 'LOPDGDD, art. 31.2 / RGPD, art. 30',
  },
  {
    id: 'ESP_Q_3604',
    category: 'especifico',
    topicId: 'E36',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué actuación exige el artículo 32 de la LOPDGDD cuando un ciudadano solicita la supresión de sus datos personales en una aplicación o concluye el plazo de finalidad activa, pero todavía pueden derivarse responsabilidades legales del tratamiento?',
    options: [
      'La destrucción física inmediata del disco duro.',
      'El bloqueo de los datos (identificación y reserva impidiendo su tratamiento operativo salvo puesta a disposición de jueces, tribunales, Ministerio Fiscal o AAPP competentes durante el plazo de prescripción).',
      'La publicación anonimizada en el portal de datos abiertos.',
      'El traslado automático de los datos a un entorno de desarrollo para pruebas.',
    ],
    correctIndex: 1,
    explanation:
      'El bloqueo de datos del art. 32 LOPDGDD evita tanto seguir tratando activamente datos que debían suprimirse como destruir evidencias necesarias ante posibles responsabilidades legales dentro de los plazos de prescripción.',
    reference: 'LOPDGDD (LO 3/2018), art. 32',
  },
  {
    id: 'ESP_Q_3605',
    category: 'especifico',
    topicId: 'E36',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Respecto a la seudonimización frente a la anonimización desde el punto de vista técnico-jurídico del RGPD, señale la afirmación correcta:',
    options: [
      'Los datos seudonimizados dejan de considerarse datos personales y quedan fuera del RGPD.',
      'La anonimización es siempre reversible mediante una clave HMAC secreta guardada por el responsable.',
      'La seudonimización es una medida técnica de seguridad y privacidad por diseño (art. 25 y 32), pero los datos siguen siendo datos personales sujetos al RGPD al ser reidentificables mediante información adicional.',
      'RGPD prohíbe la seudonimización en el sector público.',
    ],
    correctIndex: 2,
    explanation:
      'Según el Considerando 26 y el art. 4.5 RGPD, los datos seudonimizados pueden atribuirse a una persona utilizando información adicional separada, por lo que siguen siendo datos personales bajo el RGPD; solo la anonimización irreversible queda fuera de su ámbito.',
    reference: 'RGPD, Considerando 26 y arts. 4.5, 25 y 32',
  },
  {
    id: 'ESP_Q_3606',
    category: 'especifico',
    topicId: 'E36',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En una Evaluación de Impacto en la Protección de Datos (EIPD, art. 35 RGPD), si tras aplicar medidas mitigadoras el responsable concluye que el tratamiento seguiría entrañando un alto riesgo residual, ¿qué debe hacer antes de iniciar el tratamiento?',
    options: [
      'Iniciar el tratamiento igualmente informando solo al jefe de proyecto.',
      'Solicitar autorización al Parlamento Europeo.',
    'Eliminar el registro de actividad (logs) para reducir el volumen de datos.',
      'Realizar una consulta previa a la autoridad de control competente (art. 36 RGPD).',
      ],
    correctIndex: 3,
    explanation:
      'El art. 36 del RGPD obliga al responsable a consultar previamente a la autoridad de control (AEPD o CTPD en Andalucía) cuando una EIPD muestre que el tratamiento entrañaría un alto riesgo si no se toman medidas para mitigarlo.',
    reference: 'RGPD, arts. 35 y 36',
  },
  {
    id: 'ESP_Q_3607',
    category: 'especifico',
    topicId: 'E36',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Para realizar pruebas funcionales y de rendimiento en los entornos de Desarrollo (DEV) y Preproducción (PRE) de una aplicación de gestión de expedientes sanitarios o ayudas sociales, ¿qué práctica cumple con los arts. 5 y 25 del RGPD y con MADEJA?',
    options: [
      'Generar datos sintéticos realistas o aplicar anonimización irreversible previa fuera del entorno no productivo.',
      'Restaurar semanalmente una copia exacta de la base de datos de Producción sin alterar los NIF ni los nombres.',
      'Cifrar la conexión TLS hacia PRE permitiendo a todo el equipo externo consultar datos reales de ciudadanos.',
      'Guardar las contraseñas de producción en el archivo `application-dev.yml` de Git.',
    ],
    correctIndex: 0,
    explanation:
      'El principio de minimización y privacidad desde el diseño prohíbe exponer datos personales reales de producción en entornos no productivos de desarrollo/pruebas donde los controles y audiencias son más amplios.',
    reference: 'RGPD arts. 5 y 25 / Guía AEPD Privacidad desde el Diseño / MADEJA',
  },

  // ==================== E37 · Lenguajes y entornos de desarrollo (7 preguntas) ====================
  {
    id: 'ESP_Q_3701',
    category: 'especifico',
    topicId: 'E37',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'En la arquitectura de la Java Virtual Machine (JVM) desde Java 8 hasta Java 21, ¿qué área de memoria sustituyó a `PermGen` para almacenar metadatos de clases y dónde se ubica?',
    options: [
      'Young Generation (Eden), dentro del Heap Java.',
      'Metaspace, ubicado en la memoria nativa del sistema operativo fuera del Heap.',
      'Code Cache, compartido exclusivamente entre hilos daemon.',
      'Stack Frame, dentro de la pila de cada hilo.',
    ],
    correctIndex: 1,
    explanation:
      'Desde Java 8 se eliminó el área fija `PermGen` del Heap, reemplazándose por `Metaspace` alojado en memoria nativa del SO (acotable mediante `-XX:MaxMetaspaceSize`).',
    reference: 'JVM Specification / Oracle HotSpot Memory Management',
  },
  {
    id: 'ESP_Q_3702',
    category: 'especifico',
    topicId: 'E37',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'Respecto a los Virtual Threads introducidos como estándar definitivo en Java 21 (Project Loom, JEP 444), ¿en qué escenario aportan una mejora masiva de escalabilidad frente a los hilos tradicionales de plataforma?',
    options: [
      'En cálculos matemáticos intensivos CPU-bound (multiplicación de matrices en memoria) ejecutados en un solo núcleo.',
      'Eliminan la necesidad de cualquier recolector de basura en la JVM.',
      'En cargas altamente concurrentes orientadas a E/S bloqueante (llamadas HTTP, consultas JDBC a bases de datos), al desmontarse automáticamente del hilo portador del SO mientras esperan.',
      'Permiten ejecutar código C# nativo sin compilación.',
    ],
    correctIndex: 2,
    explanation:
      'Los Virtual Threads implementan concurrencia M:N ligera en la JVM. Al bloquearse en E/S, la JVM los desmonta del carrier thread permitiendo que miles o millones de peticiones I/O-bound escalen con código imperativo sencillo sin agotar hilos del SO. No aceleran tareas puramente CPU-bound.',
    reference: 'Java 21 LTS — JEP 444 Virtual Threads',
  },
  {
    id: 'ESP_Q_3703',
    category: 'especifico',
    topicId: 'E37',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué recolector de basura de HotSpot JVM (mejorado con soporte generacional en Java 21, JEP 439) está diseñado específicamente para heaps muy grandes (de gigabytes a terabytes) manteniendo pausas Stop-The-World inferiores al milisegundo?',
    options: [
      'Serial GC.',
      'Parallel GC.',
      'CMS (Concurrent Mark Sweep).',
    'ZGC (Z Garbage Collector).',
      ],
    correctIndex: 3,
    explanation:
      'ZGC (introducido en Java 11/15 y evolucionado a Generational ZGC en Java 21) realiza prácticamente todo su trabajo concurrentemente mediante punteros coloreados y barreras de carga, manteniendo pausas sub-milisegundo independientes del tamaño del heap.',
    reference: 'Java 21 — JEP 439 Generational ZGC',
  },
  {
    id: 'ESP_Q_3704',
    category: 'especifico',
    topicId: 'E37',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En el entorno estándar de ejecución Python (CPython), ¿qué efecto tiene el Global Interpreter Lock (GIL) sobre una aplicación multihilo (`threading`) que realiza cómputo intensivo en CPU?',
    options: [
      'Serializa la ejecución de bytecode Python permitiendo que solo un hilo ejecute instrucciones Python a la vez dentro del mismo proceso, impidiendo paralelismo CPU real con hilos estándar.',
      'Permite aprovechar automáticamente todos los núcleos físicos en paralelo sin restricciones.',
      'Cifra automáticamente todas las variables globales en memoria.',
      'Desactiva la gestión automática de memoria por conteo de referencias.',
    ],
    correctIndex: 0,
    explanation:
      'El GIL en CPython protege las estructuras internas y conteo de referencias permitiendo solo un hilo ejecutando bytecode por proceso a la vez; para cargas CPU-bound en paralelo se usa `multiprocessing` o extensiones C/Rust que liberan el GIL (NumPy, PyTorch).',
    reference: 'CPython Internals — Global Interpreter Lock (GIL)',
  },
  {
    id: 'ESP_Q_3705',
    category: 'especifico',
    topicId: 'E37',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En Node.js, ¿qué consecuencia directa tiene ejecutar un algoritmo síncrono pesado en CPU dentro de un controlador HTTP?',
    options: [
      'El Event Loop crea automáticamente un nuevo proceso independiente por cada usuario.',
      'Bloquea el único hilo principal del Event Loop impidiendo que el servidor atienda nuevas peticiones de otros usuarios hasta terminar dicho cálculo.',
      'Convierte la aplicación en código Java bytecode.',
      'Aumenta automáticamente la velocidad de respuesta del resto de peticiones.',
    ],
    correctIndex: 1,
    explanation:
      'Node.js procesa eventos de E/S asíncronos mediante un Event Loop monohilo (apoyado en libuv para E/S). Cualquier tarea síncrona intensiva en CPU bloquea el bucle de eventos completo salvo que se delegue a Worker Threads o microservicios externos.',
    reference: 'Node.js Architecture — Event Loop',
  },
  {
    id: 'ESP_Q_3706',
    category: 'especifico',
    topicId: 'E37',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué característica técnica diferencia al lenguaje Go (Golang) en el ecosistema Cloud Native (Docker, Kubernetes, Terraform) frente a lenguajes basados en máquina virtual como Java o C#?',
    options: [
      'Es un lenguaje puramente interpretado sin chequeo de tipos.',
      'Solo puede ejecutarse sobre servidores Windows IIS.',
      'Compila directamente a un único binario nativo estático (sin máquina virtual externa) con concurrencia ligera integrada mediante goroutines y canales (CSP).',
      'Carece de recolector de basura y exige `malloc`/`free` manual.',
    ],
    correctIndex: 2,
    explanation:
      'Go compila a binarios nativos estáticos de arranque instantáneo, incluye recolector de basura de baja latencia e implementa concurrencia M:N nativa mediante goroutines y canales basados en CSP.',
    reference: 'Go Language Specification',
  },
  {
    id: 'ESP_Q_3707',
    category: 'especifico',
    topicId: 'E37',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En el ecosistema de construcción de proyectos Java, ¿qué diferencia principal distingue a Gradle frente a Apache Maven?',
    options: [
      'Maven utiliza scripts imperativos en Kotlin y Gradle únicamente archivos XML.',
      'Maven es exclusivo de aplicaciones móviles Android y Gradle de Jakarta EE.',
    'Gradle no gestiona dependencias transitivas desde repositorios Maven Central.',
      'Maven sigue un ciclo de vida rígido declarado en XML (`pom.xml`), mientras Gradle emplea un grafo acíclico dirigido (DAG) de tareas configurable en Groovy/Kotlin con caché de builds y compilación incremental avanzada.',
      ],
    correctIndex: 3,
    explanation:
      'Maven usa XML declarativo (`pom.xml`) basado en convención sobre configuración y fases lineales; Gradle usa DSL en Groovy o Kotlin DSL, modelando dependencias entre tareas en un DAG con caché de entradas/salidas muy eficiente.',
    reference: 'Maven & Gradle Build Systems',
  },

  // ==================== E38 · Pruebas y garantía de calidad del software (7 preguntas) ====================
  {
    id: 'ESP_Q_3801',
    category: 'especifico',
    topicId: 'E38',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'Para un grafo de flujo de control conexo de un único módulo (P = 1) con 14 aristas (E = 14) y 10 nodos (N = 10), ¿cuál es su complejidad ciclomática de McCabe V(G) y qué indica este resultado?',
    options: [
      'V(G) = 6; indica el límite superior de casos de prueba necesarios para cubrir todos los caminos linealmente independientes.',
      'V(G) = 4; indica baja complejidad y 4 caminos linealmente independientes.',
      'V(G) = 24; indica complejidad crítica inaceptable.',
      'V(G) = 10; indica el número de variables locales del método.',
    ],
    correctIndex: 0,
    explanation:
      'La fórmula de McCabe es V(G) = E - N + 2P = 14 - 10 + 2(1) = 6. Este número representa la base de caminos linealmente independientes (y el umbral aconsejado máximo suele situarse en 10).',
    reference: 'Thomas McCabe (1976) / ISO/IEC/IEEE 29119-4',
  },
  {
    id: 'ESP_Q_3802',
    category: 'especifico',
    topicId: 'E38',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'En pruebas estructurales de caja blanca, ¿qué afirmación expresa correctamente la relación de subsunción entre los criterios de cobertura?',
    options: [
      'El 100 % de cobertura de sentencias garantiza siempre el 100 % de cobertura de ramas (decisiones).',
      'El 100 % de cobertura de ramas (decisiones) garantiza el 100 % de cobertura de sentencias, pero no garantiza el 100 % de MC/DC ni de caminos.',
      'El 100 % de cobertura de sentencias equivale exactamente a cobertura MC/DC.',
      'La cobertura de caminos es más débil que la cobertura de sentencias.',
    ],
    correctIndex: 1,
    explanation:
      'Si cada decisión toma tanto valor Verdadero como Falso (100 % ramas), toda sentencia alcanzable queda ejecutada (100 % sentencias). Sin embargo, una sentencia `if (cond)` sin rama `else` puede lograr 100 % de sentencias entrando solo por True sin cubrir la rama False.',
    reference: 'ISTQB / ISO/IEC/IEEE 29119-4',
  },
  {
    id: 'ESP_Q_3803',
    category: 'especifico',
    topicId: 'E38',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'En el modelo de madurez de procesos CMMI (niveles 1 a 5), ¿qué diferencia al Nivel 3 (Definido) del Nivel 4 (Gestionado Cuantitativamente)?',
    options: [
      'En el Nivel 4 se eliminan todas las métricas y se trabaja de forma reactiva.',
      'El Nivel 3 es específico para pruebas (TMMi) y el Nivel 4 solo aplica a Scrum.',
      'En el Nivel 3 los procesos están estandarizados a nivel de toda la organización; en el Nivel 4 se establecen objetivos cuantitativos de calidad y rendimiento gestionados mediante técnicas estadísticas.',
      'En el Nivel 3 los procesos solo existen a nivel individual de cada proyecto sin estándar corporativo.',
    ],
    correctIndex: 2,
    explanation:
      'En CMMI: Nivel 1 Inicial (ad-hoc); Nivel 2 Gestionado (gestionado por proyecto); Nivel 3 Definido (procesos estandarizados organizativos); Nivel 4 Gestionado Cuantitativamente (control estadístico de procesos y subprocesos); Nivel 5 En Optimización (mejora continua).',
    reference: 'CMMI Institute — Capability Maturity Model Integration',
  },
  {
    id: 'ESP_Q_3804',
    category: 'especifico',
    topicId: 'E38',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Un campo de entrada admite edades enteras válidas entre 18 y 65 años inclusive. Aplicando la técnica de Análisis de Valores Límite (BVA) de 2 valores por frontera, ¿qué conjunto de valores cubre exactamente las fronteras inferior y superior?',
    options: [
      '18, 40 y 65.',
      '16, 20, 60 y 70.',
    '0, 18, 19, 64, 65 y 100.',
      '17, 18, 65 y 66.',
      ],
    correctIndex: 3,
    explanation:
      'En BVA clásico de dos valores para un rango entero cerrado [18, 65], las fronteras válidas e inmediatamente adyacentes inválidas son 17, 18 (límite inferior) y 65, 66 (límite superior).',
    reference: 'ISO/IEC/IEEE 29119-4 — Boundary Value Analysis',
  },
  {
    id: 'ESP_Q_3805',
    category: 'especifico',
    topicId: 'E38',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En pruebas unitarias con dobles de prueba, ¿qué distingue a un Mock de un Stub?',
    options: [
      'El Stub devuelve respuestas enlatadas/preprogramadas para aislar al componente bajo prueba; el Mock además registra y verifica expectativas de interacción (p. ej. número de llamadas o argumentos recibidos).',
      'El Stub siempre accede a la base de datos real en producción y el Mock no.',
      'El Mock solo se utiliza en pruebas de rendimiento con JMeter.',
      'No hay diferencia alguna en la taxonomía de Meszaros/Fowler.',
    ],
    correctIndex: 0,
    explanation:
      'Según Martin Fowler ("Mocks Aren’t Stubs"), los Stubs soportan verificación basada en estado devolviendo valores fijos; los Mocks permiten verificación basada en comportamiento comprobando cómo el objeto bajo prueba interactuó con sus colaboradores.',
    reference: 'Martin Fowler / Gerard Meszaros — xUnit Test Patterns',
  },
  {
    id: 'ESP_Q_3806',
    category: 'especifico',
    topicId: 'E38',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué tipo de prueba de rendimiento mantiene una carga constante realista durante un periodo prolongado (horas o días) con el fin específico de detectar fugas de memoria (memory leaks), agotamiento de pools de conexiones o crecimiento descontrolado de disco?',
    options: [
      'Smoke Testing (prueba de humo).',
      'Soak Testing / Endurance Testing (prueba de resistencia).',
      'Spike Testing (prueba de picos súbitos).',
      'Pruebas de caja negra por tabla de decisión.',
    ],
    correctIndex: 1,
    explanation:
      'Las pruebas de resistencia o Soak Testing evalúan el comportamiento sostenido en el tiempo para aflorar degradaciones acumulativas invisibles en ejecuciones cortas de carga o estrés.',
    reference: 'ISTQB / ISO/IEC/IEEE 29119',
  },
  {
    id: 'ESP_Q_3807',
    category: 'especifico',
    topicId: 'E38',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En la familia de normas ISO/IEC 25000 (SQuaRE), ¿qué norma específica define el modelo de Calidad del Producto Software y el modelo de Calidad en Uso (sustituyendo a ISO/IEC 9126)?',
    options: [
      'ISO/IEC 25040.',
      'ISO/IEC 25012.',
      'ISO/IEC 25010.',
      'ISO/IEC 25024.',
    ],
    correctIndex: 2,
    explanation:
      'Dentro de SQuaRE (2500n-2504n): ISO/IEC 25010 define los modelos de Calidad del Producto Software y Calidad en Uso, mientras que ISO/IEC 25012 define el modelo de Calidad de Datos.',
    reference: 'ISO/IEC 25010 (SQuaRE)',
  },

  // ==================== E39 · DevOps, DevSecOps, GitOps, SRE (7 preguntas) ====================
  {
    id: 'ESP_Q_3901',
    category: 'especifico',
    topicId: 'E39',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'Según las cuatro métricas DORA (DevOps Research and Assessment) que miden el desempeño de entrega de software, ¿cuáles pertenecen al eje de "Velocidad/Throughput" y cuáles al de "Estabilidad"?',
    options: [
      'Velocidad: CPU Usage y Throughput; Estabilidad: SLA y RPO.',
    'Velocidad: Story Points y Líneas de Código; Estabilidad: Cobertura de tests y Complejidad ciclomática.',
      'Velocidad: MTTR y Change Failure Rate; Estabilidad: Deployment Frequency y Lead Time.',
      'Velocidad: Deployment Frequency y Lead Time for Changes; Estabilidad: Change Failure Rate y Time to Restore Service (MTTR).',
      ],
    correctIndex: 3,
    explanation:
      'Las 4 métricas DORA equilibran velocidad (Deployment Frequency y Lead Time for Changes) con estabilidad (Change Failure Rate y Failed Deployment Recovery Time / MTTR).',
    reference: 'DORA — Accelerate State of DevOps',
  },
  {
    id: 'ESP_Q_3902',
    category: 'especifico',
    topicId: 'E39',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'En el enfoque SRE (Site Reliability Engineering) de Google, si un servicio tiene un SLA contractual del 99,9 % de disponibilidad mensual y un SLO interno del 99,95 %, ¿cuál es su Error Budget (presupuesto de error) operativo para ese mes?',
    options: [
      '0,05 % (100 % - SLO).',
      '0,1 %.',
      '0,95 %.',
      '0,00 %, porque nunca se admiten errores en SRE.',
    ],
    correctIndex: 0,
    explanation:
      'El Error Budget es igual a 100 % - SLO (en este caso, 100 % - 99,95 % = 0,05 %), actuando como colchón técnico antes de violar el SLA externo (0,1 %) y sirviendo para gobernar si se priorizan nuevas funcionalidades o estabilidad.',
    reference: 'Google SRE Book — Embracing Risk & Error Budgets',
  },
  {
    id: 'ESP_Q_3903',
    category: 'especifico',
    topicId: 'E39',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué rasgo arquitectónico fundamental distingue a GitOps (con herramientas como ArgoCD o Flux sobre Kubernetes) frente a un pipeline CI/CD tradicional basado en scripts `kubectl apply` desde Jenkins/GitLab CI?',
    options: [
      'GitOps no usa repositorios Git ni archivos YAML declarativos.',
      'GitOps utiliza un modelo PULL mediante un agente reconciliador dentro del clúster que observa Git como única fuente de verdad y corrige automáticamente la deriva de estado (drift), sin exponer credenciales de admin del clúster al pipeline CI.',
      'GitOps impide realizar rollbacks a commits anteriores.',
      'GitOps sustituye la necesidad de construir imágenes de contenedores.',
    ],
    correctIndex: 1,
    explanation:
      'En CI/CD tradicional (modelo push), el servidor CI tiene credenciales privilegiadas para desplegar hacia producción y no detecta cambios manuales posteriores. En GitOps (modelo pull), el controlador dentro del clúster compara continuamente el estado real con el deseado en Git y reconcilia cualquier drift.',
    reference: 'OpenGitOps Principles / CNCF ArgoCD',
  },
  {
    id: 'ESP_Q_3904',
    category: 'especifico',
    topicId: 'E39',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué estrategia de despliegue sin tiempo de inactividad desacopla el despliegue técnico de binarios en producción ("deploy") de la activación progresiva de la nueva funcionalidad para los usuarios ("release")?',
    options: [
      'Despliegue Recreate.',
      'Rolling Update síncrono de base de datos.',
      'Feature Flags (Interruptores de funcionalidad / Dark Launches).',
      'Ventana de mantenimiento nocturna.',
    ],
    correctIndex: 2,
    explanation:
      'Mediante Feature Flags (Feature Toggles), el nuevo código se despliega apagado en producción y se activa dinámicamente en tiempo de ejecución por usuario, rol o porcentaje sin redesplegar contenedores.',
    reference: 'Martin Fowler — Feature Toggles / CI-CD',
  },
  {
    id: 'ESP_Q_3905',
    category: 'especifico',
    topicId: 'E39',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En Infraestructura como Código (IaC), ¿qué diferencia práctica separa principalmente a Terraform (u OpenTofu) de Ansible?',
    options: [
      'Ninguno de los dos soporta ejecución idempotente.',
    'Ansible solo funciona en AWS y Terraform solo en servidores físicos on-premise.',
      'Terraform requiere instalar un agente propietario en cada máquina destino y Ansible usa exclusivamente lenguaje Go.',
      'Terraform está diseñado principalmente para aprovisionamiento declarativo de infraestructura manteniendo un archivo de estado (`tfstate`), mientras Ansible destaca en gestión de configuración sin agentes (agentless vía SSH) sobre recursos ya creados.',
      ],
    correctIndex: 3,
    explanation:
      'Terraform gestiona el ciclo de vida declarativo de recursos cloud/virtualización mediante su grafo y `tfstate` (detección de drift); Ansible ejecuta playbooks YAML vía SSH/WinRM para configurar software, paquetes y archivos de forma idempotente sin agente.',
    reference: 'Infrastructure as Code — Terraform & Ansible',
  },
  {
    id: 'ESP_Q_3906',
    category: 'especifico',
    topicId: 'E39',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En observabilidad cloud-native, ¿cuál es el propósito del proyecto graduado CNCF OpenTelemetry (OTel)?',
    options: [
      'Proporcionar un conjunto unificado de APIs, SDKs, agentes Collector y protocolo estándar (OTLP) independiente de proveedor para instrumentar y exportar los tres pilares: métricas, logs y trazas distribuidas.',
      'Sustituir a Kubernetes como orquestador de contenedores.',
      'Sustituir los certificados TLS en Nginx.',
      'Servir únicamente como base de datos relacional para logs.',
    ],
    correctIndex: 0,
    explanation:
      'OpenTelemetry (fusión de OpenTracing y OpenCensus) estandariza la generación y recolección agnóstica de telemetría (trazas, métricas y logs) evitando el acoplamiento a agentes propietarios antes de enviarlos a backends como Prometheus, Jaeger, Tempo o Elasticsearch.',
    reference: 'CNCF OpenTelemetry Specification',
  },
  {
    id: 'ESP_Q_3907',
    category: 'especifico',
    topicId: 'E39',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En una estrategia de despliegue Blue/Green, si la versión Green incorpora un cambio en la base de datos relacional compartida (como renombrar una columna), ¿cómo debe realizarse la migración de esquema para no romper la versión Blue ni impedir un rollback instantáneo?',
    options: [
      'Ejecutando `ALTER TABLE RENAME COLUMN` justo antes de desplegar Green.',
      'Aplicando el patrón Expand-and-Contract (evolución compatible hacia atrás en fases: añadir columna nueva, escribir en ambas, migrar datos, conmutar tráfico y contraer la antigua tras estabilizar).',
      'Borrando la base de datos de Blue antes de probar Green.',
      'Desactivando las claves primarias durante el despliegue.',
    ],
    correctIndex: 1,
    explanation:
      'El patrón Expand-and-Contract (Parallel Change) garantiza compatibilidad simultánea de esquema para v1 y v2 mientras dura la ventana de convivencia o rollback posible en Blue/Green o Rolling Update.',
    reference: 'Evolutionary Database Design — Expand and Contract',
  },

  // ==================== E40 · Estimación de recursos y esfuerzo (7 preguntas) ====================
  {
    id: 'ESP_Q_4001',
    category: 'especifico',
    topicId: 'E40',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'En la técnica de Análisis de Puntos de Función IFPUG / Métrica v3, una aplicación de subvenciones consulta únicamente en modo lectura los datos del Padrón de Habitantes mantenidos por otra aplicación externa. ¿Cómo debe clasificarse ese fichero lógico desde la frontera de nuestra aplicación?',
    options: [
      'ILF (Fichero Lógico Interno).',
      'EI (Entrada Externa).',
      'EIF (Fichero de Interfaz Externo).',
      'EO (Salida Externa).',
    ],
    correctIndex: 2,
    explanation:
      'Un grupo lógico de datos mantenido dentro de la aplicación es un ILF; cuando es mantenido por otra aplicación fuera de la frontera y la aplicación evaluada solo lo referencia para lectura, se clasifica como EIF.',
    reference: 'IFPUG CPM / Métrica v3 — Análisis de Puntos de Función',
  },
  {
    id: 'ESP_Q_4002',
    category: 'especifico',
    topicId: 'E40',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'En el cálculo tradicional del Factor de Ajuste del Valor (VAF) de Puntos de Función IFPUG a partir de las 14 Características Generales del Sistema (GSC, valoradas de 0 a 5 cada una), ¿cuál es el rango mínimo y máximo posible del VAF?',
    options: [
      'De 0,50 a 1,50.',
      'De 0,00 a 2,00.',
    'De 0,80 a 1,20.',
      'De 0,65 a 1,35.',
      ],
    correctIndex: 3,
    explanation:
      'La fórmula es VAF = 0,65 + (0,01 × ΣGSC). Con 14 factores: mínimo Σ=0 => VAF=0,65; máximo Σ=70 => VAF=0,65 + 0,70 = 1,35 (±35 %).',
    reference: 'IFPUG / Métrica v3 — VAF',
  },
  {
    id: 'ESP_Q_4003',
    category: 'especifico',
    topicId: 'E40',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En el método de medición funcional COSMIC (ISO/IEC 19761), ¿cuáles son los cuatro tipos exactos de movimientos de datos en los que se descompone cada proceso funcional?',
    options: [
      'Entry (E), Exit (X), Read (R) y Write (W).',
      'ILF, EIF, EI y EO.',
      'Input, Process, Output y Storage.',
      'Create, Read, Update y Delete.',
    ],
    correctIndex: 0,
    explanation:
      'COSMIC mide el tamaño funcional (en CFP) contando los movimientos de datos de grupos de datos: Entry (desde usuario funcional al software), Exit (hacia usuario funcional), Read (desde almacenamiento persistente) y Write (hacia almacenamiento persistente).',
    reference: 'ISO/IEC 19761 (COSMIC)',
  },
  {
    id: 'ESP_Q_4004',
    category: 'especifico',
    topicId: 'E40',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En el modelo COCOMO II de Barry Boehm, ¿qué tres submodelos progresivos se corresponden con las distintas etapas tempranas o detalladas de disponibilidad de información del proyecto?',
    options: [
      'Básico, Intermedio y Detallado.',
      'Application Composition (Object Points), Early Design y Post-Architecture.',
      'Orgánico, Semiacoplado y Empotrado.',
      'Cascada, Espiral y Ágil.',
    ],
    correctIndex: 1,
    explanation:
      'COCOMO 81 tenía los niveles Básico/Intermedio/Detallado y los modos Orgánico/Semiacoplado/Empotrado. COCOMO II introdujo los tres modelos Application Composition (basado en Puntos Objeto para prototipado/UI), Early Design (7 multiplicadores de esfuerzo) y Post-Architecture (17 multiplicadores + 5 factores de escala).',
    reference: 'Barry Boehm — COCOMO II Model Definition',
  },
  {
    id: 'ESP_Q_4005',
    category: 'especifico',
    topicId: 'E40',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En IFPUG / Métrica v3, ¿qué criterio diferencia una Salida Externa (EO) de una Consulta Externa (EQ)?',
    options: [
      'EO envía datos en formato PDF y EQ únicamente en pantalla.',
      'EQ solo puede consultar un EIF y nunca un ILF.',
      'EO contiene al menos una lógica de procesamiento con cálculos matemáticos, creación de datos derivados o actualización de un ILF; EQ recupera y presenta datos sin cálculos complejos ni actualización de ILFs.',
      'EO no tiene DETs y EQ sí.',
    ],
    correctIndex: 2,
    explanation:
      'Tanto EO como EQ envían datos fuera de la frontera de la aplicación, pero EO realiza procesamiento adicional (fórmulas, totales derivados o mantenimiento de un ILF), mientras EQ realiza una recuperación y formateo directo sin derivar datos ni actualizar ILF.',
    reference: 'IFPUG CPM / Métrica v3',
  },
  {
    id: 'ESP_Q_4006',
    category: 'especifico',
    topicId: 'E40',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Si aplicamos estimación PERT de 3 puntos a una tarea cuya estimación optimista es O = 4 días, más probable M = 7 días y pesimista P = 16 días, ¿cuál es el esfuerzo esperado E y la desviación estándar σ?',
    options: [
      'E = 9 días; σ = 4 días.',
      'E = 8,5 días; σ = 2,5 días.',
    'E = 7 días; σ = 3 días.',
      'E = 8 días; σ = 2 días.',
      ],
    correctIndex: 3,
    explanation:
      'E = (O + 4M + P) / 6 = (4 + 28 + 16) / 6 = 48 / 6 = 8 días. La desviación estándar es σ = (P - O) / 6 = (16 - 4) / 6 = 2 días.',
    reference: 'Técnica PERT de 3 puntos',
  },
  {
    id: 'ESP_Q_4007',
    category: 'especifico',
    topicId: 'E40',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué objetivo principal persigue la técnica de consenso Wideband Delphi (y de forma análoga el Planning Poker en ágil) frente a una reunión abierta de estimación?',
    options: [
      'Evitar el sesgo de anclaje y la presión de autoridad ("efecto hippo") mediante estimaciones individuales anónimas/simultáneas antes de debatir las divergencias.',
      'Permitir que el jefe de proyecto imponga su cifra desde el inicio.',
      'Sustituir la necesidad de entender los requisitos funcionales.',
      'Convertir automáticamente Story Points en euros sin contrato.',
    ],
    correctIndex: 0,
    explanation:
      'Tanto Wideband Delphi como Planning Poker recogen estimaciones independientes y simultáneas antes de hacerlas públicas para impedir que la primera voz o la persona de mayor rango condicione al grupo (sesgo de anclaje).',
    reference: 'Wideband Delphi / Planning Poker',
  },

  // ==================== E41 · Mantenimiento de sistemas de información (7 preguntas) ====================
  {
    id: 'ESP_Q_4101',
    category: 'especifico',
    topicId: 'E41',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'En la metodología Métrica v3, ¿qué dos únicos tipos de mantenimiento contempla formalmente el proceso MSI (Mantenimiento de Sistemas de Información)?',
    options: [
      'Correctivo y Preventivo.',
      'Correctivo y Evolutivo.',
      'Adaptativo y Perfectivo.',
      'Preventivo y Predictivo.',
    ],
    correctIndex: 1,
    explanation:
      'Aunque ISO/IEC 14764 clasifica el mantenimiento en Correctivo, Adaptativo, Perfectivo y Preventivo, Métrica v3 simplifica el alcance de su proceso MSI a únicamente Mantenimiento Correctivo y Mantenimiento Evolutivo (derivando grandes adaptaciones o desarrollos a un nuevo proyecto EVS/ASI).',
    reference: 'Métrica v3 — Proceso MSI (MSI 1 - MSI 5)',
  },
  {
    id: 'ESP_Q_4102',
    category: 'especifico',
    topicId: 'E41',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'La adaptación obligatoria de un sistema corporativo de gestión de tasas para incorporar un nuevo tipo impositivo aprobado en la Ley de Presupuestos de Andalucía y actualizar su conector hacia una nueva versión de la pasarela de pagos corresponde, según ISO/IEC 14764, a un mantenimiento de tipo:',
    options: [
      'Correctivo.',
      'Preventivo.',
      'Adaptativo.',
      'Predictivo.',
    ],
    correctIndex: 2,
    explanation:
      'Según ISO/IEC 14764, el mantenimiento adaptativo modifica un producto software tras la entrega para mantenerlo utilizable en un entorno técnico, normativo o de negocio cambiante (leyes, SO, versiones de API externas).',
    reference: 'ISO/IEC/IEEE 14764',
  },
  {
    id: 'ESP_Q_4103',
    category: 'especifico',
    topicId: 'E41',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'De acuerdo con la especificación Semantic Versioning 2.0.0 (SemVer, formato `MAJOR.MINOR.PATCH`), si una aplicación pública pasa de la versión `2.4.1` a introducir un cambio en su API REST que rompe la compatibilidad hacia atrás con clientes existentes, ¿qué versión debe publicarse?',
    options: [
      '2.4.2.',
      '2.5.0.',
      '2.5.1.',
    '3.0.0.',
      ],
    correctIndex: 3,
    explanation:
      'En SemVer: MAJOR se incrementa ante cambios incompatibles de API (reseteando MINOR y PATCH a 0 -> 3.0.0); MINOR ante nuevas funcionalidades compatibles hacia atrás; PATCH ante correcciones compatibles hacia atrás.',
    reference: 'Semantic Versioning 2.0.0 (semver.org)',
  },
  {
    id: 'ESP_Q_4104',
    category: 'especifico',
    topicId: 'E41',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'En una estrategia de modernización gradual de un monolito legado (obselescencia técnica en producción), ¿en qué consiste el patrón Strangler Fig (Higuera Estranguladora)?',
    options: [
      'Colocar una capa de enrutamiento/proxy delante del sistema legado e ir migrando funcionalidades pieza a pieza hacia nuevos servicios modernos hasta poder desmantelar el monolito original.',
      'Apagar de golpe todo el sistema legado durante un fin de semana y sustituirlo en modalidad Big Bang.',
      'Recompilar el código COBOL directamente en JavaScript sin cambiar la arquitectura ni la base de datos.',
      'Migrar únicamente las máquinas virtuales sin tocar el código ni la arquitectura (Rehost).',
    ],
    correctIndex: 0,
    explanation:
      'El patrón Strangler Fig (Martin Fowler) minimiza el riesgo de las reescrituras Big Bang interceptando las peticiones y derivando progresivamente rutas/dominios hacia microservicios o módulos nuevos en coexistencia segura.',
    reference: 'Martin Fowler — StranglerFigApplication',
  },
  {
    id: 'ESP_Q_4105',
    category: 'especifico',
    topicId: 'E41',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Dentro del marco de migración de aplicaciones conocido como las "6Rs" (Rehost, Replatform, Repurchase, Refactor, Retire, Retain), ¿qué implica la opción "Replatform" ("Lift, Tinker and Shift")?',
    options: [
      'Mover la aplicación sin ningún cambio ni ajuste desde servidores propios a máquinas virtuales cloud.',
      'Realizar optimizaciones puntuales en la plataforma o despliegue (p. ej. pasar a base de datos gestionada RDS o contenerizar) sin reescribir la arquitectura central del código.',
      'Comprar un producto SaaS comercial sustitutivo.',
      'Apagar definitivamente el sistema por obsolescencia funcional.',
    ],
    correctIndex: 1,
    explanation:
      'Rehost es "Lift & Shift" puro sin cambios; Replatform aplica ajustes menores de plataforma para aprovechar servicios gestionados manteniendo la arquitectura núcleo; Refactor implica reingeniería hacia cloud-native; Repurchase sustituye por COTS/SaaS.',
    reference: 'Estrategias de migración cloud 6Rs',
  },
  {
    id: 'ESP_Q_4106',
    category: 'especifico',
    topicId: 'E41',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En comparación con GitFlow, ¿qué característica define al flujo de trabajo Trunk-Based Development orientado a Integración y Entrega Continua (CI/CD)?',
    options: [
      'Mantiene al menos cinco ramas permanentes de larga duración para desarrollo, pruebas y hotfixes.',
      'Prohíbe el uso de pruebas automatizadas antes del merge.',
      'Todos los desarrolladores integran frecuentemente cambios pequeños sobre una única rama principal (`main`/`trunk`), usando ramas de vida muy corta y feature flags para funcionalidades inacabadas.',
      'Requiere fusionar ramas únicamente una vez al trimestre.',
    ],
    correctIndex: 2,
    explanation:
      'Trunk-Based Development evita los merges dolorosos ("merge hell") de ramas largas de GitFlow integrando diariamente sobre `trunk`/`main` tras pasar el pipeline CI.',
    reference: 'DORA / Trunk-Based Development',
  },
  {
    id: 'ESP_Q_4107',
    category: 'especifico',
    topicId: 'E41',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En la gestión de cambios de ITIL 4, ¿qué tipo de cambio es aquel repetitivo, de bajo riesgo y preaprobado previamente por la organización que puede ejecutarse sin requerir evaluación individual del Comité de Cambios (CAB)?',
    options: [
      'Cambio de Emergencia.',
      'Cambio Normal.',
      'Cambio Estructural.',
    'Cambio Estándar.',
      ],
    correctIndex: 3,
    explanation:
      'ITIL distingue Cambios Estándar (preautorizados, procedimiento conocido y bajo riesgo), Cambios Normales (siguen flujo completo de evaluación/autorización) y Cambios de Emergencia (resolución urgente de incidentes críticos mediante autoridad acelerada/ECAB).',
    reference: 'ITIL 4 — Change Enablement',
  },

  // ==================== E42 · Interoperabilidad, ENI, NTIs, PGDE-JA y @rchivA (7 preguntas) ====================
  {
    id: 'ESP_Q_4201',
    category: 'especifico',
    topicId: 'E42',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'De acuerdo con la Norma Técnica de Interoperabilidad (NTI) de Digitalización de Documentos, ¿cuál es la resolución mínima exigida al digitalizar un documento en soporte papel para obtener una imagen electrónica fiel?',
    options: [
      '200 píxeles por pulgada (ppp).',
      '150 píxeles por pulgada (ppp).',
      '100 píxeles por pulgada (ppp).',
      '300 píxeles por pulgada (ppp).',
    ],
    correctIndex: 0,
    explanation:
      'La NTI de Digitalización de Documentos establece taxativamente una resolución mínima de 200 píxeles por pulgada (ppp), tanto en blanco y negro como en escala de grises o color.',
    reference: 'NTI de Digitalización de Documentos (ENI RD 4/2010)',
  },
  {
    id: 'ESP_Q_4202',
    category: 'especifico',
    topicId: 'E42',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'Conforme al Real Decreto 4/2010 (Esquema Nacional de Interoperabilidad - ENI) y al art. 70 de la Ley 39/2015, ¿qué elemento específico garantiza la integridad e inmutabilidad del conjunto ordenado de documentos que integran un expediente electrónico?',
    options: [
      'La concatenación obligatoria de todos los ficheros en un único PDF sin metadatos.',
      'El índice electrónico autenticado/firmado por la Administración, órgano o entidad actuante.',
      'La firma manuscrita escaneada en la carátula en papel.',
      'El almacenamiento en una carpeta compartida SMB sin control de versiones.',
    ],
    correctIndex: 1,
    explanation:
      'El foliado y la integridad del expediente electrónico se garantizan mediante el índice electrónico debidamente firmado (NTI de Expediente Electrónico y art. 70.2 Ley 39/2015), pudiendo un mismo documento formar parte de distintos expedientes.',
    reference: 'RD 4/2010 (ENI) y NTI de Expediente Electrónico / Ley 39/2015 art. 70',
  },
  {
    id: 'ESP_Q_4203',
    category: 'especifico',
    topicId: 'E42',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'En el ecosistema corporativo de la Junta de Andalucía, ¿qué plataforma materializa el mandato de Archivo Electrónico Único (art. 46 Ley 39/2015) conforme a la Política de Gestión de Documentos Electrónicos de la Junta de Andalucía (PGDE-JA)?',
    options: [
      '@ries.',
      'Notific@.',
      '@rchivA.',
      'GIRO.',
    ],
    correctIndex: 2,
    explanation:
      '@rchivA es el sistema corporativo de Archivo Electrónico Único de la Junta de Andalucía para custodia, preservación digital (ENI/OAIS) y gestión del ciclo vital documental. @ries es el registro electrónico, Notific@ las notificaciones y GIRO el sistema económico-financiero.',
    reference: 'Política de Gestión de Documentos Electrónicos de la Junta de Andalucía / @rchivA',
  },
  {
    id: 'ESP_Q_4204',
    category: 'especifico',
    topicId: 'E42',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Según el artículo 16 del Esquema Nacional de Interoperabilidad (RD 4/2010), ¿qué licencia de código abierto debe utilizarse preferentemente cuando una Administración Pública ponga a disposición de otras Administraciones o ciudadanos aplicaciones de su propiedad en el Centro de Transferencia de Tecnología (CTT)?',
    options: [
      'Licencia propietaria comercial sin acceso a código fuente.',
      'Está prohibido compartir código fuente entre Administraciones Públicas.',
    'Únicamente licencia BSD de 2 cláusulas.',
      'Licencia Pública de la Unión Europea (EUPL - European Union Public Licence) u otra que garantice los mismos derechos.',
      ],
    correctIndex: 3,
    explanation:
      'El art. 16.2 del RD 4/2010 dispone que las condiciones de licenciamiento de aplicaciones declaradas fuentes abiertas procurarán que el fin último sea la reutilización y aprovechamiento, aplicándose preferentemente la Licencia Pública de la Unión Europea (EUPL).',
    reference: 'RD 4/2010 (ENI), art. 16',
  },
  {
    id: 'ESP_Q_4205',
    category: 'especifico',
    topicId: 'E42',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué protocolo técnico estandarizado por la correspondiente NTI regula la intermediación de datos entre Administraciones Públicas (Plataforma de Intermediación de Datos / SCD-JA) para hacer efectivo el derecho ciudadano a no aportar documentos que ya obran en poder de la Administración?',
    options: [
      'SCSP (Sustitución de Certificados en Soporte Papel).',
      'SICRES 3.0.',
      'NTI-RISP.',
      'SNMP v3.',
    ],
    correctIndex: 0,
    explanation:
      'La NTI de Protocolos de Intermediación de Datos especifica el protocolo SCSP (Sustitución de Certificados en Soporte Papel), usado por la PID del Estado y nodos autonómicos como SCD-JA.',
    reference: 'NTI de Protocolos de Intermediación de Datos / Art. 28 Ley 39/2015',
  },
  {
    id: 'ESP_Q_4206',
    category: 'especifico',
    topicId: 'E42',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'De acuerdo con la NTI de Modelo de Datos para el intercambio de asientos entre las Entidades Registrales, ¿qué especificación técnica sustenta el intercambio electrónico de registros a través del Sistema de Interconexión de Registros (SIR)?',
    options: [
      'DCAT-AP-ES.',
      'SICRES 3.0 (y su evolución SICRES 4.0).',
      'IEEE 802.1X.',
      'WAI-ARIA 1.2.',
    ],
    correctIndex: 1,
    explanation:
      'SICRES 3.0 (y SICRES 4.0 en evolución) define el esquema de intercambio de asientos registrales, justificantes y documentos anexos entre oficinas de registro interconectadas mediante SIR.',
    reference: 'NTI Modelo de Datos para el intercambio de asientos registrales (SICRES)',
  },
  {
    id: 'ESP_Q_4207',
    category: 'especifico',
    topicId: 'E42',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Cuáles son los tres componentes básicos obligatorios de un Documento Electrónico administrativo conforme a la NTI de Documento Electrónico?',
    options: [
      'Portada PDF, código de barras y sello físico.',
      'Índice electrónico, tabla hash y clave privada del ciudadano.',
      'Contenido (datos o información), Firma(s) electrónica(s) (en su caso) y Metadatos mínimos obligatorios.',
      'Fichero XML, base de datos SQL y certificado OCSP.',
    ],
    correctIndex: 2,
    explanation:
      'La NTI de Documento Electrónico estructura el documento en: Contenido (formato admitido por el Catálogo de Estándares), Firma electrónica asociada y Metadatos mínimos obligatorios (identificador, órgano, fecha captura, origen, estado elaboración, tipo documental, etc.).',
    reference: 'NTI de Documento Electrónico (ENI RD 4/2010)',
  },

  // ==================== E43 · Automatización de procesos (7 preguntas) ====================
  {
    id: 'ESP_Q_4301',
    category: 'especifico',
    topicId: 'E43',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'Cuando un robot software RPA en el ámbito del Servicio Corporativo de la Agencia Digital de Andalucía (ADA) dicta automáticamente una resolución o acto de trámite con efectos jurídicos sin intervención humana directa, ¿qué exige el artículo 41 de la Ley 40/2015 sobre Actuación Administrativa Automatizada?',
    options: [
      'Que el robot utilice la tarjeta criptográfica personal de un funcionario jefe de servicio.',
      'No aplica ningún requisito legal porque el bot imita pulsaciones de teclado humanas.',
    'Que se publique el código fuente del bot en el BOE antes de cada ejecución.',
      'Que se haya determinado previamente el órgano competente para definición de especificaciones, programación, mantenimiento, supervisión, control de calidad e impugnación, utilizando Sello Electrónico de Administración Pública o CSV.',
      ],
    correctIndex: 3,
    explanation:
      'La actuación administrativa automatizada (art. 41 Ley 40/2015) exige definir previamente órganos competentes de gobierno/supervisión/impugnación y emplear sello electrónico de órgano o Código Seguro de Verificación (art. 42), nunca credenciales personales de empleados públicos.',
    reference: 'Ley 40/2015 (LRJSP), arts. 41 y 42',
  },
  {
    id: 'ESP_Q_4302',
    category: 'especifico',
    topicId: 'E43',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'En Minería de Procesos (Process Mining), ¿cuáles son los tres atributos mínimos indispensables que debe contener cada registro de un Event Log (por ejemplo en estándar IEEE XES) para poder aplicar algoritmos de descubrimiento de procesos?',
    options: [
      'Identificador de caso (Case ID), nombre de actividad (Activity) y marca temporal (Timestamp).',
      'IP origen, Usuario y Contraseña.',
      'Presupuesto, Responsable y Fecha límite.',
      'Código SQL, Tiempo de CPU y Memoria RAM.',
    ],
    correctIndex: 0,
    explanation:
      'Para reconstruir el flujo cronológico real de cada instancia de proceso, Process Mining requiere obligatoriamente Case ID (traza/expediente), Activity (evento ocurrido) y Timestamp (orden temporal).',
    reference: 'IEEE 1849 (XES) / Wil van der Aalst — Process Mining',
  },
  {
    id: 'ESP_Q_4303',
    category: 'especifico',
    topicId: 'E43',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué diferencia funcional separa a un robot RPA "atendido" (Attended) de uno "desatendido" (Unattended)?',
    options: [
      'El robot atendido solo funciona en Linux y el desatendido solo en Windows.',
      'El robot atendido se ejecuta en la estación de trabajo del usuario bajo su disparo como asistente en tiempo real; el desatendido se ejecuta autónomamente en servidores o máquinas virtuales bajo planificación y colas de un Orquestador central.',
      'El robot desatendido requiere que un humano pulse cada botón en pantalla.',
      'El robot atendido no puede interactuar con hojas de cálculo ni navegadores.',
    ],
    correctIndex: 1,
    explanation:
      'Los bots atendidos (front-office) colaboran con el tramitador en su propio puesto; los desatendidos (back-office) procesan grandes lotes de expedientes 24×7 desde granjas virtuales gobernadas por un Orquestador.',
    reference: 'Arquitectura RPA — Attended vs Unattended',
  },
  {
    id: 'ESP_Q_4304',
    category: 'especifico',
    topicId: 'E43',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué aporta el Procesamiento Inteligente de Documentos (IDP) respecto al OCR tradicional basado en plantillas fijas?',
    options: [
      'Únicamente escanea documentos a 72 ppp para ahorrar espacio.',
      'Sustituye la base de datos relacional del ERP.',
      'Combina OCR, Visión Artificial, NLP y modelos de IA (con umbrales de confianza y Human-in-the-Loop) para clasificar y extraer datos de documentos semiestructurados o no estructurados sin depender de coordenadas fijas.',
      'Convierte archivos JSON en imágenes escaneadas.',
    ],
    correctIndex: 2,
    explanation:
      'El OCR zonal clásico falla en cuanto cambia el diseño de una factura o certificado; IDP comprende semánticamente la estructura variable del documento y deriva a revisión humana únicamente las extracciones con baja confianza.',
    reference: 'Intelligent Document Processing (IDP) & Hiperautomatización',
  },
  {
    id: 'ESP_Q_4305',
    category: 'especifico',
    topicId: 'E43',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En Process Mining, ¿qué técnica compara un Event Log real extraído de los sistemas de producción frente a un modelo normativo BPMN teórico para detectar desviaciones, saltos de pasos obligatorios o incumplimientos de normativa?',
    options: [
      'Process Discovery.',
      'Load Balancing.',
    'Feature Engineering.',
      'Conformance Checking (Comprobación de Conformidad).',
      ],
    correctIndex: 3,
    explanation:
      'Las tres ramas de Process Mining son: Discovery (inferir el modelo desde el log sin modelo previo), Conformance Checking (cotejar log real vs modelo teórico para hallar desviaciones) y Enhancement (enriquecer/optimizar el modelo con tiempos y recursos).',
    reference: 'Process Mining — Discovery, Conformance, Enhancement',
  },
  {
    id: 'ESP_Q_4306',
    category: 'especifico',
    topicId: 'E43',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Respecto a la relación entre RPA y un BPMS (Business Process Management Suite), señale la afirmación técnicamente más acertada:',
    options: [
      'Son complementarios: el BPMS orquesta el proceso completo extremo a extremo (incluyendo bandejas de tareas humanas, reglas y estados largos), mientras RPA automatiza tareas repetitivas puntuales e integra sistemas heredados sin APIs.',
      'RPA sustituye completamente a los motores BPMS en la orquestación de expedientes administrativos largos.',
      'BPMS solo sirve para dibujar diagramas estáticos en PDF sin ejecución.',
      'RPA es obligatorio para conectar dos servicios REST modernos desarrollados en Spring Boot.',
    ],
    correctIndex: 0,
    explanation:
      'En hiperautomatización, el BPMS actúa como director de orquesta del flujo end-to-end y RPA como ejecutor ágil de sub-tareas sobre interfaces o sistemas legados (donde no existan APIs directas).',
    reference: 'BPM/BPMS vs RPA / Hiperautomatización',
  },
  {
    id: 'ESP_Q_4307',
    category: 'especifico',
    topicId: 'E43',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En el ámbito de la Junta de Andalucía, ¿qué iniciativa centraliza la infraestructura compartida, gobierno, centro de excelencia y despliegue de robots software para agilizar trámites masivos (como ayudas y subvenciones) en todas las Consejerías y Agencias?',
    options: [
      'El sistema @rchivA de preservación documental.',
      'El Servicio Corporativo de RPA de la Agencia Digital de Andalucía (ADA).',
      'La plataforma SIRhUS de gestión de nóminas.',
      'El portal NTI-RISP de datos abiertos.',
    ],
    correctIndex: 1,
    explanation:
      'La Agencia Digital de Andalucía (ADA) opera el Servicio Corporativo de Automatización Robótica de Procesos (RPA) como servicio horizontal compartido, evitando plataformas aisladas por consejería y cumpliendo el ENS.',
    reference: 'Servicio Corporativo RPA — Agencia Digital de Andalucía (ADA)',
  },

  // ==================== E44 · MADEJA y estándares corporativos JA (7 preguntas) ====================
  {
    id: 'ESP_Q_4401',
    category: 'especifico',
    topicId: 'E44',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'En el catálogo de servicios horizontales corporativos de la Junta de Andalucía de integración obligatoria según MADEJA y el Decreto 622/2019, ¿qué función cumple específicamente `Port@firmas` frente a `@firma` / `Cliente @firma`?',
    options: [
      'Port@firmas es el registro electrónico de entrada y salida de documentos.',
      'Port@firmas sustituye a Notific@ en el envío de notificaciones ciudadanas.',
      'Port@firmas gestiona los flujos internos de firma y visto bueno electrónico de autoridades y empleados públicos sobre documentos en tramitación; @firma valida certificados y realiza firma electrónica.',
      'Port@firmas es la base de datos presupuestaria de la Junta.',
    ],
    correctIndex: 2,
    explanation:
      'Port@firmas orquesta circuitos de firma/visto bueno (en paralelo o cascada) para empleados públicos y cargos de la Junta; @firma (y el Cliente @firma / Autofirma) provee la plataforma criptográfica de firma y validación de certificados.',
    reference: 'MADEJA / Catálogo de Servicios Horizontales Junta de Andalucía',
  },
  {
    id: 'ESP_Q_4402',
    category: 'especifico',
    topicId: 'E44',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué stack tecnológico principal recomienda MADEJA (Marco de Desarrollo de la Junta de Andalucía) para la construcción de nuevas aplicaciones web corporativas?',
    options: [
      'Front-end en JSP/Struts y Back-end en PHP 5.',
      'Front-end en Flash/Silverlight y Back-end en Perl.',
    'Aplicaciones de escritorio en Visual Basic 6 conectadas por FTP.',
      'Front-end en Angular (TypeScript) y Back-end en Java con Spring Boot (APIs REST/OpenAPI, JPA/Hibernate) y SGBD corporativo (PostgreSQL / Oracle).',
      ],
    correctIndex: 3,
    explanation:
      'El perfil tecnológico moderno de referencia en MADEJA apuesta por SPA en Angular + TypeScript y servicios/microservicios Java LTS con Spring Boot, OpenAPI y PostgreSQL como SGBD open source estratégico (junto a Oracle en sistemas corporativos).',
    reference: 'MADEJA — Pautas de Arquitectura y Stack Tecnológico (ADA)',
  },
  {
    id: 'ESP_Q_4403',
    category: 'especifico',
    topicId: 'E44',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'Si una aplicación sectorial de la Junta de Andalucía necesita consultar automáticamente los datos de estar al corriente de obligaciones tributarias o verificar la identidad del solicitante sin pedírselo en papel (art. 28 Ley 39/2015), ¿con qué servicio horizontal autonómico debe integrarse?',
    options: [
      'SCD-JA (Sistema de Comunicación / Verificación de Datos de la Junta de Andalucía, conectado a la Plataforma de Intermediación SCSP).',
      '@ries.',
      'SIRhUS.',
      'SonarQube.',
    ],
    correctIndex: 0,
    explanation:
      'SCD-JA es la plataforma corporativa de intermediación de datos de la Junta de Andalucía interconectada con la PID estatal (protocolo SCSP) para verificar datos en poder de AEAT, TGSS, DGP, INE, etc.',
    reference: 'Servicios Corporativos Junta de Andalucía / Decreto 622/2019',
  },
  {
    id: 'ESP_Q_4404',
    category: 'especifico',
    topicId: 'E44',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En el ciclo de integración continua y aseguramiento de la calidad bajo MADEJA, ¿qué herramienta corporativa actúa como puerta de calidad (Quality Gate) obligatoria para detectar bugs, vulnerabilidades, code smells y deuda técnica antes del paso a producción?',
    options: [
      'Adobe Acrobat.',
      'SonarQube corporativo.',
      'Microsoft Access.',
      'Wireshark.',
    ],
    correctIndex: 1,
    explanation:
      'MADEJA exige someter el código fuente a inspección continua en el servidor corporativo de SonarQube superando los umbrales de calidad definidos en su Quality Gate (junto a cobertura de pruebas y revisión de dependencias).',
    reference: 'MADEJA — Calidad y CI/CD',
  },
  {
    id: 'ESP_Q_4405',
    category: 'especifico',
    topicId: 'E44',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué norma aprobó los Estatutos de la Agencia Digital de Andalucía (ADA), entidad instrumental que asume la dirección estratégica TIC, el gobierno de MADEJA y la gestión de los servicios horizontales corporativos?',
    options: [
      'Ley 8/2011, de 28 de abril.',
      'Real Decreto 311/2022, de 3 de mayo.',
      'Decreto 128/2021, de 30 de marzo.',
      'Decreto 4/2010, de 8 de enero.',
    ],
    correctIndex: 2,
    explanation:
      'Los Estatutos de la Agencia Digital de Andalucía (ADA) se aprobaron mediante el Decreto 128/2021, de 30 de marzo (BOJA nº 62), consolidando las competencias TIC transversales de la Junta.',
    reference: 'Decreto 128/2021, Estatutos de la ADA',
  },
  {
    id: 'ESP_Q_4406',
    category: 'especifico',
    topicId: 'E44',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En la Junta de Andalucía, ¿cuáles son respectivamente los sistemas horizontales corporativos encargados de (1) el registro electrónico de entrada y salida, y (2) la práctica de notificaciones electrónicas fehacientes?',
    options: [
      '(1) @rchivA y (2) Port@firmas.',
      '(1) SCD-JA y (2) SIRhUS.',
    '(1) Trewa y (2) GIRO.',
      '(1) @ries y (2) Notific@.',
      ],
    correctIndex: 3,
    explanation:
      '@ries es el Registro de Entrada y Salida unificado de la Junta (conectado con SIR/SICRES); Notific@ es la plataforma corporativa de notificaciones y comunicaciones electrónicas (conectada a Carpeta Ciudadana y DEHú).',
    reference: 'Decreto 622/2019 / Servicios Horizontales JA',
  },
  {
    id: 'ESP_Q_4407',
    category: 'especifico',
    topicId: 'E44',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Según las pautas de MADEJA para la migración y modernización de aplicaciones legadas (por ejemplo, Java 8 con Struts/JSP o JSF hacia la arquitectura actual), ¿qué enfoque se promueve?',
    options: [
      'Evolucionar de forma incremental desacoplando lógica en APIs REST/OpenAPI con Spring Boot, modernizando la presentación a Angular, sustituyendo integraciones ad-hoc por servicios horizontales y empaquetando en contenedores para OpenShift/Kubernetes.',
      'Mantener indefinidamente el código legado con Java 8 sin soporte exponiendo puertos de administración a Internet.',
      'Reescribir todas las aplicaciones a la vez en un único fin de semana sin pruebas automáticas.',
      'Eliminar el control de versiones Git durante la migración.',
    ],
    correctIndex: 0,
    explanation:
      'MADEJA orienta la modernización hacia estrategias incrementales (Strangler Fig), contenerización OCI, Java LTS/Spring Boot, Angular, APIs OpenAPI y reutilización de los servicios horizontales corporativos.',
    reference: 'MADEJA — Guías de migración y modernización',
  },

  // ==================== E45 · CRM, ERP, GIRO/SIRhUS e informes dirección (7 preguntas) ====================
  {
    id: 'ESP_Q_4501',
    category: 'especifico',
    topicId: 'E45',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'En la arquitectura corporativa de la Junta de Andalucía, ¿qué ámbito funcional cubre el sistema transversal GIRO frente al sistema SIRhUS?',
    options: [
      'GIRO gestiona los recursos humanos y nóminas; SIRhUS gestiona la contabilidad y presupuestos.',
      'GIRO (Gestión Integral de Recursos Organizativos) gestiona el ámbito económico-financiero, presupuestario y contable; SIRhUS gestiona los recursos humanos, puestos (RPT) y nóminas.',
      'Ambos son herramientas exclusivas de inventario de hardware del CIAN.',
      'GIRO es el registro de entrada/salida y SIRhUS el archivo electrónico único.',
    ],
    correctIndex: 1,
    explanation:
      'GIRO es el ERP económico-financiero y presupuestario corporativo de la Junta (sustituyó a Júpiter en contabilidad/presupuesto); SIRhUS es el sistema corporativo de gestión de personal, RPT y nóminas.',
    reference: 'Sistemas Corporativos Junta de Andalucía (GIRO / SIRhUS)',
  },
  {
    id: 'ESP_Q_4502',
    category: 'especifico',
    topicId: 'E45',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'En el diseño de modelos dimensionales para Business Intelligence (Ralph Kimball), ¿qué diferencia arquitectónica existe entre un esquema en Estrella (Star Schema) y un esquema en Copo de Nieve (Snowflake Schema)?',
    options: [
      'El esquema en Estrella carece de tabla de hechos.',
      'El esquema en Copo de Nieve solo funciona en bases de datos NoSQL.',
      'En el esquema en Estrella las tablas de dimensiones están desnormalizadas (un nivel por dimensión, menos JOINs y mayor velocidad de consulta), mientras en Copo de Nieve las dimensiones se normalizan en jerarquías de subtablas.',
      'El esquema en Estrella está normalizado estrictamente en Forma Normal de Boyce-Codd (BCNF).',
    ],
    correctIndex: 2,
    explanation:
      'Ambos tienen una tabla de hechos central rodeada de dimensiones. La Estrella mantiene dimensiones desnormalizadas para optimizar lecturas OLAP con pocos JOINs; el Copo de Nieve normaliza atributos jerárquicos ahorrando espacio pero aumentando los JOINs.',
    reference: 'Ralph Kimball — The Data Warehouse Toolkit',
  },
  {
    id: 'ESP_Q_4503',
    category: 'especifico',
    topicId: 'E45',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Sobre un cubo multidimensional OLAP con las dimensiones (Tiempo, Consejería, Provincia), ¿qué operación analítica realiza un "Slice" frente a un "Dice"?',
    options: [
      'Slice borra la tabla de hechos y Dice la restaura.',
      'Son exactamente sinónimos en arquitectura MOLAP.',
    'Slice baja al máximo nivel de detalle y Dice rota los ejes.',
      'Slice fija un único valor en una dimensión generando una "rebanada" de menor dimensionalidad (ej. Año = 2025); Dice aplica filtros sobre dos o más dimensiones extrayendo un subcubo.',
      ],
    correctIndex: 3,
    explanation:
      'Operaciones OLAP: Slice corta fijando un valor en una dimensión; Dice selecciona un subcubo filtrando múltiples dimensiones; Roll-up agrega subiendo jerarquía; Drill-down desagrega bajando al detalle; Pivot rota la vista.',
    reference: 'Sistemas OLAP — Operaciones multidimensionales',
  },
  {
    id: 'ESP_Q_4504',
    category: 'especifico',
    topicId: 'E45',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué característica distingue a un sistema MOLAP frente a ROLAP y HOLAP?',
    options: [
      'MOLAP almacena los datos y agregaciones precalculadas en estructuras multidimensionales optimizadas (cubos), logrando tiempos de respuesta muy rápidos pero con riesgo de explosión combinatoria ante alta cardinalidad.',
      'MOLAP consulta exclusivamente tablas OLTP normalizadas en 3FN en tiempo real sin preagregación.',
      'MOLAP no soporta operaciones Drill-down.',
      'MOLAP exige necesariamente licencia SAP HANA.',
    ],
    correctIndex: 0,
    explanation:
      'ROLAP usa SGBD relacional (escala mejor en volumen pero con mayor latencia); MOLAP usa matrices/cubos multidimensionales precalculados (máxima velocidad de consulta); HOLAP combina agregados en MOLAP y detalle granular en ROLAP.',
    reference: 'Arquitecturas BI — ROLAP, MOLAP, HOLAP',
  },
  {
    id: 'ESP_Q_4505',
    category: 'especifico',
    topicId: 'E45',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Dentro de las tipologías funcionales de sistemas CRM, ¿qué modalidad se enfoca en la automatización del front-office (gestión de casos, atención multicanal, citas y solicitudes de ciudadanos/clientes)?',
    options: [
      'CRM Analítico.',
      'CRM Operacional.',
      'CRM Transaccional ERP.',
      'CRM Presupuestario.',
    ],
    correctIndex: 1,
    explanation:
      'CRM Operacional automatiza procesos de contacto directo (atención, incidencias, campañas); CRM Analítico explota datos históricos para segmentación y predicción; CRM Colaborativo integra los distintos canales de comunicación.',
    reference: 'Sistemas CRM — Taxonomía funcional',
  },
  {
    id: 'ESP_Q_4506',
    category: 'especifico',
    topicId: 'E45',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Cuáles son las cuatro perspectivas clásicas definidas por Kaplan y Norton para estructurar un Cuadro de Mando Integral (Balanced Scorecard) orientado a la dirección?',
    options: [
      'Red, Sistemas, Aplicaciones y Seguridad.',
      'Entrada, Proceso, Salida y Retroalimentación.',
      'Financiera, Cliente (Ciudadano), Procesos Internos y Aprendizaje y Crecimiento.',
      'Planificar, Hacer, Verificar y Actuar.',
    ],
    correctIndex: 2,
    explanation:
      'El Balanced Scorecard equilibra indicadores financieros/presupuestarios con las perspectivas de Cliente/Ciudadano, Procesos Internos y Aprendizaje y Crecimiento (capital humano, sistemas y cultura).',
    reference: 'Kaplan & Norton — Balanced Scorecard',
  },
  {
    id: 'ESP_Q_4507',
    category: 'especifico',
    topicId: 'E45',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Por qué no debe ejecutarse reporting analítico masivo con consultas agregadas complejas directamente sobre la base de datos OLTP de producción de un ERP?',
    options: [
      'Porque los sistemas OLTP carecen de lenguaje SQL.',
      'Porque la ley prohíbe leer datos de un ERP mediante procesos ETL.',
    'Porque un ERP no guarda fechas ni importes.',
      'Porque las cargas OLAP realizan escaneos masivos e intensivos en E/S y bloqueos que degradarían la latencia de las transacciones operativas concurrentes, además de que el esquema 3FN del OLTP no está optimizado para agregaciones multidimensionales.',
      ],
    correctIndex: 3,
    explanation:
      'OLTP prioriza consistencia y transacciones cortas concurrentes (escrituras/lecturas puntuales sobre esquema normalizado); OLAP prioriza agregaciones sobre grandes series históricas en esquemas desnormalizados (estrella) alimentados mediante ETL/ELT.',
    reference: 'OLTP vs OLAP Architecture',
  },

  // ==================== E46 · E-learning y formación digital (7 preguntas) ====================
  {
    id: 'ESP_Q_4601',
    category: 'especifico',
    topicId: 'E46',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'En el ámbito de los estándares de e-learning, ¿qué ventaja fundamental introduce xAPI (Experience API / Tin Can API) frente a SCORM 1.2 / 2004?',
    options: [
      'Registra experiencias de aprendizaje formales e informales (móvil, simuladores, presencial, offline) mediante sentencias JSON ("Actor - Verbo - Objeto") enviadas vía REST a un LRS (Learning Record Store), sin depender de una sesión continua en el LMS.',
      'Obliga a que todo contenido se ejecute únicamente dentro de un navegador web con Flash.',
      'Elimina la posibilidad de evaluar cuestionarios.',
      'Solo sirve para empaquetar vídeos MP4 sin metadatos.',
    ],
    correctIndex: 0,
    explanation:
      'SCORM depende del navegador y la API JavaScript del LMS en sesión activa; xAPI desacopla la telemetría educativa enviando declaraciones REST/JSON (Actor-Verb-Object) a un LRS desde cualquier dispositivo o entorno.',
    reference: 'ADL xAPI (IEEE 9274.1.1) vs SCORM',
  },
  {
    id: 'ESP_Q_4602',
    category: 'especifico',
    topicId: 'E46',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué estándar del consorcio 1EdTech (antes IMS Global) permite integrar de forma segura herramientas externas (laboratorios virtuales, videoconferencias, herramientas de evaluación o repositorios) dentro de un LMS como Moodle o Canvas mediante autenticación delegada (OAuth 2.0 / OIDC en su versión 1.3)?',
    options: [
      'SCORM 1.2.',
      'LTI (Learning Tools Interoperability).',
      'AICC HACP.',
      'QTI (Question and Test Interoperability) exclusivamente.',
    ],
    correctIndex: 1,
    explanation:
      'LTI (especialmente LTI 1.3 / LTI Advantage) estandariza el lanzamiento seguro y el intercambio de calificaciones/roles entre un LMS (Platform) y herramientas externas (Tools) usando OIDC y JWT.',
    reference: '1EdTech LTI 1.3 Specification',
  },
  {
    id: 'ESP_Q_4603',
    category: 'especifico',
    topicId: 'E46',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué especificación surgió impulsada por AICC y ADL como evolución directa para unificar el empaquetado/lanzamiento de cursos en LMS tradicionales con el modelo de seguimiento basado en LRS de xAPI?',
    options: [
      'SCSP.',
      'SOAP 1.1.',
      'cmi5.',
      'MPEG-DASH.',
    ],
    correctIndex: 2,
    explanation:
      'cmi5 define las reglas estrictas de lanzamiento, sesión, autorización y criterios de finalización/éxito que faltaban en xAPI puro, actuando como puente estándar entre LMS y LRS.',
    reference: 'ADL / AICC cmi5 Specification',
  },
  {
    id: 'ESP_Q_4604',
    category: 'especifico',
    topicId: 'E46',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En un paquete de contenido SCORM estándar, ¿qué archivo XML obligatorio situado en la raíz del paquete ZIP describe los metadatos, la estructura jerárquica de organización (árbol de temas/SCOs) y los recursos del curso?',
    options: [
      '`pom.xml`.',
      '`web.xml`.',
    '`scorm-config.json`.',
      '`imsmanifest.xml`.',
      ],
    correctIndex: 3,
    explanation:
      'Todo paquete SCORM (basado en IMS Content Packaging) contiene en la raíz el fichero `imsmanifest.xml` que declara el manifiesto de metadatos, organizaciones y recursos.',
    reference: 'ADL SCORM 1.2 / 2004 Content Aggregation Model',
  },
  {
    id: 'ESP_Q_4605',
    category: 'especifico',
    topicId: 'E46',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué estándar 1EdTech (IMS) está diseñado específicamente para representar e intercambiar bancos de preguntas, ítems de evaluación y exámenes entre plataformas de e-learning sin pérdida de estructura ni reglas de puntuación?',
    options: [
      'QTI (Question and Test Interoperability).',
      'LOM (Learning Object Metadata).',
      'SAML 2.0.',
      'WebGL.',
    ],
    correctIndex: 0,
    explanation:
      'QTI define un formato XML estándar para el intercambio interoperable de preguntas (elección múltiple, texto, emparejamiento, etc.), tests y resultados de evaluación.',
    reference: '1EdTech QTI Specification',
  },
  {
    id: 'ESP_Q_4606',
    category: 'especifico',
    topicId: 'E46',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En el diseño pedagógico y tecnológico de MOOCs (Massive Open Online Courses), ¿qué distingue a un cMOOC de un xMOOC tradicional?',
    options: [
      'El xMOOC es exclusivamente presencial y el cMOOC en papel.',
      'El cMOOC se basa en el conectivismo y aprendizaje colaborativo distribuido en red entre pares; el xMOOC sigue un modelo instructivo estructurado tradicional basado en vídeo-lecciones, lecturas y tests automatizados.',
      'El cMOOC prohíbe el uso de foros y redes sociales.',
      'No existe ninguna diferencia pedagógica.',
    ],
    correctIndex: 1,
    explanation:
      'Los xMOOC replican la estructura de curso universitario escalable (vídeos + cuestionarios en Coursera/edX/Moodle), mientras los cMOOC siguen principios conectivistas donde el conocimiento se construye colaborativamente en comunidad.',
    reference: 'Tipología de MOOCs (xMOOC vs cMOOC)',
  },
  {
    id: 'ESP_Q_4607',
    category: 'especifico',
    topicId: 'E46',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En una plataforma corporativa de formación de la Junta de Andalucía (como los campus basados en Moodle del IAAP o la plataforma educativa Moodle Centros de la Consejería competente en Educación), ¿qué requisito legal es imperativo cumplir además del ENS y el RGPD?',
    options: [
      'El cumplimiento exclusivo de licencias propietarias cerradas.',
      'La prohibición de usar estándares SCORM o LTI.',
      'Los requisitos de accesibilidad del RD 1112/2018 (UNE-EN 301549 / WCAG nivel AA) tanto en la interfaz del LMS como en los contenidos digitales y vídeos (subtítulos, transcripciones, navegación por teclado).',
      'La publicación abierta de las calificaciones nominales de todos los alumnos en Internet.',
    ],
    correctIndex: 2,
    explanation:
      'Al ser plataformas y contenidos digitales de organismos públicos, están plenamente sujetos al RD 1112/2018 (nivel AA WCAG), así como al ENS (RD 311/2022) y RGPD (control de acceso, privacidad de notas y analítica de aprendizaje).',
    reference: 'RD 1112/2018 / Campus IAAP y Moodle Centros Junta de Andalucía',
  },

  // ==================== E47 · SIG y Realidad Aumentada/Virtual/Mixta (7 preguntas) ====================
  {
    id: 'ESP_Q_4701',
    category: 'especifico',
    topicId: 'E47',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'Dentro de los servicios web estandarizados por el Open Geospatial Consortium (OGC) e implementados en la Directiva INSPIRE, ¿qué servicio permite descargar directamente los objetos geográficos vectoriales (geometrías y atributos en GML/GeoJSON) para su edición o análisis espacial local, frente al servicio que únicamente sirve imágenes renderizadas de mapas?',
    options: [
      'WMS (Web Map Service) descarga vectores y WFS sirve imágenes PNG.',
      'WMTS permite editar topología vectorial en tiempo real.',
    'WCS (Web Coverage Service) sirve exclusivamente rutas de autobús.',
      'WFS (Web Feature Service) sirve datos vectoriales con sus atributos, mientras WMS (Web Map Service) genera imágenes georreferenciadas renderizadas del mapa.',
      ],
    correctIndex: 3,
    explanation:
      'En OGC: WMS devuelve imágenes de mapa (PNG/JPEG); WMTS sirve teselas (tiles) pre-renderizadas de alta velocidad; WFS entrega entidades vectoriales completas (y WFS-T permite edición transaccional); WCS entrega coberturas/datos ráster crudos (ej. modelos digitales de elevación).',
    reference: 'OGC Standards (WMS, WMTS, WFS, WCS) / Directiva INSPIRE',
  },
  {
    id: 'ESP_Q_4702',
    category: 'especifico',
    topicId: 'E47',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'De acuerdo con el Real Decreto 1071/2007 y la normativa cartográfica oficial española y europea (INSPIRE), ¿qué sistema de referencia geodésico oficial debe utilizarse en la Península Ibérica y Baleares para la cartografía y los SIG administrativos (en sustitución del antiguo ED50)?',
    options: [
      'ETRS89 (European Terrestrial Reference System 1989), habitualmente con proyección UTM (husos 29, 30 y 31; en Andalucía principalmente huso 30N EPSG:25830 y 29N EPSG:25829).',
      'WGS84 sin proyección en ningún caso.',
      'ED50 obligatorio hasta 2030.',
      'Proyección Mercator cilíndrica centrada en Greenwich exclusivamente.',
    ],
    correctIndex: 0,
    explanation:
      'El RD 1071/2007 adoptó ETRS89 como sistema de referencia geodésico oficial en España (en Canarias REGCAN95), reemplazando a ED50. En Andalucía se emplea mayoritariamente ETRS89 UTM Huso 30N (EPSG:25830) y Huso 29N (EPSG:25829) en Huelva occidental.',
    reference: 'RD 1071/2007 / Ley 14/2010 (LISIGE) / IECA Andalucía',
  },
  {
    id: 'ESP_Q_4703',
    category: 'especifico',
    topicId: 'E47',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'En la Junta de Andalucía, ¿qué organismo estadístico y cartográfico gestiona la Infraestructura de Datos Espaciales de Andalucía (IDEAndalucía), los Datos Espaciales de Referencia de Andalucía (DERA) y el Callejero Digital de Andalucía Unificado (CDAU)?',
    options: [
      'El Centro de Ciberseguridad de Andalucía (CIAN).',
      'El Instituto de Estadística y Cartografía de Andalucía (IECA).',
      'La Comisión Nacional de Protección de Infraestructuras Críticas (CNPIC).',
      'El Instituto Andaluz de Administración Pública (IAAP).',
    ],
    correctIndex: 1,
    explanation:
      'El IECA lidera la información geográfica y estadística en Andalucía, publicando servicios OGC INSPIRE en IDEAndalucía y productos corporativos clave como DERA y CDAU (consumido por aplicaciones administrativas para normalización de direcciones postales).',
    reference: 'IECA / IDEAndalucía / CDAU / DERA',
  },
  {
    id: 'ESP_Q_4704',
    category: 'especifico',
    topicId: 'E47',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué ley española transpuso la Directiva europea 2007/2/CE (INSPIRE) estableciendo el marco jurídico de las infraestructuras de información geográfica interoperables en las Administraciones Públicas?',
    options: [
      'Ley 11/2023, de 8 de mayo.',
      'Ley 8/2011, de 28 de abril (LPIC).',
      'Ley 14/2010, de 5 de julio (LISIGE).',
      'Ley 36/2015, de 28 de septiembre.',
    ],
    correctIndex: 2,
    explanation:
      'La Ley 14/2010, de 5 de julio, sobre las infraestructuras y los servicios de información geográfica en España (LISIGE), incorporó al ordenamiento español la Directiva 2007/2/CE (INSPIRE).',
    reference: 'Ley 14/2010 (LISIGE) / Directiva 2007/2/CE (INSPIRE)',
  },
  {
    id: 'ESP_Q_4705',
    category: 'especifico',
    topicId: 'E47',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En un Sistema de Información Geográfica (SIG), ¿cuándo es más adecuado emplear el modelo de datos Ráster frente al modelo Vectorial?',
    options: [
      'El modelo Ráster es idóneo para representar límites catastrales exactos y redes de tuberías con topología de grafos.',
      'El modelo Ráster siempre ocupa menos espacio para un límite municipal.',
    'El modelo Vectorial no admite almacenar atributos alfanuméricos.',
      'El modelo Ráster es óptimo para fenómenos espaciales continuos (modelos digitales de elevación, temperatura, ortofotos, índices NDVI de teledetección) mediante matrices de celdas/píxeles, mientras el Vectorial representa entidades discretas (puntos, líneas, polígonos).',
      ],
    correctIndex: 3,
    explanation:
      'El modelo Vectorial representa objetos discretos con precisión geométrica y topológica (parcelas, carreteras, puntos de interés); el modelo Ráster representa superficies continuas o imágenes mediante cuadrículas de píxeles con un valor por celda.',
    reference: 'Fundamentos SIG — Modelos Vectorial y Ráster / PostGIS',
  },
  {
    id: 'ESP_Q_4706',
    category: 'especifico',
    topicId: 'E47',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En el ámbito de la Realidad Extendida (XR) y las tecnologías inmersivas aplicadas a gemelos digitales territoriales, patrimonio o mantenimiento de infraestructuras, ¿qué diferencia a la Realidad Mixta (MR) frente a la Realidad Virtual (VR) y la Realidad Aumentada (AR) básica?',
    options: [
      'La VR sustituye completamente el entorno físico por un mundo sintético; la AR superpone información digital sobre el mundo real; y la MR ancla e integra objetos virtuales que interactúan físicamente (oclusión, colisiones, iluminación) con la geometría real mapeada del entorno mediante SLAM.',
      'La MR solo funciona con imágenes 2D estáticas en papel.',
      'La VR permite ver directamente el entorno físico real sin gafas ni pantallas.',
      'No existe ninguna diferencia técnica entre VR, AR y MR.',
    ],
    correctIndex: 0,
    explanation:
      'En el continuo de virtualidad de Milgram y Kishino: VR sumerge totalmente en entorno virtual; AR superpone capas informativas (HUD/marcadores); MR comprende espacialmente el entorno real (malla 3D vía sensores de profundidad y SLAM) logrando interacción y oclusión coherente entre lo real y lo virtual.',
    reference: 'Realidad Extendida (VR/AR/MR) y SLAM',
  },
  {
    id: 'ESP_Q_4707',
    category: 'especifico',
    topicId: 'E47',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En tecnologías de Realidad Aumentada sin marcadores (markerless AR), ¿qué técnica algorítmica permite al dispositivo estimar su propia posición y orientación en 6 grados de libertad (6DoF) al mismo tiempo que construye un mapa tridimensional del entorno físico desconocido?',
    options: [
      'SLAs (Service Level Agreements).',
      'SLAM (Simultaneous Localization and Mapping).',
      'SAST (Static Application Security Testing).',
      'SMOTE (Synthetic Minority Over-sampling Technique).',
    ],
    correctIndex: 1,
    explanation:
      'SLAM (frecuentemente Visual-Inertial SLAM combinado con IMU) es la base de ARKit, ARCore y visores XR modernos para anclar contenido digital de forma estable en coordenadas del mundo real sin códigos QR/marcadores previos.',
    reference: 'Tecnologías RAP / AR — Visual-Inertial SLAM',
  },

  // ==================== E48 · Biometría, reconocimiento de patrones y grafismo/3D (7 preguntas) ====================
  {
    id: 'ESP_Q_4801',
    category: 'especifico',
    topicId: 'E48',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'En la evaluación de precisión de un sistema biométrico de autenticación, ¿qué representa el punto EER (Equal Error Rate) o CER (Crossover Error Rate)?',
    options: [
      'El tiempo máximo de respuesta del sensor en milisegundos.',
      'El porcentaje de usuarios que olvidan su contraseña al mes.',
      'El punto de umbral operativo donde la Tasa de Falsa Aceptación (FAR) iguala exactamente a la Tasa de Falso Rechazo (FRR); cuanto menor es el EER, mayor es la precisión global del sistema.',
      'La relación entre el tamaño de la plantilla biométrica y el ancho de banda.',
    ],
    correctIndex: 2,
    explanation:
      'Al ajustar el umbral de similitud de un sistema biométrico existe un compromiso inverso entre FAR (aceptar a un impostor) y FRR (rechazar a un usuario legítimo). El punto donde FAR = FRR se denomina EER/CER y sirve como métrica comparativa estándar de calidad del sistema.',
    reference: 'ISO/IEC 19795 — Evaluación de rendimiento biométrico',
  },
  {
    id: 'ESP_Q_4802',
    category: 'especifico',
    topicId: 'E48',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'De acuerdo con el artículo 9 del RGPD y las directrices de la AEPD y el CEPD, cuando una aplicación trata datos biométricos dirigidos a identificar de manera unívoca a una persona física (por ejemplo, registro horario de empleados por huella o control de acceso facial 1:N/1:1 con almacenamiento centralizado), ¿cómo se consideran dichos datos?',
    options: [
      'Datos meramente identificativos sin protección especial.',
      'Datos públicos accesibles bajo NTI-RISP.',
    'Datos anonimizados fuera del RGPD siempre que se conviertan en una plantilla matemática.',
      'Categoría especial de datos personales cuyo tratamiento está prohibido con carácter general salvo que concurra alguna de las excepciones tasadas del art. 9.2 RGPD y se garantice la idoneidad, necesidad y proporcionalidad.',
      ],
    correctIndex: 3,
    explanation:
      'El art. 9.1 RGPD incluye expresamente los "datos biométricos dirigidos a identificar de manera unívoca a una persona física" como categoría especial. Convertir el rasgo a una plantilla o vector numérico sigue siendo dato biométrico sujeto al art. 9 (la AEPD exige estricta necesidad/proporcionalidad y desaconseja el consentimiento cuando hay alternativas menos intrusivas en el ámbito laboral).',
    reference: 'RGPD, art. 9 / Guía AEPD sobre tratamientos biométricos (2023)',
  },
  {
    id: 'ESP_Q_4803',
    category: 'especifico',
    topicId: 'E48',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué diferencia arquitectónica existe entre un proceso biométrico de Verificación (1:1) y uno de Identificación (1:N)?',
    options: [
      'La verificación (1:1) compara la muestra capturada únicamente contra la plantilla asociada a la identidad reclamada ("¿Eres quien dices ser?"); la identificación (1:N) busca la muestra contra toda la base de datos de plantillas ("¿Quién eres?").',
      'La verificación 1:1 siempre requiere redes neuronales profundas y la identificación 1:N no.',
      'En 1:N no existen falsos positivos.',
      'La identificación 1:N solo funciona con voz y nunca con iris o rostro.',
    ],
    correctIndex: 0,
    explanation:
      'Autenticación/Verificación (1:1) valida una identidad declarada (por ej. junto a tarjeta/PIN o en dispositivo propio FIDO2/WebAuthn); Identificación (1:N) busca coincidencias en una galería de N sujetos, aumentando la probabilidad acumulada de falsa coincidencia (FPIR).',
    reference: 'Biometría — Modos 1:1 y 1:N',
  },
  {
    id: 'ESP_Q_4804',
    category: 'especifico',
    topicId: 'E48',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Para evitar que un sistema de reconocimiento facial sea engañado mediante fotografías impresas, vídeos en pantalla o máscaras 3D, ¿qué mecanismo técnico regulado en la norma ISO/IEC 30107 debe incorporar?',
    options: [
      'Compresión con pérdida JPEG al 10 %. ',
      'PAD (Presentation Attack Detection / Detección de prueba de vida o "liveness detection").',
      'Hashing MD5 del fotograma.',
      'Escalado horizontal sin estado.',
    ],
    correctIndex: 1,
    explanation:
      'La familia ISO/IEC 30107 estandariza las técnicas PAD (Presentation Attack Detection) para distinguir a un sujeto vivo real de un artefacto de suplantación (spoofing) mediante análisis activo/pasivo de textura, profundidad 3D, infrarrojos o micro-movimientos.',
    reference: 'ISO/IEC 30107 — Presentation Attack Detection (PAD)',
  },
  {
    id: 'ESP_Q_4805',
    category: 'especifico',
    topicId: 'E48',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En grafismo web y diseño 3D en tiempo real sobre navegadores sin plugins externos, ¿qué estándar de Khronos Group funciona como formato de intercambio compacto ("el JPEG del 3D") optimizado para transmisión y carga directa de escenas, mallas y materiales PBR en APIs como WebGL / WebGPU / Three.js?',
    options: [
      'SVG 1.1.',
      'TIFF LZW.',
      'glTF 2.0 (`.gltf` / `.glb`).',
      'PDF/A-1b.',
    ],
    correctIndex: 2,
    explanation:
      'glTF 2.0 (GL Transmission Format) de Khronos Group es el estándar abierto para activos 3D en web y XR (soporta mallas, materiales PBR, animaciones y compresión Draco), optimizado para carga directa en buffers GPU de WebGL/WebGPU.',
    reference: 'Khronos Group — glTF 2.0 & WebGL / WebGPU',
  },
  {
    id: 'ESP_Q_4806',
    category: 'especifico',
    topicId: 'E48',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En el digitalizado de formularios administrativos en papel, ¿qué diferencia técnica distingue a OMR, OCR e ICR?',
    options: [
      'OMR e ICR son sinónimos absolutos.',
    'OCR solo lee códigos QR y OMR lee texto manuscrito libre.',
      'ICR es un formato de compresión de vídeo 3D.',
      'OMR detecta marcas en casillas predefinidas (ej. hojas de examen tipo test); OCR reconoce caracteres tipográficos impresos; ICR evoluciona el OCR para reconocer texto manuscrito (letras de imprenta o cursiva) apoyado en redes neuronales.',
      ],
    correctIndex: 3,
    explanation:
      'Optical Mark Recognition (OMR) lee marcas de posición en grillas (como las hojas de respuestas de oposiciones); Optical Character Recognition (OCR) reconoce texto impreso; Intelligent Character Recognition (ICR) reconoce escritura manuscrita.',
    reference: 'Reconocimiento de patrones — OMR, OCR, ICR',
  },
  {
    id: 'ESP_Q_4807',
    category: 'especifico',
    topicId: 'E48',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En entornos de edificación y obra pública (BIM - Building Information Modeling) integrados con visores 3D de la Administración, ¿qué formato abierto estándar (ISO 16739) permite el intercambio interoperable de modelos constructivos 3D y sus propiedades semánticas sin depender de un software CAD propietario?',
    options: [
      'IFC (Industry Foundation Classes).',
      'XAdES-XL.',
      'BMP sin compresión.',
      'YAML.',
    ],
    correctIndex: 0,
    explanation:
      'IFC (ISO 16739, impulsado por buildingSMART) es el estándar abierto de intercambio de modelos BIM (geometría 3D + semántica de elementos constructivos, instalaciones y mantenimiento).',
    reference: 'ISO 16739 — IFC (openBIM)',
  },
];
