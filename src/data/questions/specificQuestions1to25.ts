import type { Question } from '../../types/ope';

export const SPECIFIC_QUESTIONS_1_25: Question[] = [
  // ==================== E01 (7 preguntas) ====================
  {
    id: 'SPEC-E01-01',
    category: 'especifico',
    topicId: 'E01',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'En el modelo de "Organización Basada en la Información" formulado por Peter Drucker (1988), ¿cuál es uno de los cambios estructurales más característicos respecto a la empresa jerárquica tradicional?',
    options: [
      'El aplanamiento de la estructura jerárquica y la coordinación mediante responsabilidad informacional entre especialistas',
      'La centralización física de todos los trabajadores del conocimiento en un único edificio corporativo',
      'La sustitución completa de los sistemas transaccionales por bases de datos documentales no estructuradas',
      'El incremento de los niveles de mandos intermedios dedicados a filtrar informes hacia la dirección',
    ],
    correctIndex: 0,
    explanation:
      'Drucker describió la organización basada en la información como una estructura mucho más plana (reduciendo los mandos intermedios que actuaban como meros repetidores) compuesta por especialistas autónomos que asumen responsabilidad informacional.',
    reference: 'Drucker, P. (1988), "The Coming of the New Organization", HBR',
  },
  {
    id: 'SPEC-E01-02',
    category: 'especifico',
    topicId: 'E01',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En el modelo SECI de creación del conocimiento organizativo propuesto por Nonaka y Takeuchi, ¿qué proceso describe la conversión de conocimiento tácito en conocimiento explícito?',
    options: [
      'Internalización',
      'Socialización',
      'Combinación',
      'Externalización',
    ],
    correctIndex: 3,
    explanation:
      'En la espiral SECI: Socialización (tácito a tácito), Externalización (tácito a explícito mediante metáforas, modelos y documentación), Combinación (explícito a explícito) e Internalización (explícito a tácito, aprender haciendo).',
    reference: 'Nonaka y Takeuchi (1995), The Knowledge-Creating Company',
  },
  {
    id: 'SPEC-E01-03',
    category: 'especifico',
    topicId: 'E01',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'Dentro de la clasificación clásica de Sistemas de Información según los niveles organizativos (pirámide de Anthony), ¿qué tipo de sistema da soporte directo a decisiones semiestructuradas o no estructuradas de mandos tácticos mediante simulaciones y análisis "what-if"?',
    options: [
      'TPS (Transaction Processing System)',
      'MIS (Management Information System)',
      'DSS (Decision Support System)',
      'ERP transaccional operativo',
    ],
    correctIndex: 2,
    explanation:
      'Los TPS automatizan transacciones rutinarias operativas; los MIS generan informes periódicos estructurados sobre el pasado; los DSS (Sistemas de Soporte a la Decisión) ofrecen modelos analíticos interactivos y simulaciones para decisiones semiestructuradas; y los EIS se dirigen a la alta dirección.',
    reference: 'Teoría clásica de Sistemas de Información (Anthony / Gorry & Scott Morton)',
  },
  {
    id: 'SPEC-E01-04',
    category: 'especifico',
    topicId: 'E01',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En la jerarquía DIKW aplicada a los sistemas de información públicos, ¿qué diferencia al nivel de "Información" respecto al nivel de "Dato"?',
    options: [
      'El dato siempre se almacena cifrado y la información en texto plano',
      'La información añade contexto, relevancia, estructura y propósito al dato bruto',
      'El dato solo puede ser numérico y la información solo textual',
      'La información requiere obligatoriamente algoritmos de aprendizaje profundo para existir',
    ],
    correctIndex: 1,
    explanation:
      'En la cadena DIKW (Dato-Información-Conocimiento-Sabiduría), un dato es una representación simbólica sin contexto; al dotarlo de significado, estructura y contexto útil se transforma en información.',
    reference: 'Modelo DIKW (Ackoff, 1989)',
  },
  {
    id: 'SPEC-E01-05',
    category: 'especifico',
    topicId: 'E01',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En el ámbito específico de la Junta de Andalucía, ¿qué sistema corporativo constituye la plataforma unificada para la gestión económico-financiera, presupuestaria y contable de la Administración?',
    options: [
      'GIRO',
      'Trew@',
      '@rchivA',
      '@ries',
    ],
    correctIndex: 0,
    explanation:
      'GIRO (Gestión Integral de Recursos Organizativos) es el sistema corporativo económico-financiero de la Junta de Andalucía. @ries es el registro electrónico único, Trew@ el motor de tramitación de expedientes y @rchivA el archivo electrónico único.',
    reference: 'Arquitectura de Sistemas Corporativos de la Junta de Andalucía',
  },
  {
    id: 'SPEC-E01-06',
    category: 'especifico',
    topicId: 'E01',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'En la Junta de Andalucía, ¿cómo se denomina el sistema integral de Historia Clínica Electrónica única del Servicio Andaluz de Salud (SAS)?',
    options: [
      'SUR',
      'VeAja',
      'Séneca',
      'Diraya',
    ],
    correctIndex: 3,
    explanation:
      'Diraya es el sistema de información asistencial y de historia clínica electrónica única del SAS. Séneca corresponde al sistema de gestión educativa, SUR al sistema unificado de recursos tributarios y VeAja a la Ventanilla Electrónica.',
    reference: 'Sistemas Sectoriales de la Junta de Andalucía',
  },
  {
    id: 'SPEC-E01-07',
    category: 'especifico',
    topicId: 'E01',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué principio arquitectónico persigue evitar que múltiples consejerías mantengan copias locales discordantes de los mismos datos maestros de ciudadanos o terceros?',
    options: [
      'Principio de normalización desacoplada a nivel externo',
      'Principio de redundancia asíncrona sin maestro',
      'Principio Single Source of Truth (SSOT) unido al principio "once-only"',
      'Principio de fragmentación feudal departamental',
    ],
    correctIndex: 2,
    explanation:
      'El principio Single Source of Truth (fuente única de verdad) designa un dato maestro autoritativo compartido mediante interoperabilidad (PID/SCSP), materializando el principio "once-only" (art. 28 Ley 39/2015 y Decreto 622/2019).',
    reference: 'Ley 39/2015 art. 28 y Decreto 622/2019 JA',
  },

  // ==================== E02 (7 preguntas) ====================
  {
    id: 'SPEC-E02-01',
    category: 'especifico',
    topicId: 'E02',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'Según el Decreto 128/2021, de 30 de marzo, por el que se aprueban los Estatutos de la Agencia Digital de Andalucía (ADA), ¿cuál es la naturaleza jurídica de la ADA?',
    options: [
      'Agencia Pública Empresarial',
      'Agencia de Régimen Especial',
      'Agencia Administrativa',
      'Sociedad Mercantil del Sector Público Andaluz',
    ],
    correctIndex: 2,
    explanation:
      'Conforme al art. 1 del Decreto 128/2021 (y la Ley 3/2020 de creación), la Agencia Digital de Andalucía tiene la naturaleza jurídica de agencia administrativa (art. 54.2.a LAJA), a diferencia de SANDETEL que es una sociedad mercantil.',
    reference: 'Decreto 128/2021, de 30 de marzo, Estatutos de la ADA',
  },
  {
    id: 'SPEC-E02-02',
    category: 'especifico',
    topicId: 'E02',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Cuáles son las tres tareas principales del ciclo de gobierno de las TI definidas en la norma internacional ISO/IEC 38500?',
    options: [
      'Planificar, Construir y Operar (PCO)',
      'Evaluar, Dirigir y Monitorizar (EDM)',
      'Analizar, Diseñar y Auditar (ADA)',
      'Alinear, Entregar y Soportar (AES)',
    ],
    correctIndex: 1,
    explanation:
      'La norma ISO/IEC 38500 establece que el órgano de gobierno debe gobernar las TI mediante tres tareas principales: Evaluar (Evaluate), Dirigir (Direct) y Monitorizar (Monitor), sustentadas en seis principios de buena conducta.',
    reference: 'ISO/IEC 38500 (Corporate governance of information technology)',
  },
  {
    id: 'SPEC-E02-03',
    category: 'especifico',
    topicId: 'E02',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'En el Programa Estratégico de la Década Digital de Europa 2030 (Decisión (UE) 2022/2481), ¿cuál de los siguientes NO es uno de los cuatro puntos cardinales de la Brújula Digital?',
    options: [
      'Creación de una única operadora pública europea de telecomunicaciones y nube estatal obligatoria',
      'Digitalización de los servicios públicos (100% servicios públicos clave online, historia clínica y eID)',
      'Competencias digitales (80% de adultos con competencias básicas y 20 millones de especialistas TIC)',
      'Infraestructuras digitales seguras y sostenibles (conectividad Gigabit, 5G, semiconductores y Edge)',
    ],
    correctIndex: 0,
    explanation:
      'Los 4 puntos cardinales de la Década Digital 2030 son: 1) Competencias digitales, 2) Infraestructuras digitales seguras y sostenibles, 3) Transformación digital de las empresas (75% adopción cloud/IA/big data) y 4) Digitalización de los servicios públicos. No contempla nacionalizar operadores en una empresa única.',
    reference: 'Decisión (UE) 2022/2481, Brújula Digital 2030',
  },
  {
    id: 'SPEC-E02-04',
    category: 'especifico',
    topicId: 'E02',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Según los Estatutos de la Agencia Digital de Andalucía (Decreto 128/2021), ¿cuáles son los órganos de gobierno de la ADA?',
    options: [
      'La Consejería de Hacienda, el Pleno Digital y la Subdirección de Sistemas',
      'El Consejo de Administración, el Delegado de Protección de Datos y el Interventor',
      'La Asamblea General, el Comité Técnico y la Junta de Contratación',
      'La Presidencia, el Consejo Rector y la Dirección-Gerencia',
    ],
    correctIndex: 3,
    explanation:
      'El Decreto 128/2021 establece como órganos de gobierno de la ADA la Presidencia (correspondiente a la persona titular de la Consejería a la que esté adscrita), el Consejo Rector y la Dirección-Gerencia (órgano ejecutivo).',
    reference: 'Decreto 128/2021, art. 7 y ss.',
  },
  {
    id: 'SPEC-E02-05',
    category: 'especifico',
    topicId: 'E02',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En los arquetipos de gobernanza TIC propuestos por Weill y Ross, ¿qué modelo combina una infraestructura y servicios corporativos centralizados con unidades de negocio o sectoriales que retienen decisiones funcionales de aplicaciones?',
    options: [
      'Feudalismo TIC',
      'Monarquía empresarial pura',
      'Modelo Federado (Federalismo)',
      'Anarquía TIC',
    ],
    correctIndex: 2,
    explanation:
      'El modelo federado busca el equilibrio entre economías de escala/estandarización centralizada (redes, cloud, seguridad, servicios comunes) y autonomía funcional cercana a las necesidades de negocio/consejerías.',
    reference: 'Weill & Ross (2004), IT Governance',
  },
  {
    id: 'SPEC-E02-06',
    category: 'especifico',
    topicId: 'E02',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué papel desempeña SANDETEL en el ecosistema de instrumentos operativos TIC de la Junta de Andalucía?',
    options: [
      'Es un organismo autónomo estatal que audita el ENS en las Comunidades Autónomas',
      'Es una sociedad mercantil del sector público andaluz que actúa como medio propio instrumental en telecomunicaciones y proyectos TIC',
      'Es la autoridad independiente de protección de datos y transparencia de Andalucía',
      'Es el tribunal administrativo especial de recursos contractuales en Andalucía',
    ],
    correctIndex: 1,
    explanation:
      'SANDETEL (Sociedad Andaluza para el Desarrollo de las Telecomunicaciones, S.A.) es una sociedad mercantil del sector público andaluz que sirve de medio propio e instrumento operativo (ej. operación de la RCJA, soporte, Puntos Vuela y proyectos para la ADA).',
    reference: 'Sector Público Instrumental de la Junta de Andalucía',
  },
  {
    id: 'SPEC-E02-07',
    category: 'especifico',
    topicId: 'E02',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En el ámbito de la capacitación e inclusión digital territorial en Andalucía, ¿qué iniciativa ha evolucionado desde la histórica red Guadalinfo para ofrecer servicios avanzados de acceso y competencias digitales en municipios y barrios?',
    options: [
      'Puntos Vuela',
      'Red IRIS-Andalucía',
      'Centros @firma',
      'Oficinas INFOCOR',
    ],
    correctIndex: 0,
    explanation:
      'La red Puntos Vuela (antes Puntos Vuela Guadalinfo) moderniza los antiguos centros Guadalinfo como espacios digitales de capacitación ciudadana, teletrabajo, administración electrónica asistida y competencias digitales.',
    reference: 'Estrategia de Capacitación Digital de Andalucía / ADA',
  },

  // ==================== E03 (7 preguntas) ====================
  {
    id: 'SPEC-E03-01',
    category: 'especifico',
    topicId: 'E03',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'De acuerdo con el artículo 43.2 de la Ley 39/2015 (LPACAP), cuando la notificación por medios electrónicos sea de carácter obligatorio o haya sido expresamente elegida por el interesado, ¿cuándo se entenderá rechazada?',
    options: [
      'Cuando hayan transcurrido 10 días naturales desde la puesta a disposición sin que se acceda a su contenido',
      'Cuando hayan transcurrido 15 días hábiles desde el envío del aviso informativo por correo electrónico',
      'Inmediatamente si el interesado no abre el mensaje SMS de cortesía en las 48 horas siguientes',
      'Cuando hayan transcurrido 10 días hábiles desde su puesta a disposición sin acceder a su contenido',
    ],
    correctIndex: 0,
    explanation:
      'El art. 43.2 de la Ley 39/2015 establece expresamente que la notificación se entenderá rechazada cuando hayan transcurrido DIEZ DÍAS NATURALES desde la puesta a disposición de la notificación sin que se acceda a su contenido.',
    reference: 'Ley 39/2015, art. 43.2',
  },
  {
    id: 'SPEC-E03-02',
    category: 'especifico',
    topicId: 'E03',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'En el ecosistema de aplicaciones corporativas de Administración Electrónica de la Junta de Andalucía, ¿cuál es el objeto específico de la herramienta Consigna?',
    options: [
      'Gestionar los flujos internos de firma electrónica y visto bueno de resoluciones por altos cargos',
      'Registrar de entrada y salida todos los documentos administrativos de la Junta de Andalucía',
      'Almacenar de forma permanente y con valor de archivo histórico los expedientes electrónicos cerrados conforme al ENI',
      'Permitir el intercambio y envío seguro de archivos de gran tamaño mediante enlaces temporales controlados sin saturar el correo corporativo',
    ],
    correctIndex: 3,
    explanation:
      'Consigna es la herramienta corporativa para el almacenamiento temporal e intercambio seguro de ficheros pesados. @rchivA es el archivo definitivo, Port@firmas gestiona los flujos de firma interna y @ries es el registro electrónico único.',
    reference: 'Catálogo de Herramientas AE de la Junta de Andalucía',
  },
  {
    id: 'SPEC-E03-03',
    category: 'especifico',
    topicId: 'E03',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'Respecto a los servicios comunes de interoperabilidad AGE-CCAA, ¿qué diferencia existe entre SIR y PID/SCSP?',
    options: [
      'No existe diferencia; SCSP es el nuevo nombre reglamentario de SIR tras el RD 203/2021',
      'SIR sirve para validar certificados digitales y PID para enviar notificaciones electrónicas a la DEHú',
      'SIR intercambia asientos registrales electrónicos entre oficinas de registro (SICRES 3.0), mientras PID (protocolo SCSP) intermedia datos y certificados entre administraciones evitando que el ciudadano los aporte',
      'SIR es exclusivo de la Junta de Andalucía y SCSP es el protocolo de factura electrónica',
    ],
    correctIndex: 2,
    explanation:
      'SIR (Sistema de Interconexión de Registros) conecta registros bajo la norma SICRES 3.0 usando códigos DIR3. La PID (Plataforma de Intermediación de Datos) implementa el protocolo SCSP (Sustitución de Certificados en Soporte Papel) para consultar datos entre AAPP (art. 28 LPACAP).',
    reference: 'RD 4/2010 (ENI) y RD 203/2021',
  },
  {
    id: 'SPEC-E03-04',
    category: 'especifico',
    topicId: 'E03',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Conforme al artículo 14.2 de la Ley 39/2015, ¿quiénes NO están obligados en todo caso a relacionarse a través de medios electrónicos con las Administraciones Públicas para cualquier trámite de un procedimiento administrativo?',
    options: [
      'Quienes ejerzan una actividad profesional para la que se requiera colegiación obligatoria, en los trámites de dicho ejercicio',
      'Las personas físicas particulares que actúen en nombre propio cuando no exista norma reglamentaria que imponga dicha obligación para un colectivo concreto',
      'Los empleados públicos para los trámites y actuaciones que realicen por razón de su condición de empleado público',
      'Las personas jurídicas y las entidades sin personalidad jurídica',
    ],
    correctIndex: 1,
    explanation:
      'El art. 14.1 reconoce a las personas físicas el derecho a elegir el canal (salvo los supuestos obligatorios reglamentarios del 14.3), mientras que el 14.2 obliga en todo caso a personas jurídicas, entidades sin personalidad, profesionales colegiados, representantes de obligados y empleados públicos.',
    reference: 'Ley 39/2015, art. 14',
  },
  {
    id: 'SPEC-E03-05',
    category: 'especifico',
    topicId: 'E03',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En el ámbito de la Junta de Andalucía, ¿qué regula el Decreto 622/2019, de 27 de diciembre?',
    options: [
      'La administración electrónica, simplificación de procedimientos y racionalización organizativa de la Junta de Andalucía (incluyendo Sede Electrónica General, portales, VeAja y registro)',
      'El régimen disciplinario del personal funcionario del Cuerpo Superior Facultativo TIC',
      'La tasa autonómica de reutilización de conjuntos de datos geoespaciales del IECA',
      'Únicamente la estructura orgánica de las delegaciones territoriales de Salud y Consumo',
    ],
    correctIndex: 0,
    explanation:
      'El Decreto 622/2019 es la norma reglamentaria autonómica clave de administración electrónica en Andalucía: ordena la Sede Electrónica General única, los portales de internet, la Ventanilla Electrónica (VeAja), el Registro Electrónico Único, el catálogo de procedimientos y la simplificación.',
    reference: 'Decreto 622/2019, de 27 de diciembre (BOJA)',
  },
  {
    id: 'SPEC-E03-06',
    category: 'especifico',
    topicId: 'E03',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Según el artículo 41 de la Ley 40/2015 (LRJSP) y el RD 203/2021, ¿qué requisito es indispensable para implantar una Actuación Administrativa Automatizada (AAA)?',
    options: [
      'Que la resolución se firme siempre mediante certificado manuscrito digitalizado de un funcionario habilitado',
      'Que el ciudadano renuncie expresamente a su derecho de revisión mediante declaración responsable',
      'Que sea autorizada previamente mediante ley orgánica estatal',
      'Que se haya establecido previamente el órgano u órganos competentes para la definición de especificaciones, programación, mantenimiento, supervisión, control de calidad y auditoría del sistema e impugnación',
    ],
    correctIndex: 3,
    explanation:
      'El art. 41.2 de la Ley 40/2015 exige determinar previamente el órgano competente para definición de especificaciones, programación, mantenimiento, supervisión, control de calidad y auditoría del sistema de información y de su código fuente, así como el órgano responsable a efectos de impugnación.',
    reference: 'Ley 40/2015, art. 41',
  },
  {
    id: 'SPEC-E03-07',
    category: 'especifico',
    topicId: 'E03',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Dentro del conjunto de aplicaciones de la Junta de Andalucía, ¿qué función cumple Port@firmas frente a @firma?',
    options: [
      'Son dos nombres comerciales históricos de la misma aplicación Bandeja',
      'Port@firmas es la plataforma estatal de validación de certificados y @firma es un visor de PDF',
      'Port@firmas gestiona los flujos y bandejas de firma/visto bueno de empleados y órganos administrativos, mientras @firma provee los servicios de validación de certificados y firma electrónica',
      'Port@firmas únicamente sirve para firmar facturas en PUEF y @firma para el registro @ries',
    ],
    correctIndex: 2,
    explanation:
      'Port@firmas es la herramienta de flujo de aprobación y firma electrónica para firmantes internos (con niveles, sustitutos, vistos buenos), apoyándose en la plataforma @firma para la verificación criptográfica de certificados y sellado/firma.',
    reference: 'Ecosistema AE Junta de Andalucía',
  },

  // ==================== E04 (7 preguntas) ====================
  {
    id: 'SPEC-E04-01',
    category: 'especifico',
    topicId: 'E04',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'En el Cuadro de Mando Integral (CMI / Balanced Scorecard) original de Kaplan y Norton, ¿cuáles son las cuatro perspectivas que deben equilibrarse mediante relaciones causa-efecto?',
    options: [
      'Planificar, Hacer, Verificar y Actuar',
      'Estratégica, Táctica, Operativa y Legal',
      'Financiera, Clientes, Procesos Internos y Aprendizaje y Crecimiento',
      'Cómputo, Redes, Seguridad y Aplicaciones',
    ],
    correctIndex: 2,
    explanation:
      'Kaplan y Norton estructuraron el Balanced Scorecard en 4 perspectivas conectadas causalmente en un mapa estratégico: Aprendizaje y Crecimiento -> Procesos Internos -> Clientes -> Financiera (adaptada en AAPP y en el IT-BSC de Van Grembergen al valor público/contribución corporativa).',
    reference: 'Kaplan & Norton (1992/1996), The Balanced Scorecard',
  },
  {
    id: 'SPEC-E04-02',
    category: 'especifico',
    topicId: 'E04',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'En control de gestión TIC (COBIT), ¿qué diferencia existe entre un KGI, un KPI y un KRI?',
    options: [
      'KGI mide la alerta temprana de riesgos; KPI mide si se cumplió el objetivo final; KRI mide eficiencia operativa',
      'KGI mide si se alcanzó la meta de resultado del proceso; KPI mide el desempeño durante su ejecución; KRI mide de forma temprana la exposición al riesgo',
      'Son exactamente sinónimos utilizados en distintos marcos (ITIL, PMBOK y PRINCE2)',
      'KRI solo se aplica a presupuestos, KGI solo a ciberseguridad y KPI solo a RRHH',
    ],
    correctIndex: 1,
    explanation:
      'KGI (Key Goal Indicator) es un indicador retardado de logro del objetivo ("¿llegamos?"); KPI (Key Performance Indicator) mide lo bien que se ejecuta el proceso hacia esa meta; KRI (Key Risk Indicator) proporciona advertencia temprana de riesgos crecientes.',
    reference: 'COBIT / ISACA Performance & Risk Indicators',
  },
  {
    id: 'SPEC-E04-03',
    category: 'especifico',
    topicId: 'E04',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Al formular indicadores clave de rendimiento (KPIs) bajo el acrónimo SMART, ¿qué representa la letra "R"?',
    options: [
      'Relevante / Realista (Relevant)',
      'Rápido (Rapid)',
      'Reglamentario (Regulatory)',
      'Redundante (Redundant)',
    ],
    correctIndex: 0,
    explanation:
      'SMART significa Specific (Específico), Measurable (Medible), Achievable (Alcanzable), Relevant (Relevante/alineado con objetivos) y Time-bound (Acotado en el tiempo).',
    reference: 'Criterios SMART (George T. Doran)',
  },
  {
    id: 'SPEC-E04-04',
    category: 'especifico',
    topicId: 'E04',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Respecto a la metodología OKR (Objectives and Key Results), ¿cuál de las siguientes afirmaciones es correcta?',
    options: [
      'Los OKRs sustituyen permanentemente al presupuesto público y a la contabilidad presupuestaria',
      'En OKR un resultado clave debe cumplirse obligatoriamente al 100% para evitar sanciones automáticas en la nómina',
      'Los Key Results deben redactarse como metas cualitativas ambiguas y el Objective como una lista de tareas diarias',
      'El Objective define cualitativamente qué se quiere lograr y los Key Results miden cuantitativamente si se ha logrado',
    ],
    correctIndex: 3,
    explanation:
      'En OKR, el Objetivo es cualitativo, inspirador y acotado en el tiempo (típicamente trimestral), mientras que cada Resultado Clave (3-5 por objetivo) debe ser cuantitativo y verificable. En OKRs ambiciosos ("stretch") alcanzar un 70-80% suele considerarse éxito y no se ligan punitivamente al salario.',
    reference: 'Doerr, J. (2018), Measure What Matters (OKRs)',
  },
  {
    id: 'SPEC-E04-05',
    category: 'especifico',
    topicId: 'E04',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En el Modelo de Alineamiento Estratégico (SAM - Strategic Alignment Model) de Henderson y Venkatraman, ¿cuáles son los cuatro dominios que deben alinearse?',
    options: [
      'Ciudadanía, Empresas, Empleados y Proveedores',
      'Hardware, Software, Datos y Personas',
      'Estrategia de Negocio, Estrategia de TI, Infraestructura/Procesos Organizativos e Infraestructura/Procesos de TI',
      'Planificación, Contratación, Desarrollo y Auditoría',
    ],
    correctIndex: 2,
    explanation:
      'El modelo SAM relaciona cuatro dominios en dos ejes: ajuste estratégico vertical (estrategia externa vs. infraestructura interna) e integración funcional horizontal (negocio vs. TI).',
    reference: 'Henderson & Venkatraman (1993), Strategic Alignment Model',
  },
  {
    id: 'SPEC-E04-06',
    category: 'especifico',
    topicId: 'E04',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En el Cuadro de Mando Integral, ¿qué distingue a un indicador inductor ("leading indicator") de un indicador de resultado ("lagging indicator")?',
    options: [
      'El leading indicator solo mide hechos históricos cerrados de años anteriores',
      'El lagging indicator mide resultados ya producidos (ej. % ahorro logrado), mientras el leading indicator predice el desempeño futuro permitiendo actuar antes (ej. % personal formado o cobertura de pruebas)',
      'El leading indicator siempre es financiero y el lagging indicator siempre es no financiero',
      'No existe distinción: ambos términos designan indicadores de riesgo',
    ],
    correctIndex: 1,
    explanation:
      'Los indicadores lagging confirman tendencias pasadas (difíciles de cambiar una vez ocurridas); los leading impulsan y anticipan el rendimiento futuro permitiendo corregir el rumbo a tiempo.',
    reference: 'Kaplan & Norton, CMI',
  },
  {
    id: 'SPEC-E04-07',
    category: 'especifico',
    topicId: 'E04',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En el marco del Estatuto Básico del Empleado Público (TREBEP, RDL 5/2015, art. 13), ¿qué caracteriza al personal directivo público profesional?',
    options: [
      'Ejerce funciones directivas profesionales y está sujeto a evaluación con arreglo a criterios de eficacia, eficiencia, responsabilidad por su gestión y control de resultados en relación con los objetivos fijados',
      'Es exclusivamente personal laboral temporal contratado por empresas ETT',
      'Sustituye a la Mesa de Contratación en todos los expedientes SARA',
      'Su nombramiento y cese no requieren ningún criterio de mérito ni evaluación de resultados',
    ],
    correctIndex: 0,
    explanation:
      'El art. 13 del TREBEP regula al personal directivo público profesional, estableciendo su designación atendiendo a principios de mérito, capacidad e idoneidad, y su sujeción a evaluación de eficacia, eficiencia, responsabilidad y control de resultados.',
    reference: 'RDL 5/2015 (TREBEP), art. 13',
  },

  // ==================== E05 (7 preguntas) ====================
  {
    id: 'SPEC-E05-01',
    category: 'especifico',
    topicId: 'E05',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'Según la Directiva (UE) 2019/1024 y el Reglamento de Ejecución (UE) 2023/138, ¿cuáles son las seis categorías temáticas de Conjuntos de Datos de Alto Valor (High-Value Datasets - HVD) que deben publicarse gratuitamente, legibles por máquina, vía API y descarga masiva?',
    options: [
      'Geoespacial; observación de la Tierra y medio ambiente; meteorológico; estadístico; sociedades y propiedad de sociedades; y movilidad',
      'Contratación pública, subvenciones, retribuciones, inmuebles, patrimonio y deuda',
      'Turismo, agricultura, energía, cultura, deporte y comercio exterior',
      'Sanitario, educativo, judicial, defensa, fiscal y electoral',
    ],
    correctIndex: 0,
    explanation:
      'El Anexo I de la Directiva (UE) 2019/1024 y el Reglamento de Ejecución (UE) 2023/138 fijan exactamente esas 6 categorías HVD por su alto potencial socioeconómico y medioambiental.',
    reference: 'Directiva (UE) 2019/1024 y Reglamento de Ejecución (UE) 2023/138',
  },
  {
    id: 'SPEC-E05-02',
    category: 'especifico',
    topicId: 'E05',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'En la escala de calidad de Datos Abiertos de 5 estrellas de Tim Berners-Lee, ¿qué requisito distingue al nivel 3 estrellas frente al nivel 2 estrellas?',
    options: [
      'El nivel 3 estrellas exige usar exclusivamente formato PDF/A con firma XAdES',
      'El nivel 3 estrellas incorpora por primera vez una licencia abierta en la web',
      'El nivel 3 estrellas enlaza el dataset mediante URIs hacia otros conjuntos externos (Linked Data)',
      'El nivel 3 estrellas utiliza un formato estructurado abierto y no propietario (ej. CSV o JSON) en lugar de un formato estructurado propietario (ej. XLS)',
    ],
    correctIndex: 3,
    explanation:
      'Escala de Berners-Lee: 1★ disponible web con licencia abierta (PDF); 2★ estructurado propietario (XLS); 3★ formato abierto no propietario (CSV, JSON, XML); 4★ estándares W3C (RDF, URIs, SPARQL); 5★ Linked Data enlazado a otros datos.',
    reference: 'Modelo 5 Estrellas Open Data (Tim Berners-Lee)',
  },
  {
    id: 'SPEC-E05-03',
    category: 'especifico',
    topicId: 'E05',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué norma jurídica europea regula la reutilización segura de datos en poder del sector público que están protegidos por derechos de terceros (datos personales, secreto comercial, propiedad intelectual) mediante entornos de tratamiento seguro y anonimización, además de crear los intermediarios de datos?',
    options: [
      'La Directiva NIS 2 (UE) 2022/2555',
      'La Directiva (UE) 2019/1024 de Datos Abiertos',
      'El Reglamento (UE) 2022/868 (Data Governance Act - DGA)',
      'El Reglamento (UE) 2023/2854 (Data Act)',
    ],
    correctIndex: 2,
    explanation:
      'El Data Governance Act (DGA, Reg. 2022/868) habilita la reutilización controlada de datos protegidos (que no pueden ser Open Data libre), regula a los proveedores de servicios de intermediación de datos y fomenta el altruismo de datos. El Data Act (2023/2854) regula datos de IoT/productos conectados, B2G y portabilidad cloud.',
    reference: 'Reglamento (UE) 2022/868 (Data Governance Act)',
  },
  {
    id: 'SPEC-E05-04',
    category: 'especifico',
    topicId: 'E05',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En España, ¿qué norma nacional regula con carácter básico la reutilización de la información del sector público (RISP), habiendo sido modificada por el Real Decreto-ley 24/2021 para transponer la Directiva (UE) 2019/1024?',
    options: [
      'Ley 19/2013, de transparencia, acceso a la información pública y buen gobierno',
      'Ley 37/2007, de 16 de noviembre, sobre reutilización de la información del sector público',
      'Ley 11/2007, de acceso electrónico de los ciudadanos a los servicios públicos',
      'Ley 56/2007, de medidas de impulso de la sociedad de la información',
    ],
    correctIndex: 1,
    explanation:
      'La Ley 37/2007 es la norma específica reguladora de la RISP en España (reformada por Ley 18/2015 y por el RDL 24/2021 para incorporar la Directiva 2019/1024).',
    reference: 'Ley 37/2007 y RDL 24/2021',
  },
  {
    id: 'SPEC-E05-05',
    category: 'especifico',
    topicId: 'E05',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué vocabulario estándar basado en RDF exige la Norma Técnica de Interoperabilidad de Reutilización de recursos de la información para describir los metadatos y federar catálogos de datos abiertos como el de la Junta de Andalucía con datos.gob.es?',
    options: [
      'DCAT-AP-ES (perfil de aplicación de DCAT)',
      'SCSP v3',
      'XBRL',
      'SICRES 3.0',
    ],
    correctIndex: 0,
    explanation:
      'DCAT (Data Catalog Vocabulary) y su perfil europeo/español DCAT-AP / DCAT-AP-ES permiten describir datasets y distribuciones de forma homogénea para su recolección automática (harvesting) hacia datos.gob.es y data.europa.eu.',
    reference: 'NTI de Reutilización de recursos de la información (Resolución 19/02/2013)',
  },
  {
    id: 'SPEC-E05-06',
    category: 'especifico',
    topicId: 'E05',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En la Comunidad Autónoma de Andalucía, ¿qué órgano independiente vela por el cumplimiento de las obligaciones de publicidad activa, resuelve las reclamaciones frente a denegaciones de acceso a la información pública y supervisa la protección de datos en el sector público andaluz según la Ley 1/2014?',
    options: [
      'La Cámara de Cuentas de Andalucía',
      'El Defensor del Pueblo Andaluz exclusivamente',
      'La Agencia Digital de Andalucía',
      'El Consejo de Transparencia y Protección de Datos de Andalucía',
    ],
    correctIndex: 3,
    explanation:
      'La Ley 1/2014, de 24 de junio, de Transparencia Pública de Andalucía creó el Consejo de Transparencia y Protección de Datos de Andalucía como autoridad independiente de control en ambas materias.',
    reference: 'Ley 1/2014, de 24 de junio, de Transparencia Pública de Andalucía',
  },
  {
    id: 'SPEC-E05-07',
    category: 'especifico',
    topicId: 'E05',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'De acuerdo con el Reglamento (UE) 2023/2854 (Data Act), ¿qué obligación introduce específicamente en relación con los servicios de procesamiento de datos (Cloud / Edge)?',
    options: [
      'Establece una tarifa plana única fijada por la Comisión Europea para el almacenamiento S3',
      'Prohíbe a las empresas privadas contratar servicios de nube pública fuera de España',
      'Obliga a eliminar obstáculos contractuales, comerciales y técnicos y suprimir gradualmente las comisiones de salida de datos (egress fees) para facilitar el cambio de proveedor cloud',
      'Exige que todo software cloud se publique obligatoriamente bajo licencia AGPLv3',
    ],
    correctIndex: 2,
    explanation:
      'El Capítulo VI del Data Act (Reg. 2023/2854) regula el cambio fluido entre proveedores de servicios de tratamiento de datos (switching), imponiendo transparencia, plazos máximos de migración y la eliminación progresiva de cargos por salida/cambio.',
    reference: 'Reglamento (UE) 2023/2854 (Data Act), Cap. VI',
  },

  // ==================== E06 (7 preguntas) ====================
  {
    id: 'SPEC-E06-01',
    category: 'especifico',
    topicId: 'E06',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'Según la norma ISO/IEC 14764 (y Métrica v3), cuando se modifica una aplicación informática en producción para adaptarla a un cambio normativo o a una nueva versión del sistema operativo/navegador, ¿qué tipo de mantenimiento se está realizando?',
    options: [
      'Mantenimiento preventivo',
      'Mantenimiento correctivo',
      'Mantenimiento adaptativo',
      'Mantenimiento perfectivo',
    ],
    correctIndex: 2,
    explanation:
      'Correctivo corrige defectos observados; Adaptativo modifica el software para seguir funcionando tras cambios en su entorno técnico o legal; Perfectivo mejora el rendimiento o añade nuevas funcionalidades; Preventivo mejora la mantenibilidad interna antes de que aparezcan fallos.',
    reference: 'ISO/IEC 14764 / Métrica v3',
  },
  {
    id: 'SPEC-E06-02',
    category: 'especifico',
    topicId: 'E06',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'En la organización de un Centro de Atención a Usuarios (CAU / Service Desk), ¿qué mide específicamente el indicador FCR (First Contact Resolution)?',
    options: [
      'El tiempo medio transcurrido desde la caída de un servidor hasta su restauración completa',
      'El porcentaje de incidencias o consultas resueltas íntegramente en la primera interacción con el usuario sin necesidad de escalado ni rellamadas',
      'El número total de cambios de emergencia aprobados al mes por el CAB',
      'La disponibilidad porcentual anual del servidor de correo corporativo',
    ],
    correctIndex: 1,
    explanation:
      'FCR (First Contact Resolution) mide la proporción de tickets resueltos en el primer contacto por el agente N1 del Service Desk/CAU, siendo un indicador clave de eficiencia y satisfacción de usuario (CSAT).',
    reference: 'Gestión de Service Desk / ITIL',
  },
  {
    id: 'SPEC-E06-03',
    category: 'especifico',
    topicId: 'E06',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En un Centro de Sistemas de Información maduro y conforme al ENS y auditoría interna, ¿por qué se exige la segregación estricta de funciones y entornos (Desarrollo, Preproducción, Producción)?',
    options: [
      'Para impedir que errores de programación, pruebas incompletas o cambios no autorizados comprometan la estabilidad operativa ni expongan datos personales reales en desarrollo',
      'Para evitar que los usuarios utilicen el Nivel 0 de autoservicio',
      'Porque el protocolo HTTP no permite ejecutar aplicaciones Java en el mismo CPD donde existe una base de datos',
      'Para duplicar innecesariamente el coste de licenciamiento de bases de datos',
    ],
    correctIndex: 0,
    explanation:
      'La segregación de entornos y de funciones evita cambios no probados en producción, protege los datos reales frente a accesos indebidos desde desarrollo (RGPD/ENS) y refuerza el control interno contra fraude o errores.',
    reference: 'ENS (RD 311/2022) / Controles generales de TI (ITGC)',
  },
  {
    id: 'SPEC-E06-04',
    category: 'especifico',
    topicId: 'E06',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En el ámbito de la calidad del software (QA), ¿en qué consiste el enfoque "Shift-Left Testing"?',
    options: [
      'Eliminar las pruebas funcionales automatizadas y delegarlas solo en los usuarios finales',
      'Externalizar el equipo de QA a una sede geográfica en distinta zona horaria',
      'Desplazar todas las pruebas exclusivamente al entorno de producción tras el lanzamiento',
      'Mover las actividades de verificación, pruebas unitarias, análisis estático (SAST) y pruebas de seguridad/accesibilidad a fases tempranas del ciclo de vida (requisitos y desarrollo)',
    ],
    correctIndex: 3,
    explanation:
      'Shift-Left Testing ("desplazar a la izquierda" en la línea temporal del ciclo de vida) detecta defectos y vulnerabilidades cuanto antes (en IDE y pipelines CI), donde su coste de corrección es órdenes de magnitud menor que en producción.',
    reference: 'DevSecOps y Calidad del Software (ISO/IEC 25000)',
  },
  {
    id: 'SPEC-E06-05',
    category: 'especifico',
    topicId: 'E06',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Dentro del enfoque SRE (Site Reliability Engineering) aplicado a la operación de un Centro de SI, ¿qué representa el término "Toil"?',
    options: [
      'El acuerdo de nivel de servicio firmado con los proveedores de telecomunicaciones',
      'La arquitectura de copias de seguridad inmutables fuera de sede',
      'El trabajo operativo manual, repetitivo, automatizable, táctico y carente de valor duradero que escala linealmente con el tamaño del servicio',
      'El presupuesto de error máximo permitido mensualmente a un microservicio',
    ],
    correctIndex: 2,
    explanation:
      'En SRE (Google), "toil" es la carga manual repetitiva y reactiva (ej. reiniciar procesos a mano o crear cuentas manualmente) que debe mantenerse por debajo del 50% del tiempo de los ingenieros SRE mediante automatización.',
    reference: 'Site Reliability Engineering (Beyer et al.)',
  },
  {
    id: 'SPEC-E06-06',
    category: 'especifico',
    topicId: 'E06',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué función ejerce el CAU dentro de la estructura de niveles de soporte (N0, N1, N2, N3) de un Centro de SI?',
    options: [
      'Actúa como Nivel 3 desarrollando parches en el código fuente del kernel Linux',
      'Actúa como Punto Único de Contacto (SPOC) en Nivel 1 registrando, categorizando, priorizando y resolviendo incidencias/peticiones de primer nivel o escalando a N2/N3',
      'Sustituye a la oficina de contratación administrativa en la adjudicación de hardware',
      'Audita bienalmente la conformidad con el Esquema Nacional de Seguridad',
    ],
    correctIndex: 1,
    explanation:
      'El CAU / Service Desk es el SPOC (Nivel 1), canalizando todas las comunicaciones de usuarios tras el autoservicio (N0), resolviendo el grueso de incidencias comunes y coordinando el escalado controlado hacia especialistas (N2) o ingeniería/fabricante (N3).',
    reference: 'ITIL 4 Service Desk',
  },
  {
    id: 'SPEC-E06-07',
    category: 'especifico',
    topicId: 'E06',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En la administración de Bases de Datos (DBA) dentro de un Centro de SI, ¿qué tarea corresponde al ámbito del diseño físico y tuning frente al diseño lógico?',
    options: [
      'La selección de índices (B-Tree, hash, bitmap), particionamiento de tablas, gestión de tablespaces, planes de ejecución y ajuste de memoria/caché del motor',
      'La redacción del Decreto regulador del procedimiento administrativo',
      'La definición de los principios de la Ley de Transparencia',
      'La identificación de entidades, atributos y relaciones conceptuales con los usuarios de negocio',
    ],
    correctIndex: 0,
    explanation:
      'El diseño lógico es independiente del motor (modelo relacional normalizado), mientras que el DBA en el nivel físico/interno optimiza índices, particiones, parámetros de memoria (SGA/shared_buffers), planes de ejecución y E/S.',
    reference: 'Organización de CSI / Administración de SGBD',
  },

  // ==================== E07 (7 preguntas) ====================
  {
    id: 'SPEC-E07-01',
    category: 'especifico',
    topicId: 'E07',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'Un proyecto de implantación de un nuevo módulo corporativo tiene un Presupuesto al Completar (BAC) de 200.000 €. A mitad de ejecución, el Valor Planificado (PV) es de 100.000 €, el Valor Ganado (EV) es de 80.000 € y el Coste Real (AC) es de 100.000 €. ¿Cuáles son el CPI y el SPI, y cuál es el diagnóstico?',
    options: [
      'CPI = 0,80 y SPI = 0,80; el proyecto lleva sobrecoste y retraso respecto al plan',
      'CPI = 0,80 y SPI = 1,00; el proyecto va en plazo pero con sobrecoste',
      'CPI = 1,00 y SPI = 0,80; el proyecto va en presupuesto pero con retraso',
      'CPI = 1,25 y SPI = 1,25; el proyecto va adelantado y bajo presupuesto',
    ],
    correctIndex: 0,
    explanation:
      'CPI = EV / AC = 80.000 / 100.000 = 0,80 (<1 implica sobrecoste: por cada euro gastado se obtienen 0,80 € de valor). SPI = EV / PV = 80.000 / 100.000 = 0,80 (<1 implica retraso frente al cronograma). Además, EAC típico = BAC / CPI = 250.000 €.',
    reference: 'PMI Practice Standard for Earned Value Management (EVM)',
  },
  {
    id: 'SPEC-E07-02',
    category: 'especifico',
    topicId: 'E07',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'En una red PERT, una actividad crítica tiene una duración optimista (O) de 4 días, más probable (M) de 7 días y pesimista (P) de 16 días. ¿Cuál es su duración esperada (t_e) y su desviación típica (sigma)?',
    options: [
      't_e = 9 días; sigma = 4 días',
      't_e = 8 días; sigma = 3 días',
      't_e = 9 días; sigma = 2 días',
      't_e = 8 días; sigma = 2 días',
    ],
    correctIndex: 3,
    explanation:
      'Duración esperada PERT: t_e = (O + 4M + P) / 6 = (4 + 28 + 16) / 6 = 48 / 6 = 8 días. Desviación típica: sigma = (P - O) / 6 = (16 - 4) / 6 = 12 / 6 = 2 días.',
    reference: 'Técnica PERT de estimación por tres puntos',
  },
  {
    id: 'SPEC-E07-03',
    category: 'especifico',
    topicId: 'E07',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'Para acortar la duración de un proyecto retrasado sin reducir su alcance, el Jefe de Proyecto decide ejecutar en paralelo dos fases que originalmente estaban planificadas de forma secuencial (análisis de módulos independientes y desarrollo parcial). ¿Cómo se denomina esta técnica de compresión del cronograma y cuál es su principal riesgo?',
    options: [
      'Desglose EDT; su principal riesgo es incumplir la regla del 100%',
      'Crashing; su principal riesgo es no poder contratar más recursos',
      'Fast Tracking (ejecución rápida); su principal riesgo es el retrabajo y el incremento de errores por solapamiento',
      'Nivelación de recursos; su principal riesgo es alargar el camino crítico',
    ],
    correctIndex: 2,
    explanation:
      'Fast Tracking solapa actividades secuenciales para ganar tiempo sin añadir recursos inicialmente, pero aumenta la probabilidad de retrabajo si cambian especificaciones tempranas. Crashing añade recursos a tareas críticas aumentando el coste.',
    reference: 'PMI PMBOK Guide — Gestión del Cronograma',
  },
  {
    id: 'SPEC-E07-04',
    category: 'especifico',
    topicId: 'E07',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En la metodología PRINCE2, ¿en qué consiste el principio de "Gestión por excepción"?',
    options: [
      'En ignorar los riesgos poco probables hasta que se materializan en producción',
      'En delegar autoridad de decisión desde un nivel de gestión al inferior fijando tolerancias (tiempo, coste, alcance, calidad, riesgo, beneficio), escalando solo cuando se prevé superarlas',
      'En aprobar todos los proyectos sin Caso de Negocio cuando son urgentes',
      'En permitir que el equipo técnico modifique libremente el presupuesto del contrato sin control de la Junta de Proyecto',
    ],
    correctIndex: 1,
    explanation:
      'La gestión por excepción evita reuniones innecesarias de la Junta de Proyecto: el Jefe de Proyecto gestiona el día a día dentro de márgenes de tolerancia definidos y solo eleva un Informe de Excepción si se prevé rebasar dichas tolerancias.',
    reference: 'PRINCE2 — 7 Principios',
  },
  {
    id: 'SPEC-E07-05',
    category: 'especifico',
    topicId: 'E07',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En el método CPM (Critical Path Method), ¿qué diferencia existe entre Holgura Total y Holgura Libre de una actividad?',
    options: [
      'La Holgura Total mide cuánto puede retrasarse una tarea sin retrasar la fecha de fin del proyecto, mientras que la Holgura Libre mide cuánto puede retrasarse sin retrasar el inicio temprano (ES) de ninguna sucesora',
      'Las actividades del camino crítico tienen Holgura Libre positiva pero Holgura Total negativa',
      'La Holgura Libre solo existe en diagramas de Gantt y nunca en grafos PERT/CPM',
      'La Holgura Total es siempre menor que la Holgura Libre',
    ],
    correctIndex: 0,
    explanation:
      'Holgura Total = LS - ES = LF - EF. Si una tarea consume toda su holgura total, puede consumir la holgura de tareas sucesoras aunque no retrase el fin del proyecto. La Holgura Libre (= min(ES_sucesoras) - EF_actual) no afecta a ninguna sucesora.',
    reference: 'CPM (Critical Path Method)',
  },
  {
    id: 'SPEC-E07-06',
    category: 'especifico',
    topicId: 'E07',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En una matriz de asignación de responsabilidades RACI aplicada a un entregable del proyecto, ¿qué regla estricta debe cumplirse para evitar ambigüedad en la rendición de cuentas?',
    options: [
      'Ninguna persona puede ser "R" (Responsible) y "A" (Accountable) simultáneamente en tareas pequeñas',
      'La letra "I" (Informed) significa quien implementa técnicamente el entregable',
      'Todas las personas del equipo deben figurar como "A" (Accountable)',
      'Debe existir exactamente una sola "A" (Accountable / Aprobador último) por cada actividad o entregable',
    ],
    correctIndex: 3,
    explanation:
      'RACI significa Responsible (ejecuta), Accountable (rinde cuentas y aprueba, exactamente uno por fila), Consulted (comunicación bidireccional) e Informed (comunicación unidireccional).',
    reference: 'PMI PMBOK — Gestión de Recursos',
  },
  {
    id: 'SPEC-E07-07',
    category: 'especifico',
    topicId: 'E07',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Si un proyecto con BAC = 120.000 € presenta actualmente EV = 60.000 €, AC = 75.000 € y se considera que la desviación de costes sufrida se debió a un incidente puntual atípico que NO volverá a repetirse en el resto del proyecto, ¿cuál es la Estimación a la Conclusión (EAC) más adecuada según EVM?',
    options: [
      'EAC = 96.000 €',
      'EAC = 150.000 € (usando BAC / CPI)',
      'EAC = 135.000 € (usando AC + (BAC - EV))',
      'EAC = 120.000 € (manteniendo BAC original)',
    ],
    correctIndex: 2,
    explanation:
      'Cuando la varianza pasada se considera atípica (el trabajo restante se ejecutará al rendimiento presupuestado originalmente CPI=1), se aplica EAC = AC + (BAC - EV) = 75.000 + (120.000 - 60.000) = 135.000 €. Si la tendencia de CPI (0,8) continuase, sería BAC / CPI = 150.000 €.',
    reference: 'EVM Forecasting (PMI)',
  },

  // ==================== E08 (7 preguntas) ====================
  {
    id: 'SPEC-E08-01',
    category: 'especifico',
    topicId: 'E08',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'En la gestión de servicios de TI (ITIL), cuando el departamento TIC firma un acuerdo con el equipo interno de redes y bases de datos para garantizar los tiempos internos necesarios que permitan cumplir el SLA comprometido con una Consejería, ¿qué documento está formalizando?',
    options: [
      'Un RFC (Request For Change)',
      'Un UC (Underpinning Contract)',
      'Un OLA (Operational Level Agreement)',
      'Una KEDB (Known Error Database)',
    ],
    correctIndex: 2,
    explanation:
      'El SLA se acuerda entre el proveedor TI y el cliente/negocio; el OLA (Acuerdo de Nivel Operacional) se firma internamente entre distintas áreas o equipos del propio proveedor TI; y el UC (Underpinning Contract) se firma con un proveedor externo.',
    reference: 'ITIL / ISO/IEC 20000-1',
  },
  {
    id: 'SPEC-E08-02',
    category: 'especifico',
    topicId: 'E08',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'Según ITIL 4, ¿cuál es el objetivo primordial de la práctica de "Gestión de Incidentes" (Incident Management) frente a la "Gestión de Problemas" (Problem Management)?',
    options: [
      'Gestión de Incidentes busca eliminar definitivamente la causa raíz mediante refactorización de código, mientras Gestión de Problemas atiende llamadas telefónicas',
      'Gestión de Incidentes busca restaurar la operación normal del servicio lo antes posible minimizando el impacto negativo, mientras Gestión de Problemas investiga y gestiona la causa raíz de uno o más incidentes',
      'Ambas prácticas tienen exactamente el mismo propósito y se unificaron en ITIL 4 bajo el nombre de Service Desk',
      'Gestión de Problemas solo actúa ante peticiones estándar de alta de usuario',
    ],
    correctIndex: 1,
    explanation:
      'Un incidente es una interrupción o degradación no planificada de un servicio; su gestión prioriza restaurar el servicio rápido (aunque sea aplicando una solución temporal/workaround). La Gestión de Problemas analiza causas raíz, mantiene errores conocidos (KEDB) y propone soluciones permanentes.',
    reference: 'ITIL 4 Foundation — Prácticas de gestión de servicios',
  },
  {
    id: 'SPEC-E08-03',
    category: 'especifico',
    topicId: 'E08',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'En el marco COBIT 2019 de ISACA, ¿cómo se estructuran los 40 objetivos de gobierno y gestión?',
    options: [
      'En 1 dominio de Gobierno (EDM, con 5 objetivos) y 4 dominios de Gestión (APO, BAI, DSS y MEA, sumando 35 objetivos)',
      'En 34 prácticas clasificadas en generales, de servicio y técnicas',
      'En 5 grupos de procesos de proyecto y 10 áreas de conocimiento',
      'En 4 dominios (Plan, Build, Run, Monitor) heredados de COBIT 4.1',
    ],
    correctIndex: 0,
    explanation:
      'COBIT 2019 separa explícitamente Gobierno (EDM: Evaluar, Dirigir y Monitorizar, 5 objetivos) de Gestión (APO: 14, BAI: 11, DSS: 6 y MEA: 4), totalizando 40 objetivos.',
    reference: 'COBIT 2019 Framework (ISACA)',
  },
  {
    id: 'SPEC-E08-04',
    category: 'especifico',
    topicId: 'E08',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Si un sistema crítico de la Junta de Andalucía tiene comprometido un SLA de disponibilidad del 99,9% ("tres nueves") anual en régimen 24x7 (8.760 horas/año), ¿cuál es el tiempo máximo aproximado de indisponibilidad anual permitido sin incumplir el SLA?',
    options: [
      '87,6 horas al año',
      '5,26 minutos al año',
      '52,6 minutos al año',
      '8,76 horas al año',
    ],
    correctIndex: 3,
    explanation:
      'Un 0,1% de 8.760 horas equivale a 8,76 horas anuales (~43,8 minutos al mes). Cuatro nueves (99,99%) corresponden al 0,01% = 0,876 horas = ~52,56 minutos al año; cinco nueves (99,999%) = ~5,26 minutos al año.',
    reference: 'Métricas de Disponibilidad y SLAs',
  },
  {
    id: 'SPEC-E08-05',
    category: 'especifico',
    topicId: 'E08',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En la práctica de Habilitación del Cambio (Change Enablement) de ITIL 4, ¿qué tipo de cambio está preautorizado por ser de bajo riesgo, repetitivo y seguir un procedimiento documentado?',
    options: [
      'Cambio de emergencia',
      'Cambio normal',
      'Cambio estándar',
      'Cambio arquitectónico mayor',
    ],
    correctIndex: 2,
    explanation:
      'ITIL 4 clasifica los cambios en: Estándar (preautorizados, bajo riesgo, frecuentes), Normales (requieren evaluación y autorización por autoridad de cambios/CAB según su riesgo) y de Emergencia (requieren aprobación acelerada ECAB para resolver incidentes críticos o parches urgentes).',
    reference: 'ITIL 4 — Change Enablement',
  },
  {
    id: 'SPEC-E08-06',
    category: 'especifico',
    topicId: 'E08',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Cuáles son las seis actividades de la Cadena de Valor del Servicio (SVC) en el núcleo del Sistema de Valor del Servicio de ITIL 4?',
    options: [
      'Registro, Categorización, Priorización, Diagnóstico, Resolución y Cierre',
      'Planificar, Mejorar, Involucrar (Engage), Diseño y Transición, Obtener/Construir, y Entregar y Soportar',
      'Estrategia, Diseño, Transición, Operación y Mejora Continua',
      'Evaluar, Dirigir, Monitorizar, Alinear, Construir y Medir',
    ],
    correctIndex: 1,
    explanation:
      'La SVC de ITIL 4 reemplaza el ciclo de vida secuencial de ITIL v3 (Estrategia, Diseño, Transición, Operación, Mejora) por 6 actividades combinables en flujos de valor: Plan, Improve, Engage, Design & Transition, Obtain/Build, Deliver & Support.',
    reference: 'ITIL 4 Service Value Chain',
  },
  {
    id: 'SPEC-E08-07',
    category: 'especifico',
    topicId: 'E08',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué expresa la métrica MTBF frente a MTTR en la fiabilidad de una infraestructura TIC?',
    options: [
      'MTBF es el tiempo medio entre fallos y MTTR el tiempo medio de reparación/restauración; la disponibilidad teórica es A = MTBF / (MTBF + MTTR)',
      'MTBF solo aplica a software en contenedores y MTTR solo a discos NVMe',
      'A mayor MTTR y menor MTBF, mayor es la disponibilidad del sistema',
      'MTBF mide el tiempo medio de restauración tras un fallo y MTTR el número máximo de usuarios concurrentes',
    ],
    correctIndex: 0,
    explanation:
      'Para maximizar la disponibilidad A = MTBF / (MTBF + MTTR), debemos maximizar el MTBF (robustez/fiabilidad entre caídas) y minimizar el MTTR (velocidad de recuperación).',
    reference: 'Ingeniería de Fiabilidad y Métricas ITSM/SRE',
  },

  // ==================== E09 (7 preguntas) ====================
  {
    id: 'SPEC-E09-01',
    category: 'especifico',
    topicId: 'E09',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'De acuerdo con el artículo 31 del Real Decreto 311/2022, por el que se regula el Esquema Nacional de Seguridad (ENS), ¿con qué periodicidad ordinaria mínima deben someterse a auditoría los sistemas de información en su ámbito de aplicación?',
    options: [
      'Al menos cada dos años, y con carácter extraordinario siempre que se realicen modificaciones sustanciales en el sistema',
      'Cada cuatro años coincidiendo con el ciclo presupuestario plurianual',
      'Únicamente cuando se produzca una brecha de seguridad notificada a la AEPD',
      'Cada año natural de forma obligatoria para todas las categorías',
    ],
    correctIndex: 0,
    explanation:
      'El art. 31 del RD 311/2022 establece que los sistemas de información serán objeto de una auditoría regular ordinaria, al menos cada dos años, que verifique el cumplimiento de los requerimientos del ENS, así como extraordinaria ante modificaciones sustanciales.',
    reference: 'RD 311/2022 (ENS), art. 31 y Guía CCN-STIC-802',
  },
  {
    id: 'SPEC-E09-02',
    category: 'especifico',
    topicId: 'E09',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'En relación con la auditoría y certificación de conformidad con el ENS (RD 311/2022), ¿qué ocurre con los sistemas de información clasificados en categoría BÁSICA?',
    options: [
      'Requieren obligatoriamente auditoría externa por entidad acreditada ENAC con carácter anual',
      'Deben migrar obligatoriamente a Nube SARA antes de emitir la Declaración de Conformidad',
      'Están exentos de cumplir el ENS por completo',
      'Pueden sustituir la auditoría formal por una autoevaluación documentada que determine el cumplimiento de las medidas aplicables',
    ],
    correctIndex: 3,
    explanation:
      'Según el Anexo III y art. 31/38 del ENS (y CCN-STIC-802/809), los sistemas de categoría BÁSICA pueden realizar una autoevaluación (emitiendo Declaración de Conformidad), mientras que los de categoría MEDIA y ALTA requieren auditoría formal (y Certificación de Conformidad).',
    reference: 'RD 311/2022 (ENS), Anexo III y CCN-STIC-802',
  },
  {
    id: 'SPEC-E09-03',
    category: 'especifico',
    topicId: 'E09',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En auditoría informática (ISACA / ITAF), si un auditor cruza mediante un script SQL el 100% de los abonos realizados en nómina contra la tabla de empleados activos para detectar pagos improcedentes o duplicados, ¿qué está ejecutando?',
    options: [
      'Un análisis cualitativo de madurez COBIT',
      'Una prueba de cumplimiento mediante entrevista',
      'Una prueba sustantiva apoyada en CAATs (Computer Assisted Audit Techniques)',
      'Un control preventivo de acceso lógico',
    ],
    correctIndex: 2,
    explanation:
      'Las pruebas sustantivas verifican directamente la exactitud e integridad de los saldos o transacciones (frente a las de cumplimiento que verifican si opera el control). Hacerlo con scripts/software sobre toda la población es una técnica CAAT.',
    reference: 'ISACA ITAF — Evidencia y Técnicas de Auditoría (CAATs)',
  },
  {
    id: 'SPEC-E09-04',
    category: 'especifico',
    topicId: 'E09',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Cuál de los siguientes NO figura entre los siete principios de auditoría establecidos por la norma UNE-EN ISO 19011:2018?',
    options: [
      'Enfoque basado en riesgos y Debido cuidado profesional',
      'Corrección técnica directa por parte del auditor de los sistemas auditados durante la inspección',
      'Independencia y Enfoque basado en la evidencia',
      'Integridad y Presentación imparcial',
    ],
    correctIndex: 1,
    explanation:
      'Los 7 principios de ISO 19011 son: Integridad, Presentación imparcial, Debido cuidado profesional, Confidencialidad, Independencia, Enfoque basado en la evidencia y Enfoque basado en riesgos. El auditor NUNCA debe modificar/corregir sistemas auditados ni diseñar controles que audita.',
    reference: 'UNE-EN ISO 19011:2018, apartado 4',
  },
  {
    id: 'SPEC-E09-05',
    category: 'especifico',
    topicId: 'E09',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En una auditoría de seguridad informática, la separación entre un control Preventivo, uno Detectivo y uno Correctivo es fundamental. ¿Cuál de los siguientes ejemplos corresponde a un control DETECTIVO?',
    options: [
      'Un sistema SIEM que correlaciona logs y genera una alerta tras múltiples intentos fallidos de acceso privilegiado',
      'La restauración de una copia de seguridad inmutable tras un incidente',
      'La obligatoriedad de tarjeta criptográfica con PIN para iniciar sesión',
      'Una lista de control de acceso (ACL) en un firewall que bloquea tráfico entrante no autorizado',
    ],
    correctIndex: 0,
    explanation:
      'Preventivo impide que ocurra el evento (firewall, MFA); Detectivo identifica el evento cuando ocurre o ha ocurrido (SIEM, IDS, revisión de logs, CCTV); Correctivo repara o restaura tras el incidente (backup, parcheo de emergencia).',
    reference: 'Controles de Auditoría de SI (ISACA / COBIT)',
  },
  {
    id: 'SPEC-E09-06',
    category: 'especifico',
    topicId: 'E09',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En el modelo de las Tres Líneas de defensa/aseguramiento del Instituto de Auditores Internos (IIA), ¿qué línea ocupa la función de Auditoría Interna TIC?',
    options: [
      'Cuarta línea (exclusivamente los proveedores externos de software)',
      'Primera línea (gestión operativa directa de los sistemas)',
      'Segunda línea (funciones de cumplimiento normativo, gestión de riesgos y Responsable de Seguridad ENS)',
      'Tercera línea (aseguramiento objetivo e independiente sobre la eficacia del gobierno, riesgos y controles)',
    ],
    correctIndex: 3,
    explanation:
      'En el modelo del IIA: 1ª línea = dirección operativa que posee y gestiona los riesgos; 2ª línea = supervisión de riesgos/seguridad/cumplimiento (ej. RPO/CISO); 3ª línea = Auditoría Interna independiente que reporta al máximo órgano.',
    reference: 'Modelo de las Tres Líneas (IIA)',
  },
  {
    id: 'SPEC-E09-07',
    category: 'especifico',
    topicId: 'E09',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En el marco de la auditoría informática forense y la preservación de evidencias digitales, ¿qué finalidad técnica tienen el bloqueador de escritura hardware y el cálculo inmediato de un hash criptográfico (ej. SHA-256)?',
    options: [
      'Anonimizar automáticamente los datos personales del disco duro intervenido',
      'Comprimir los ficheros del servidor para ahorrar espacio en cinta LTO',
      'Garantizar la integridad inalterada de la evidencia original y sustentar la cadena de custodia ante un tribunal',
      'Acelerar el rendimiento del sistema de archivos ext4 durante las horas punta',
    ],
    correctIndex: 2,
    explanation:
      'El bloqueador de escritura impide alterar metadatos o bloques del soporte original durante la adquisición bit a bit, y el hash SHA-256 demuestra matemáticamente que la copia de trabajo es idéntica a la evidencia intervenida.',
    reference: 'Análisis Forense y Cadena de Custodia (UNE 71505 / ISO/IEC 27037)',
  },

  // ==================== E10 (7 preguntas) ====================
  {
    id: 'SPEC-E10-01',
    category: 'especifico',
    topicId: 'E10',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'Según el Texto Refundido de la Ley de Propiedad Intelectual (RDL 1/1996, arts. 95-104), ¿cómo se protegen jurídicamente los programas de ordenador en España?',
    options: [
      'Como secreto industrial sin plazo de protección frente a la copia por terceros',
      'Exclusivamente mediante patente de invención ante la OEPM por un plazo de 20 años',
      'Mediante derechos de autor (propiedad intelectual como obras literarias), protegiendo la expresión del código pero no las ideas o principios subyacentes',
      'Mediante marca comercial registrada por un plazo renovable de 10 años',
    ],
    correctIndex: 2,
    explanation:
      'El Título VII del Libro I del TRLPI (RDL 1/1996) protege los programas de ordenador mediante derechos de autor (arts. 95-104). La Ley 24/2015 de Patentes excluye expresamente los programas de ordenador "como tales". Tampoco protege el TRLPI las ideas o algoritmos abstractos.',
    reference: 'RDL 1/1996 (TRLPI), arts. 95-104',
  },
  {
    id: 'SPEC-E10-02',
    category: 'especifico',
    topicId: 'E10',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué característica jurídica distingue específicamente a la licencia de software libre AGPLv3 (Affero GPL v3) frente a la GPLv3 tradicional?',
    options: [
      'AGPLv3 permite cerrar el código fuente derivado en productos comerciales sin publicarlo',
      'AGPLv3 obliga a poner a disposición el código fuente modificado también cuando el usuario interactúa remotamente con el programa a través de una red (SaaS), aunque no se distribuyan binarios',
      'AGPLv3 prohíbe el uso del software en empresas privadas con ánimo de lucro',
      'AGPLv3 es una licencia permisiva equivalente a MIT pero redactada por la Comisión Europea',
    ],
    correctIndex: 1,
    explanation:
      'La GPLv3 tradicional solo activa la obligación copyleft al "distribuir/transmitir" el programa. AGPLv3 cierra el llamado "vacío ASP/SaaS" obligando a ofrecer el código fuente completo correspondiente cuando se presta servicio en red con versiones modificadas.',
    reference: 'GNU Affero General Public License v3 (FSF)',
  },
  {
    id: 'SPEC-E10-03',
    category: 'especifico',
    topicId: 'E10',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'Al comparar los servidores web Apache HTTP Server y Nginx, ¿cuál de las siguientes afirmaciones técnicas es correcta?',
    options: [
      'Nginx utiliza una arquitectura asíncrona dirigida por eventos (non-blocking) con un consumo muy reducido de memoria ante alta concurrencia, mientras Apache emplea módulos MPM (Prefork, Worker, Event)',
      'Apache HTTP Server solo funciona en Windows Server y Nginx solo en Linux',
      'Nginx no puede actuar como proxy inverso ni realizar terminación TLS',
      'Nginx lee archivos de configuración distribuidos .htaccess en cada directorio por defecto, mientras Apache los prohíbe',
    ],
    correctIndex: 0,
    explanation:
      'Nginx basa su alta escalabilidad (C10K) en un bucle de eventos asíncrono por worker sin crear un hilo/proceso por conexión y renuncia intencionadamente a .htaccess para evitar lecturas de disco por petición. Apache ofrece gran modularidad (MPM Prefork, Worker, Event) y soporte .htaccess.',
    reference: 'Arquitectura de Servidores Web (Apache HTTP / Nginx)',
  },
  {
    id: 'SPEC-E10-04',
    category: 'especifico',
    topicId: 'E10',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Conforme al artículo 97.4 del TRLPI (RDL 1/1996), cuando un trabajador asalariado o funcionario crea un programa de ordenador en el ejercicio de las funciones que le han sido confiadas o siguiendo instrucciones de su empresario/Administración, ¿a quién corresponde la titularidad de los derechos de explotación?',
    options: [
      'Al dominio público automáticamente desde el momento de la compilación',
      'Al 50% entre el trabajador y el fabricante del compilador utilizado',
      'Al trabajador al 100%, debiendo la Administración pagarle regalías por cada instalación',
      'Exclusivamente al empresario (o Administración), salvo pacto en contrario',
    ],
    correctIndex: 3,
    explanation:
      'El art. 97.4 del TRLPI atribuye la titularidad exclusiva de los derechos de explotación al empresario cuando el programa sea creado por un trabajador asalariado en el ejercicio de sus funciones o siguiendo sus instrucciones, salvo pacto en contrario.',
    reference: 'RDL 1/1996 (TRLPI), art. 97.4',
  },
  {
    id: 'SPEC-E10-05',
    category: 'especifico',
    topicId: 'E10',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Entre las licencias de código abierto permisivas, ¿qué añade expresamente la licencia Apache 2.0 respecto a las licencias MIT y BSD clásicas?',
    options: [
      'La obligación de traducir la interfaz a todas las lenguas de la Unión Europea',
      'Una cláusula de copyleft fuerte que impide enlazarla con código propietario',
      'Una concesión expresa de derechos de patente por los contribuyentes y una cláusula de terminación en caso de litigio de patentes',
      'La prohibición de uso para fines militares o gubernamentales',
    ],
    correctIndex: 2,
    explanation:
      'Apache 2.0 sigue siendo una licencia permisiva (compatible con derivados propietarios), pero incluye explícitamente una concesión de patentes (patent grant), cláusula defensiva ante demandas de patentes y obligación de conservar el archivo NOTICE.',
    reference: 'Apache License, Version 2.0',
  },
  {
    id: 'SPEC-E10-06',
    category: 'especifico',
    topicId: 'E10',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué norma técnica ISO estandariza el formato abierto ODF (OpenDocument Format, usado por defecto en LibreOffice) frente al estándar OOXML de Microsoft Office?',
    options: [
      'ISO 9001 (ODF) frente a ISO 19011 (OOXML)',
      'ISO/IEC 26300 (ODF) frente a ISO/IEC 29500 (OOXML)',
      'ISO/IEC 19005 (ODF) frente a ISO/IEC 27001 (OOXML)',
      'ISO/IEC 14764 (ODF) frente a ISO/IEC 20000 (OOXML)',
    ],
    correctIndex: 1,
    explanation:
      'ODF está estandarizado bajo ISO/IEC 26300 (.odt, .ods, .odp) y OOXML bajo ISO/IEC 29500 (.docx, .xlsx, .pptx). Por su parte, ISO 19005 define PDF/A para preservación documental a largo plazo.',
    reference: 'Catálogo de Estándares ENI / ISO-IEC',
  },
  {
    id: 'SPEC-E10-07',
    category: 'especifico',
    topicId: 'E10',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En el servidor web Microsoft IIS (Internet Information Services), ¿cómo se denominan las unidades lógicas de aislamiento que agrupan una o más aplicaciones web asignándoles sus propios procesos de trabajo (w3wp.exe) e identidad de ejecución?',
    options: [
      'Application Pools (Grupos de aplicaciones)',
      'MPM Prefork Daemons',
      'VirtualHosts .htaccess',
      'Namespaces cgroups',
    ],
    correctIndex: 0,
    explanation:
      'Microsoft IIS recibe las peticiones a través del driver en modo kernel HTTP.sys y las enruta a Application Pools aislados, cada uno ejecutado por uno o más procesos de trabajo w3wp.exe en modo usuario.',
    reference: 'Arquitectura Microsoft IIS',
  },

  // ==================== E11 (7 preguntas) ====================
  {
    id: 'SPEC-E11-01',
    category: 'especifico',
    topicId: 'E11',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'De acuerdo con los artículos 16 y 17 de la Ley 9/2017, de Contratos del Sector Público (LCSP), ¿cómo se califican respectivamente la adquisición de licencias de software estándar ("en paquete") y el contrato para el desarrollo a medida de un programa de ordenador?',
    options: [
      'La adquisición de software estándar es un contrato de suministro y la de programas de ordenador desarrollados a medida es un contrato de servicios',
      'La adquisición de software estándar es contrato de servicios y el desarrollo a medida es contrato de concesión de obra',
      'Ambos se califican como contratos patrimoniales privados excluidos de la LCSP',
      'Ambos se califican siempre como contratos de suministro',
    ],
    correctIndex: 0,
    explanation:
      'El art. 16.3.b) de la LCSP considera suministro la adquisición y arrendamiento de equipos y sistemas de telecomunicaciones o para el tratamiento de la información y programas de ordenador estándar, A EXCEPCIÓN de los contratos de adquisición de programas de ordenador desarrollados a medida, que se considerarán contratos de servicios (art. 17).',
    reference: 'Ley 9/2017 (LCSP), arts. 16 y 17',
  },
  {
    id: 'SPEC-E11-02',
    category: 'especifico',
    topicId: 'E11',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'Según el artículo 145.4 de la LCSP, en los contratos de servicios que tengan por objeto prestaciones de carácter intelectual (como consultoría tecnológica compleja, arquitectura o desarrollo de software), ¿qué peso mínimo deben representar los criterios relacionados con la calidad en la adjudicación?',
    options: [
      'Exactamente el 100%, estando prohibido valorar el precio',
      'No existe mínimo legal en la LCSP para prestaciones intelectuales',
      'Al menos el 25% de la puntuación total',
      'Al menos el 51% de la puntuación asignable en la valoración de las ofertas',
    ],
    correctIndex: 3,
    explanation:
      'El art. 145.4 LCSP establece que en los contratos que tengan por objeto prestaciones de carácter intelectual, los criterios relacionados con la calidad deberán representar, al menos, el 51 por ciento de la puntuación asignable en la valoración de las ofertas.',
    reference: 'Ley 9/2017 (LCSP), art. 145.4',
  },
  {
    id: 'SPEC-E11-03',
    category: 'especifico',
    topicId: 'E11',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'Respecto a la factura electrónica en el sector público (Ley 25/2013, formato Facturae y puntos de entrada FACe / PUEF de la Junta de Andalucía), ¿qué tres códigos DIR3 son obligatorios para identificar al destinatario de la factura?',
    options: [
      'NIF del contratista, Código SCSP y Código SICRES',
      'Código CPV, Código NUTS y Código IBAN',
      'Oficina Contable, Órgano Gestor y Unidad Tramitadora',
      'Registro de Entrada, Secretaría General y Mesa de Contratación',
    ],
    correctIndex: 2,
    explanation:
      'Toda factura electrónica remitida a través de FACe o del PUEF de la Junta de Andalucía requiere identificar mediante DIR3 la tripleta orgánica: Oficina Contable (OC), Órgano Gestor (OG) y Unidad Tramitadora (UT).',
    reference: 'Ley 25/2013 y Orden de 29/01/2015 (PUEF Junta de Andalucía)',
  },
  {
    id: 'SPEC-E11-04',
    category: 'especifico',
    topicId: 'E11',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En los mecanismos de racionalización técnica de la contratación (LCSP, arts. 218-230), ¿qué ventaja distintiva ofrece un Sistema Dinámico de Adquisición (SDA) frente a un Acuerdo Marco tradicional?',
    options: [
      'El SDA permite adjudicar contratos sin ningún pliego previo ni publicidad en el perfil del contratante',
      'El SDA es íntegramente electrónico y permanece abierto durante toda su vigencia para que cualquier nuevo empresario que cumpla los criterios de solvencia pueda incorporarse en cualquier momento',
      'El SDA tiene una duración máxima de 6 meses improrrogables, frente a los 10 años del Acuerdo Marco',
      'El SDA solo puede usarse para contratos menores inferiores a 15.000 €',
    ],
    correctIndex: 1,
    explanation:
      'A diferencia del Acuerdo Marco (que cierra el número de empresas adjudicatarias tras la licitación inicial), el SDA permanece abierto permanentemente a nuevos operadores económicos cualificados durante toda su vigencia, resultando idóneo para mercados TIC dinámicos.',
    reference: 'Ley 9/2017 (LCSP), arts. 223-226',
  },
  {
    id: 'SPEC-E11-05',
    category: 'especifico',
    topicId: 'E11',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En la Junta de Andalucía, ¿cuál es el sistema de información corporativo específico utilizado para tramitar y someter a informe técnico preceptivo de la ADA los expedientes de contratación de bienes y servicios informáticos?',
    options: [
      'INFOCOR',
      'PUEF',
      'Diraya',
      'Consigna',
    ],
    correctIndex: 0,
    explanation:
      'INFOCOR es el sistema corporativo de contratación informática de la Junta de Andalucía, a través del cual se canalizan las solicitudes de informe preceptivo y supervisión técnica de la contratación TIC conforme a la normativa autonómica.',
    reference: 'Orden de contratación TIC / Decreto 128/2021 JA',
  },
  {
    id: 'SPEC-E11-06',
    category: 'especifico',
    topicId: 'E11',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Según el artículo 118 de la Ley 9/2017 (LCSP), ¿cuál es el importe máximo (IVA excluido) de un contrato menor de suministro o de servicios, y cuál su duración máxima?',
    options: [
      'Inferior a 60.000 € y duración máxima de 4 años',
      'Inferior a 100.000 € cuando el objeto sea software libre',
      'Inferior a 40.000 € y duración máxima de 2 años prorrogables',
      'Inferior a 15.000 € y duración no superior a 1 año sin posibilidad de prórroga',
    ],
    correctIndex: 3,
    explanation:
      'Para suministros y servicios el contrato menor debe tener valor estimado inferior a 15.000 € (40.000 € es para obras), no pudiendo tener duración superior a un año ni ser objeto de prórroga (art. 29.8 LCSP).',
    reference: 'Ley 9/2017 (LCSP), arts. 29.8 y 118',
  },
  {
    id: 'SPEC-E11-07',
    category: 'especifico',
    topicId: 'E11',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué exigencia establece la LCSP (art. 308.2) para evitar la cesión ilegal de trabajadores en los contratos de servicios TIC (como factorías de desarrollo o soporte)?',
    options: [
      'Que el contrato se facture exclusivamente por horas presenciales sin entregables ni SLAs',
      'Que el personal de la empresa adjudicataria ocupe puestos en la RPT funcionarial de la Consejería',
      'Que a la extinción del contrato no pueda producirse la consolidación del personal contratista como empleado público y que la entidad pública se abstenga de ejercer facultades directivas y organizativas propias del empresario sobre los trabajadores de la contrata',
      'Que todos los desarrolladores externos trabajen obligatoriamente con el mismo correo y horario fichado que el personal funcionario bajo órdenes directas del jefe de servicio',
    ],
    correctIndex: 2,
    explanation:
      'El art. 308.2 LCSP y las instrucciones de contratación pública obligan a respetar la autonomía organizativa del contratista, midiendo la ejecución por resultados/entregables/SLAs y canalizando instrucciones a través del coordinador del adjudicatario (Responsable del Contrato art. 62 <-> Coordinador técnico de la contrata).',
    reference: 'Ley 9/2017 (LCSP), arts. 62 y 308.2',
  },

  // ==================== E12 (7 preguntas) ====================
  {
    id: 'SPEC-E12-01',
    category: 'especifico',
    topicId: 'E12',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'En la gestión corporativa de dispositivos móviles, ¿qué modelo corresponde al acrónimo COPE (Corporately Owned, Personally Enabled)?',
    options: [
      'El empleado compra el dispositivo con subvención pública y lo dona a la Administración al jubilarse',
      'El dispositivo es propiedad personal del empleado, quien lo utiliza para trabajar sin perfil separado',
      'El dispositivo es propiedad de la organización, pero se permite al empleado su uso personal simultáneo manteniendo separación lógica (ej. perfil de trabajo) de datos corporativos y personales',
      'El dispositivo es propiedad de la organización y está bloqueado estrictamente para uso profesional exclusivo sin apps personales',
    ],
    correctIndex: 2,
    explanation:
      'BYOD: propiedad del empleado; CYOD: empleado elige de catálogo y compra/usa; COPE: propiedad corporativa con uso personal habilitado y contenedorización/perfil de trabajo; COBO: propiedad corporativa para uso exclusivamente empresarial.',
    reference: 'Modelos de Movilidad Corporativa (UEM)',
  },
  {
    id: 'SPEC-E12-02',
    category: 'especifico',
    topicId: 'E12',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'En el diseño de infraestructuras VDI (Virtual Desktop Infrastructure), ¿qué problema crítico de rendimiento ocurre típicamente a primera hora de la jornada laboral cuando miles de escritorios virtuales arrancan o inician sesión simultáneamente?',
    options: [
      'Split-Brain de hipervisor',
      'Boot Storm / Login Storm, que dispara las operaciones de lectura/escritura (IOPS) contra el almacenamiento compartido',
      'Colisión de direcciones MAC en la capa física de fibra óptica',
      'Agotamiento del espacio de direcciones IPv6 en el servidor DNS',
    ],
    correctIndex: 1,
    explanation:
      'El "Boot Storm" o "Login Storm" genera una avalancha simultánea de IOPS de lectura/escritura en los datastores. Se mitiga con discos All-Flash/NVMe, cachés de lectura en RAM/host, escalonamiento de arranques y clones enlazados/instantáneos.',
    reference: 'Arquitectura VDI y Dimensionamiento de Almacenamiento',
  },
  {
    id: 'SPEC-E12-03',
    category: 'especifico',
    topicId: 'E12',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué diferencia funcional existe entre MDM (Mobile Device Management) y MAM (Mobile Application Management) en un escenario BYOD?',
    options: [
      'MDM permite la gestión integral del dispositivo (configuración, bloqueo, borrado completo), mientras que MAM restringe el control, cifrado y borrado selectivo únicamente al contenedor de aplicaciones corporativas respetando la privacidad personal',
      'MAM es un hardware TPM físico y MDM es un protocolo de red inalámbrica',
      'MDM solo funciona en Windows 11 y MAM solo en mainframes z/OS',
      'MAM permite al administrador borrar todas las fotografías personales del teléfono del empleado sin afectar a las apps corporativas',
    ],
    correctIndex: 0,
    explanation:
      'En BYOD, los empleados suelen rechazar que la empresa tenga control total o capacidad de borrado completo (full wipe) de su móvil personal; MAM aplica cifrado, políticas DLP y borrado selectivo únicamente sobre las aplicaciones y datos corporativos.',
    reference: 'EMM / UEM y Privacidad en Movilidad',
  },
  {
    id: 'SPEC-E12-04',
    category: 'especifico',
    topicId: 'E12',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué capacidad diferencial aporta una solución EDR (Endpoint Detection and Response) frente a un antivirus tradicional basado en firmas (EPP clásico)?',
    options: [
      'Elimina la necesidad de usar contraseñas o MFA en el puesto de trabajo',
      'Funciona únicamente analizando adjuntos dentro del servidor de correo sin instalar agente en el equipo',
      'Sustituye la necesidad de cifrar el disco duro con BitLocker',
      'Registra telemetría continua de comportamiento de procesos, memoria y red en el endpoint, detectando ataques sin ficheros (fileless) y permitiendo el aislamiento remoto instantáneo del equipo y la investigación forense',
    ],
    correctIndex: 3,
    explanation:
      'Un EDR monitoriza de forma continua eventos de bajo nivel (creación de procesos, inyección en memoria, llamadas PowerShell, conexiones salientes), detecta comportamientos anómalos (MITRE ATT&CK) y ofrece respuesta activa como aislar el host de la red.',
    reference: 'Seguridad en el Endpoint / CCN-CERT',
  },
  {
    id: 'SPEC-E12-05',
    category: 'especifico',
    topicId: 'E12',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Cuál de los siguientes protocolos de red inalámbrica empresarial garantiza autenticación mutua basada en certificados digitales por usuario/dispositivo antes de conceder acceso a la red Wi-Fi corporativa?',
    options: [
      'WEP con clave compartida estática de 128 bits',
      'WPA2-Personal (PSK) con contraseña única para todo el edificio',
      'WPA3-Enterprise combinado con IEEE 802.1X / EAP-TLS sobre servidor RADIUS',
      'Portal cautivo HTTP abierto sin cifrado',
    ],
    correctIndex: 2,
    explanation:
      'WPA3-Enterprise con IEEE 802.1X y EAP-TLS emplea certificados X.509 tanto en el servidor RADIUS como en el cliente (autenticación mutua sin contraseñas susceptibles de diccionario) y cifrado robusto en el enlace radio.',
    reference: 'IEEE 802.11 / 802.1X / CCN-STIC',
  },
  {
    id: 'SPEC-E12-06',
    category: 'especifico',
    topicId: 'E12',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En el entorno VDI/DaaS, ¿qué ventaja operativa aporta la modalidad de VDI "no persistente" frente al VDI "persistente"?',
    options: [
      'Cada usuario conserva permanentemente sus instalaciones manuales locales de software en el disco del escritorio virtual',
      'Todos los escritorios arrancan desde una imagen maestra única ("Golden Image") y se restablecen a un estado limpio al cerrar sesión, simplificando el parcheo y reduciendo drásticamente el consumo de almacenamiento',
      'No requiere ningún protocolo de visualización remoto como HDX, Blast o RDP',
      'Permite ejecutar escritorios virtuales sin conectividad de red de ningún tipo',
    ],
    correctIndex: 1,
    explanation:
      'El VDI no persistente ofrece máxima higiene de seguridad (cualquier malware o error se elimina al cerrar sesión), actualización instantánea actualizando la Golden Image y gran ahorro de disco, combinándose con gestión de perfiles (ej. FSLogix) para conservar datos del usuario.',
    reference: 'Arquitectura VDI Empresarial',
  },
  {
    id: 'SPEC-E12-07',
    category: 'especifico',
    topicId: 'E12',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué función cumple el chip hardware TPM 2.0 (Trusted Platform Module) en un ordenador portátil corporativo moderno?',
    options: [
      'Almacenar de forma segura claves criptográficas, mediciones de integridad del arranque (Secure Boot/PCRs) y proteger el desbloqueo de cifrado de disco como BitLocker',
      'Actuar como enrutador Wi-Fi 6E integrado en la placa base',
      'Comprimir los ficheros multimedia de las sesiones de videoconferencia',
      'Aumentar el número de núcleos gráficos para renderizado 3D',
    ],
    correctIndex: 0,
    explanation:
      'TPM 2.0 es un criptoprocesador seguro que almacena claves en hardware aislado (resistente a extracción física) y valida que la cadena de arranque (UEFI Secure Boot -> gestor -> SO) no ha sido manipulada antes de liberar la clave de cifrado del volumen.',
    reference: 'ISO/IEC 11889 (TPM 2.0) / Hardening de Puesto',
  },

  // ==================== E13 (7 preguntas) ====================
  {
    id: 'SPEC-E13-01',
    category: 'especifico',
    topicId: 'E13',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'Según la Ley de Amdahl, si un programa científico tiene un 20% de código estrictamente secuencial (no paralelizable) y un 80% perfectamente paralelizable, ¿cuál es la aceleración máxima teórica (Speedup) que puede alcanzarse aunque se disponga de un número infinito de procesadores?',
    options: [
      '5x',
      '8x',
      'Infinita',
      '20x',
    ],
    correctIndex: 0,
    explanation:
      'Por la Ley de Amdahl: S_max = lim(N->∞) 1 / ((1 - P) + P/N) = 1 / (1 - P). Con P = 0,80 (fracción secuencial 1 - P = 0,20), S_max = 1 / 0,20 = 5x.',
    reference: 'Ley de Amdahl (1967)',
  },
  {
    id: 'SPEC-E13-02',
    category: 'especifico',
    topicId: 'E13',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'En la taxonomía de Flynn de arquitecturas de computadores, ¿en qué categoría se encuadran típicamente las GPUs modernas y procesadores vectoriales que aplican una misma operación sobre grandes vectores de datos en paralelo?',
    options: [
      'MISD (Multiple Instruction, Single Data)',
      'NUMA-SISD',
      'SISD (Single Instruction, Single Data)',
      'SIMD (Single Instruction, Multiple Data)',
    ],
    correctIndex: 3,
    explanation:
      'En la taxonomía de Flynn: SISD (monoprocesador clásico), SIMD (una instrucción simultánea sobre múltiples datos: vectoriales, AVX, GPUs/SIMT), MISD (raro) y MIMD (múltiples instrucciones sobre múltiples datos: multiprocesadores multicore SMP/NUMA y clusters).',
    reference: 'Taxonomía de Flynn (1966)',
  },
  {
    id: 'SPEC-E13-03',
    category: 'especifico',
    topicId: 'E13',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué benchmark oficial y qué unidad de medida determinan la clasificación mundial de supercomputadores en la lista semestral Top500?',
    options: [
      'Iometer, medido en IOPS aleatorios',
      'SPECint, medido en MIPS',
      'HPL (High Performance Linpack), medido en FLOPS (Rmax en operaciones de coma flotante por segundo)',
      'TPC-C, medido en transacciones por minuto (tpmC)',
    ],
    correctIndex: 2,
    explanation:
      'La lista Top500 ordena los 500 supercomputadores más potentes del mundo según el rendimiento sostenido Rmax al resolver un sistema denso de ecuaciones lineales mediante el benchmark HPL (High Performance Linpack) en FLOPS (actualmente en escala Peta/ExaFLOPS).',
    reference: 'Proyecto Top500 / HPL Benchmark',
  },
  {
    id: 'SPEC-E13-04',
    category: 'especifico',
    topicId: 'E13',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'En un entorno Mainframe IBM Z, ¿qué son PR/SM y las LPARs (Logical Partitions)?',
    options: [
      'Un lenguaje de consulta SQL y una vista materializada en DB2',
      'PR/SM es el hipervisor hardware (firmware Tipo 1) que divide los recursos físicos del mainframe en particiones lógicas aisladas denominadas LPARs, capaces de ejecutar sistemas como z/OS o Linux on Z',
      'Un protocolo de red inalámbrica de larga distancia y su antena repetidora',
      'El compilador de COBOL y el editor de scripts PowerShell en z/OS',
    ],
    correctIndex: 1,
    explanation:
      'PR/SM (Processor Resource/Systems Manager) es el hipervisor firmware nativo del Mainframe IBM Z que permite crear múltiples LPARs completamente aisladas con certificación de seguridad EAL5+.',
    reference: 'Arquitectura IBM Z / Mainframe',
  },
  {
    id: 'SPEC-E13-05',
    category: 'especifico',
    topicId: 'E13',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Dentro del sistema operativo z/OS en Mainframe, ¿qué función desempeñan respectivamente CICS y JCL?',
    options: [
      'CICS es el monitor transaccional interactivo (OLTP) para ejecutar transacciones concurrentes de alta velocidad, mientras JCL (Job Control Language) define y lanza trabajos de procesamiento por lotes (Batch) gestionados por JES2/JES3',
      'CICS es el sistema de archivos paralelos Lustre y JCL es la librería de paso de mensajes MPI',
      'CICS gestiona únicamente copias de seguridad en cinta y JCL es el protocolo de red InfiniBand',
      'Ambos son protocolos de balanceo HTTP L7 para servidores Nginx',
    ],
    correctIndex: 0,
    explanation:
      'CICS (Customer Information Control System) procesa miles de transacciones OLTP en línea por segundo; JCL (con sentencias JOB, EXEC y DD) describe los programas, pasos y datasets necesarios para trabajos Batch planificados en JES2/JES3.',
    reference: 'Entorno Mainframe z/OS (CICS / Batch JCL)',
  },
  {
    id: 'SPEC-E13-06',
    category: 'especifico',
    topicId: 'E13',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué diferencia arquitectónica distingue fundamentalmente a un clúster HPC frente a un sistema Grid Computing?',
    options: [
      'El Grid siempre ofrece latencia inferior a 1 microsegundo entre continentes',
      'No existe diferencia; ambos términos son exactamente equivalentes en el estándar IEEE',
      'El Grid solo admite tarjetas NVIDIA en un único rack, mientras el HPC se ejecuta sobre Internet residencial',
      'El clúster HPC agrupa nodos homogéneos fuertemente acoplados por interconexiones de ultrabaja latencia (ej. InfiniBand) para tareas comunicantes (MPI), mientras el Grid coordina recursos heterogéneos y geográficamente dispersos bajo distintos dominios administrativos para tareas de alto throughput independientes (HTC)',
    ],
    correctIndex: 3,
    explanation:
      'HPC prioriza paralelismo estrechamente acoplado con mínima latencia (InfiniBand, Slurm, MPI, Lustre); Grid Computing (ej. WLCG del CERN) integra recursos heterogéneos multi-institucionales en red WAN para problemas masivos divisibles en tareas independientes.',
    reference: 'Foster & Kesselman, Grid Computing vs. HPC',
  },
  {
    id: 'SPEC-E13-07',
    category: 'especifico',
    topicId: 'E13',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En programación paralela para clusters HPC de memoria distribuida (donde cada nodo tiene su propia RAM y no comparten espacio de direcciones directo), ¿qué estándar es la referencia para comunicar procesos entre nodos?',
    options: [
      'Active Directory GPO',
      'OpenMP',
      'MPI (Message Passing Interface)',
      'ODBC',
    ],
    correctIndex: 2,
    explanation:
      'MPI permite la comunicación explícita mediante paso de mensajes entre procesos que residen en distintos nodos de memoria distribuida. OpenMP se orienta a paralelismo por hilos en memoria compartida dentro de un mismo nodo (combinándose a menudo en modelo híbrido MPI+OpenMP).',
    reference: 'Programación Paralela HPC (MPI / OpenMP)',
  },

  // ==================== E14 (7 preguntas) ====================
  {
    id: 'SPEC-E14-01',
    category: 'especifico',
    topicId: 'E14',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'Un Centro de Proceso de Datos (CPD) registra un consumo eléctrico total de edificio (incluyendo climatización, pérdidas de SAI e iluminación) de 1.800 kW, mientras que el consumo medido exclusivamente en los equipos TI (servidores, cabinas, switches) es de 1.200 kW. ¿Cuál es su PUE y su DCiE?',
    options: [
      'PUE = 3,00 y DCiE = 33,3%',
      'PUE = 0,67 y DCiE = 150%',
      'PUE = 1,50 y DCiE = 66,7%',
      'PUE = 1,25 y DCiE = 80,0%',
    ],
    correctIndex: 2,
    explanation:
      'PUE = Potencia Total del CPD / Potencia Equipos TI = 1.800 / 1.200 = 1,50 (siempre >= 1). DCiE = (Potencia TI / Potencia Total) × 100 = 1 / 1,50 = 66,67%.',
    reference: 'The Green Grid — Métricas PUE y DCiE',
  },
  {
    id: 'SPEC-E14-02',
    category: 'especifico',
    topicId: 'E14',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'Según la clasificación de Uptime Institute / ANSI-TIA-942 para Centros de Proceso de Datos, ¿qué diferencia crucial distingue a un CPD Tier III de un Tier IV?',
    options: [
      'Un Tier III no tiene SAI ni grupo electrógeno, mientras un Tier IV sí',
      'Un Tier III permite mantenimiento concurrente sin parada (componentes N+1 y doble ruta de distribución con una activa), mientras que un Tier IV es además tolerante a fallos imprevistos gracias a rutas múltiples simultáneamente activas (2N / 2(N+1))',
      'Un Tier III solo alcanza el 90% de disponibilidad anual y un Tier IV el 99%',
      'La norma TIA-942 prohíbe el uso de aire acondicionado en Tier IV',
    ],
    correctIndex: 1,
    explanation:
      'Tier I: N (sin redundancia, 99,671%); Tier II: N+1 equipos pero ruta única (99,741%); Tier III: mantenimiento concurrente (doble ruta, 1 activa + 1 pasiva, 99,982%); Tier IV: tolerante a fallos (2N o 2(N+1), múltiples rutas activas, 99,995%).',
    reference: 'Uptime Institute Tier Standard / ANSI-TIA-942',
  },
  {
    id: 'SPEC-E14-03',
    category: 'especifico',
    topicId: 'E14',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'En un clúster de Alta Disponibilidad Activo-Pasivo, ¿qué peligroso escenario ocurre si se corta el enlace de heartbeat entre ambos nodos y los dos pasan a considerarse activos intentando escribir simultáneamente en el almacenamiento compartido, y cómo se evita?',
    options: [
      'Split-Brain (cerebro dividido); se evita mediante mecanismos de quórum/testigo (witness) y STONITH / fencing',
      'Deadlock de red BGP; se evita desactivando el cortafuegos',
      'Throttling térmico; se evita bajando la temperatura a 5 °C',
      'Boot Storm; se evita instalando memoria no ECC',
    ],
    correctIndex: 0,
    explanation:
      'El Split-Brain corrompe discos o causa conflictos de IP cuando dos nodos aislados asumen el rol maestro a la vez. Se previene exigiendo quórum mayoritario (número impar de votos o disco/servidor testigo) y aplicando fencing/STONITH para apagar o aislar al nodo incomunicado.',
    reference: 'Arquitecturas de Clúster y Alta Disponibilidad',
  },
  {
    id: 'SPEC-E14-04',
    category: 'especifico',
    topicId: 'E14',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué ventaja metodológica aporta la norma europea UNE-EN 50600 frente a la clasificación tradicional de Tiers de Uptime Institute / TIA-942?',
    options: [
      'Exige exclusivamente que todo CPD esté situado en una isla marítima',
      'Sustituye la electricidad por baterías de litio domésticas sin grupo electrógeno',
      'Solo se aplica a armarios de comunicaciones de menos de 2 metros cuadrados',
      'Evalúa el CPD de forma integral permitiendo asignar clases de disponibilidad independientes (1 a 4) a energía, refrigeración y telecomunicaciones, además de abarcar seguridad física, gestión y eficiencia energética',
    ],
    correctIndex: 3,
    explanation:
      'Mientras TIA-942 otorga un único nivel global limitado por el subsistema más débil, EN 50600 ofrece granularidad por subsistema (Clases de Disponibilidad 1-4), niveles de protección física (Clases 1-4) e indicadores de eficiencia energética y gestión operativa.',
    reference: 'Serie UNE-EN 50600',
  },
  {
    id: 'SPEC-E14-05',
    category: 'especifico',
    topicId: 'E14',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Respecto a la protección contra incendios en salas de servidores críticas de un CPD, ¿cuál es la combinación técnica recomendada?',
    options: [
      'Gases Halón 1301 por ser los más respetuosos con la capa de ozono según el Protocolo de Montreal',
      'Detectores térmicos lentos de 80 °C junto con rociadores abiertos de agua a presión sobre los bastidores',
      'Detección muy temprana por aspiración de humos (VESDA) combinada con extinción automática por agentes limpios gaseosos (ej. Novec 1230 / FK-5-1-12 o gases inertes como IG-541)',
      'Extintores manuales de polvo químico ABC exclusivamente, ya que el polvo no daña la electrónica',
    ],
    correctIndex: 2,
    explanation:
      'El polvo ABC es corrosivo/destructivo para la electrónica y el Halón está prohibido por dañar la capa de ozono. Se utiliza detección precoz VESDA para actuar antes de llama abierta y agentes limpios no conductores ni residuales (gases inertes o fluorocetonas como Novec 1230).',
    reference: 'Diseño de CPDs (TIA-942 / EN 50600 / NFPA 75)',
  },
  {
    id: 'SPEC-E14-06',
    category: 'especifico',
    topicId: 'E14',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué tipo de Sistema de Alimentación Ininterrumpida (SAI / UPS) debe emplearse en los equipos críticos de un CPD corporativo al ofrecer aislamiento eléctrico total frente a microcortes, sobretensiones y variaciones de frecuencia con tiempo de conmutación de 0 ms?',
    options: [
      'SAI Line-Interactive básico',
      'SAI de Doble Conversión Online (VFI)',
      'Regleta con fusible térmico simple',
      'SAI Offline / Standby pasivo',
    ],
    correctIndex: 1,
    explanation:
      'En un SAI de Doble Conversión Online (clasificación VFI: Voltage and Frequency Independent), la carga siempre se alimenta desde el inversor (AC -> DC -> AC permanente), logrando 0 ms de transferencia ante corte y aislamiento completo de la red eléctrica.',
    reference: 'IEC 62040-3 (Tipología de SAIs)',
  },
  {
    id: 'SPEC-E14-07',
    category: 'especifico',
    topicId: 'E14',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué diferencia técnica existe entre un balanceador de carga de Capa 4 (L4) y un balanceador de Capa 7 (L7)?',
    options: [
      'El balanceador L4 distribuye paquetes según IP/puerto TCP-UDP con mínima latencia sin descifrar el tráfico, mientras el L7 opera en capa de aplicación (HTTP/HTTPS), permitiendo terminación TLS, WAF, enrutamiento por ruta URL y persistencia por cookie',
      'El balanceador L7 no soporta servidores web Nginx ni Apache',
      'El balanceador L4 solo funciona con protocolo SMTP',
      'El balanceador L4 inspecciona cookies HTTP y cabeceras URL, mientras el L7 solo mira direcciones MAC',
    ],
    correctIndex: 0,
    explanation:
      'L4 (transporte) ofrece altísimo throughput y baja latencia al no parsear contenido HTTP. L7 (aplicación) termina la conexión TCP/TLS del cliente, lee cabeceras/URL/cookies y toma decisiones inteligentes de enrutamiento y seguridad WAF.',
    reference: 'Balanceo de Carga y Alta Disponibilidad',
  },

  // ==================== E15 (7 preguntas) ====================
  {
    id: 'SPEC-E15-01',
    category: 'especifico',
    topicId: 'E15',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'Según la arquitectura SASE (Secure Access Service Edge) definida por Gartner, ¿qué componentes integran específicamente el plano de seguridad SSE (Security Service Edge) que converge con la conectividad SD-WAN?',
    options: [
      'CASB (Cloud Access Security Broker), SWG (Secure Web Gateway), ZTNA (Zero Trust Network Access) y FWaaS (Firewall as a Service)',
      'RAID 6, Ceph, SAN Fibre Channel y cinta LTO',
      'SOAP, WSDL, UDDI y ESB',
      'LVM, systemd, SELinux y Active Directory',
    ],
    correctIndex: 0,
    explanation:
      'SASE combina la conectividad de red definida por software (SD-WAN) con la pila unificada de seguridad en la nube SSE: SWG, CASB, ZTNA y FWaaS (junto a capacidades DLP y aislamiento remoto de navegador).',
    reference: 'Gartner SASE / SSE Architecture',
  },
  {
    id: 'SPEC-E15-02',
    category: 'especifico',
    topicId: 'E15',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'Conforme a la guía CCN-STIC-823 (Utilización de servicios en la nube en el ámbito del ENS), ¿cuál de las siguientes afirmaciones es correcta cuando una Administración Pública contrata un servicio SaaS o IaaS en nube pública?',
    options: [
      'Está absolutamente prohibido el uso de cualquier nube pública en España incluso con certificación ENS Alta',
      'Solo se permite contratar nubes públicas si el sistema pertenece a categoría Básica y carece de cifrado',
      'La responsabilidad sobre la seguridad de los datos y el cumplimiento del ENS se transfiere íntegramente al proveedor cloud sin que la Administración tenga obligaciones residuales',
      'El proveedor debe contar con Certificación de Conformidad con el ENS de categoría igual o superior a la del sistema de la AAPP, pero el organismo público mantiene su responsabilidad sobre configuración, identidades (IAM), datos y análisis de riesgos (Responsabilidad Compartida)',
    ],
    correctIndex: 3,
    explanation:
      'CCN-STIC-823 aplica el modelo de responsabilidad compartida al ENS: exige que el CSP disponga de Certificación de Conformidad ENS adecuada, pero el órgano público sigue siendo responsable del gobierno de datos, gestión de identidades, configuración segura y continuidad.',
    reference: 'CCN-STIC-823 y RD 311/2022 (ENS)',
  },
  {
    id: 'SPEC-E15-03',
    category: 'especifico',
    topicId: 'E15',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué describe con mayor precisión a la iniciativa europea Gaia-X?',
    options: [
      'Un nuevo sistema operativo móvil europeo que sustituye a Android e iOS',
      'Un único hiperescalador público europeo propietario de centros de datos físicos construido por la Comisión Europea para prohibir AWS y Azure',
      'Una iniciativa y arquitectura federada abierta que define reglas comunes, identidad descentralizada, portabilidad e interoperabilidad para ecosistemas de nube y Espacios de Datos soberanos en Europa',
      'Un protocolo de copias de seguridad incrementales en cinta magnética',
    ],
    correctIndex: 2,
    explanation:
      'Gaia-X no construye un mega-CPD único, sino que federa proveedores cloud y de datos existentes bajo estándares comunes de transparencia, soberanía, portabilidad e interoperabilidad (Data Spaces y Servicios de Federación).',
    reference: 'Gaia-X European Association for Data and Cloud',
  },
  {
    id: 'SPEC-E15-04',
    category: 'especifico',
    topicId: 'E15',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'Dentro del modelo de responsabilidad compartida en Cloud Computing, ¿qué capa o capas pasan a ser gestionadas por el cliente cuando contrata un servicio CaaS (Containers as a Service, como OpenShift/Kubernetes gestionado) en comparación con PaaS tradicional?',
    options: [
      'En CaaS el cliente debe gestionar el mantenimiento físico del CPD y la fibra oscura',
      'En CaaS el proveedor gestiona el plano de control de Kubernetes y los nodos base, pero el cliente gestiona las imágenes de contenedor, dependencias de runtime dentro de la imagen, manifiestos YAML de despliegue, red entre pods y secretos',
      'En CaaS el cliente no tiene ningún control ni responsabilidad sobre las imágenes ni sobre los datos',
      'No existe ninguna diferencia entre CaaS y SaaS',
    ],
    correctIndex: 1,
    explanation:
      'IaaS da control desde el SO; CaaS abstrae la gestión del plano de control del orquestador (y opcionalmente nodos serverless) pero deja al cliente las imágenes OCI, sus vulnerabilidades, políticas RBAC/NetworkPolicies de K8s y datos; PaaS abstrae incluso el runtime/SO de contenedores.',
    reference: 'Modelos Cloud (IaaS / CaaS / PaaS / FaaS / SaaS)',
  },
  {
    id: 'SPEC-E15-05',
    category: 'especifico',
    topicId: 'E15',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Según la definición oficial del NIST SP 800-145, ¿cuáles son las cinco características esenciales del Cloud Computing?',
    options: [
      'Autoservicio bajo demanda, amplio acceso a la red, agrupación de recursos (resource pooling), elasticidad rápida y servicio medido',
      'Virtualización Tipo 2, VPN IPsec, RAID 5, FTP y soporte telefónico 8x5',
      'Cifrado simétrico, blockchain, contenedores Docker, SQL y XML',
      'Código abierto, gratuito, sin estado, monolítico y local',
    ],
    correctIndex: 0,
    explanation:
      'NIST SP 800-145 define exactamente 5 características esenciales (On-demand self-service, Broad network access, Resource pooling, Rapid elasticity, Measured service), 3 modelos de servicio (IaaS, PaaS, SaaS) y 4 modelos de despliegue (Privada, Comunitaria, Pública, Híbrida).',
    reference: 'NIST SP 800-145',
  },
  {
    id: 'SPEC-E15-06',
    category: 'especifico',
    topicId: 'E15',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué ventajas técnicas aporta situar una CDN (Content Delivery Network) con WAF delante de los portales públicos de gran demanda ciudadana (ej. publicación de listados de escolarización o ayudas)?',
    options: [
      'Convierte automáticamente todas las aplicaciones monolíticas en funciones FaaS',
      'Reemplaza el protocolo HTTPS por HTTP sin cifrado para acelerar la transferencia',
      'Elimina la necesidad de tener base de datos en el back-end transaccional',
      'Cachea contenido estático/dinámico en nodos Edge cercanos al usuario, reduce latencia y carga en los servidores origen de la Junta y mitiga ataques DDoS volumétricos y de capa 7 antes de que alcancen el CPD',
    ],
    correctIndex: 3,
    explanation:
      'Las CDNs absorben picos masivos de tráfico estático en el borde (Edge) evitando saturar enlaces WAN y servidores origen, aceleran la entrega mediante proximidad geográfica/Anycast y filtran tráfico malicioso (DDoS/bots/OWASP) junto al WAF.',
    reference: 'Arquitectura Web / CDN y Mitigación DDoS',
  },
  {
    id: 'SPEC-E15-07',
    category: 'especifico',
    topicId: 'E15',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿En qué se diferencia ZTNA (Zero Trust Network Access) de una VPN IPsec/SSL tradicional de acceso remoto?',
    options: [
      'La VPN no utiliza cifrado mientras ZTNA usa texto plano',
      'La VPN otorga acceso directo por aplicación sin validar el dispositivo, mientras ZTNA da acceso completo a toda la subred IP interna',
      'La VPN tradicional suele conceder acceso amplio a nivel de red/subred tras autenticar una vez al inicio, mientras ZTNA verifica continuamente identidad, contexto y postura del dispositivo para conceder acceso únicamente a la aplicación autorizada sin exponerla a la red',
      'ZTNA solo funciona dentro de la LAN cableada de oficina y nunca por Internet',
    ],
    correctIndex: 2,
    explanation:
      'ZTNA aplica el principio de "nunca confiar, siempre verificar" y mínimo privilegio: oculta las aplicaciones tras un broker/conector (dark cloud, sin puertos abiertos entrantes en el CPD) y autoriza sesión a sesión únicamente hacia aplicaciones específicas.',
    reference: 'NIST SP 800-207 (Zero Trust) / SASE ZTNA',
  },

  // ==================== E16 (7 preguntas) ====================
  {
    id: 'SPEC-E16-01',
    category: 'especifico',
    topicId: 'E16',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'Una cabina de almacenamiento dispone de 8 discos NVMe de 2 TB cada uno. Si se configura un único grupo RAID 6 frente a un RAID 5 o RAID 10, ¿qué capacidad útil aproximada ofrecerá en cada caso?',
    options: [
      'RAID 6 = 16 TB; RAID 5 = 14 TB; RAID 10 = 12 TB',
      'RAID 6 = 14 TB; RAID 5 = 12 TB; RAID 10 = 8 TB',
      'RAID 6 = 12 TB; RAID 5 = 14 TB; RAID 10 = 8 TB',
      'RAID 6 = 8 TB; RAID 5 = 12 TB; RAID 10 = 14 TB',
    ],
    correctIndex: 2,
    explanation:
      'Con N = 8 discos de 2 TB (16 TB brutos): RAID 6 reserva 2 discos de paridad -> (8 - 2) × 2 = 12 TB; RAID 5 reserva 1 disco de paridad -> (8 - 1) × 2 = 14 TB; RAID 10 dedica el 50% a espejos -> (8 / 2) × 2 = 8 TB.',
    reference: 'Niveles RAID estándar',
  },
  {
    id: 'SPEC-E16-02',
    category: 'especifico',
    topicId: 'E16',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'Una política de copias de seguridad realiza un backup Completo (Full) cada domingo, un backup Diferencial cada noche de lunes a sábado, y falla el servidor el viernes por la mañana. ¿Qué cintas o juegos de copia se necesitan para restaurar el estado del jueves noche?',
    options: [
      'Domingo + Lunes + Martes + Miércoles + Jueves (5 juegos en secuencia estricta)',
      'Únicamente la copia Completa del Domingo y la última copia Diferencial del Jueves (2 juegos)',
      'Únicamente la copia Diferencial del Jueves',
      'La copia Completa del Domingo y la Incremental del Lunes',
    ],
    correctIndex: 1,
    explanation:
      'La copia Diferencial incluye todos los bloques/archivos modificados desde el último backup Completo (sin resetear el bit de archivo). Por tanto, para restaurar basta el último Full (domingo) + la última Diferencial (jueves). Si fuera Incremental harían falta todos los incrementales intermedios.',
    reference: 'Estrategias de Copias de Seguridad',
  },
  {
    id: 'SPEC-E16-03',
    category: 'especifico',
    topicId: 'E16',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'En continuidad de negocio (ISO 22301) y planificación de backups, un sistema transaccional tiene fijado un RPO de 15 minutos y un RTO de 2 horas. ¿Qué significa exactamente?',
    options: [
      'Que ante un desastre no es admisible perder más de los últimos 15 minutos de datos y el servicio debe quedar restaurado y operativo en un máximo de 2 horas',
      'Que el sistema puede estar caído 15 minutos y perder hasta 2 horas de transacciones',
      'Que los backups se retienen durante 15 días y se destruyen a las 2 horas',
      'Que las copias tardan 15 minutos en hacerse y ocupan 2 horas de ancho de banda',
    ],
    correctIndex: 0,
    explanation:
      'RPO (Recovery Point Objective) mide la pérdida máxima tolerable de datos medida hacia atrás en el tiempo (15 min -> requiere replicación o snapshots/logs frecuentes). RTO (Recovery Time Objective) mide el tiempo máximo de caída tolerable desde el fallo hasta la recuperación del servicio (2 horas).',
    reference: 'ISO 22301 / ENS [op.cont]',
  },
  {
    id: 'SPEC-E16-04',
    category: 'especifico',
    topicId: 'E16',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué tecnología de red de almacenamiento permite transportar el protocolo nativo NVMe de altísimo paralelismo y baja latencia sobre redes Fibre Channel o Ethernet (RDMA/TCP) hacia cabinas remotas manteniendo el acceso a nivel de bloque?',
    options: [
      'SFTP sobre SSH',
      'NFSv3',
      'SMB 1.0',
      'NVMe-oF (NVMe over Fabrics)',
    ],
    correctIndex: 3,
    explanation:
      'NVMe-oF extiende las colas masivas paralelas (hasta 64K colas × 64K comandos) y bajísima latencia del estándar NVMe más allá del bus PCIe local hacia redes Fibre Channel (FC-NVMe), RoCEv2 (RDMA over Converged Ethernet) o TCP.',
    reference: 'NVM Express / NVMe-oF Specification',
  },
  {
    id: 'SPEC-E16-05',
    category: 'especifico',
    topicId: 'E16',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En el sistema de Almacenamiento Definido por Software (SDS) Ceph, ¿qué tres tipos de acceso unificado ofrece simultáneamente sobre el mismo almacén distribuido de objetos RADOS?',
    options: [
      'Tablas SQL transaccionales ACID y grafos Neo4j',
      'Solo FTP, TFTP y WebDAV',
      'Bloques (RBD - RADOS Block Device), Sistema de ficheros POSIX distribuido (CephFS) y Objetos compatibles con S3/Swift (RGW - RADOS Gateway)',
      'Únicamente cintas LTO-9 virtuales',
    ],
    correctIndex: 2,
    explanation:
      'La gran potencia de Ceph reside en unificar sobre un único clúster RADOS (orquestado mediante el algoritmo determinístico CRUSH) los tres mundos: almacenamiento de bloques (RBD para VMs/K8s), ficheros compartidos (CephFS) y objetos S3/Swift (RGW).',
    reference: 'Arquitectura Ceph SDS',
  },
  {
    id: 'SPEC-E16-06',
    category: 'especifico',
    topicId: 'E16',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Para defender las copias de seguridad frente a ataques de ransomware con compromiso de credenciales de administración, ¿qué significa el segundo "1" y el "0" de la regla moderna 3-2-1-1-0?',
    options: [
      '1 copia en el mismo disco que producción y 0 cifrado para acelerar la lectura',
      'Al menos 1 copia offline/air-gapped o INMUTABLE (WORM, que ni el administrador puede borrar o cifrar antes de expirar su retención) y 0 errores verificados en pruebas periódicas de restauración',
      '1 copia semanal y 0 copias en la nube',
      '1 RAID 0 local y 0 snapshots',
    ],
    correctIndex: 1,
    explanation:
      'La regla clásica 3-2-1 (3 copias, 2 soportes distintos, 1 fuera de sede) evolucionó a 3-2-1-1-0 incorporando protección activa antiransomware (1 copia aislada/air-gap o inmutable WORM/Object Lock) y verificación continua (0 errores al probar la recuperación).',
    reference: 'Buenas prácticas de Backup y Resiliencia ENS [mp.info.6]',
  },
  {
    id: 'SPEC-E16-07',
    category: 'especifico',
    topicId: 'E16',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En grandes repositorios de información multimedia (ej. imagen médica DICOM o grabaciones de vistas judiciales) y Object Storage (S3), ¿por qué se suele preferir Erasure Coding frente a la replicación simple 3x?',
    options: [
      'Porque Erasure Coding (ej. Reed-Solomon k+m) alcanza durabilidad igual o superior consumiendo mucha menos capacidad adicional (p. ej. 1,3x-1,5x frente al 3x de la triple réplica), reduciendo significativamente el coste por TB',
      'Porque Erasure Coding ofrece latencias inferiores al nanosegundo para bases de datos OLTP',
      'Porque la triple réplica está prohibida por el Esquema Nacional de Interoperabilidad',
      'Porque Erasure Coding no necesita discos ni red para funcionar',
    ],
    correctIndex: 0,
    explanation:
      'Erasure Coding divide cada objeto en k fragmentos de datos y calcula m fragmentos de paridad; con un esquema como 10+4 tolera perder 4 discos/nodos simultáneos con solo un 40% de sobrecarga frente al 200% de la replicación 3x, siendo óptimo para ficheros grandes secuenciales/objetos.',
    reference: 'Almacenamiento de Objetos y Erasure Coding',
  },

  // ==================== E17 (7 preguntas) ====================
  {
    id: 'SPEC-E17-01',
    category: 'especifico',
    topicId: 'E17',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'En relación con la arquitectura de los hipervisores de servidores, ¿cómo se clasifica KVM (Kernel-based Virtual Machine) y por qué?',
    options: [
      'Tipo 1 (Bare-Metal), porque convierte directamente al kernel Linux sobre el hardware en un hipervisor con acceso directo mediante extensiones Intel VT-x/AMD-V',
      'No es un hipervisor, sino un gestor de paquetes de contenedores OCI',
      'Tipo 3 (Paravirtualización pura sin soporte de CPU)',
      'Tipo 2 (Hosted), porque requiere instalar primero Windows 11 para ejecutar qemu.exe',
    ],
    correctIndex: 0,
    explanation:
      'Aunque Linux actúa como sistema de control y ofrece drivers/planificador, KVM convierte al propio kernel Linux ejecutándose sobre el hardware en hipervisor Tipo 1 bare-metal, ejecutando las vCPUs de las VMs mediante las instrucciones hardware VT-x/AMD-V.',
    reference: 'Virtualización Linux KVM / Popek & Goldberg',
  },
  {
    id: 'SPEC-E17-02',
    category: 'especifico',
    topicId: 'E17',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'En el funcionamiento interno de los contenedores Linux (OCI / Docker), ¿qué función cumple el mecanismo de `cgroups` frente a los `namespaces`?',
    options: [
      'Los cgroups sustituyen al kernel Linux dentro de cada contenedor',
      'Ambos mecanismos solo existen en Microsoft Windows Hyper-V',
      'Los cgroups aíslan la visibilidad de procesos y red (PID, NET), mientras los namespaces limitan la CPU y RAM consumida',
      'Los namespaces aíslan lo que el contenedor puede ver (árbol de procesos, interfaces de red, puntos de montaje, usuarios), mientras los cgroups (Control Groups) limitan y contabilizan los recursos físicos que puede consumir (CPU, memoria, I/O)',
    ],
    correctIndex: 3,
    explanation:
      'Regla mnemotécnica clave: Namespaces = aislamiento de visibilidad ("qué ves"); cgroups = cuotas y límites de consumo de recursos ("cuánto usas"). Todo ello ejecutándose sobre el único kernel compartido del host.',
    reference: 'Linux Kernel Namespaces & cgroups / OCI',
  },
  {
    id: 'SPEC-E17-03',
    category: 'especifico',
    topicId: 'E17',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'Dentro del Plano de Control (Control Plane) de un clúster Kubernetes, ¿qué componente almacena de forma distribuida y consistente todo el estado deseado y actual del clúster?',
    options: [
      'kube-proxy',
      'kubelet',
      'etcd',
      'containerd',
    ],
    correctIndex: 2,
    explanation:
      'etcd es el almacén clave-valor distribuido basado en el algoritmo de consenso Raft que guarda toda la configuración y estado del clúster Kubernetes, accedido exclusivamente a través del kube-apiserver. kubelet y kube-proxy se ejecutan en los nodos worker.',
    reference: 'Arquitectura Oficial de Kubernetes (CNCF)',
  },
  {
    id: 'SPEC-E17-04',
    category: 'especifico',
    topicId: 'E17',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En Kubernetes, ¿qué objeto representa la unidad mínima desplegable y planificable en un nodo worker?',
    options: [
      'El Nodo (Node)',
      'El Pod (que encapsula uno o más contenedores que comparten espacio de red/IP y volúmenes)',
      'El Ingress',
      'El Namespace de clúster',
    ],
    correctIndex: 1,
    explanation:
      'Kubernetes no planifica contenedores aislados directamente, sino Pods. Todos los contenedores dentro de un mismo Pod comparten localhost, dirección IP y volúmenes declarados (ej. patrón sidecar).',
    reference: 'Kubernetes Core Concepts (CNCF)',
  },
  {
    id: 'SPEC-E17-05',
    category: 'especifico',
    topicId: 'E17',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué funcionalidad empresarial clave aporta Red Hat OpenShift sobre una distribución estándar (vanilla) de Kubernetes orientada a su uso en Administraciones Públicas?',
    options: [
      'Integra por defecto una postura de seguridad endurecida (impide contenedores root por defecto mediante SCCs, SELinux en modo enforcing, CRI-O), registro de imágenes integrado, consola/OAuth, operadores certificados y flujos CI/CD/GitOps',
      'Elimina la necesidad de tener nodos worker y ejecuta todo dentro de etcd',
      'Reemplaza las imágenes OCI por ejecutables Windows .msi',
      'Permite ejecutar todos los contenedores como usuario root con privilegios totales sobre el host por defecto',
    ],
    correctIndex: 0,
    explanation:
      'OpenShift añade una plataforma Kubernetes lista para producción con seguridad estricta por defecto (Security Context Constraints que asignan UID aleatorio no-root, SELinux, NetworkPolicies), OAuth integrado, Routes, OperatorHub y tooling DevSecOps.',
    reference: 'Red Hat OpenShift Container Platform',
  },
  {
    id: 'SPEC-E17-06',
    category: 'especifico',
    topicId: 'E17',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En entornos de virtualización VMware vSphere / ESXi, ¿qué función cumple DRS (Distributed Resource Scheduler) frente a vMotion?',
    options: [
      'DRS es el sistema de copias de seguridad en cinta y vMotion es el firewall perimetral',
      'vMotion apaga obligatoriamente la VM durante 10 minutos antes de moverla',
      'DRS solo sirve para virtualizar escritorios VDI no persistentes',
      'vMotion realiza la migración en caliente de una VM encendida entre hosts sin parada, mientras DRS monitoriza la carga de CPU/RAM del clúster y decide automáticamente qué VMs migrar (vía vMotion) para equilibrar recursos',
    ],
    correctIndex: 3,
    explanation:
      'vMotion es el mecanismo de migración en vivo (live migration) de memoria y estado de ejecución de una VM entre hosts ESXi; DRS es el orquestador inteligente que balancea automáticamente las VMs entre hosts del clúster utilizando vMotion.',
    reference: 'VMware vSphere Architecture',
  },
  {
    id: 'SPEC-E17-07',
    category: 'especifico',
    topicId: 'E17',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué estándar de la Open Container Initiative (OCI) permite desacoplar Kubernetes de Docker Engine para comunicarse directamente con runtimes ligeros como containerd o CRI-O?',
    options: [
      'SCSI-3 Persistent Reservations',
      'ODBC / JDBC',
      'CRI (Container Runtime Interface) junto con runtimes compatibles con OCI Runtime Spec (runc)',
      'WSDL 2.0',
    ],
    correctIndex: 2,
    explanation:
      'Kubernetes se comunica con los runtimes mediante la interfaz gRPC CRI (Container Runtime Interface), soportando containerd o CRI-O (que delegan en runc compatible con la especificación OCI), motivo por el cual se retiró dockershim en K8s 1.24.',
    reference: 'Kubernetes CRI & OCI Standards',
  },

  // ==================== E18 (7 preguntas) ====================
  {
    id: 'SPEC-E18-01',
    category: 'especifico',
    topicId: 'E18',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'En el diseño de APIs RESTful conforme a HTTP/1.1 (RFC 9110), ¿qué pareja de afirmaciones sobre seguridad (safe) e idempotencia de los verbos HTTP es correcta?',
    options: [
      'Ningún método HTTP puede ser idempotente si utiliza formato JSON',
      'POST es idempotente y seguro; DELETE no es idempotente',
      'GET es seguro e idempotente; PUT y DELETE no son seguros pero SÍ son idempotentes; POST no es ni seguro ni idempotente',
      'PUT y POST son ambos idempotentes por definición del estándar HTTP',
    ],
    correctIndex: 2,
    explanation:
      'GET, HEAD y OPTIONS son seguros (solo lectura, no alteran estado) e idempotentes. PUT (reemplazo completo) y DELETE modifican o eliminan estado (no son seguros), pero repetirlos N veces produce el mismo estado final del recurso (idempotentes). POST crea recursos nuevos cada vez y no es idempotente.',
    reference: 'RFC 9110 (HTTP Semantics) / REST (Roy Fielding)',
  },
  {
    id: 'SPEC-E18-02',
    category: 'especifico',
    topicId: 'E18',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'En arquitecturas orientadas a servicios y microservicios, ¿qué distingue a la Coreografía frente a la Orquestación en flujos distribuidos?',
    options: [
      'En la Orquestación no existe ningún componente coordinador, mientras en la Coreografía un ESB central llama síncronamente a cada servicio',
      'En la Orquestación un coordinador central dirige secuencialmente los pasos invocando a cada servicio; en la Coreografía cada servicio reacciona autónomamente a eventos publicados sin director central',
      'La Coreografía solo funciona con SOAP/WSDL y la Orquestación exclusivamente con Kafka',
      'No hay diferencia técnica; son sinónimos de balanceo L4 y L7',
    ],
    correctIndex: 1,
    explanation:
      'En Orquestación existe un punto central de control (orquestador BPEL o SAGA orchestrator) que comanda el flujo; en Coreografía el acoplamiento es mínimo: cada dominio emite eventos de negocio al broker y los consumidores reaccionan de forma descentralizada.',
    reference: 'Arquitectura SOA y Event-Driven Architecture (EDA)',
  },
  {
    id: 'SPEC-E18-03',
    category: 'especifico',
    topicId: 'E18',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En el Modelo de Madurez de Richardson para servicios REST, ¿qué caracteriza específicamente al Nivel 3 (el nivel más alto)?',
    options: [
      'HATEOAS (Hypermedia as the Engine of Application State), devolviendo enlaces de hipermedia que indican al cliente las acciones/transiciones posibles a continuación',
      'Usar un único endpoint HTTP POST enviando documentos XML',
      'Dividir el servicio en múltiples URIs de recursos pero respondiendo siempre con HTTP 200 OK',
      'Utilizar correctamente los verbos HTTP y códigos de estado',
    ],
    correctIndex: 0,
    explanation:
      'Nivel 0: POX/RPC sobre único URI/POST; Nivel 1: Recursos diferenciados (URIs); Nivel 2: Verbos HTTP semánticos + códigos de estado (200, 201, 404...); Nivel 3: HATEOAS (controles hipermedia en la respuesta).',
    reference: 'Richardson Maturity Model',
  },
  {
    id: 'SPEC-E18-04',
    category: 'especifico',
    topicId: 'E18',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué ventaja de seguridad aporta la especificación WS-Security en servicios web SOAP frente a confiar únicamente en HTTPS (TLS)?',
    options: [
      'Acelera la compresión binaria de imágenes JPEG sin pérdida',
      'Sustituye el puerto TCP 443 por UDP sin conexión',
      'Elimina la necesidad de usar certificados digitales X.509 en ningún extremo',
      'Proporciona integridad (XML Signature) y confidencialidad (XML Encryption) extremo a extremo a nivel de mensaje, manteniendo la protección aunque el mensaje SOAP atraviese múltiples intermediarios (proxies, ESB o nodos SCSP)',
    ],
    correctIndex: 3,
    explanation:
      'TLS protege el canal punto a punto (salto a salto), pero al terminar TLS en un proxy o ESB el mensaje queda en claro en el nodo intermedio. WS-Security firma y cifra partes concretas del Envelope SOAP a nivel de mensaje extremo a extremo.',
    reference: 'OASIS WS-Security / Interoperabilidad SCSP',
  },
  {
    id: 'SPEC-E18-05',
    category: 'especifico',
    topicId: 'E18',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué diferencia funcional existe entre un ESB (Enterprise Service Bus) clásico y un API Gateway moderno?',
    options: [
      'Un API Gateway no permite exponer APIs REST bajo HTTPS',
      'El API Gateway incluye lógica pesada de negocio, transformación XSLT compleja y orquestación BPEL, mientras el ESB solo hace proxy TCP',
      'El ESB se diseñó para integración interna pesada con mediación de protocolos, transformación XML y orquestación, mientras el API Gateway actúa como fachada ligera en el borde ("smart endpoints, dumb pipes") enfocada en autenticación (OAuth2/JWT), rate limiting, enrutado y observabilidad de APIs',
      'El ESB solo sirve para clientes móviles Android y el API Gateway solo para mainframes IBM Z',
    ],
    correctIndex: 2,
    explanation:
      'La experiencia con ESBs demostró que meter lógica de negocio en el bus crea acoplamiento ("monolito distribuido"). Los API Gateways se concentran en gestión de tráfico, seguridad perimetral de APIs, throttling y versionado manteniendo la lógica en los servicios.',
    reference: 'Patrones de Integración (ESB vs. API Gateway)',
  },
  {
    id: 'SPEC-E18-06',
    category: 'especifico',
    topicId: 'E18',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Por qué la arquitectura Cliente-Servidor en 3 capas superó las limitaciones de la arquitectura tradicional en 2 capas (cliente pesado + SGBD directo)?',
    options: [
      'Porque en 3 capas cada puesto cliente mantiene abierta una conexión TCP directa y exclusiva contra el motor de base de datos',
      'Porque introduce una capa intermedia (servidor de aplicaciones) que centraliza la lógica de negocio, gestiona pools de conexiones eficientes hacia el SGBD, simplifica la evolución/despliegue al cliente ligero y evita exponer el SGBD y credenciales al puesto de usuario',
      'Porque en 3 capas está prohibido usar bases de datos relacionales',
      'Porque elimina la capa de presentación del usuario final',
    ],
    correctIndex: 1,
    explanation:
      'En 2 capas, cualquier cambio de regla de negocio obligaba a actualizar cientos de PCs cliente y escalar las conexiones directas saturaba el SGBD. La 3ª capa intermedia resuelve escalabilidad, mantenimiento centralizado y seguridad.',
    reference: 'Arquitectura Cliente-Servidor (Gartner)',
  },
  {
    id: 'SPEC-E18-07',
    category: 'especifico',
    topicId: 'E18',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Para la comunicación interna de muy baja latencia y alto rendimiento entre microservicios en la Nube Corporativa, ¿qué tecnología combina HTTP/2 con serialización binaria fuertemente tipada mediante Protocol Buffers?',
    options: [
      'gRPC',
      'WebDAV',
      'RSS / Atom',
      'SOAP 1.1 sobre SMTP',
    ],
    correctIndex: 0,
    explanation:
      'gRPC (CNCF) utiliza HTTP/2 (multiplexación, streaming bidireccional, compresión de cabeceras) y Protocol Buffers (.proto) binarios, logrando mucho menor tamaño de payload y menor latencia de serialización que JSON sobre HTTP/1.1.',
    reference: 'gRPC / Protocol Buffers',
  },

  // ==================== E19 (7 preguntas) ====================
  {
    id: 'SPEC-E19-01',
    category: 'especifico',
    topicId: 'E19',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'En sistemas UNIX/Linux, un directorio compartido como `/tmp` tiene configurados los permisos octales `1777`. ¿Qué efecto produce el dígito `1` (Sticky Bit) sobre los archivos contenidos en dicho directorio?',
    options: [
      'Impide que un usuario pueda borrar o renombrar archivos creados por otros usuarios dentro de ese directorio, aunque tenga permiso de escritura sobre el directorio',
      'Cifra automáticamente en AES-256 todos los archivos del directorio',
      'Hereda automáticamente el grupo propietario del archivo ejecutable',
      'Hace que todos los archivos creados dentro se ejecuten siempre con privilegios de root (SUID)',
    ],
    correctIndex: 0,
    explanation:
      'El Sticky Bit (1000 en octal, mostrado como "t" en la posición de ejecución de otros: drwxrwxrwt) aplicado a un directorio restringe el borrado/renombrado de ficheros únicamente al propietario del fichero, al propietario del directorio o a root.',
    reference: 'Permisos POSIX / UNIX-Linux',
  },
  {
    id: 'SPEC-E19-02',
    category: 'especifico',
    topicId: 'E19',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'En Microsoft Active Directory (AD DS), ¿en qué orden jerárquico de precedencia (LSDOU) se aplican por defecto las Directivas de Grupo (GPOs) sobre un equipo o usuario, prevaleciendo la última aplicada en caso de conflicto?',
    options: [
      'Sitio -> Local -> OU -> Dominio',
      'Todas las GPOs se fusionan aleatoriamente sin orden determinístico',
      'OU -> Dominio -> Sitio -> Local',
      'Local -> Sitio (Site) -> Dominio (Domain) -> Unidad Organizativa (OU padre hacia OU hija)',
    ],
    correctIndex: 3,
    explanation:
      'El orden clásico LSDOU es: Local -> Site -> Domain -> OU (desde la más externa a la más interna), sobrescribiendo la posterior a la anterior en caso de conflicto, salvo configuraciones marcadas como "Exigido" (Enforced) o bloqueo de herencia.',
    reference: 'Microsoft Active Directory Group Policy (GPO)',
  },
  {
    id: 'SPEC-E19-03',
    category: 'especifico',
    topicId: 'E19',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Cuáles son las cuatro condiciones necesarias de Coffman que deben darse simultáneamente para que se produzca un interbloqueo (Deadlock) entre procesos en un Sistema Operativo?',
    options: [
      'Cifrado, compresión, journaling y fragmentación externa',
      'Paginación, segmentación, thrashing y swapping',
      'Exclusión mutua, retención y espera (hold and wait), no expropiación (no preemption) y espera circular',
      'Planificación FIFO, interrupción DMA, modo kernel y fallo de TLB',
    ],
    correctIndex: 2,
    explanation:
      'Si se rompe al menos una de las cuatro condiciones de Coffman (1971) —exclusión mutua, retención y espera, no expropiación o espera circular— es imposible que ocurra un interbloqueo.',
    reference: 'Sistemas Operativos (Silberschatz / Tanenbaum — Condiciones de Coffman)',
  },
  {
    id: 'SPEC-E19-04',
    category: 'especifico',
    topicId: 'E19',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En la administración de almacenamiento en Linux mediante LVM (Logical Volume Manager), ¿cuál es el orden correcto de abstracción desde los discos físicos hasta el sistema de archivos montado?',
    options: [
      'Logical Volume (LV) -> Volume Group (VG) -> Physical Volume (PV) -> Disco',
      'Disco/Partición -> Physical Volume (PV) -> Volume Group (VG) -> Logical Volume (LV) -> Sistema de archivos (ext4/XFS)',
      'Volume Group (VG) -> Physical Volume (PV) -> Inodo -> Logical Volume (LV)',
      'Disco -> Inodo -> LVM -> systemd',
    ],
    correctIndex: 1,
    explanation:
      'LVM inicializa particiones o discos como PVs, los agrupa en un pool llamado VG, y de ese VG recorta volúmenes lógicos flexibles (LVs) sobre los que se formatea el sistema de archivos (ext4, XFS).',
    reference: 'Linux LVM2 Architecture',
  },
  {
    id: 'SPEC-E19-05',
    category: 'especifico',
    topicId: 'E19',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Un servidor Linux se queda sin espacio en `/var/log` y el administrador borra con `rm` un fichero de log gigante de 50 GB que sigue abierto por un demonio en ejecución. Sin embargo, `df -h` sigue mostrando el disco al 100% lleno. ¿Por qué ocurre esto?',
    options: [
      'Porque `rm` elimina la entrada del directorio (enlace duro), pero el kernel no libera el inodo ni sus bloques de datos hasta que el proceso propietario cierre su descriptor de fichero abierto',
      'Porque ext4 nunca libera espacio hasta reiniciar el servidor completo',
      'Porque SELinux duplica automáticamente todo fichero borrado',
      'Porque el comando `rm` en Linux mueve siempre los archivos a una papelera oculta en `/root/.Trash`',
    ],
    correctIndex: 0,
    explanation:
      'En sistemas UNIX/POSIX un archivo se borra realmente cuando su contador de enlaces duros llega a 0 Y ningún proceso mantiene un descriptor abierto sobre ese inodo (puede localizarse con `lsof +L1` y liberarse reiniciando/recargando el servicio o truncando el descriptor).',
    reference: 'Sistema de Archivos POSIX / Inodos Linux',
  },
  {
    id: 'SPEC-E19-06',
    category: 'especifico',
    topicId: 'E19',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué característica técnica diferencia fundamentalmente a SELinux (MAC) del control de acceso clásico UNIX `rwx` y ACLs POSIX (DAC)?',
    options: [
      'SELinux desactiva la comprobación de usuario y contraseña en SSH',
      'ACLs POSIX solo permiten asignar un único usuario y un único grupo por archivo',
      'SELinux solo protege archivos en particiones NTFS de Windows',
      'En DAC el propietario decide los permisos, mientras que SELinux impone políticas obligatorias (MAC) basadas en etiquetas/contextos de seguridad que confinan procesos incluso si el servicio comprometido corre con privilegios elevados',
    ],
    correctIndex: 3,
    explanation:
      'Mandatory Access Control (MAC) en SELinux evalúa políticas definidas por el administrador del sistema sobre contextos (usuario:rol:tipo:nivel) además del DAC tradicional; un servidor web comprometido de tipo `httpd_t` no podrá leer `/etc/shadow` (`shadow_t`) aunque falle un control DAC.',
    reference: 'Seguridad Linux (DAC vs. MAC / SELinux)',
  },
  {
    id: 'SPEC-E19-07',
    category: 'especifico',
    topicId: 'E19',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En relación con los sistemas operativos móviles Android e iOS, ¿cuál es el mecanismo base de aislamiento entre aplicaciones en Android?',
    options: [
      'Android prohíbe completamente el uso de cifrado de almacenamiento en el dispositivo',
      'Cada aplicación ejecuta su propio kernel Linux completo en un hipervisor Tipo 1 distinto',
      'Android asigna un identificador de usuario (UID) Linux único a cada aplicación instalada, aislándola en su propio sandbox de proceso/sistema de archivos y aplicando SELinux en modo enforcing',
      'Todas las aplicaciones comparten el mismo UID y carpeta `/data/shared` sin restricciones',
    ],
    correctIndex: 2,
    explanation:
      'Android aprovecha el aislamiento multiusuario del kernel Linux asignando un UID distinto por app (salvo casos específicos) sobre su runtime ART y reforzándolo con SELinux y permisos granulares en tiempo de ejecución.',
    reference: 'Arquitectura de Seguridad Android (AOSP)',
  },

  // ==================== E20 (7 preguntas) ====================
  {
    id: 'SPEC-E20-01',
    category: 'especifico',
    topicId: 'E20',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'En la teoría de normalización relacional, ¿cuándo puede encontrarse una tabla en Tercera Forma Normal (3FN) y sin embargo NO cumplir la Forma Normal de Boyce-Codd (BCNF)?',
    options: [
      'Nunca; 3FN y BCNF son matemáticamente equivalentes en todos los casos posibles',
      'Cuando la tabla contiene valores nulos en atributos opcionales no clave',
      'Cuando existen múltiples claves candidatas compuestas que se solapan (comparten algún atributo) y existe una dependencia funcional no trivial donde el determinante no es una superclave',
      'Cuando la tabla carece de clave primaria y tiene grupos repetitivos en columnas',
    ],
    correctIndex: 2,
    explanation:
      '3FN permite una dependencia funcional X -> A si A es un atributo primo (forma parte de alguna clave candidata). BCNF es más estricta y exige que en TODA dependencia funcional no trivial X -> A, X sea superclave. Eso solo diverge cuando hay claves candidatas compuestas y solapadas.',
    reference: 'Normalización Relacional (Codd / Boyce / Date)',
  },
  {
    id: 'SPEC-E20-02',
    category: 'especifico',
    topicId: 'E20',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'En los motores SGBD modernos (como PostgreSQL, Oracle o MySQL/InnoDB), ¿qué propiedad clave ofrece el control de concurrencia multiversión (MVCC) frente al bloqueo estricto en dos fases tradicional (2PL)?',
    options: [
      'Elimina por completo las transacciones ACID permitiendo lecturas sucias por defecto',
      'Permite que las consultas de lectura lean una instantánea (snapshot) consistente sin bloquear a los escritores ni ser bloqueadas por ellos',
      'Obliga a bloquear toda la tabla en modo exclusivo ante cualquier sentencia SELECT',
      'Impide el uso de índices B+Tree sobre claves primarias',
    ],
    correctIndex: 1,
    explanation:
      'MVCC mantiene múltiples versiones de las tuplas/filas etiquetadas con identificadores de transacción o SCN/timestamps; así los lectores ven un snapshot consistente al inicio de la transacción/sentencia sin adquirir bloqueos compartidos que frenen escrituras.',
    reference: 'Control de Concurrencia en SGBD (MVCC vs. 2PL)',
  },
  {
    id: 'SPEC-E20-03',
    category: 'especifico',
    topicId: 'E20',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Según la arquitectura ANSI/SPARC en tres niveles para SGBD, ¿qué significa la "Independencia Lógica de Datos"?',
    options: [
      'La capacidad de modificar el esquema conceptual (ej. añadir un nuevo atributo o dividir una entidad sin pérdida) sin tener que reescribir las aplicaciones o vistas del nivel externo existentes',
      'La capacidad de ejecutar sentencias SQL sin conectarse mediante ODBC ni JDBC',
      'La separación física entre el servidor web y el balanceador L7',
      'La capacidad de cambiar los discos duros o añadir índices físicos B-Tree sin alterar el esquema conceptual',
    ],
    correctIndex: 0,
    explanation:
      'ANSI/SPARC distingue Independencia Física (cambios en nivel interno no afectan al conceptual) e Independencia Lógica (cambios en nivel conceptual no obligan a modificar vistas externas ni programas cliente).',
    reference: 'Arquitectura ANSI/X3/SPARC (1975)',
  },
  {
    id: 'SPEC-E20-04',
    category: 'especifico',
    topicId: 'E20',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En el algoritmo ARIES de recuperación ante fallos basado en Write-Ahead Logging (WAL), ¿en qué orden exacto se ejecutan sus tres fases tras reiniciar el SGBD después de una caída inesperada?',
    options: [
      'REDO -> Análisis -> Checkpoint',
      'Análisis -> Borrado de WAL -> UNDO',
      'UNDO -> REDO -> Análisis',
      'Análisis -> REDO (repetir historia hasta el fallo) -> UNDO (deshacer transacciones no confirmadas)',
    ],
    correctIndex: 3,
    explanation:
      'ARIES ejecuta: 1) Análisis (desde el último checkpoint para reconstruir tabla de transacciones y Dirty Page Table); 2) REDO (reaplica todos los registros del log desde el mínimo RecLSN para restaurar el estado exacto previo al crash); 3) UNDO (revierte en orden inverso las transacciones que no llegaron a hacer COMMIT).',
    reference: 'C. Mohan et al. (1992), ARIES Recovery Algorithm',
  },
  {
    id: 'SPEC-E20-05',
    category: 'especifico',
    topicId: 'E20',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'De acuerdo con el Teorema PACELC formulado por Daniel Abadi como extensión del Teorema CAP, ¿qué disyuntiva enfrenta una base de datos distribuida cuando NO existe partición de red ("Else")?',
    options: [
      'Elegir entre normalización 3FN o BCNF',
      'Elegir entre SQL o NoSQL',
      'Elegir entre menor Latencia (L) o mayor Consistencia (C)',
      'Elegir entre RAID 5 o RAID 6',
    ],
    correctIndex: 2,
    explanation:
      'PACELC significa: si hay Partición (P), elige entre Disponibilidad (A) y Consistencia (C); en caso contrario (E - Else, funcionamiento normal sin partición), elige entre Latencia (L) y Consistencia (C). Ej: Cassandra es PA/EL; Spanner es PC/EC.',
    reference: 'Abadi, D. (2012), PACELC Theorem',
  },
  {
    id: 'SPEC-E20-06',
    category: 'especifico',
    topicId: 'E20',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué familia de bases de datos NoSQL utiliza almacenamiento nativo de nodos, aristas dirigidas y propiedades con "adyacencia libre de índices" (index-free adjacency), resultando idónea para detección de redes de fraude en subvenciones o análisis de dependencias complejas?',
    options: [
      'Bases de datos clave-valor (ej. Redis)',
      'Bases de datos orientadas a grafos (ej. Neo4j)',
      'Bases de datos columnares anchas (ej. Cassandra)',
      'Bases de datos multidimensionales MOLAP',
    ],
    correctIndex: 1,
    explanation:
      'Las bases de datos de grafos almacenan punteros directos entre nodos conectados (index-free adjacency), permitiendo recorrer saltos multi-nivel en tiempo constante por salto sin costosos JOINs relacionales.',
    reference: 'Bases de Datos NoSQL — Grafos',
  },
  {
    id: 'SPEC-E20-07',
    category: 'especifico',
    topicId: 'E20',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En el diseño de un Data Warehouse OLAP, ¿qué ventaja presenta un esquema en Estrella frente a un esquema en Copo de Nieve?',
    options: [
      'El esquema en Estrella mantiene las tablas de dimensiones desnormalizadas, reduciendo el número de JOINs necesarios y acelerando las consultas analíticas a costa de algo de redundancia',
      'El esquema en Estrella solo sirve para procesamiento OLTP transaccional',
      'El esquema en Copo de Nieve impide usar tablas de hechos numéricos',
      'El esquema en Estrella normaliza al máximo todas las tablas de dimensiones en 3FN para multiplicar el número de joins',
    ],
    correctIndex: 0,
    explanation:
      'En el esquema en Estrella (Ralph Kimball), una tabla de hechos central se une directamente a dimensiones desnormalizadas (un único nivel de JOIN por dimensión -> consultas más simples y rápidas). El Copo de Nieve normaliza las dimensiones en jerarquías reduciendo redundancia pero añadiendo JOINs.',
    reference: 'Data Warehousing / OLAP (Ralph Kimball)',
  },

  // ==================== E21 (7 preguntas · IA, ML, DL, AI Act, Estrategia IA) ====================
  {
    id: 'SPEC-E21-01',
    category: 'especifico',
    topicId: 'E21',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'Según el Reglamento (UE) 2024/1689 (Reglamento Europeo de Inteligencia Artificial / AI Act), ¿cómo se clasifican los sistemas de IA utilizados por Administraciones Públicas para evaluar la solvencia, determinar el acceso a prestaciones esenciales o decidir sobre selección de personal y evaluación de candidatos?',
    options: [
      'Sistemas de IA de Alto Riesgo (Anexo III), sujetos a obligaciones estrictas de gestión de riesgos, gobernanza de datos, trazabilidad, transparencia y supervisión humana',
      'Sistemas de riesgo mínimo exentos de cualquier requisito en el AI Act',
      'Sistemas de propósito exclusivamente lúdico',
      'Sistemas de riesgo inaceptable (prohibidos en todo caso)',
    ],
    correctIndex: 0,
    explanation:
      'El AI Act adopta un enfoque basado en 4 niveles de riesgo: Riesgo inaceptable/prohibido (ej. social scoring, manipulación subliminal), Alto Riesgo (Anexo III: empleo, acceso a prestaciones públicas esenciales, biometría, justicia, infraestructuras críticas), Riesgo limitado (obligaciones de transparencia, ej. chatbots/deepfakes) y Riesgo mínimo.',
    reference: 'Reglamento (UE) 2024/1689 (AI Act), Anexo III',
  },
  {
    id: 'SPEC-E21-02',
    category: 'especifico',
    topicId: 'E21',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'En Machine Learning aplicado a un problema de clasificación muy desbalanceado (por ejemplo, detectar un 1% de solicitudes fraudulentas frente a un 99% legítimas), ¿por qué la métrica "Accuracy" (exactitud global) es engañosa y qué métrica conviene priorizar?',
    options: [
      'Porque Accuracy solo puede calcularse en aprendizaje no supervisado (k-means)',
      'Porque F1-Score siempre vale exactamente 1,0 en conjuntos desbalanceados',
      'Porque Accuracy mide únicamente el tiempo de entrenamiento en GPU',
      'Porque un modelo trivial que prediga siempre "no fraude" alcanzaría un 99% de Accuracy sin detectar ningún fraude; conviene analizar Precisión, Recall (Sensibilidad), F1-Score o PR-AUC',
    ],
    correctIndex: 3,
    explanation:
      'En clases muy desbalanceadas, la Accuracy queda dominada por la clase mayoritaria. F1-Score (media armónica de Precisión y Recall), el área bajo la curva Precisión-Recall (PR-AUC) y la matriz de confusión evalúan fielmente el rendimiento sobre la clase minoritaria crítica.',
    reference: 'Evaluación de Modelos de Machine Learning',
  },
  {
    id: 'SPEC-E21-03',
    category: 'especifico',
    topicId: 'E21',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿En qué consiste el patrón RAG (Retrieval-Augmented Generation) utilizado al desplegar Grandes Modelos de Lenguaje (LLMs) sobre normativa o documentación corporativa de una Administración Pública?',
    options: [
      'En comprimir las imágenes médicas DICOM antes de enviarlas por Red SARA',
      'En reentrenar desde cero los miles de millones de pesos del modelo base cada noche con todas las leyes',
      'En recuperar dinámicamente los fragmentos documentales pertinentes desde una base vectorial/índice externo (grounded knowledge) e inyectarlos en el contexto del prompt para que el LLM genere respuestas fundamentadas, actualizadas y con menor riesgo de alucinaciones',
      'En eliminar la capa de atención (Self-Attention) de la arquitectura Transformer',
    ],
    correctIndex: 2,
    explanation:
      'RAG combina recuperación semántica (embeddings + base vectorial / búsqueda híbrida) con generación controlada: aporta conocimiento actualizado y específico de la organización con citas trazables sin requerir costosos fine-tunings continuos y reduciendo drásticamente las alucinaciones.',
    reference: 'Arquitecturas LLM Empresariales (RAG)',
  },
  {
    id: 'SPEC-E21-04',
    category: 'especifico',
    topicId: 'E21',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En el entrenamiento de modelos supervisados de Machine Learning, ¿qué diagnóstico indica que un modelo logra un 99% de acierto en el conjunto de entrenamiento pero apenas un 62% en el conjunto de validación/test, y cómo se combate?',
    options: [
      'Subajuste (Underfitting / alto sesgo); se combate reduciendo la complejidad del modelo y eliminando datos',
      'Sobreajuste (Overfitting / alta varianza); se combate con más datos de entrenamiento, regularización (L1/L2, Dropout), validación cruzada (k-fold) o simplificación del modelo',
      'Convergencia óptima del gradiente descendente sin necesidad de ajustes',
      'Fuga de caché L1 del procesador',
    ],
    correctIndex: 1,
    explanation:
      'El Overfitting ocurre cuando el modelo memoriza el ruido del conjunto de entrenamiento perdiendo capacidad de generalización sobre datos nuevos. Se mitiga mediante regularización, early stopping, dropout, pruning en árboles o aumentando datos.',
    reference: 'Fundamentos de Machine Learning (Sesgo-Varianza)',
  },
  {
    id: 'SPEC-E21-05',
    category: 'especifico',
    topicId: 'E21',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué arquitectura de red neuronal profunda introdujo el mecanismo de "Self-Attention" (autoatención) en 2017 ("Attention Is All You Need"), permitiendo procesar secuencias en paralelo y convirtiéndose en la base de los LLMs actuales?',
    options: [
      'Arquitectura Transformer',
      'Máquina de Vectores de Soporte (SVM) con kernel RBF',
      'Algoritmo de agrupamiento jerárquico aglomerativo',
      'Perceptrón monocapa de Rosenblatt',
    ],
    correctIndex: 0,
    explanation:
      'La arquitectura Transformer (Vaswani et al., 2017) sustituyó la recurrencia secuencial de las RNN/LSTM por mecanismos de atención multicabeza (Multi-Head Self-Attention), habilitando entrenamiento masivamente paralelo sobre GPUs.',
    reference: 'Vaswani et al. (2017) — Transformers',
  },
  {
    id: 'SPEC-E21-06',
    category: 'especifico',
    topicId: 'E21',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En el ámbito de la Administración Pública española y andaluza (Estrategia Andaluza de Inteligencia Artificial 2030 y art. 22 RGPD), ¿qué garantía ética y jurídica es obligatoria ante decisiones individuales basadas únicamente en el tratamiento automatizado que produzcan efectos jurídicos significativos?',
    options: [
      'La obligación del ciudadano de pagar la licencia del algoritmo predictivo',
      'La prohibición de usar cualquier estadística en expedientes administrativos',
      'No existe ninguna garantía aplicable si el algoritmo es de código abierto',
      'El derecho a obtener intervención humana por parte del responsable, expresar su punto de vista e impugnar la decisión, además de información significativa sobre la lógica aplicada (explicabilidad / XAI)',
    ],
    correctIndex: 3,
    explanation:
      'El art. 22 del RGPD (junto al AI Act y los principios de IA ética de la Estrategia Andaluza de IA 2030) protege al ciudadano frente a decisiones íntegramente automatizadas sin intervención humana significativa ni explicabilidad.',
    reference: 'RGPD art. 22 / Estrategia Andaluza de IA 2030',
  },
  {
    id: 'SPEC-E21-07',
    category: 'especifico',
    topicId: 'E21',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué técnica de aprendizaje automático entrena a un agente para tomar secuencias de decisiones en un entorno maximizando una señal de recompensa acumulada mediante prueba y error (exploración vs. explotación)?',
    options: [
      'Análisis de Componentes Principales (PCA)',
      'Aprendizaje no supervisado por clustering K-Means',
      'Aprendizaje por Refuerzo (Reinforcement Learning)',
      'Regresión logística binaria',
    ],
    correctIndex: 2,
    explanation:
      'Los tres grandes paradigmas del ML son: Supervisado (datos etiquetados: clasificación/regresión), No Supervisado (sin etiquetas: clustering/reducción dimensionalidad) y Por Refuerzo (agente-entorno-acción-recompensa, base también de RLHF en alineamiento de LLMs).',
    reference: 'Paradigmas de Machine Learning',
  },

  // ==================== E22 (7 preguntas · Ciencia de Datos, Big Data, BI) ====================
  {
    id: 'SPEC-E22-01',
    category: 'especifico',
    topicId: 'E22',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'En el ámbito de la arquitectura de datos analíticos, ¿qué aporta el paradigma moderno de "Data Lakehouse" (ej. Delta Lake, Apache Iceberg) frente a un Data Lake clásico sobre almacenamiento de objetos?',
    options: [
      'Solo admite consultas secuenciales mediante scripts MapReduce escritos en Java',
      'Obliga a eliminar todos los datos no estructurados y volver exclusivamente al formato CSV en disquetes',
      'Añade sobre almacenamiento de objetos abierto y económico (Parquet/S3) una capa transaccional ACID, cumplimiento/evolución de esquema (schema enforcement), versionado (time travel) e indexación, unificando capacidades de Data Warehouse y Data Lake',
      'Sustituye la red Ethernet por canales FICON de Mainframe',
    ],
    correctIndex: 2,
    explanation:
      'Un Data Lake sin gobierno degenera en "Data Swamp" (pantano de datos) al carecer de transacciones ACID y control de esquema. El Lakehouse incorpora formatos de tabla abiertos (Iceberg, Delta, Hudi) con ACID y gobernanza directa sobre S3/ADLS.',
    reference: 'Arquitectura Data Lakehouse (Databricks / Apache Iceberg)',
  },
  {
    id: 'SPEC-E22-02',
    category: 'especifico',
    topicId: 'E22',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Por qué Apache Spark superó ampliamente en rendimiento al motor clásico Hadoop MapReduce en cargas analíticas iterativas y de Machine Learning?',
    options: [
      'Porque MapReduce está diseñado exclusivamente para procesamiento de grafos en tiempo real de submilisegundo',
      'Porque Spark procesa datos en memoria distribuida (RDDs / DataFrames) mediante grafos acíclicos dirigidos (DAG) optimizados (Catalyst/Tungsten) evitando escribir resultados intermedios a disco HDFS en cada etapa',
      'Porque Spark se ejecuta únicamente en un solo hilo de un PC sin red',
      'Porque Spark no soporta SQL ni lenguajes como Python o Scala',
    ],
    correctIndex: 1,
    explanation:
      'MapReduce persistía en HDFS entre cada fase Map y Reduce generando altísima latencia de E/S en disco. Spark mantiene conjuntos en RAM con evaluación perezosa y optimización DAG, acelerando procesos iterativos entre 10x y 100x.',
    reference: 'Ecosistema Big Data — Apache Spark vs. MapReduce',
  },
  {
    id: 'SPEC-E22-03',
    category: 'especifico',
    topicId: 'E22',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En arquitecturas Big Data en tiempo real, ¿qué diferencia a la Arquitectura Kappa frente a la Arquitectura Lambda (Nathan Marz)?',
    options: [
      'Lambda usa dos rutas de procesamiento paralelas (Batch lenta + Speed tiempo real) unificadas en capa de servicio, mientras Kappa simplifica la arquitectura procesando todo como un único flujo continuo de eventos (streaming) sobre un log inmutable (ej. Kafka)',
      'Kappa prohíbe usar Apache Kafka y obliga a usar FTP nocturno',
      'Lambda solo procesa datos estructurados SQL y Kappa solo vídeo MPEG',
      'No existe diferencia; ambas mantienen obligatoriamente un clúster MapReduce por lotes',
    ],
    correctIndex: 0,
    explanation:
      'La arquitectura Lambda obliga a mantener duplicada la lógica de negocio en dos pilas distintas (Batch + Stream). La arquitectura Kappa (Jay Kreps) unifica todo en una única tubería de streaming capaz de reprocesar históricos desde el log de eventos.',
    reference: 'Arquitecturas Big Data Lambda y Kappa',
  },
  {
    id: 'SPEC-E22-04',
    category: 'especifico',
    topicId: 'E22',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué diferencia existe entre un flujo de integración ETL (Extract, Transform, Load) clásico hacia un Data Warehouse y un flujo ELT (Extract, Load, Transform) habitual en Data Lakes y Cloud Data Warehouses modernos?',
    options: [
      'En ETL no se extrae ningún dato de los sistemas origen',
      'ELT impide almacenar datos históricos anteriores a un mes',
      'ETL es exclusivo de Python y ELT exclusivo de COBOL',
      'En ELT primero se cargan los datos brutos en el repositorio destino escalable y posteriormente se ejecutan las transformaciones dentro del propio motor destino (aprovechando su potencia distribuida), mientras en ETL se transforma en un servidor intermedio antes de cargar',
    ],
    correctIndex: 3,
    explanation:
      'ETL nació cuando el almacenamiento y cómputo del Data Warehouse eran muy costosos y convenía filtrar/transformar antes de cargar. Con la nube y motores distribuidos (Spark, Snowflake, BigQuery), ELT carga rápido el dato bruto ("schema-on-read") y transforma después según necesidad.',
    reference: 'Ingeniería de Datos (ETL vs. ELT)',
  },
  {
    id: 'SPEC-E22-05',
    category: 'especifico',
    topicId: 'E22',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En los formatos de almacenamiento columnar analítico muy utilizados en Big Data (como Apache Parquet o ORC) frente a formatos orientados a fila como CSV o Avro, ¿qué ventaja fundamental ofrecen?',
    options: [
      'No soportan tipos numéricos decimales ni fechas',
      'Permiten abrir el fichero fácilmente en el Bloc de Notas de Windows como texto plano legible',
      'Almacenan contiguamente los valores de cada columna, logrando tasas de compresión muy altas y permitiendo leer únicamente las columnas necesarias en una consulta analítica (column pruning y predicate pushdown)',
      'Están optimizados para inserciones individuales fila a fila de alta frecuencia en sistemas OLTP',
    ],
    correctIndex: 2,
    explanation:
      'En cargas analíticas (OLAP/Big Data) suele consultarse un subconjunto pequeño de columnas sobre millones de filas. Los formatos columnares (Parquet/ORC) minimizan drásticamente la E/S de disco/red y aprovechan estadísticas min/max por bloque.',
    reference: 'Formatos de Datos Big Data (Parquet / ORC / Avro)',
  },
  {
    id: 'SPEC-E22-06',
    category: 'especifico',
    topicId: 'E22',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En la caracterización clásica de Big Data mediante las "5 Vs" (Doug Laney y ampliaciones), ¿qué representa la "V" de Veracidad?',
    options: [
      'La rapidez en milisegundos con la que llegan flujos de sensores IoT',
      'La incertidumbre, calidad, fiabilidad y limpieza de las fuentes de datos heterogéneas antes de extraer conclusiones válidas',
      'El tamaño total en Petabytes almacenados en HDFS',
      'La diversidad de formatos estructurados, semiestructurados y multimedia',
    ],
    correctIndex: 1,
    explanation:
      'Las 5 Vs clásicas son Volumen (escala), Velocidad (flujo/tiempo real), Variedad (formatos heterogéneos), Veracidad (fiabilidad/ruido/calidad del dato) y Valor (retorno útil para decisiones).',
    reference: 'Definición Big Data (5 Vs)',
  },
  {
    id: 'SPEC-E22-07',
    category: 'especifico',
    topicId: 'E22',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Dentro del ecosistema Apache Kafka utilizado en plataformas de streaming y desacoplamiento de eventos, ¿qué rol cumple la partición (Partition) dentro de un Topic?',
    options: [
      'Divide un Topic en logs ordenados e inmutables distribuidos entre brokers, constituyendo la unidad de paralelismo y escalabilidad para productores y grupos de consumidores (Consumer Groups)',
      'Convierte los mensajes JSON en documentos PDF/A firmados',
      'Limita Kafka a un único servidor físico sin tolerancia a fallos',
      'Borra automáticamente cada mensaje en cuanto lo lee un único consumidor aunque haya otros grupos suscritos',
    ],
    correctIndex: 0,
    explanation:
      'En Kafka un Topic se divide en particiones replicadas entre nodos (líder/seguidores); dentro de cada partición el orden por clave está garantizado mediante offsets secuenciales y cada partición puede ser consumida en paralelo por un consumidor distinto dentro de un mismo Consumer Group.',
    reference: 'Arquitectura Apache Kafka',
  },

  // ==================== E23 (7 preguntas · Gobierno y Estrategia del Dato) ====================
  {
    id: 'SPEC-E23-01',
    category: 'especifico',
    topicId: 'E23',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'En el marco de referencia DAMA-DMBOK v2 para la Gestión y Gobierno de Datos, ¿cuál es el área de conocimiento situada en el centro de la "Rueda de DAMA" que ejerce la planificación, supervisión y control sobre las demás áreas técnicas (arquitectura, modelado, calidad, MDM, seguridad, metadatos)?',
    options: [
      'Gobierno del Dato (Data Governance)',
      'Documentación y Gestión de Contenidos',
      'Integración e Interoperabilidad',
      'Almacenamiento y Operaciones de Datos',
    ],
    correctIndex: 0,
    explanation:
      'La Rueda de DAMA-DMBOK2 sitúa el Gobierno del Dato (Data Governance) en el núcleo central, irradiando políticas, estándares, roles (Data Owner, Data Steward) y cumplimiento sobre las otras 10 áreas de conocimiento.',
    reference: 'DAMA-DMBOK v2 (Data Management Body of Knowledge)',
  },
  {
    id: 'SPEC-E23-02',
    category: 'especifico',
    topicId: 'E23',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Dentro de los roles organizativos del Gobierno del Dato, ¿qué diferencia funcional existe entre un "Data Owner" (Propietario del Dato) y un "Data Steward" (Custodio/Administrador funcional del Dato)?',
    options: [
      'No existe ninguna diferencia; ambos términos designan exclusivamente al Delegado de Protección de Datos (DPD)',
      'El Data Steward redacta leyes orgánicas y el Data Owner programa consultas SQL',
      'El Data Owner es siempre el administrador de discos de la cabina SAN, mientras el Data Steward es el usuario ciudadano externo',
      'El Data Owner es un responsable directivo/de negocio con autoridad y rendición de cuentas para tomar decisiones sobre acceso, calidad y uso de un dominio de datos, mientras el Data Steward gestiona operativamente en el día a día los metadatos, definiciones, reglas de calidad y resolución de incidencias del dato',
    ],
    correctIndex: 3,
    explanation:
      'El Data Owner rinde cuentas al máximo nivel sobre un dominio (ej. Dirección General competente) y aprueba políticas/accesos; el Data Steward (técnico o funcional) ejecuta la gobernanza cotidiana: glosario de negocio, reglas de calidad y linaje.',
    reference: 'Roles de Gobierno del Dato (DAMA-DMBOK / UNE 0077)',
  },
  {
    id: 'SPEC-E23-03',
    category: 'especifico',
    topicId: 'E23',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué representa el "Linaje de Datos" (Data Lineage) dentro de un Catálogo Corporativo de Metadatos?',
    options: [
      'El árbol jerárquico de Unidades Organizativas de Active Directory',
      'La antigüedad del hardware de los servidores donde reside el SGBD',
      'El mapa trazable del ciclo de vida completo de un dato desde su origen (fuente autoritativa) pasando por todas las transformaciones, pipelines y movimientos hasta sus destinos de consumo (informes, modelos IA, APIs)',
      'La lista de precios de las licencias Oracle por núcleo',
    ],
    correctIndex: 2,
    explanation:
      'El linaje de datos es esencial para análisis de impacto antes de cambiar esquemas, depuración de errores en cuadros de mando y auditoría regulatoria (explicabilidad IA Act, RGPD y control financiero).',
    reference: 'Gestión de Metadatos y Linaje (DAMA / UNE 0078)',
  },
  {
    id: 'SPEC-E23-04',
    category: 'especifico',
    topicId: 'E23',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Frente a los Data Lakes monolíticos centralizados, ¿cuáles son los cuatro principios fundamentales propuestos por Zhamak Dehghani en el paradigma organizativo-arquitectónico "Data Mesh"?',
    options: [
      'Centralización extrema en un único equipo ETL, tablas sin esquema, ausencia de APIs y borrado mensual',
      'Propiedad descentralizada orientada al dominio; Datos como Producto; Plataforma de Datos de autoservicio; y Gobernanza computacional federada',
      'Uso obligatorio de Mainframe z/OS, cintas LTO, XML SOAP y licencias propietarias',
      'Separación absoluta entre datos y metadatos prohibiendo los catálogos',
    ],
    correctIndex: 1,
    explanation:
      'Data Mesh descentraliza la responsabilidad analítica hacia los propios dominios de negocio (que publican "Data Products" fiables y descubribles) sobre una infraestructura autoservicio común y reglas globales automatizadas (gobernanza federada computacional).',
    reference: 'Zhamak Dehghani (2022), Data Mesh',
  },
  {
    id: 'SPEC-E23-05',
    category: 'especifico',
    topicId: 'E23',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué objetivo persigue la Gestión de Datos Maestros (MDM - Master Data Management) mediante el concepto de "Golden Record"?',
    options: [
      'Consolidar, limpiar, deduplicar y reconciliar registros procedentes de múltiples sistemas dispersos (ciudadanos, terceros, centros, procedimientos) para obtener un único registro autoritativo maestro ("Golden Record") consistente en toda la organización',
      'Sustituir todas las claves primarias numéricas por cadenas XML de 10 MB',
      'Cifrar únicamente los campos de fecha en los Data Warehouses',
      'Guardar en cinta magnética dorada una copia anual de las nóminas',
    ],
    correctIndex: 0,
    explanation:
      'En macroadministraciones como la Junta de Andalucía, los datos críticos (terceros/ciudadanos, sedes, empleados, códigos DIR3/CPS) aparecen en múltiples sistemas. MDM aplica matching/merging y reglas de supervivencia para construir la versión única de verdad (Golden Record).',
    reference: 'MDM (Master Data Management) — DAMA-DMBOK',
  },
  {
    id: 'SPEC-E23-06',
    category: 'especifico',
    topicId: 'E23',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En España, ¿qué serie de especificaciones técnicas UNE (impulsadas por la Oficina del Dato de la Secretaría de Estado de Digitalización e IA) establece el marco de referencia para el Gobierno, Gestión y Calidad del Dato?',
    options: [
      'La serie IEEE 802.3 Ethernet',
      'La norma ANSI/TIA-942',
      'El estándar W3C SOAP 1.2',
      'Las especificaciones UNE 0077 (Gobierno del dato), UNE 0078 (Gestión del dato) y UNE 0079 (Gestión de la calidad del dato), junto a UNE 0081 (Evaluación de calidad)',
    ],
    correctIndex: 3,
    explanation:
      'Las Especificaciones UNE 0077, 0078, 0079, 0080 y 0081 (alineadas con ISO 8000 / ISO 38505 y DAMA) conforman el marco español de referencia para gobierno, gestión, calidad y madurez del dato en organizaciones públicas y privadas.',
    reference: 'Especificaciones UNE 0077-0081 / Oficina del Dato',
  },
  {
    id: 'SPEC-E23-07',
    category: 'especifico',
    topicId: 'E23',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Dentro de la Estrategia de Datos de la Junta de Andalucía y las dimensiones clásicas de Calidad del Dato (ISO/IEC 25012), ¿qué mide específicamente la dimensión de "Exactitud" frente a "Completitud" y "Oportunidad (Actualidad)"?',
    options: [
      'Todas las dimensiones de calidad del dato se reducen exclusivamente a evitar valores NULL',
      'Exactitud mide si todos los campos obligatorios están rellenos; Completitud si llegan a tiempo',
      'Exactitud mide el grado en que el dato representa fielmente el valor verdadero de la entidad real; Completitud si están presentes todos los datos/atributos esperados sin nulos indebidos; y Actualidad/Oportunidad si está disponible a tiempo y actualizado',
      'Exactitud mide únicamente el tamaño en bytes de la tabla SQL',
    ],
    correctIndex: 2,
    explanation:
      'ISO/IEC 25012 y DAMA definen dimensiones clave de calidad: Exactitud, Completitud, Consistencia (ausencia de contradicción entre fuentes), Unicidad (sin duplicados), Validez (cumple formato/dominio) y Actualidad/Oportunidad.',
    reference: 'ISO/IEC 25012 — Modelo de Calidad de Datos',
  },

  // ==================== E24 (7 preguntas · Seguridad de la Información y ENS) ====================
  {
    id: 'SPEC-E24-01',
    category: 'especifico',
    topicId: 'E24',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'Según el Real Decreto 311/2022, por el que se regula el Esquema Nacional de Seguridad (ENS), ¿cómo se determina la categoría de seguridad de un sistema de información (BÁSICA, MEDIA o ALTA)?',
    options: [
      'Por sorteo anual realizado por la Agencia Española de Protección de Datos',
      'Según el presupuesto económico anual del contrato de desarrollo de la aplicación',
      'En función de la valoración del impacto que tendría un incidente sobre cualquiera de las cinco dimensiones de seguridad (Disponibilidad, Autenticidad, Integridad, Confidencialidad y Trazabilidad), prevaleciendo la categoría correspondiente a la dimensión con mayor nivel requerido',
      'Siempre se asigna categoría BÁSICA en las Comunidades Autónomas y ALTA únicamente en el Ministerio de Defensa',
    ],
    correctIndex: 2,
    explanation:
      'Conforme al Anexo I del RD 311/2022, se valora el nivel (Bajo, Medio, Alto) en cada una de las 5 dimensiones (C, I, D, A, T). Si alguna dimensión es Alta -> sistema ALTA; si ninguna es Alta y alguna es Media -> MEDIA; si todas son Bajas (o no aplican niveles superiores) -> BÁSICA.',
    reference: 'RD 311/2022 (ENS), art. 40 y Anexo I',
  },
  {
    id: 'SPEC-E24-02',
    category: 'especifico',
    topicId: 'E24',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'De acuerdo con el Esquema Nacional de Seguridad (RD 311/2022, art. 11 y CCN-STIC-801), ¿qué regla de segregación de funciones debe respetarse entre el Responsable de la Seguridad y los Responsables del Sistema / Servicio en el ámbito de las AAPP?',
    options: [
      'Ambos cargos deben recaer obligatoriamente en la misma persona física para agilizar firmas',
      'El Responsable de la Seguridad debe ser distinto de las personas encargadas de la explotación/operación diaria del sistema (Responsable del Sistema), evitando que quien opera o administra el sistema determine sus propios requisitos y valide su propia seguridad',
      'El Responsable de la Seguridad es siempre el proveedor externo adjudicatario del firewall',
      'Solo el Responsable del Servicio puede notificar incidentes al CCN-CERT',
    ],
    correctIndex: 1,
    explanation:
      'El ENS distingue cuatro responsabilidades clave: Responsable de la Información, Responsable del Servicio, Responsable del Sistema (desarrollo/explotación) y Responsable de la Seguridad (determina decisiones para satisfacer requisitos de seguridad y supervisa su cumplimiento, diferenciado del explotador).',
    reference: 'RD 311/2022 (ENS), art. 11 y Guía CCN-STIC-801',
  },
  {
    id: 'SPEC-E24-03',
    category: 'especifico',
    topicId: 'E24',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En el Anexo II del RD 311/2022 (ENS), las 73 medidas de seguridad se estructuran en tres grandes grupos. ¿Cuáles son exactamente dichos grupos?',
    options: [
      'Marco Organizativo ([org]), Marco Operacional ([op]) y Medidas de Protección ([mp])',
      'Prevención, Detección y Respuesta forense',
      'Evaluar, Dirigir y Monitorizar',
      'Hardware, Software y Telecomunicaciones',
    ],
    correctIndex: 0,
    explanation:
      'El Anexo II del ENS organiza sus medidas en: Marco Organizativo ([org]: política, normativa, procedimientos, autorización), Marco Operacional ([op]: planificación, control de acceso, explotación, servicios externos, nube, continuidad, monitorización) y Medidas de Protección ([mp]: instalaciones, personal, equipos, comunicaciones, soportes, aplicaciones, información, servicios).',
    reference: 'RD 311/2022 (ENS), Anexo II',
  },
  {
    id: 'SPEC-E24-04',
    category: 'especifico',
    topicId: 'E24',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En la metodología española de análisis y gestión de riesgos MAGERIT v3 (y la herramienta PILAR), ¿qué relación define conceptualmente el Riesgo Potencial frente al Riesgo Residual?',
    options: [
      'El Riesgo Residual debe ser siempre exactamente igual a cero en todo sistema ENS Básico',
      'MAGERIT no distingue entre activos, amenazas y salvaguardas',
      'El Riesgo Residual es el riesgo existente ANTES de aplicar ninguna salvaguarda o medida de seguridad',
      'El Riesgo Potencial es la exposición estimada considerando amenazas y vulnerabilidades sin salvaguardas (o impacto acumulado/repercutido), mientras el Riesgo Residual es el riesgo que permanece DESPUÉS de haber implantado y valorado la eficacia de las salvaguardas',
    ],
    correctIndex: 3,
    explanation:
      'En MAGERIT, las amenazas actúan sobre los activos causando degradación; aplicando salvaguardas se reduce la probabilidad y/o el impacto, obteniendo el Riesgo Residual, que debe situarse por debajo del umbral aceptado por el órgano responsable.',
    reference: 'Metodología MAGERIT v3 / CCN-STIC',
  },
  {
    id: 'SPEC-E24-05',
    category: 'especifico',
    topicId: 'E24',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En relación con la actualización de la norma ISO/IEC 27001:2022 (y ISO/IEC 27002:2022) respecto a la versión de 2013, ¿cómo se reorganizaron los 93 controles del Anexo A?',
    options: [
      'Se eliminaron todos los controles tecnológicos dejándolos fuera de la norma',
      'En 14 dominios idénticos a los de 2013 con 114 controles',
      'En 4 temas o bloques principales: Controles Organizacionales (37), Controles de Personas (8), Controles Físicos (14) y Controles Tecnológicos (34)',
      'En 5 dominios de COBIT (EDM, APO, BAI, DSS, MEA)',
    ],
    correctIndex: 2,
    explanation:
      'ISO/IEC 27001:2022 / 27002:2022 consolidó los 114 controles de 14 dominios en 93 controles agrupados en 4 temas (Organizacionales, Personas, Físicos y Tecnológicos), añadiendo 11 controles nuevos (ej. inteligencia de amenazas, seguridad cloud, borrado de datos, filtrado web, codificación segura).',
    reference: 'ISO/IEC 27001:2022 e ISO/IEC 27002:2022',
  },
  {
    id: 'SPEC-E24-06',
    category: 'especifico',
    topicId: 'E24',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué novedad de gobernanza y notificación de incidentes introduce en Andalucía el Centro de Ciberseguridad de Andalucía (CIAC) impulsado por la ADA en coordinación con el CCN-CERT?',
    options: [
      'Centralizar únicamente el soporte telefónico de impresoras locales de la provincia de Málaga',
      'Actuar como centro neurálgico autonómico (SOC/CSIRT) para la prevención, monitorización 24x7, detección y respuesta coordinada ante ciberincidentes en la Junta de Andalucía, integrado en la Red Nacional de SOCs y usando plataformas como LUCIA',
      'Emitir certificados digitales personales de ciudadano sustituyendo a la FNMT',
      'Sustituir a la Policía Nacional en la investigación penal de delitos físicos',
    ],
    correctIndex: 1,
    explanation:
      'El Centro de Ciberseguridad de Andalucía (CIAC, con sede en Málaga) coordina la Estrategia Andaluza de Ciberseguridad, opera el SOC corporativo de la Junta, promueve la adecuación al ENS y colabora activamente con el CCN-CERT (ej. plataforma LUCIA de gestión de incidentes) e INCIBE.',
    reference: 'Estrategia Andaluza de Ciberseguridad / ADA / CCN-CERT',
  },
  {
    id: 'SPEC-E24-07',
    category: 'especifico',
    topicId: 'E24',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Conforme al art. 34 del RD 311/2022 (ENS) y al art. 33 del RGPD, ¿qué plazos aplican respectivamente a la notificación de incidentes graves de seguridad al CCN-CERT y a la autoridad de protección de datos (AEPD/CTPDA) si hay violación de datos personales?',
    options: [
      'El ENS exige notificación sin dilación indebida al CCN-CERT (con alerta temprana inmediata en incidentes críticos según CCN-STIC-817), y el RGPD exige notificar brechas de datos personales a la autoridad de control sin dilación indebida y, de ser posible, a más tardar en 72 horas desde que se tenga constancia',
      'Solo se notifican incidentes si el atacante pide rescate en criptomonedas',
      'El RGPD prohíbe notificar brechas antes de transcurridos 15 días hábiles',
      'Ambos dan un plazo máximo de 30 días naturales desde el cierre contable',
    ],
    correctIndex: 0,
    explanation:
      'El art. 33 RGPD fija el límite de 72 horas (salvo que sea improbable que constituya un riesgo para los derechos y libertades). En el ENS (art. 34 y CCN-STIC-817 / Directiva NIS2 en su ámbito), la comunicación al CCN-CERT debe ser inmediata/sin dilación indebida (alerta temprana en horas para incidentes graves).',
    reference: 'RD 311/2022 art. 34, CCN-STIC-817 y RGPD art. 33',
  },

  // ==================== E25 (7 preguntas · Seguridad en Redes y Comunicaciones) ====================
  {
    id: 'SPEC-E25-01',
    category: 'especifico',
    topicId: 'E25',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      'En el protocolo TLS 1.3 (RFC 8446) respecto a versiones anteriores (TLS 1.2), ¿cuál de las siguientes mejoras de seguridad y rendimiento es correcta?',
    options: [
      'Reduce el handshake inicial a 1-RTT (con opción 0-RTT en reanudación), elimina algoritmos obsoletos y exige obligatoriamente Perfect Forward Secrecy (PFS) mediante intercambio efímero (ECDHE/DHE) además de cifrar el certificado del servidor',
      'Reemplaza TCP por ICMP para reducir la latencia',
      'Envía todas las cabeceras de handshake completamente en texto claro incluyendo la identidad de certificado sin cifrar',
      'Mantiene habilitado el intercambio de claves RSA estático sin Forward Secrecy y los cifrados RC4/3DES',
    ],
    correctIndex: 0,
    explanation:
      'TLS 1.3 depuró el estándar eliminando RSA sin PFS, CBC, RC4, SHA-1 y compresión vulnerable; redujo el handshake de 2-RTT a 1-RTT y cifra los mensajes posteriores al ServerHello (incluyendo los certificados) garantizando PFS obligatorio.',
    reference: 'RFC 8446 (TLS 1.3) / CCN-STIC-807',
  },
  {
    id: 'SPEC-E25-02',
    category: 'especifico',
    topicId: 'E25',
    isHighYield: true,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué diferencia funcional existe entre un NGFW (Next-Generation Firewall) y un WAF (Web Application Firewall)?',
    options: [
      'El WAF bloquea únicamente tráfico UDP de videojuegos y el NGFW solo analiza JavaScript',
      'El NGFW no tiene tabla de estado (stateless), mientras el WAF opera únicamente en capa física L1',
      'Son exactamente el mismo dispositivo y nunca deben desplegarse juntos',
      'El NGFW inspecciona tráfico de red/aplicaciones en L3-L7 (IP, puertos, App-ID, usuario, IPS integrado), mientras el WAF es un proxy inverso especializado en L7 HTTP/HTTPS que protege aplicaciones web frente a ataques específicos como inyección SQL, XSS, CSRF o reglas OWASP Top 10',
    ],
    correctIndex: 3,
    explanation:
      'NGFW actúa en el perímetro y segmentación interna identificando aplicaciones, usuarios e intrusiones de red; el WAF comprende profundamente la sintaxis HTTP, JSON/XML, cookies y parámetros web para frenar vulnerabilidades OWASP Top 10.',
    reference: 'Seguridad Perimetral de Redes (NGFW / WAF / OWASP)',
  },
  {
    id: 'SPEC-E25-03',
    category: 'especifico',
    topicId: 'E25',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En la arquitectura de seguridad de una red corporativa basada en Zero Trust (NIST SP 800-207), ¿qué principio fundamental sustituye al modelo clásico de confianza implícita por ubicación de red ("zona interna = confiable")?',
    options: [
      'Permitir tráfico lateral libre entre todas las VLANs una vez superada la VPN',
      'Confiar por defecto en cualquier paquete que proceda de una dirección IP privada RFC 1918',
      'Nunca confiar implícitamente por ubicación de red: toda solicitud se autentica, autoriza y cifra dinámicamente por sesión evaluando identidad, dispositivo y contexto bajo mínimo privilegio (microsegmentación)',
      'Eliminar todos los firewalls y publicar todas las bases de datos directamente en Internet',
    ],
    correctIndex: 2,
    explanation:
      'Zero Trust (NIST SP 800-207) asume que la red interna puede estar ya comprometida ("assume breach"), separando el plano de control (PDP: Policy Engine + Policy Administrator) del plano de datos (PEP) y restringiendo drásticamente el movimiento lateral mediante microsegmentación.',
    reference: 'NIST SP 800-207 (Zero Trust Architecture)',
  },
  {
    id: 'SPEC-E25-04',
    category: 'especifico',
    topicId: 'E25',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En el diseño de túneles VPN IPsec (IKEv2), ¿qué diferencia existe entre el protocolo AH (Authentication Header) y ESP (Encapsulating Security Payload), y entre modo Transporte y modo Túnel?',
    options: [
      'AH proporciona confidencialidad (cifrado) pero no integridad, mientras ESP no cifra nunca',
      'ESP proporciona confidencialidad (cifrado), integridad y autenticación (y es el único compatible habitualmente con NAT-T), mientras AH solo ofrece integridad/autenticación sin cifrar; en modo Túnel se encapsula y cifra todo el paquete IP original añadiendo una nueva cabecera IP (típico site-to-site)',
      'El modo Transporte se usa siempre entre dos firewalls site-to-site ocultando las IPs privadas de origen y destino',
      'IPsec solo funciona sobre HTTP en el puerto TCP 80',
    ],
    correctIndex: 1,
    explanation:
      'AH autentica incluso la cabecera IP externa (por lo que se rompe al atravesar NAT); ESP cifra el payload (y con NAT-T sobre UDP 4500 atraviesa NAT sin problemas). Modo Túnel encapsula el paquete IP completo en uno nuevo (gateways VPN); modo Transporte protege solo el payload entre dos hosts finales.',
    reference: 'Protocolos VPN IPsec (RFC 4301 / 4303 / IKEv2)',
  },
  {
    id: 'SPEC-E25-05',
    category: 'especifico',
    topicId: 'E25',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'Para proteger el correo electrónico corporativo de una Administración Pública contra suplantación de identidad (spoofing) y phishing mediante dominio oficial, ¿qué trío de estándares basados en registros DNS actúa coordinadamente?',
    options: [
      'SPF (servidores emisores autorizados), DKIM (firma criptográfica del mensaje) y DMARC (política de alineamiento, rechazo/cuarentena e informes)',
      'RIP, OSPF y BGP',
      'SNMPv1, Telnet y FTP',
      'DHCP, ARP y ICMP',
    ],
    correctIndex: 0,
    explanation:
      'SPF autoriza las IPs remitentes del dominio; DKIM firma cabeceras y cuerpo con clave privada del dominio (publicando la clave pública en DNS); DMARC exige alineamiento entre el dominio "From:" visible y SPF/DKIM, fijando la política (`p=reject` o `quarantine`) e informes.',
    reference: 'Seguridad en Correo Electrónico (SPF / DKIM / DMARC / ENS)',
  },
  {
    id: 'SPEC-E25-06',
    category: 'especifico',
    topicId: 'E25',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      'En un Centro de Operaciones de Seguridad (SOC), ¿qué función cumple una plataforma SOAR (Security Orchestration, Automation and Response) junto al SIEM?',
    options: [
      'Es un protocolo de cifrado simétrico de fibra óptica DWDM',
      'Sirve únicamente para diseñar diagramas de Gantt en proyectos TI',
      'Sustituye los switches de capa 2 de las plantas de oficina',
      'Mientras el SIEM recopila, normaliza y correlaciona logs/eventos generando alertas, el SOAR automatiza mediante playbooks el enriquecimiento de IOCs, la respuesta coordinada (ej. bloquear IP en firewall, aislar host en EDR) y la gestión de casos',
    ],
    correctIndex: 3,
    explanation:
      'SIEM = visibilidad y correlación de eventos (detección); SOAR = orquestación y automatización de la investigación y respuesta (playbooks ejecutando acciones sobre EDR, firewall, Active Directory y ticketing) reduciendo drásticamente el MTTR.',
    reference: 'Operaciones SOC (SIEM + SOAR)',
  },
  {
    id: 'SPEC-E25-07',
    category: 'especifico',
    topicId: 'E25',
    isHighYield: false,
    source: 'Elaboración propia A1.2019',
    statement:
      '¿Qué diferencia clave distingue a un IDS (Intrusion Detection System) de un IPS (Intrusion Prevention System) en la topología de red?',
    options: [
      'Los IPS no generan falsos positivos bajo ninguna circunstancia',
      'El IDS se sitúa en línea (in-line) bloqueando paquetes en tiempo real y el IPS únicamente escucha de forma pasiva en un puerto SPAN/TAP',
      'El IDS opera fuera de banda (pasivo, ej. puerto SPAN/mirror) detectando y alertando sin bloquear tráfico directamente, mientras el IPS se despliega en línea (in-line) pudiendo descartar paquetes o cortar sesiones maliciosas en tiempo real',
      'El IDS funciona únicamente en capa 1 y el IPS solo analiza correo IMAP',
    ],
    correctIndex: 2,
    explanation:
      'IDS = pasivo/monitorización (copia de tráfico vía SPAN/TAP, no introduce latencia ni punto único de fallo, solo alerta o envía RST); IPS = activo/en línea en el camino del tráfico (bloquea activamente ataques, requiere bypass/alta disponibilidad).',
    reference: 'Sistemas de Detección y Prevención de Intrusiones (IDS/IPS)',
  },
];
