import type { SyllabusTopic } from '../../types/ope';

export const SPECIFIC_TOPICS_46_70: SyllabusTopic[] = [
  // =========================================================================
  // BLOQUE B5 · SISTEMAS CORPORATIVOS JA, IDENTIDAD, FIRMA Y BLOCKCHAIN (E46-E54)
  // =========================================================================
  {
    id: 'E46',
    code: 46,
    part: 'especifico',
    block: 'B5 · Sistemas Corporativos JA, Identidad, Firma y Blockchain',
    officialTitle:
      'Sistemas de aprendizaje electrónico (e-learning): conceptos (LMS, LCMS, B-learning, MOOC, microlearning), herramientas (Moodle), implantación y estándares (SCORM, xAPI/Tin Can, LRS, IMS LTI, AICC, cmi5).',
    examWeight: 'MEDIA',
    estimatedStudyMinutes: 75,
    executiveSummary:
      'El e-learning en las Administraciones Públicas articula la formación continua del empleado público y la capacitación digital ciudadana mediante plataformas de gestión del aprendizaje (LMS) y de contenidos (LCMS). Mientras un LMS (como Moodle o Canvas) gestiona matriculación, seguimiento, evaluación y calificaciones, un LCMS añade autoría, repositorio modular de objetos de aprendizaje (LO) y flujos editoriales. Los estándares de interoperabilidad han evolucionado desde AICC (HACP basado en HTTP) y SCORM 1.2/2004 (empaquetado IMS CP + API JavaScript en navegador dependiente de sesión) hacia xAPI (Experience API / Tin Can, sentencias JSON Actor-Verbo-Objeto almacenadas en un LRS sin requerir navegador ni conexión permanente), cmi5 (perfil que une xAPI con lanzamiento estructurado tipo LMS) e IMS LTI 1.3 (LTI Advantage con OAuth 2.0/OIDC y JWT para integrar herramientas externas de forma segura). En modalidades pedagógicas destacan B-learning (híbrido presencial-online), MOOC (xMOOC instructivo vs cMOOC conectivista) y microlearning.',
    normativeAndStandards: [
      'ADL SCORM 1.2 (2001) y SCORM 2004 (4ª ed., Sequencing & Navigation)',
      'IEEE 9274.1.1 / ADL xAPI (Experience API / Tin Can) y cmi5',
      '1EdTech (IMS Global) LTI 1.3 & LTI Advantage (OAuth 2.0, OIDC, JWT)',
      'IMS Content Packaging (IMS CP) e IMS QTI (Question & Test Interoperability)',
      'AICC (Aviation Industry CBT Committee) AGR-010 / HACP',
      'UNE 66181 (Gestión de la calidad de la formación virtual) e ISO/IEC 19796-1',
      'RD 1112/2018 (Accesibilidad WCAG 2.1 AA en plataformas formativas públicas) y ENS',
    ],
    sections: [
      {
        title: '1. Conceptos, modalidades y arquitectura LMS vs LCMS',
        content:
          'El e-learning engloba procesos formativos apoyados en TIC con interacción síncrona (webinars, aulas virtuales) o asíncrona (foros, píldoras). El B-learning (Blended Learning) combina presencialidad y virtualidad; el microlearning fracciona contenidos en cápsulas breves (3-7 min) orientadas a objetivos concretos; los MOOC ofrecen cursos masivos abiertos (xMOOC basados en vídeo/test frente a cMOOC en redes colaborativas). Arquitectónicamente, un LMS orquesta usuarios, cursos, roles y registro de actividad, mientras un LCMS permite crear, versionar y reutilizar objetos de aprendizaje (LO) mediante metadatos (IEEE LOM).',
        keyPoints: [
          'LMS (Moodle, Sakai, Canvas): gestión administrativa, matriculación, calificaciones, mensajería.',
          'LCMS: repositorio de objetos de aprendizaje, herramienta de autoría colaborativa y publicación multicanal.',
          'LXP (Learning Experience Platform): capa centrada en el alumno con recomendación adaptativa e IA.',
        ],
        table: {
          headers: ['Estándar', 'Modelo de comunicación', 'Almacenamiento / Lanzamiento', 'Uso actual recomendado'],
          rows: [
            ['AICC (HACP)', 'Peticiones HTTP POST texto clave-valor', 'LMS tradicional; permite contenido en dominio externo', 'Legado en mantenimiento'],
            ['SCORM 1.2', 'API JavaScript (API.LMSInitialize) en ventana/iframe', 'Paquete ZIP (imsmanifest.xml); estado cmi.core.*', 'Estándar de facto aún mayoritario en AAPP'],
            ['SCORM 2004', 'API_1484_11 + motor Sequencing & Navigation', 'Complejidad alta en reglas de navegación', 'Cursos con itinerarios adaptativos cerrados'],
            ['xAPI (Tin Can)', 'REST JSON (Actor-Verbo-Objeto) sobre HTTP', 'LRS (Learning Record Store); soporta móvil/offline/VR', 'Analítica avanzada de aprendizaje'],
            ['cmi5', 'Reglas xAPI + lanzador XML (cmi5.xml)', 'Combina lanzamiento/sesión LMS con trazabilidad xAPI/LRS', 'Sucesor moderno de SCORM'],
            ['IMS LTI 1.3', 'OIDC + OAuth 2.0 + JWT (Deep Linking, AGS)', 'Federación segura herramienta externa <-> LMS', 'Integración de laboratorios, videoconferencia y antiplagio'],
          ],
        },
      },
      {
        title: '2. Moodle en el sector público e implantación corporativa',
        content:
          'Moodle (PHP + MySQL/PostgreSQL, licencia GPLv3) es el LMS de referencia en las AAPP por su madurez, ausencia de licenciamiento y extensibilidad mediante plugins (actividades, bloques, autenticación SAML2/OIDC/LDAP, temas accesibles). Su implantación corporativa exige alta disponibilidad (balanceadores, sesiones en Redis, almacenamiento compartido para moodledata, réplicas de BD), cumplimiento del ENS (categoría MEDIA habitual por datos personales y calificaciones), accesibilidad WCAG 2.1 AA (RD 1112/2018) y automatización de matriculaciones vía web services REST o integración con sistemas de RRHH.',
        keyPoints: [
          'Moodledata debe residir fuera del DocumentRoot web para evitar acceso directo a ficheros.',
          'Cron de Moodle (cli/cron.php) es crítico para envío de notificaciones, copias y cálculo de calificaciones.',
          'LTI 1.3 sustituyó a LTI 1.1 (OAuth 1.0a HMAC-SHA1) por seguridad basada en RSA/JWT y servicios Advantage.',
        ],
      },
      {
        title: '3. Analítica del aprendizaje, LRS y accesibilidad',
        content:
          'El Learning Record Store (LRS) actúa como almacén central de sentencias xAPI procedentes de múltiples fuentes (LMS, simuladores, apps móviles, formación presencial vía QR), pudiendo residir embebido en el LMS o independiente y sincronizarse entre LRS (forwarding). La analítica del aprendizaje (Learning Analytics) explota estas trazas para detectar abandono temprano y medir transferencia al puesto. Todo despliegue público debe cumplir RGPD (minimización y base jurídica), ENS y diseño universal (subtitulado, contraste, navegación por teclado y lectores de pantalla).',
      },
    ],
    andalusiaSpecifics:
      'En la Junta de Andalucía, el Instituto Andaluz de Administración Pública (IAAP) gestiona el Campus Virtual corporativo basado en Moodle para la formación de empleados públicos (integrado con SIRhUS y autenticación corporativa), mientras la Consejería de Desarrollo Educativo y FP opera Moodle Centros dentro del ecosistema Séneca/iPasen. Asimismo, la plataforma Andalucía Vuela / Puntos Vuela emplea entornos e-learning para capacitación digital ciudadana.',
    examTrapsAndHighYield: [
      'SCORM 1.2 limita `cmi.suspend_data` a 4.096 bytes; SCORM 2004 (3ª/4ª ed.) lo amplía a 64.000 bytes.',
      'xAPI NO define empaquetado ni reglas de lanzamiento de cursos por sí solo: ese hueco lo cubre cmi5.',
      'IMS LTI 1.1 usaba OAuth 1.0a (obsoleto); LTI 1.3 usa OpenID Connect + OAuth 2.0 + JSON Web Tokens (JWT).',
      'SCORM exige navegador web conectado y relación directa JS padre-hijo (problemas de Same-Origin Policy si el contenido está en otro dominio, salvo proxy/AICC).',
      'Diferencia clave: LMS gestiona la formación y usuarios; LCMS gestiona el ciclo de vida y autoría de los contenidos/objetos de aprendizaje.',
    ],
    flashcards: [
      { front: '¿Qué estructura mínima tiene una sentencia xAPI?', back: 'Tripla JSON: Actor (quién) + Verbo (acción) + Objeto (qué), opcionalmente Contexto y Resultado, enviada vía REST a un LRS.' },
      { front: '¿Qué aporta cmi5 frente a xAPI puro?', back: 'Define el paquete de lanzamiento (cmi5.xml), el modelo de sesión, autenticación y criterios de completitud/aprobado dentro de un LMS usando xAPI.' },
      { front: '¿Qué protocolo de seguridad usa IMS LTI 1.3?', back: 'OpenID Connect (OIDC), OAuth 2.0 y tokens firmados JWT (reemplazando a OAuth 1.0a de LTI 1.1).' },
      { front: '¿Dónde debe ubicarse el directorio moodledata?', back: 'Fuera del directorio público del servidor web (DocumentRoot), accesible solo por el usuario del servicio web/PHP.' },
    ],
    essayOutline: {
      introduction:
        'Contextualizar la transformación de la formación continua en las AAPP (EBEP, competencias digitales) y el papel estratégico del e-learning como palanca de escalabilidad, trazabilidad e igualdad de acceso.',
      epigraphs: [
        {
          epigraph: '1. Conceptos, modalidades formativas y plataformas LMS vs LCMS',
          suggestedMinutes: 20,
          maxPoints: 8,
          mustInclude: ['Definición de e-learning, b-learning, microlearning y MOOC (xMOOC/cMOOC)', 'Diferencias funcionales y arquitectónicas LMS vs LCMS vs LXP', 'Objetos de aprendizaje (LO) y metadatos IEEE LOM'],
        },
        {
          epigraph: '2. Estándares de interoperabilidad: de AICC y SCORM a xAPI, cmi5 y LTI 1.3',
          suggestedMinutes: 25,
          maxPoints: 9,
          mustInclude: ['AICC (HACP) y SCORM 1.2/2004 (imsmanifest.xml, API JS, limitaciones)', 'xAPI (Actor-Verbo-Objeto, LRS) y perfil cmi5', 'IMS LTI 1.3 / LTI Advantage (OIDC, OAuth 2.0, JWT) e IMS QTI'],
        },
        {
          epigraph: '3. Implantación corporativa de Moodle en la Administración Pública',
          suggestedMinutes: 20,
          maxPoints: 7,
          mustInclude: ['Arquitectura HA (balanceo, Redis, BD, moodledata, cron)', 'Integración IAM (SAML2/OIDC/LDAP) y provisión desde RRHH', 'Cumplimiento ENS, RGPD y accesibilidad WCAG 2.1 AA (RD 1112/2018)'],
        },
        {
          epigraph: '4. Analítica del aprendizaje, calidad y casos de uso en Andalucía',
          suggestedMinutes: 15,
          maxPoints: 6,
          mustInclude: ['LRS y Learning Analytics', 'Norma UNE 66181', 'Moodle IAAP y Moodle Centros (Séneca) en la Junta de Andalucía'],
        },
      ],
      andalusiaHook:
        'Destacar el Campus Virtual del IAAP (formación de empleados públicos integrada con SIRhUS) y Moodle Centros en la Consejería de Desarrollo Educativo.',
      conclusion:
        'Sintetizar la convergencia hacia ecosistemas modulares basados en cmi5 + LTI 1.3 + LRS con analítica ética y accesibilidad nativa.',
      oralDeliveryTips: [
        'Dibujar mentalmente en la exposición la evolución temporal: AICC -> SCORM -> xAPI/LRS -> cmi5 + LTI 1.3.',
        'Mencionar el límite concreto de suspend_data en SCORM 1.2 (4 KB) frente a 2004 (64 KB) demuestra dominio técnico.',
      ],
    },
  },
  {
    id: 'E47',
    code: 47,
    part: 'especifico',
    block: 'B5 · Sistemas Corporativos JA, Identidad, Firma y Blockchain',
    officialTitle:
      'Sistemas de Información Geográfica (SIG): conceptos básicos y formatos, sistemas de posicionamiento, estándares, normativa e implantación.',
    examWeight: 'ALTA',
    estimatedStudyMinutes: 85,
    executiveSummary:
      'Un SIG/GIS captura, almacena, analiza y visualiza información georreferenciada mediante dos modelos de datos complementarios: vectorial (puntos, líneas, polígonos con topología y tabla de atributos) y ráster (malla regular de celdas o píxeles adecuada para variables continuas como MDT/MDE o teledetección). Los Sistemas de Referencia de Coordenadas (CRS) se identifican mediante códigos EPSG (en España el oficial según RD 1071/2007 es ETRS89 en península/Baleares, por ejemplo EPSG:4258 geográficas y EPSG:25830 UTM huso 30N, y REGCAN95 en Canarias). La interoperabilidad descansa en los estándares OGC (WMS, WMTS, WFS, WCS, CSW y la nueva familia OGC API basada en OpenAPI/REST/GeoJSON) y en la Directiva INSPIRE (2007/2/CE) transpuesta por la LISIGE (Ley 14/2010). El posicionamiento combina GNSS globales (GPS, GLONASS, Galileo, BeiDou) con aumentación SBAS (EGNOS) y redes RTK terrestres como la Red Andaluza de Posicionamiento (RAP), además de tecnologías indoor (BLE beacons, UWB, Wi-Fi RTT 802.11mc).',
    normativeAndStandards: [
      'Directiva 2007/2/CE (INSPIRE) y Ley 14/2010 (LISIGE) sobre infraestructuras de información geográfica',
      'RD 1071/2007: Sistema Geodésico de Referencia Oficial en España (ETRS89 y REGCAN95)',
      'Estándares OGC: WMS 1.3.0, WMTS, WFS 2.0, WCS, CSW, SLD/SE, GML, GeoPackage y OGC API Features',
      'Familia ISO 19100 (ISO 19115 metadatos, ISO 19125 Simple Features, ISO 19128 WMS)',
      'RFC 7946 (GeoJSON: siempre WGS84 lon/lat salvo uso específico) y COG (Cloud Optimized GeoTIFF)',
      'Plan Cartográfico de Andalucía y normativa del IECA (Instituto de Estadística y Cartografía de Andalucía)',
    ],
    sections: [
      {
        title: '1. Modelos de datos espaciales, formatos y proyecciones EPSG',
        content:
          'El modelo vectorial representa entidades discretas con precisión geométrica (Shapefile —compuesto obligatoriamente por .shp, .shx y .dbf, además de .prj opcional—, GeoPackage .gpkg basado en SQLite y estándar OGC recomendado para sustituir a Shapefile, GeoJSON, GML y KML). El modelo ráster divide el espacio en celdas regulares (GeoTIFF, Cloud Optimized GeoTIFF - COG, ECW, JPEG2000). Para proyectar el elipsoide terrestre al plano se emplean proyecciones conformes como UTM (en Andalucía husos 29N EPSG:25829 y principalmente 30N EPSG:25830 sobre datum ETRS89) y Web Mercator (EPSG:3857) en cartografía web.',
        keyPoints: [
          'Shapefile tiene límite de 2 GB por archivo, nombres de campo de máx. 10 caracteres y no soporta topología.',
          'OGC GeoPackage (.gpkg) almacena vector, teselas ráster y metadatos en un único archivo SQLite sin límite de 2 GB.',
          'EPSG:4326 corresponde a WGS84 geográficas; EPSG:4258 a ETRS89 geográficas; EPSG:25830 a ETRS89 / UTM zona 30N.',
        ],
      },
      {
        title: '2. Estándares OGC, Directiva INSPIRE/LISIGE y arquitectura SIG',
        content:
          'La arquitectura típica de una Infraestructura de Datos Espaciales (IDE) sigue el patrón publicación-descubrimiento-enlace: servidor de base de datos espacial (PostgreSQL + PostGIS con índices GiST), servidor de mapas (GeoServer, MapServer, QGIS Server) y visor cliente web (OpenLayers, Leaflet, CesiumJS para 3D). Los servicios clásicos OGC usan peticiones KVP/XML, mientras la nueva generación OGC API adopta REST, JSON/GeoJSON y OpenAPI 3.0.',
        table: {
          headers: ['Servicio OGC', 'Función principal', 'Formato de respuesta típico', 'Equivalente moderno / Nota'],
          rows: [
            ['WMS (Web Map Service)', 'Genera imagen de mapa renderizada (GetMap, GetFeatureInfo)', 'PNG, JPEG, SVG', 'OGC API - Maps (estilado SLD)'],
            ['WMTS (Web Map Tile Service)', 'Sirve teselas pre-generadas en caché (alta escala)', 'PNG, JPEG, PBF (Vector Tiles)', 'OGC API - Tiles (máximo rendimiento)'],
            ['WFS (Web Feature Service)', 'Descarga y edición transaccional (WFS-T) de geometrías vectoriales', 'GML, GeoJSON', 'OGC API - Features (REST + GeoJSON)'],
            ['WCS (Web Coverage Service)', 'Acceso a datos ráster puros sin renderizar (valores originales)', 'GeoTIFF, NetCDF', 'OGC API - Coverages (útil para MDT/satélite)'],
            ['CSW (Catalogue Service)', 'Búsqueda y descubrimiento de metadatos ISO 19115/19139', 'XML (Dublin Core / ISO)', 'OGC API - Records'],
          ],
        },
      },
      {
        title: '3. Sistemas de posicionamiento GNSS, RAP e indoor',
        content:
          'Los sistemas GNSS determinan posición y tiempo mediante trilateración de señales satelitales (mínimo 4 satélites para resolver X, Y, Z y sesgo de reloj): GPS (EE. UU.), GLONASS (Rusia), Galileo (UE, servicio HAS de alta precisión), BeiDou (China). Los sistemas SBAS como EGNOS mejoran la precisión métrica en Europa mediante satélites geoestacionarios y correcciones diferenciales. Para precisión centimétrica en topografía y agricultura de precisión se utiliza RTK/NTRIP apoyado en estaciones de referencia permanentes como la RAP. En interiores (donde no penetra GNSS) se emplean BLE Beacons (RSSI/AoA), Wi-Fi RTT (IEEE 802.11mc Fine Timing Measurement) y UWB (Ultra-Wideband, precisión decimétrica).',
      },
    ],
    andalusiaSpecifics:
      'En Andalucía destacan: el IECA (Instituto de Estadística y Cartografía de Andalucía) responsable de la IDEAndalucía y los Datos Espaciales de Referencia de Andalucía (DERA); el Callejero Digital de Andalucía Unificado (CDAU), servicio corporativo normalizado de direcciones y geocodificación; la Red Andaluza de Posicionamiento (RAP) con estaciones GNSS permanentes para correcciones RTK/NTRIP en tiempo real; y la plataforma SIG Corporativa de la Junta (basada en software libre como PostGIS/GeoServer/OpenLayers y ArcGIS Enterprise en ámbitos sectoriales como medio ambiente REDIAM o agricultura SIGPAC).',
    examTrapsAndHighYield: [
      'WFS devuelve datos vectoriales (geometría + atributos); WMS devuelve solo una imagen renderizada (mapa).',
      'En España, el datum oficial según el RD 1071/2007 es ETRS89 (no WGS84, aunque coinciden prácticamente a escala métrica, difieren por deriva continental ~2,5 cm/año).',
      'La mayor parte de Andalucía cae en el huso UTM 30N (EPSG:25830), y la zona occidental (Huelva/parte Sevilla-Cádiz) en el huso 29N (EPSG:25829).',
      'GeoPackage (.gpkg) sustituye al Shapefile como formato estándar OGC abierto basado en SQLite.',
      'La precisión de GNSS requiere al menos 4 satélites (3 coordenadas espaciales + 1 variable de error de reloj del receptor).',
    ],
    flashcards: [
      { front: '¿Qué diferencia a WMS, WMTS, WFS y WCS?', back: 'WMS sirve mapas como imagen dinámica; WMTS sirve teselas cacheadas; WFS sirve entidades vectoriales crudas (GML/GeoJSON); WCS sirve coberturas/ráster con valores físicos reales.' },
      { front: '¿Cuál es el código EPSG oficial para ETRS89 UTM Huso 30N?', back: 'EPSG:25830 (y EPSG:25829 para Huso 29N; EPSG:4258 en geográficas).' },
      { front: '¿Qué es el CDAU y quién gestiona la RAP en Andalucía?', back: 'CDAU es el Callejero Digital de Andalucía Unificado (geocodificación oficial) y la RAP es la Red Andaluza de Posicionamiento GNSS gestionada por el IECA.' },
      { front: '¿Por qué es obligatorio citar PostGIS + GiST en arquitecturas SIG?', back: 'PostGIS extiende PostgreSQL con tipos espaciales y funciones OGC, usando índices R-Tree sobre GiST para consultas espaciales rápidas por bounding box.' },
    ],
    essayOutline: {
      introduction:
        'Exponer el valor estratégico de la información georreferenciada en la toma de decisiones públicas (catastro, emergencias, medio ambiente, movilidad) y el marco normativo INSPIRE/LISIGE.',
      epigraphs: [
        {
          epigraph: '1. Modelos de datos SIG, formatos y sistemas de referencia (ETRS89/EPSG)',
          suggestedMinutes: 20,
          maxPoints: 8,
          mustInclude: ['Vectorial vs Ráster', 'Shapefile vs GeoPackage vs GeoJSON/COG', 'Proyecciones UTM, RD 1071/2007 (ETRS89) y códigos EPSG 25829/25830'],
        },
        {
          epigraph: '2. Estándares OGC, normativa INSPIRE/LISIGE y arquitectura de una IDE',
          suggestedMinutes: 25,
          maxPoints: 9,
          mustInclude: ['WMS, WMTS, WFS/WFS-T, WCS, CSW y evolución a OGC API', 'Directiva INSPIRE y Ley 14/2010 (LISIGE)', 'Pila tecnológica: PostGIS, GeoServer/QGIS Server, OpenLayers/Leaflet'],
        },
        {
          epigraph: '3. Sistemas de posicionamiento GNSS, aumentación e indoor',
          suggestedMinutes: 15,
          maxPoints: 6,
          mustInclude: ['Constelaciones GPS, GLONASS, Galileo, BeiDou y cálculo con 4 satélites', 'SBAS/EGNOS y RTK/NTRIP', 'Posicionamiento indoor: BLE, Wi-Fi RTT (802.11mc) y UWB'],
        },
        {
          epigraph: '4. Implantación en la Junta de Andalucía: IECA, IDEAndalucía, CDAU y RAP',
          suggestedMinutes: 20,
          maxPoints: 7,
          mustInclude: ['IECA y DERA', 'CDAU como servicio corporativo de direcciones', 'Red Andaluza de Posicionamiento (RAP) y REDIAM/SIG Corporativo'],
        },
      ],
      andalusiaHook:
        'Subrayar la sinergia entre IECA (IDEAndalucía + RAP) y el CDAU como activo horizontal consumido por Trew@, Diraya (emergencias 061) y portales ciudadanos.',
      conclusion:
        'Resaltar la transición hacia OGC API (REST/JSON), teselas vectoriales y nubes geoespaciales (COG/GeoParquet) para interoperabilidad en tiempo real.',
      oralDeliveryTips: [
        'Citar siempre el RD 1071/2007 al hablar de ETRS89 y distinguir claramente WFS (datos) de WMS (imagen).',
        'En el apartado de Andalucía, mencionar expresamente CDAU, RAP, DERA e IECA.',
      ],
    },
  },
  {
    id: 'E48',
    code: 48,
    part: 'especifico',
    block: 'B5 · Sistemas Corporativos JA, Identidad, Firma y Blockchain',
    officialTitle:
      'Sistemas de tratamiento de imágenes: formatos, compresión, digitalización e impresión, reconocimiento óptico de caracteres y reconocimiento biométrico.',
    examWeight: 'MEDIA',
    estimatedStudyMinutes: 75,
    executiveSummary:
      'El tratamiento digital de imágenes abarca la representación matricial (ráster) y geométrica (vectorial), los algoritmos de compresión sin pérdida (PNG/Deflate, TIFF LZW/CCITT G4) y con pérdida (JPEG DCT, JPEG 2000 Wavelet, WebP, AVIF), así como los procesos de captura e impresión (resolución en ppp/dpi, espacios de color RGB aditivo vs CMYK sustractivo, perfiles ICC e impresión 3D FDM/SLA/SLS). En la Administración Electrónica es clave la digitalización certificada conforme a la Norma Técnica de Interoperabilidad (NTI) de Digitalización de Documentos (mínimo 200 ppp, formatos admitidos PNG, JPEG, TIFF, PDF/A). El reconocimiento automático comprende OCR (texto impreso), ICR (escritura manual) y OMR (marcas ópticas). Finalmente, el reconocimiento biométrico (huella, facial, iris, voz) se rige por las series ISO/IEC 19794 y 30107 (detección de prueba de vida o PAD/liveness), evaluándose mediante métricas críticas como FAR, FRR, CER/EER y FTE, y sujeto a protección reforzada bajo el art. 9 RGPD y el Reglamento de IA (UE) 2024/1689.',
    normativeAndStandards: [
      'Resolución de 19 de julio de 2011: NTI de Digitalización de Documentos (ENI)',
      'Resolución de 3 de octubre de 2012: NTI de Catálogo de Estándares (formatos admitidos)',
      'ISO 19005 (PDF/A-1, PDF/A-2, PDF/A-3) para preservación a largo plazo',
      'ISO/IEC 19794 (Formatos de intercambio de datos biométricos) e ISO/IEC 19795 (Evaluación de rendimiento)',
      'ISO/IEC 30107 (Detección de ataques de presentación / Liveness detection)',
      'RGPD Art. 9 (Categorías especiales de datos biométricos) y Reglamento (UE) 2024/1689 (AI Act)',
    ],
    sections: [
      {
        title: '1. Formatos gráficos, modelos de color y compresión',
        content:
          'Las imágenes ráster almacenan una rejilla de píxeles con profundidad de color (1 bit B/N, 8 bits escala de grises, 24 bits RGB, 32 bits RGBA) y las vectoriales describen primitivas matemáticas independientes de la resolución (SVG en web XML, EPS/PDF). La compresión sin pérdida (lossless) reconstruye el dato exacto bit a bit mediante codificación entrópica/diccionario (RLE, Huffman, LZW, Deflate, CCITT Grupo 4 para B/N). La compresión con pérdida (lossy) descarta información imperceptible mediante transformadas frecuenciales (DCT en JPEG o DWT Wavelet en JPEG 2000).',
        table: {
          headers: ['Formato', 'Tipo / Compresión', 'Transparencia / Animación', 'Uso principal en AAPP / Web'],
          rows: [
            ['PNG', 'Ráster / Sin pérdida (Deflate)', 'Sí (canal alfa) / APNG', 'Gráficos web, captura, admitido NTI Digitalización'],
            ['JPEG / JFIF', 'Ráster / Con pérdida (DCT)', 'No / No', 'Fotografía, copias digitalizadas comprimidas'],
            ['JPEG 2000', 'Ráster / Con o sin pérdida (Wavelet DWT)', 'Sí / No', 'Archivo médico DICOM, SIG/ortofotos, preservación'],
            ['TIFF', 'Ráster / Sin pérdida (LZW, CCITT G4) o con pérdida', 'Sí / Multipágina', 'Digitalización documental, archivo maestro NTI'],
            ['WebP / AVIF', 'Ráster / Sin o con pérdida (VP8 / AV1)', 'Sí / Sí', 'Optimización de portales web modernos'],
            ['SVG', 'Vectorial (XML)', 'Sí / CSS-SMIL', 'Iconografía, planos, gráficas escalables web'],
          ],
        },
      },
      {
        title: '2. Digitalización certificada (NTI), impresión 2D/3D y OCR/ICR/OMR',
        content:
          'La NTI de Digitalización de Documentos exige resolución mínima de 200 ppp (tanto en B/N como escala de grises o color), fidelidad visual, inclusión de metadatos mínimos obligatorios (ENI) y firma electrónica para obtener copias electrónicas auténticas. En impresión coexisten tecnologías láser, inyección y térmicas (espacio CMYK + perfiles ICC), junto con la fabricación aditiva o impresión 3D: FDM (filamento fundido, bajo coste), SLA (resina fotopolimerizable por láser UV, alta precisión) y SLS (sinterizado selectivo por láser de polvo, piezas funcionales sin soportes). En extracción automática se distinguen OMR (marcas en casillas de exámenes/encuestas), OCR (texto impreso) e ICR (texto manuscrito asistido por IA/redes neuronales), además de IDP (Intelligent Document Processing).',
      },
      {
        title: '3. Reconocimiento biométrico: modalidades, métricas y privacidad',
        content:
          'Los sistemas biométricos autentican (1:1 verificación) o identifican (1:N) usando rasgos fisiológicos (huella dactilar por minucias, reconocimiento facial, patrón del iris, geometría vascular) o conductuales (voz, firma dinámica). Su evaluación exige equilibrar FAR (False Acceptance Rate, intruso aceptado) y FRR (False Rejection Rate, usuario legítimo rechazado); el punto de cruce donde FAR = FRR se denomina CER o EER (Equal Error Rate): cuanto menor es el EER, más preciso es el sistema. También se miden FTE (Failure to Enroll) y FTA (Failure to Acquire). Para frenar suplantaciones (máscaras, fotos, deepfakes) es obligatoria la detección de prueba de vida (PAD/Liveness según ISO/IEC 30107).',
        keyPoints: [
          'Relación inversa FAR vs FRR: subir el umbral de similitud reduce FAR (más seguro) pero aumenta FRR (más incómodo).',
          'Según la AEPD y el RGPD (art. 9), la biometría orientada a identificar de manera unívoca es dato de categoría especial (prohibida salvo excepción legal expresa, por ejemplo en control horario laboral).',
          'El AI Act europeo prohíbe la categorización biométrica por atributos sensibles y restringe la identificación biométrica remota en tiempo real en espacios públicos.',
        ],
      },
    ],
    andalusiaSpecifics:
      'En la Junta de Andalucía, los procesos de digitalización de documentación en oficinas de asistencia en materia de registros (OAMR) y el sistema @ries/@rchivA aplican estrictamente la NTI de Digitalización (mínimo 200 ppp y PDF/A o TIFF/PNG firmados). Además, el Servicio Andaluz de Salud (SAS) utiliza extensivamente DICOM/JPEG2000 en imagen médica corporativa (PACS en Diraya), y el IAAP/Selección emplea OMR para la corrección automatizada de los ejercicios tipo test de oposiciones.',
    examTrapsAndHighYield: [
      'Resolución mínima obligatoria en la NTI de Digitalización de Documentos: 200 ppp (no 300 ppp, aunque 300 ppp sea habitual en OCR).',
      'JPEG usa DCT (transformada discreta del coseno) y es SIEMPRE con pérdida en su modo estándar; JPEG 2000 usa Wavelet (DWT) y permite compresión sin pérdida.',
      'En biometría: FAR = falso positivo de seguridad (acepta a un impostor); FRR = falso negativo (rechaza al usuario legítimo); EER/CER es el punto donde FAR = FRR.',
      'La identificación biométrica es 1:N (¿quién es esta persona?) mientras la verificación/autenticación es 1:1 (¿es quien dice ser?).',
      'En impresión 3D: FDM usa filamento termoplástico, SLA usa resina líquida + láser UV, SLS sinteriza polvo.',
    ],
    flashcards: [
      { front: '¿Qué resolución mínima exige la NTI de Digitalización de Documentos?', back: '200 píxeles por pulgada (200 ppp) tanto para blanco y negro como para escala de grises o color.' },
      { front: '¿Qué significa EER (o CER) en biometría?', back: 'Equal Error Rate / Crossover Error Rate: tasa de error donde la tasa de falsa aceptación (FAR) iguala a la tasa de falso rechazo (FRR).' },
      { front: 'Diferencia técnica entre OCR, ICR y OMR', back: 'OMR detecta presencia de marcas en casillas; OCR reconoce caracteres impresos; ICR reconoce escritura manuscrita.' },
      { front: '¿Qué norma ISO regula la detección de ataques de presentación (liveness)?', back: 'ISO/IEC 30107 (PAD - Presentation Attack Detection).' },
    ],
    essayOutline: {
      introduction:
        'Presentar el ciclo integral de la imagen digital en la AAPP: desde la captura certificada del papel y la preservación documental hasta la automatización cognitiva (OCR/ICR) y la identidad biométrica.',
      epigraphs: [
        {
          epigraph: '1. Representación, modelos de color, formatos y compresión',
          suggestedMinutes: 20,
          maxPoints: 8,
          mustInclude: ['Ráster vs vectorial (SVG)', 'Espacios RGB vs CMYK e ICC', 'Compresión lossless (PNG, TIFF LZW/G4) vs lossy (JPEG DCT, JPEG2000 DWT, WebP/AVIF)'],
        },
        {
          epigraph: '2. Digitalización en la AAPP (NTI), impresión 2D/3D y OCR/ICR/OMR',
          suggestedMinutes: 20,
          maxPoints: 8,
          mustInclude: ['NTI Digitalización (200 ppp, metadatos ENI, copia auténtica, PDF/A)', 'Impresión 2D e impresión 3D (FDM, SLA, SLS)', 'OMR, OCR, ICR e IDP'],
        },
        {
          epigraph: '3. Sistemas de reconocimiento biométrico y garantías normativas',
          suggestedMinutes: 25,
          maxPoints: 8,
          mustInclude: ['Modalidades fisiológicas y conductuales', 'Verificación 1:1 vs Identificación 1:N', 'Métricas FAR, FRR, CER/EER, FTE y ISO 19794 / 30107 (liveness)', 'RGPD art. 9 y Reglamento IA'],
        },
        {
          epigraph: '4. Aplicación práctica en la Junta de Andalucía',
          suggestedMinutes: 15,
          maxPoints: 6,
          mustInclude: ['Digitalización en OAMR/@ries/@rchivA', 'Imagen médica DICOM en SAS/Diraya', 'Lectura OMR en procesos selectivos'],
        },
      ],
      andalusiaHook:
        'Conectar la digitalización de registros presenciales (@ries / OAMR) con la preservación en @rchivA y la imagen clínica en el SAS.',
      conclusion:
        'Recalcar el equilibrio entre eficiencia automatizada (IDP, biometría) y garantías fundamentales (RGPD, AI Act, preservación ENI).',
      oralDeliveryTips: [
        'Dibujar mentalmente la curva FAR/FRR al explicar cómo el umbral operativo desplaza el sistema hacia conveniencia o alta seguridad.',
        'Recordar citar siempre ISO 19005 (PDF/A) junto a la NTI de Digitalización.',
      ],
    },
  },
  {
    id: 'E49',
    code: 49,
    part: 'especifico',
    block: 'B5 · Sistemas Corporativos JA, Identidad, Firma y Blockchain',
    officialTitle:
      'Sistemas de gestión documental y de contenidos: funcionalidades, protocolos y estándares (CMIS), plataformas (CMS, DMS, ECM).',
    examWeight: 'ALTA',
    estimatedStudyMinutes: 80,
    executiveSummary:
      'Los sistemas de gestión de contenidos (CMS) y de gestión documental/empresarial (DMS/ECM) estructuran el ciclo de vida de la información no estructurada. Un WCM/CMS (WordPress, Drupal, Liferay) separa contenido, presentación y lógica para publicar portales web e intranets con flujos editoriales y portlets/microservicios; los CMS Headless exponen el contenido vía API REST/GraphQL para múltiples canales. Un DMS/ECM (Alfresco, OpenText, Documentum, Microsoft SharePoint) gobierna documentos y expedientes internos con versionado, check-in/check-out, metadatos, taxonomías, motor de flujos BPMN, retención y archivo conforme al Esquema Nacional de Interoperabilidad (ENI) y la norma ISO 15489. El estándar clave de interoperabilidad entre repositorios documentales es OASIS CMIS (Content Management Interoperability Services), que ofrece un modelo de datos común (document, folder, relationship, policy, item) sobre enlaces REST/AtomPub, Browser Binding (JSON) y Web Services SOAP.',
    normativeAndStandards: [
      'OASIS CMIS 1.0 y 1.1 (Content Management Interoperability Services: AtomPub, SOAP, Browser/JSON)',
      'ISO 15489 (Gestión de documentos) e ISO 30300/30301 (Sistemas de gestión para los documentos)',
      'MoReq2 / MoReq2010 (Model Requirements for the Management of Electronic Records)',
      'RD 4/2010 (ENI) y NTI de Documento Electrónico, Expediente Electrónico y Política de Gestión de Documentos',
      'JSR-170 / JSR-283 (Java Content Repository - JCR) y WebDAV (RFC 4918)',
    ],
    sections: [
      {
        title: '1. Tipología: CMS (WCM, Headless) vs DMS vs ECM/CSP',
        content:
          'Aunque comparten base tecnológica, responden a necesidades distintas. El WCM/CMS se orienta a publicación multicanal, SEO, accesibilidad y diseño adaptable; el CMS tradicional acopla back-office y front-end (monolítico), el Headless desacopla la entrega vía API REST/GraphQL, y el CMS Híbrido ofrece ambos modos. El DMS controla documentos vivos (check-in/out, bloqueo, versiones mayores/menores, permisos ACL e indexación full-text con Solr/Elasticsearch). El ECM (evolucionado hoy hacia Content Services Platforms - CSP según Gartner) añade captura multicanal, workflows BPM, gestión de registros (Records Management) y preservación a largo plazo.',
        table: {
          headers: ['Plataforma / Categoría', 'Tecnología base / Licencia', 'Fortalezas principales', 'Uso habitual en AAPP'],
          rows: [
            ['Liferay DXP / Portal', 'Java EE / OSGi (Open Source/DXP)', 'Portlets (JSR-286), SSO, gestión documental integrada, multisede', 'Portales corporativos e intranets de AAPP (incl. Junta)'],
            ['Drupal', 'PHP + Symfony (GPLv2)', 'Taxonomías complejas, módulos editoriales, seguridad, API-first', 'Portales institucionales y transparencia'],
            ['WordPress', 'PHP + MySQL (GPLv2)', 'Rapidez editorial, enorme ecosistema de plugins (requiere hardening)', 'Microsites, blogs institucionales y portales informativos'],
            ['Alfresco Content Services', 'Java / Spring + Solr (Open Source/EE)', 'Repositorio ECM completo, CMIS nativo, Activiti/Flowable BPMN', 'Gestor documental corporativo y back-end de expedientes'],
            ['OpenText / SharePoint', 'Propietario (.NET/Java)', 'Integración suite ofimática, cumplimiento normativo y flujos', 'Colaboración departamental y grandes repositorios'],
          ],
        },
      },
      {
        title: '2. El estándar OASIS CMIS y protocolos de repositorio',
        content:
          'CMIS define una capa de abstracción independiente del fabricante para conectar aplicaciones con repositorios ECM (como Alfresco, Documentum o FileNet). En CMIS 1.1 existen 5 tipos base de objetos (cmis:document, cmis:folder, cmis:relationship, cmis:policy y cmis:item —introducido en 1.1 para objetos no jerárquicos—) y 3 bindings de transporte: Web Services (SOAP/WSDL), RESTful AtomPub (XML) y Browser Binding (JSON, ideal para clientes SPA/JS, añadido en CMIS 1.1). Además incluye un lenguaje de consultas SQL-like (CMIS Query Language) sobre propiedades y contenido completo (CONTAINS).',
        keyPoints: [
          'CMIS 1.1 añadió `cmis:item`, `Browser Binding` (JSON) y aspectos/tipos secundarios (`cmis:secondary`).',
          'Otros protocolos complementarios: WebDAV (edición remota sobre HTTP), JCR (API Java local, usada por Magnolia/Jackrabbit) y CIFS/SMB.',
          'Diferencia clave: JCR es una API específica del lenguaje Java; CMIS es un protocolo basado en servicios web/REST agnóstico del lenguaje.',
        ],
      },
      {
        title: '3. Archivo electrónico, ciclo de vida y cumplimiento ENI',
        content:
          'La gestión documental pública diferencia entre archivo de gestión (tramitación activa), archivo central/histórico y archivo electrónico único (art. 17 Ley 39/2015). Exige aplicar tablas de valoración documental (expurgo o conservación permanente), formatos longevos (PDF/A, XML), sellado de tiempo para evitar caducidad criptográfica de firmas (resellado LTA) y captura de metadatos mínimos obligatorios ENI (identificador, fecha captura, origen, estado de elaboración, formato y tipo documental).',
      },
    ],
    andalusiaSpecifics:
      'La Junta de Andalucía cuenta con el sistema corporativo @rchivA (archivo electrónico único y gestor documental integral compatible con ENI y MoReq), articulado con el motor de tramitación Trew@ y el registro @ries. En el ámbito de portales web e intranets, la Junta utiliza extensivamente Liferay DXP (Portal de la Junta de Andalucía, Carpeta Ciudadana, portales sectoriales), además de Drupal y Alfresco en distintos organismos y agencias.',
    examTrapsAndHighYield: [
      'CMIS 1.1 introdujo el Browser Binding (JSON) y el tipo `cmis:item` más los tipos secundarios (`cmis:secondary`); CMIS 1.0 solo tenía AtomPub y SOAP.',
      'No confundir JCR (API Java JSR-170/283 intra-VM) con CMIS (protocolo de servicios web/REST interoperable entre sistemas heterogéneos).',
      'Check-out bloquea el documento en el DMS para evitar colisiones de edición simultánea; check-in libera el bloqueo creando nueva versión.',
      'Un CMS Headless carece de capa de presentación/plantillas acoplada y entrega contenido puro vía API REST o GraphQL.',
      'El art. 17 de la Ley 39/2015 obliga a cada Administración a mantener un archivo electrónico único de los documentos electrónicos de procedimientos finalizados.',
    ],
    flashcards: [
      { front: '¿Cuáles son los 3 bindings de CMIS 1.1?', back: 'SOAP Web Services, RESTful AtomPub (XML) y Browser Binding (JSON, introducido en la versión 1.1).' },
      { front: '¿Qué diferencia un CMS tradicional de un CMS Headless?', back: 'El CMS tradicional acopla repositorio y presentación HTML; el Headless desacopla la presentación y expone los contenidos vía API (REST/GraphQL).' },
      { front: '¿Qué sistema corporativo actúa como archivo electrónico único en la Junta de Andalucía?', back: '@rchivA (complementado con plataformas como Alfresco y Liferay en portales).' },
      { front: '¿Qué norma internacional es la referencia metodológica para gestión de documentos?', back: 'ISO 15489 (junto a la familia ISO 30300 y la especificación europea MoReq2010).' },
    ],
    essayOutline: {
      introduction:
        'Explicar la transición del papel al dato/documento electrónico estructurado en la AAPP (Ley 39/2015, ENI) y distinguir entre publicación web (CMS) y custodia probatoria/expedientes (DMS/ECM).',
      epigraphs: [
        {
          epigraph: '1. Conceptualización y plataformas: CMS, Headless, DMS y ECM/CSP',
          suggestedMinutes: 20,
          maxPoints: 8,
          mustInclude: ['Funcionalidades CMS vs DMS vs ECM', 'Arquitecturas monolítica vs Headless vs híbrida', 'Plataformas clave: Liferay, Drupal, WordPress, Alfresco, SharePoint'],
        },
        {
          epigraph: '2. Estándares y protocolos de interoperabilidad: CMIS, WebDAV y JCR',
          suggestedMinutes: 25,
          maxPoints: 9,
          mustInclude: ['OASIS CMIS 1.0/1.1: modelo de objetos (document, folder, relationship, policy, item)', '3 Bindings: SOAP, AtomPub y Browser Binding (JSON)', 'CMIS Query Language vs JCR (JSR-283) y WebDAV'],
        },
        {
          epigraph: '3. Ciclo de vida documental, preservación y normativa ENI',
          suggestedMinutes: 20,
          maxPoints: 7,
          mustInclude: ['ISO 15489 y MoReq2010', 'Art. 17 Ley 39/2015 (archivo electrónico único)', 'NTI Documento/Expediente Electrónico, metadatos y preservación de firmas'],
        },
        {
          epigraph: '4. Ecosistema en la Junta de Andalucía',
          suggestedMinutes: 15,
          maxPoints: 6,
          mustInclude: ['@rchivA como archivo corporativo y su integración con Trew@/@ries', 'Liferay como base de portales corporativos'],
        },
      ],
      andalusiaHook:
        'Integrar en el relato el flujo completo de la Junta: entrada por @ries -> tramitación en Trew@ -> custodia en @rchivA y publicación ciudadana vía Liferay.',
      conclusion:
        'Enfatizar la evolución de los ECM monolíticos hacia Content Services Platforms (CSP) en la nube, apoyados en APIs CMIS/REST e indexación inteligente.',
      oralDeliveryTips: [
        'Enumerar con exactitud los 5 tipos base de objeto de CMIS 1.1 suele otorgar máxima puntuación en este epígrafe.',
        'Subrayar la exigencia de accesibilidad WCAG 2.1 AA en todo CMS público.',
      ],
    },
  },
  {
    id: 'E50',
    code: 50,
    part: 'especifico',
    block: 'B5 · Sistemas Corporativos JA, Identidad, Firma y Blockchain',
    officialTitle:
      'Sistemas de trabajo colaborativo y redes sociales. Herramientas de productividad personal.',
    examWeight: 'MEDIA',
    estimatedStudyMinutes: 65,
    executiveSummary:
      'Los entornos de trabajo colaborativo (groupware / digital workplace) integran comunicación síncrona (videoconferencia, chat corporativo, coedición en tiempo real) y asíncrona (correo, foros, wikis, gestores de tareas Kanban/Scrum, almacenamiento compartido) para impulsar la productividad de los equipos públicos, especialmente en modelos de teletrabajo. Destacan suites SaaS/Cloud (Microsoft 365, Google Workspace) y alternativas de código abierto y soberanía digital (Nextcloud, Collabora Online/OnlyOffice, Mattermost, Rocket.Chat, Jitsi Meet, Redmine/Taiga). Las redes sociales corporativas (ESN) e institucionales exigen políticas de identidad digital, moderación, accesibilidad (RD 1112/2018), cumplimiento estricto del RGPD y del ENS (evitando Shadow IT mediante aplicaciones de mensajería no autorizadas).',
    normativeAndStandards: [
      'RD 311/2022 (ENS): control de servicios en la nube, cifrado, gestión de identidades y prevención de Shadow IT',
      'RGPD (UE) 2016/679 y LOPDGDD (LO 3/2018): privacidad en teletrabajo, desconexión digital (art. 88 LOPDGDD) y transferencia internacional de datos',
      'Real Decreto-ley 28/2020 y Ley 10/2021 de trabajo a distancia / Art. 47 bis TREBEP (teletrabajo en AAPP)',
      'Estándares abiertos: CalDAV/CardDAV (calendarios/contactos), ODF (ISO/IEC 26300) vs OOXML (ISO/IEC 29500), WebRTC, XMPP/Matrix',
      'Guía CCN-STIC 823 / 884 (Seguridad en entornos Microsoft 365 y servicios Cloud bajo ENS)',
    ],
    sections: [
      {
        title: '1. Groupware, suites colaborativas y coedición en tiempo real',
        content:
          'Un entorno colaborativo se estructura en cuatro cuadrantes (matriz tiempo-espacio de Johansen): mismo tiempo/lugar (pizarras interactivas), distinto lugar/mismo tiempo (videoconferencia WebRTC, coedición CRDT/OT), mismo lugar/distinto tiempo (tablones físicos/digitales) y distinto lugar/tiempo (correo, wikis, repositorios). La coedición concurrente se resuelve algorítmicamente mediante Operational Transformation (OT) o Conflict-free Replicated Data Types (CRDT). En AAPP conviven suites propietarias certificadas ENS Alto (Microsoft 365, Google Workspace) con soluciones soberanas on-premise (Nextcloud + Collabora/OnlyOffice, LibreOffice con estándar ODF).',
        table: {
          headers: ['Ámbito funcional', 'Solución Propietaria / SaaS', 'Alternativa Open Source / Soberana', 'Protocolos / Estándares'],
          rows: [
            ['Ofimática y coedición', 'Microsoft 365 / Google Docs', 'LibreOffice / Collabora Online / OnlyOffice', 'ODF (ISO 26300), OOXML (ISO 29500), WOPI'],
            ['Almacenamiento y sync', 'OneDrive / Google Drive', 'Nextcloud / ownCloud', 'WebDAV, CalDAV, CardDAV'],
            ['Mensajería y canales', 'Microsoft Teams / Slack', 'Mattermost / Rocket.Chat / Element (Matrix)', 'Matrix, XMPP, WebSockets'],
            ['Videoconferencia', 'Teams / Zoom / Webex', 'Jitsi Meet / BigBlueButton', 'WebRTC, SIP, SRTP/DTLS'],
            ['Gestión de proyectos', 'Jira / Planner / Asana', 'Taiga / Redmine / OpenProject', 'REST API, webhooks, Kanban/Scrum'],
          ],
        },
      },
      {
        title: '2. Redes sociales corporativas e institucionales en las AAPP',
        content:
          'En el ámbito interno, las Redes Sociales Corporativas (ESN como Viva Engage/Yammer o comunidades en Nextcloud/Liferay) fomentan la gestión del conocimiento tácito y reducen el silo departamental. En el ámbito externo (redes sociales públicas como X, YouTube, LinkedIn, Instagram), las AAPP aplican manuales de estilo, planes de crisis, accesibilidad (alt-text, subtítulos) y separación estricta entre información oficial (sede electrónica/BOJA) y canales informativos. Es crítico evitar el uso de WhatsApp/Telegram personales para datos administrativos (Shadow IT), violatorio del RGPD y el ENS.',
      },
      {
        title: '3. Productividad personal, seguridad, desconexión digital y soberanía',
        content:
          'Las herramientas de productividad personal (gestión de correo/GTD, notas Markdown/Obsidian, calendarios federados, automatización low-code) deben integrarse con el directorio corporativo (SSO/MFA) y políticas DLP (Data Loss Prevention) para evitar fugas de información. Normativamente, el art. 88 de la LOPDGDD garantiza el derecho a la desconexión digital fuera del horario laboral, y el CCN exige que cualquier plataforma SaaS colaborativa posea certificación de conformidad con el ENS y cumpla las cláusulas europeas sobre transferencias internacionales (Schrems II / EU-US Data Privacy Framework).',
      },
    ],
    andalusiaSpecifics:
      'La Junta de Andalucía ha consolidado un ecosistema colaborativo corporativo gestionado a través de la ADA: correo corporativo institucional basado en tecnología abierta (Zimbra / soluciones corporativas), mensajería y videoconferencia corporativa (Circuit/Jitsi/Webex/Teams según ámbito, y Moodle/Collabora en educación), almacenamiento en nube privada (ConsignaJA para intercambio seguro de archivos grandes, Nube Corporativa) y herramientas de productividad como gestión de incidencias/proyectos corporativos (NAOS/Jira/Redmine) reguladas bajo el Decreto 45/2023 o normativa vigente de teletrabajo en la Administración General de la Junta.',
    examTrapsAndHighYield: [
      'ODF (OpenDocument Format, ISO/IEC 26300) es el estándar abierto recomendado en la NTI de Catálogo de Estándares frente al formato cerrado tradicional.',
      'WOPI (Web Application Open Platform Interface) es el protocolo que usan Nextcloud/SharePoint para integrar editores en navegador como Collabora Online o Office Online.',
      'El uso de mensajería personal (WhatsApp) para tramitar o compartir datos personales de ciudadanos supone una brecha de seguridad ENS y una infracción grave del RGPD (Shadow IT).',
      'El derecho a la desconexión digital en España está regulado en el art. 88 de la LOPDGDD (LO 3/2018) y art. 14 j bis) del TREBEP.',
      'CRDT y OT (Operational Transformation) son los algoritmos que permiten la edición colaborativa simultánea sin bloqueos.',
    ],
    flashcards: [
      { front: '¿Qué protocolos estandarizan calendarios y contactos en suites colaborativas?', back: 'CalDAV (calendarios sobre WebDAV/HTTP) y CardDAV (libretas de direcciones).' },
      { front: '¿Qué algoritmos sustentan la coedición simultánea de documentos sin bloqueo?', back: 'OT (Operational Transformation) y CRDT (Conflict-free Replicated Data Types).' },
      { front: '¿Qué servicio corporativo usa la Junta de Andalucía para envío seguro de archivos pesados?', back: 'ConsignaJA (sistema corporativo de consigna temporal cifrada de ficheros).' },
      { front: '¿Dónde se regula el derecho a la desconexión digital de los empleados públicos?', back: 'Art. 88 de la LOPDGDD (LO 3/2018) y art. 14.j bis del TREBEP.' },
    ],
    essayOutline: {
      introduction:
        'Situar la evolución del puesto de trabajo digital en la Administración Pública tras la generalización del teletrabajo (art. 47 bis TREBEP) y la necesidad de herramientas seguras frente al Shadow IT.',
      epigraphs: [
        {
          epigraph: '1. Trabajo colaborativo, matriz tiempo-espacio y suites corporativas',
          suggestedMinutes: 20,
          maxPoints: 8,
          mustInclude: ['Matriz de Johansen (síncrono/asíncrono)', 'Coedición (OT/CRDT, WOPI) y estándares ODF/OOXML/CalDAV', 'Suites Cloud (M365/Google) vs Soberanas Open Source (Nextcloud, Collabora, Jitsi, Matrix)'],
        },
        {
          epigraph: '2. Redes sociales corporativas e institucionales en las AAPP',
          suggestedMinutes: 15,
          maxPoints: 6,
          mustInclude: ['ESN para gestión del conocimiento interno', 'Redes sociales externas: accesibilidad, transparencia y valor no jurídico', 'Moderación y plan de reputación'],
        },
        {
          epigraph: '3. Productividad personal, seguridad ENS/RGPD y desconexión digital',
          suggestedMinutes: 25,
          maxPoints: 9,
          mustInclude: ['Prevención de Shadow IT y políticas DLP/SSO/MFA', 'Conformidad ENS Cloud (CCN-STIC 823) y Schrems II', 'Desconexión digital (art. 88 LOPDGDD)'],
        },
        {
          epigraph: '4. Soluciones colaborativas en la Junta de Andalucía',
          suggestedMinutes: 20,
          maxPoints: 7,
          mustInclude: ['Correo corporativo, ConsignaJA y plataformas de videoconferencia', 'Ecosistema educativo y regulación de teletrabajo JA'],
        },
      ],
      andalusiaHook:
        'Destacar el papel de ConsignaJA, el correo corporativo y los sistemas de comunicación unificada impulsados por la ADA para dar soporte al teletrabajo seguro.',
      conclusion:
        'Concluir que la productividad pública exige equilibrar usabilidad, soberanía tecnológica, cumplimiento ENS/RGPD y bienestar digital (desconexión).',
      oralDeliveryTips: [
        'Citar expresamente la distinción entre ODF (ISO 26300) y OOXML (ISO 29500) y mencionar las guías CCN-STIC 823.',
        'Recalcar el riesgo del Shadow IT en mensajería instantánea.',
      ],
    },
  },
  {
    id: 'E51',
    code: 51,
    part: 'especifico',
    block: 'B5 · Sistemas Corporativos JA, Identidad, Firma y Blockchain',
    officialTitle:
      'Sistemas de información corporativos en la Junta de Andalucía: sistemas verticales (económico-financieros, recursos humanos, tramitación, gestión documental, GIS) y sistemas sectoriales.',
    examWeight: 'MUY ALTA',
    estimatedStudyMinutes: 110,
    executiveSummary:
      'La Junta de Andalucía cuenta con uno de los ecosistemas de administración electrónica y sistemas corporativos más maduros y cohesionados del Estado, gobernado estratégicamente por la Agencia Digital de Andalucía (ADA). Los sistemas horizontales (transversales a todas las consejerías) cubren la gestión económico-financiera (GIRO y SUR), los recursos humanos (SIRhUS), la tramitación de procedimientos administrativos (Trew@, PTw@, VeAja, BandeJA), el registro y comunicaciones (@ries, Notific@, Port@firmas, Carpeta Ciudadana, SCSP), la gestión documental (@rchivA) y la información geográfica (SIG Corporativo, CDAU). Sobre esta base se despliegan grandes sistemas sectoriales críticos: Diraya (Salud/SAS), Séneca (Educación), Adriano (Justicia), CoheSSiona/SISS (Servicios Sociales) y Hermes/SAE (Empleo), todo ello integrado mediante el bus corporativo SOA/API y bajo la arquitectura común de datos.',
    normativeAndStandards: [
      'Decreto 622/2019, de 27 de diciembre, de administración electrónica, simplificación de procedimientos y racionalización organizativa de la Junta de Andalucía',
      'Decreto 128/2021, de 30 de marzo, por el que se aprueban los Estatutos de la Agencia Digital de Andalucía (ADA)',
      'Estrategia Digital de Andalucía y Marco de Interoperabilidad Corporativa (SCSP / Bus de Servicios)',
      'Leyes 39/2015 y 40/2015, Esquema Nacional de Interoperabilidad (ENI) y Esquema Nacional de Seguridad (ENS)',
    ],
    sections: [
      {
        title: '1. Sistemas horizontales: Económico-Financieros y Recursos Humanos',
        content:
          'En el ámbito económico-financiero, GIRO (Gestión Integral de Recursos Organizativos, implantado sobre SAP ERP/S4HANA) unificó la contabilidad presupuestaria, ejecución del gasto, contratación, tesorería y gestión patrimonial de la Junta y entes instrumentales, sustituyendo al histórico Júpiter. En materia tributaria y recaudación opera SUR (Sistema Unificado de Recursos, en la ATRIAN), conectado con la Plataforma de Pagos corporativa. En Recursos Humanos, SIRhUS (Sistema de Información de Recursos Humanos) centraliza RPT, gestión de personal funcionario/laboral, nómina, vacaciones/permisos (integrado con el Portal del Empleado) y provisión de puestos.',
        keyPoints: [
          'GIRO sustituyó a Júpiter unificando contabilidad financiera, presupuestaria, analítica y tesorería.',
          'SUR gestiona liquidación y recaudación tributaria en la Agencia Tributaria de Andalucía (ATRIAN).',
          'SIRhUS es el maestro corporativo de RRHH, identidad laboral y nómina en la Administración General de la JA.',
        ],
      },
      {
        title: '2. Ecosistema de Tramitación Electrónica, Registro y Archivo (@dministración)',
        content:
          'El corazón de la tramitación electrónica andaluza se apoya en piezas modulares interoperables reguladas por el Decreto 622/2019: @ries (Registro telemático unificado de entrada/salida integrado con SIR), Trew@ (motor corporativo de tramitación de expedientes basado en reglas y tareas), PTw@ / VeAja (Ventanilla Electrónica de la Administración y presentación de solicitudes), Notific@ (sistema de notificaciones electrónicas conectado a DEHú/Carpeta Ciudadana), Port@firmas (gestor corporativo de firma electrónica y flujos de visto bueno), BandeJA (bandeja de entrada unificada de tareas para empleados), SCSP/SCSPv3 (intermediación de datos para no pedir documentos ya en poder de AAPP) y @rchivA (archivo electrónico único conforme al ENI).',
        table: {
          headers: ['Sistema JA', 'Ámbito / Categoría', 'Función esencial', 'Integraciones clave'],
          rows: [
            ['GIRO', 'Horizontal · Económico', 'Gestión presupuestaria, contable, gastos, tesorería y contratación (SAP)', 'SUR, Port@firmas, Trew@, FACE/FACeB2B'],
            ['SUR', 'Horizontal · Tributario', 'Gestión y recaudación de tributos propios/cedidos y sanciones (ATRIAN)', 'GIRO, Pasarela de Pagos JA, AEAT'],
            ['SIRhUS', 'Horizontal · RRHH', 'Nóminas, RPT, expedientes de personal, permisos y Portal del Empleado', 'GIRO (nómina), @ries, Campus IAAP, Port@firmas'],
            ['@ries / SIR', 'Horizontal · Registro', 'Registro único de entrada/salida y OAMR con digitalización certificada', 'SIR estatal, Trew@, @rchivA, Carpeta Ciudadana'],
            ['Trew@ / VeAja', 'Horizontal · Tramitación', 'Motor de tramitación de expedientes (workflows) y presentación telemática', '@ries, Port@firmas, Notific@, @rchivA, GIRO'],
            ['Port@firmas / Notific@', 'Horizontal · Firma/Notif', 'Circuito de firmas criptográficas y práctica de notificaciones telemáticas', 'DEHú, Carpeta Ciudadana, @ries, Trew@'],
            ['@rchivA', 'Horizontal · Archivo', 'Archivo electrónico único y preservación ENI a largo plazo (resellado LTA)', 'Trew@, @ries, sistemas sectoriales'],
            ['CDAU / SIG Corp.', 'Horizontal · Geográfico', 'Callejero digital unificado y servicios OGC/INSPIRE corporativos (IECA)', 'Diraya (061), Trew@, Catastro'],
          ],
        },
      },
      {
        title: '3. Grandes Sistemas Sectoriales de la Junta de Andalucía',
        content:
          'Además del tronco horizontal, la Junta opera plataformas sectoriales de enorme volumen y criticidad: Diraya en el Servicio Andaluz de Salud (SAS), que integra Historia de Salud Única (HSU), cita previa, receta electrónica (Receta XXI) y módulos clínicos/PACS; Séneca en Educación (gestión integral de centros docentes, alumnado, evaluación, iPasen y Moodle Centros); Adriano en Justicia (gestión procesal de órganos judiciales andaluces, interoperable con LexNET); CoheSSiona / SISS en Servicios Sociales (historia social única y dependencia); y Hermes / Gestión SAE en Empleo (intermediación laboral y políticas activas).',
        keyPoints: [
          'Diraya (Salud): Historia de Salud Única de >8 millones de ciudadanos, Receta XXI, ClicSalud+.',
          'Séneca (Educación): Gestión académica y administrativa docente + portal familias iPasen.',
          'Adriano (Justicia): Sistema de gestión procesal (SGP) conectado con LexNET y @rchivA Judicial.',
          'CoheSSiona (Servicios Sociales): Historia Social Única Electrónica en Andalucía.',
          'Hermes (SAE): Gestión de oficinas de empleo, demandas y ofertas laborales.',
        ],
      },
    ],
    andalusiaSpecifics:
      'Este tema es íntegramente específico de la Junta de Andalucía. Conviene destacar el papel coordinador de la Agencia Digital de Andalucía (ADA, Decreto 128/2021) en el mantenimiento, evolución a la nube híbrida y catálogo de servicios horizontales, así como la Carpeta Ciudadana de la Junta de Andalucía y el Catálogo de Procedimientos y Servicios (CPS) / RPA (Registro de Procedimientos Administrativos) como punto único de definición para Trew@ y VeAja.',
    examTrapsAndHighYield: [
      'No confundir GIRO (contabilidad/gasto público, sucesor de Júpiter) con SUR (tributos e ingresos en la ATRIAN).',
      'Trew@ es el motor de tramitación de expedientes; @ries es el registro de entrada/salida; @rchivA es el archivo electrónico único; VeAja es la ventanilla de presentación.',
      'Adriano es el sistema de gestión procesal de JUSTICIA (no confundir con Séneca de Educación o Diraya de Salud).',
      'El Decreto 622/2019 es la norma cabecera de Administración Electrónica de la Junta de Andalucía (junto al Decreto 128/2021 de creación de la ADA).',
      'La Historia Social Única se soporta en CoheSSiona (Servicios Sociales), mientras que la Historia de Salud Única reside en Diraya (SAS).',
    ],
    flashcards: [
      { front: '¿Qué sistemas conforman el bloque económico-tributario corporativo de la Junta?', back: 'GIRO (gestión presupuestaria, contable y tesorería, sucesor de Júpiter) y SUR (gestión tributaria y recaudación en la ATRIAN).' },
      { front: 'Distingue @ries, Trew@, Port@firmas, Notific@ y @rchivA', back: '@ries: registro; Trew@: motor de tramitación; Port@firmas: firmas y vistos buenos; Notific@: notificaciones; @rchivA: archivo electrónico único.' },
      { front: 'Asocia cada sectorial JA: Diraya, Séneca, Adriano, CoheSSiona, Hermes', back: 'Diraya (Salud/SAS), Séneca (Educación), Adriano (Justicia), CoheSSiona (Servicios Sociales), Hermes (Empleo/SAE).' },
      { front: '¿Qué decreto regula la administración electrónica en la Junta de Andalucía?', back: 'Decreto 622/2019, de 27 de diciembre (complementado por el Decreto 128/2021 que crea la ADA).' },
    ],
    essayOutline: {
      introduction:
        'Enmarcar el modelo tecnológico corporativo de la Junta de Andalucía bajo el paraguas de la ADA (Decreto 128/2021) y el Decreto 622/2019, basado en la reutilización de servicios horizontales comunes frente a silos departamentales.',
      epigraphs: [
        {
          epigraph: '1. Marco organizativo y normativo: ADA y Decreto 622/2019',
          suggestedMinutes: 15,
          maxPoints: 5,
          mustInclude: ['Agencia Digital de Andalucía (Decreto 128/2021)', 'Decreto 622/2019 y principios de simplificación/reutilización', 'Arquitectura SOA/API y Catálogo de Procedimientos (RPA)'],
        },
        {
          epigraph: '2. Sistemas horizontales de gestión interna: GIRO, SUR, SIRhUS y GIS',
          suggestedMinutes: 20,
          maxPoints: 8,
          mustInclude: ['GIRO (evolución desde Júpiter, SAP) y SUR (ATRIAN)', 'SIRhUS (RRHH y nómina)', 'CDAU y SIG Corporativo (IECA)'],
        },
        {
          epigraph: '3. Suite horizontal de administración electrónica: @ries, Trew@, Port@firmas, Notific@ y @rchivA',
          suggestedMinutes: 25,
          maxPoints: 9,
          mustInclude: ['Flujo completo de un expediente: VeAja/@ries -> Trew@/BandeJA -> Port@firmas -> Notific@ -> @rchivA', 'Intermediación SCSP y Carpeta Ciudadana'],
        },
        {
          epigraph: '4. Grandes sistemas sectoriales de la Junta de Andalucía',
          suggestedMinutes: 20,
          maxPoints: 8,
          mustInclude: ['Diraya (Salud/SAS) y Receta XXI', 'Séneca (Educación/iPasen)', 'Adriano (Justicia/LexNET), CoheSSiona (Servicios Sociales) y Hermes (SAE)'],
        },
      ],
      andalusiaHook:
        'Todo el tema es el núcleo identitario de la Junta de Andalucía; destacar cómo la reutilización horizontal (@ries, Port@firmas, @rchivA) reduce costes y garantiza homogeneidad ENI/ENS en toda la Administración.',
      conclusion:
        'Resaltar los retos actuales: migración progresiva a arquitecturas cloud-native, gobierno del dato único entre sistemas horizontales y sectoriales e incorporación de automatización inteligente sobre Trew@.',
      oralDeliveryTips: [
        'Tema de altísima probabilidad en el 2º ejercicio y en el test. Estructurar la exposición por capas: Gobernanza -> Gestión interna -> Tramitación @ -> Sectoriales.',
        'Escribir correctamente las grafías oficiales (@ries, Trew@, Port@firmas, Notific@, @rchivA, SIRhUS, CoheSSiona).',
      ],
    },
  },
  {
    id: 'E52',
    code: 52,
    part: 'especifico',
    block: 'B5 · Sistemas Corporativos JA, Identidad, Firma y Blockchain',
    officialTitle:
      'Identificación y firma electrónica: marco legal, certificados digitales y sus formatos, autoridades de certificación, sellado de tiempo, servicios de directorio (LDAP, X.500), PKI, tarjetas inteligentes y biometría.',
    examWeight: 'MUY ALTA',
    estimatedStudyMinutes: 100,
    executiveSummary:
      'La confianza digital en Europa se articula mediante el Reglamento eIDAS (UE 910/2014) y su profunda reforma eIDAS2 (Reglamento UE 2024/1183), que introduce la Cartera Europea de Identidad Digital (EUDI Wallet), los Atributos Electrónicos Acreditados (EAA/QEAA), los libros mayores electrónicos cualificados y el reconocimiento de servicios de firma remota y archivado electrónico cualificado. En España se complementa con la Ley 6/2020 (servicios de confianza) y las Leyes 39/2015 y 40/2015. Técnicamente descansa en infraestructuras de clave pública (PKI) con autoridades CA, RA, VA (CRL/OCSP) y TSA (sellado de tiempo RFC 3161), certificados X.509 v3 almacenados en software, HSM o dispositivos cualificados QSCD (DNIe 3.0/4.0, tarjetas inteligentes bajo ISO 7816 / PKCS#11), servicios de directorio X.500/LDAP v3 (RFC 4511) y formatos normalizados ETSI EN 319 1x2: CAdES, XAdES, PAdES, JAdES y contenedores ASiC en sus perfiles -B, -T, -LT y -LTA.',
    normativeAndStandards: [
      'Reglamento (UE) 910/2014 (eIDAS) y Reglamento (UE) 2024/1183 (eIDAS2: EUDI Wallet, QEAA)',
      'Ley 6/2020, de 11 de noviembre, reguladora de determinados aspectos de los servicios electrónicos de confianza',
      'Leyes 39/2015 (arts. 9-12 identificación y firma) y 40/2015 (arts. 40-45 sello de órgano, CSV, actuación automatizada)',
      'NTI de Política de Firma Electrónica y de Certificados de la Administración (AGE/ENI)',
      'Estándares ETSI: EN 319 122 (CAdES), EN 319 132 (XAdES), EN 319 142 (PAdES), TS 119 182 (JAdES), EN 319 162 (ASiC)',
      'RFC 5280 (X.509 v3 y CRL), RFC 6960 (OCSP), RFC 3161 (TSA), RFC 4511 (LDAP v3), ISO/IEC 7816 y PKCS#11',
    ],
    sections: [
      {
        title: '1. Marco jurídico: eIDAS, eIDAS2 (2024/1183), Ley 6/2020 y Leyes 39/40',
        content:
          'eIDAS distingue firma electrónica básica, avanzada (vinculada al firmante de manera única, bajo su control exclusivo y detecta alteraciones posteriores) y cualificada (avanzada creada mediante dispositivo cualificado QSCD y basada en certificado cualificado, equivalente jurídicamente a la manuscrita). eIDAS2 (Regl. 2024/1183) obliga a los Estados miembros a ofrecer al menos una Cartera Europea de Identidad Digital (EUDI Wallet) gratuita para ciudadanos, con divulgación selectiva de atributos (EAA/QEAA) mediante Zero-Knowledge Proofs, e incorpora la gestión de dispositivos remotos de firma y el servicio de archivo electrónico cualificado. En España, la Ley 6/2020 fija la vigencia máxima de certificados cualificados en 5 años y regula las responsabilidades de los QTSP.',
        keyPoints: [
          'Solo la firma electrónica CUALIFICADA tiene el efecto jurídico equivalente automático a la firma manuscrita en toda la UE.',
          'Las Leyes 39/2015 y 40/2015 distinguen identificación (art. 9) y firma (art. 10), más sello de órgano y CSV (arts. 40-42 Ley 40/2015).',
          'eIDAS2 añade cuatro nuevos servicios de confianza cualificados: archivo electrónico, registro de datos en libro mayor electrónico, gestión de dispositivos de creación de firma a distancia y expedición de QEAA.',
        ],
      },
      {
        title: '2. Arquitectura PKI, certificados X.509 v3, validación y TSA',
        content:
          'Una PKI integra: Autoridad de Certificación (CA, emite y revoca certificados raíz/subordinadas), Autoridad de Registro (RA, verifica la identidad presencial o por vídeo-identificación cualificada), Autoridad de Validación (VA, informa del estado vía listas CRL o protocolo en tiempo real OCSP RFC 6960 / OCSP Stapling) y Autoridad de Sellado de Tiempo (TSA, emite tokens RFC 3161 vinculando un hash a una fuente UTC fiable). Los certificados X.509 v3 incluyen número de serie, emisor, validez, sujeto (DN), clave pública, uso de clave (KeyUsage: digitalSignature vs nonRepudiation/contentCommitment) y extensiones AIA/CDP. Los directorios X.500 organizan estas identidades en un árbol DIT usando LDAP v3 (TCP 389 / LDAPS 636).',
      },
      {
        title: '3. Formatos de firma electrónica (ETSI) y dispositivos (QSCD, DNIe, PKCS#11)',
        content:
          'Los estándares ETSI definen formatos adaptados al tipo de documento y cuatro niveles progresivos de longevidad (-B, -T, -LT, -LTA) para garantizar que la firma siga siendo verificable décadas después de caducar el certificado.',
        table: {
          headers: ['Formato / Perfil', 'Base tecnológica / Envoltorio', 'Uso recomendado', 'Perfiles de longevidad'],
          rows: [
            ['CAdES (EN 319 122)', 'CMS / ASN.1 binario (PKCS#7)', 'Ficheros binarios grandes o cualquier formato (attached/detached)', '-B: firma básica; -T: añade sello tiempo TSA'],
            ['XAdES (EN 319 132)', 'XMLDSig (enveloped, enveloping, detached)', 'Documentos XML, Facturae, mensajes SOAP/ENI', '-LT: incrusta certificados + respuestas OCSP/CRL'],
            ['PAdES (EN 319 142)', 'PDF (ISO 32000 / PDF-A)', 'Documentos PDF visibles e imprimibles (resoluciones, contratos)', '-LTA: añade sello de tiempo de archivo (resellado periódico)'],
            ['JAdES (TS 119 182)', 'JSON / JWS (RFC 7515)', 'APIs REST, microservicios, credenciales móviles', 'Soporta niveles -B, -T, -LT, -LTA en JSON'],
            ['ASiC (EN 319 162)', 'Contenedor ZIP (ASiC-S simple / ASiC-E extendido)', 'Empaquetar documentos múltiples con sus firmas CAdES/XAdES', 'Estándar para contenedores de expedientes/evidencias'],
          ],
        },
      },
    ],
    andalusiaSpecifics:
      'En la Junta de Andalucía opera el prestador/servicio corporativo de firma y portafirmas (Port@firmas, integrado con Autofirma y la plataforma estatal @firma/VALIDe), el sistema Cl@ve y certificados de empleado público (FNMT-RCM, Camerfirma, etc., integrados con LDAP corporativo / Active Directory). Los documentos generados en Trew@ se firman habitualmente en PAdES (para ciudadanos/PDF) o XAdES (documentos ENI XML) y se preservan en @rchivA mediante resellado LTA.',
    examTrapsAndHighYield: [
      'Diferencia clave: el perfil -T añade sello de tiempo sobre la firma; -LT añade toda la cadena de certificación y evidencias de revocación (OCSP/CRL); -LTA añade sello de tiempo de archivo para preservación indefinida.',
      'En la Ley 6/2020, el período de vigencia máximo de los certificados cualificados es de 5 años (art. 7).',
      'LDAP v3 opera por defecto en TCP/389 (y STARTTLS) y LDAPS sobre TLS en TCP/636.',
      'Diferencia entre CRL (descarga periódica de lista completa de revocados, latencia) y OCSP (consulta en tiempo real del estado de un certificado concreto).',
      'DNIe 3.0 y 4.0 incorporan chip NFC (ISO 14443) además de contactos ISO 7816, actuando como dispositivo cualificado QSCD.',
    ],
    flashcards: [
      { front: '¿Qué aportan los 4 perfiles ETSI (-B, -T, -LT, -LTA)?', back: '-B: firma básica; -T: sello de tiempo (TSA); -LT: cadena de certificados + evidencias OCSP/CRL; -LTA: sello de tiempo de archivo para resellado a largo plazo.' },
      { front: '¿Qué formato de firma electrónica usa JSON Web Signature?', back: 'JAdES (ETSI TS 119 182), ideal para APIs REST y mensajería moderna.' },
      { front: '¿Qué es la EUDI Wallet en eIDAS2 (Regl. 2024/1183)?', back: 'La Cartera Europea de Identidad Digital que permite autenticación cualificada, firma electrónica cualificada gratuita para uso personal y almacenamiento de EAA/QEAA.' },
      { front: '¿Cuál es el puerto estándar de LDAP y LDAPS?', back: 'LDAP en TCP 389; LDAPS (sobre TLS) en TCP 636.' },
    ],
    essayOutline: {
      introduction:
        'Presentar la identificación y la firma electrónica como pilares jurídicos y técnicos de la actuación administrativa electrónica y la confianza transfronteriza en la UE.',
      epigraphs: [
        {
          epigraph: '1. Marco normativo europeo y nacional: de eIDAS a eIDAS2 y Ley 6/2020',
          suggestedMinutes: 20,
          maxPoints: 8,
          mustInclude: ['Regl. 910/2014 (eIDAS): niveles de seguridad y tipos de firma (básica, avanzada, cualificada)', 'Regl. 2024/1183 (eIDAS2): EUDI Wallet, QEAA y nuevos servicios cualificados', 'Ley 6/2020 (5 años vigencia) y Leyes 39/40 (CSV, sello de órgano)'],
        },
        {
          epigraph: '2. Arquitectura PKI, X.509 v3, validación y sellado de tiempo',
          suggestedMinutes: 20,
          maxPoints: 8,
          mustInclude: ['Componentes: CA, RA, VA (CRL vs OCSP) y TSA (RFC 3161)', 'Estructura X.509 v3 (RFC 5280)', 'Servicios de directorio X.500 y LDAP v3 (DIT, DN, 389/636)'],
        },
        {
          epigraph: '3. Formatos normalizados de firma, tarjetas inteligentes y biometría',
          suggestedMinutes: 25,
          maxPoints: 8,
          mustInclude: ['CAdES, XAdES, PAdES, JAdES y ASiC', 'Perfiles de longevidad -B, -T, -LT, -LTA', 'QSCD, HSM, DNIe 3.0/4.0 (ISO 7816/14443, PKCS#11) y biometría asociada'],
        },
        {
          epigraph: '4. Aplicación en la Administración y Junta de Andalucía',
          suggestedMinutes: 15,
          maxPoints: 6,
          mustInclude: ['Plataforma @firma / Autofirma / Cl@ve', 'Port@firmas y preservación -LTA en @rchivA'],
        },
      ],
      andalusiaHook:
        'Explicar el ciclo en la Junta: identificación vía Cl@ve/certificado, firma en Port@firmas (PAdES/XAdES) y validación contra @firma antes de custodiar con resellado LTA en @rchivA.',
      conclusion:
        'Destacar el salto disruptivo de eIDAS2 con la EUDI Wallet y la convergencia hacia JAdES y firma remota centralizada segura.',
      oralDeliveryTips: [
        'Dejar cristalina la diferencia jurídica entre firma avanzada y cualificada (solo la cualificada equivale automáticamente a la manuscrita).',
        'No olvidar citar RFC 3161 para TSA y RFC 6960 para OCSP.',
      ],
    },
  },
  {
    id: 'E53',
    code: 53,
    part: 'especifico',
    block: 'B5 · Sistemas Corporativos JA, Identidad, Firma y Blockchain',
    officialTitle:
      'Sistemas de acceso remoto corporativos. Gestión de identidades, acceso único (SSO). Teletrabajo y movilidad en el ámbito de la Junta de Andalucía.',
    examWeight: 'ALTA',
    estimatedStudyMinutes: 85,
    executiveSummary:
      'La gestión moderna de identidades y accesos (IAM/IdM) desacopla la autenticación de las aplicaciones mediante protocolos federados de Single Sign-On (SSO): SAML 2.0 (XML/aserciones para entornos web empresariales IdP-SP), OAuth 2.0 (autorización delegada mediante Access Tokens), OpenID Connect / OIDC (capa de autenticación JSON/JWT sobre OAuth 2.0), Kerberos v5 (SSO interno mediante tickets TGT/TGS) y FIDO2/WebAuthn (autenticación passwordless resistente a phishing basada en criptografía asimétrica). Frente a las VPN perimetrales tradicionales (IPsec/SSL-VPN) que otorgan confianza implícita a la red, el paradigma Zero Trust Architecture (ZTA, NIST SP 800-207) y ZTNA (Zero Trust Network Access) aplican el principio de "nunca confiar, siempre verificar" evaluando identidad, MFA, postura del dispositivo (EDR/MDM) y contexto por cada sesión y recurso.',
    normativeAndStandards: [
      'NIST SP 800-207: Zero Trust Architecture (ZTA)',
      'ENS (RD 311/2022) y Guía CCN-STIC 807 / CCN-STIC 883 (Teletrabajo seguro y acceso remoto)',
      'OASIS SAML 2.0, RFC 6749 (OAuth 2.0), RFC 7636 (PKCE), OpenID Connect Core 1.0, RFC 7519 (JWT)',
      'W3C WebAuthn y FIDO2 (CTAP2) para autenticación sin contraseñas resistente a phishing',
      'RFC 4120 (Kerberos v5) y SCIM 2.0 (RFC 7643/7644 provisión automatizada de identidades)',
      'Acuerdos y normativa de teletrabajo de la Junta de Andalucía (art. 47 bis TREBEP y desarrollo autonómico)',
    ],
    sections: [
      {
        title: '1. Ciclo de vida IAM/IdM y protocolos de SSO (SAML 2.0, OAuth 2.0, OIDC, Kerberos)',
        content:
          'Un sistema IAM gobierna altas, modificaciones y bajas (Joiner-Mover-Leaver) sincronizando fuentes autoritativas de RRHH (SIRhUS) con directorios (LDAP/AD) mediante conectores o el estándar SCIM 2.0 (REST/JSON). La federación y el SSO evitan multiplicar contraseñas mediante distintos protocolos especializados.',
        table: {
          headers: ['Protocolo', 'Propósito principal', 'Formato de token / mensaje', 'Escenario de uso típico'],
          rows: [
            ['SAML 2.0', 'Autenticación y autorización federada', 'XML firmado (Aserciones entre IdP y SP)', 'Portales corporativos web, Cl@ve 2.0, SaaS empresarial'],
            ['OAuth 2.0', 'Autorización delegada (acceso a APIs)', 'Bearer / JWT opaco o estructurado (scopes)', 'Permitir que una app consuma APIs en nombre del usuario'],
            ['OpenID Connect (OIDC)', 'Autenticación sobre OAuth 2.0', 'ID Token en formato JWT (JSON firmado JWS)', 'Apps móviles, SPAs (con PKCE), microservicios y LTI 1.3'],
            ['Kerberos v5', 'Autenticación SSO en intranet', 'Tickets simétricos cifrados (KDC: AS + TGS)', 'Directorios Active Directory / entornos locales Windows-Linux'],
            ['FIDO2 / WebAuthn', 'Autenticación MFA/passwordless anti-phishing', 'Par de claves asimétricas vinculadas al origen (RP)', 'Llaves USB/NFC, biometría de dispositivo (Windows Hello/TouchID)'],
          ],
        },
      },
      {
        title: '2. Acceso remoto seguro: VPN tradicional vs ZTNA y SASE',
        content:
          'Las VPN tradicionales (IPsec IKEv2 o SSL/TLS VPN) extienden la red corporativa al equipo remoto: una vez conectado, el usuario suele ver subredes enteras (riesgo de movimiento lateral si el equipo está comprometido). En contraste, ZTNA (Zero Trust Network Access, núcleo de las arquitecturas ZTA NIST SP 800-207 y SASE) separa el Plano de Control (Policy Decision Point - PDP con Policy Engine y Policy Administrator) del Plano de Datos (Policy Enforcement Point - PEP). Cada petición de acceso a una aplicación concreta se evalúa en tiempo real verificando usuario, MFA, salud del dispositivo (parches, cifrado de disco, EDR activo) y riesgo de sesión, ocultando las aplicaciones tras conectores outbound (sin exponer puertos en el perímetro).',
        keyPoints: [
          'OAuth 2.0 Authorization Code Flow + PKCE es obligatorio hoy para aplicaciones nativas y SPAs (el antiguo Implicit Flow está obsoleto).',
          'En ZTA (NIST SP 800-207) nunca existe confianza implícita por ubicación de red (estar en la LAN no exime de autenticar y cifrar).',
          'El ENS exige Doble Factor de Autenticación (MFA) en accesos remotos de administración y acceso a información de categoría MEDIA/ALTA.',
        ],
      },
      {
        title: '3. Teletrabajo y movilidad en la Junta de Andalucía',
        content:
          'El modelo de teletrabajo de la Junta combina puestos corporativos gestionados (portátiles cifrados con BitLocker, MDM/UEM, antivirus/EDR bajo el centro de ciberseguridad) con acceso remoto mediante VPN corporativa SSL/IPsec con MFA o escritorios virtuales VDI/DaaS para acceder a sistemas internos sensibles (GIRO, SIRhUS, Trew@) sin descargar datos en equipos personales (BYOD restringido). La gestión centralizada de identidades corporativas permite trazabilidad total ante auditorías ENS.',
      },
    ],
    andalusiaSpecifics:
      'En la Junta de Andalucía, el acceso remoto corporativo y el teletrabajo se articulan mediante la infraestructura de la RCJA (Red Corporativa de la Junta de Andalucía) y las directrices de ciberseguridad del Centro de Operaciones de Ciberseguridad (CCOS) de la ADA. Los empleados acceden mediante credenciales corporativas integradas con el directorio corporativo (identificador único sincronizado con SIRhUS), doble factor de autenticación (MFA), túneles VPN corporativos o entornos VDI (Citrix/VMware Horizon) y autenticación federada (Cl@ve / SAML / OIDC) hacia servicios transversales como BandeJA o Port@firmas.',
    examTrapsAndHighYield: [
      'OAuth 2.0 es un protocolo de AUTORIZACIÓN delegada, NO de autenticación; para autenticar se añade encima OpenID Connect (OIDC), que devuelve un `id_token` en formato JWT.',
      'El puerto TCP/UDP estándar de Kerberos v5 es el 88.',
      'En SAML 2.0 intervienen el Identity Provider (IdP) que autentica y el Service Provider (SP) que consume la aserción XML.',
      'FIDO2/WebAuthn es inmune a phishing tradicional porque la clave privada firma un reto que incluye el origen exacto (dominio TLS) verificado por el navegador.',
      'ZTNA concede acceso por aplicación específica tras evaluar identidad + postura del dispositivo, evitando la visibilidad de red completa típica de la VPN tradicional.',
    ],
    flashcards: [
      { front: '¿Qué diferencia existe entre OAuth 2.0 y OpenID Connect (OIDC)?', back: 'OAuth 2.0 es autorización (Access Token para acceder a APIs); OIDC añade una capa de autenticación encima devolviendo un ID Token (JWT) con la identidad.' },
      { front: '¿Qué componentes lógicos define NIST SP 800-207 para Zero Trust?', back: 'Un Plano de Control con PDP (Policy Engine + Policy Administrator) y un Plano de Datos con PEP (Policy Enforcement Point).' },
      { front: '¿Por qué FIDO2/WebAuthn previene el phishing?', back: 'Porque las credenciales asimétricas están criptográficamente vinculadas al dominio de origen (Relying Party ID) verificado por el cliente/navegador.' },
      { front: '¿Qué flujo de OAuth 2.0 debe usarse en SPAs y apps móviles?', back: 'Authorization Code Flow con PKCE (RFC 7636), evitando el flujo implícito.' },
    ],
    essayOutline: {
      introduction:
        'Contextualizar la desaparición del perímetro tradicional de red ante el teletrabajo, la movilidad y los servicios cloud, exigiendo situar la identidad como nuevo perímetro de seguridad.',
      epigraphs: [
        {
          epigraph: '1. Gestión de identidades (IAM) y protocolos SSO',
          suggestedMinutes: 25,
          maxPoints: 9,
          mustInclude: ['Ciclo de vida JML y provisión SCIM 2.0', 'SAML 2.0 (IdP/SP XML)', 'OAuth 2.0 (+ PKCE) vs OpenID Connect (JWT)', 'Kerberos v5 y FIDO2/WebAuthn'],
        },
        {
          epigraph: '2. Acceso remoto corporativo: de VPN tradicionales a ZTNA y SASE',
          suggestedMinutes: 20,
          maxPoints: 8,
          mustInclude: ['IPsec / SSL-VPN y sus limitaciones de movimiento lateral', 'Zero Trust Architecture (NIST SP 800-207: PDP, PEP, postura de dispositivo)', 'Convergencia SASE'],
        },
        {
          epigraph: '3. Requisitos de seguridad normativa (ENS y CCN-STIC)',
          suggestedMinutes: 15,
          maxPoints: 6,
          mustInclude: ['MFA obligatorio en ENS (RD 311/2022)', 'Cifrado de extremos, EDR/MDM y prevención en BYOD', 'Guía CCN-STIC para teletrabajo'],
        },
        {
          epigraph: '4. Teletrabajo y movilidad en la Junta de Andalucía',
          suggestedMinutes: 20,
          maxPoints: 7,
          mustInclude: ['Integración con SIRhUS/directorio corporativo y RCJA', 'Uso de VPN/MFA y VDI para sistemas sensibles (GIRO, Trew@)', 'Papel de la ADA y el CCOS'],
        },
      ],
      andalusiaHook:
        'Explicar cómo la Junta de Andalucía combina la identidad única corporativa vinculada a SIRhUS con MFA, VDI y la supervisión del Centro de Operaciones de Ciberseguridad (CCOS).',
      conclusion:
        'Subrayar la transición ineludible hacia arquitecturas Zero Trust con autenticación resistente a phishing (FIDO2) y evaluación continua de postura.',
      oralDeliveryTips: [
        'Dejar clara en los primeros minutos la tríada de conceptos: Identificación / Autenticación / Autorización y qué protocolo resuelve cada una.',
        'Citar la norma NIST SP 800-207 da gran solvencia técnica al explicar Zero Trust.',
      ],
    },
  },
  {
    id: 'E54',
    code: 54,
    part: 'especifico',
    block: 'B5 · Sistemas Corporativos JA, Identidad, Firma y Blockchain',
    officialTitle:
      'Tecnologías de registro distribuido (DLT) y Blockchain: conceptos y fundamentos, tipos, identidad digital autosoberana, modelos de red, casos de uso en las AAPP y situación actual en España y Europa (EBSI, EBP).',
    examWeight: 'ALTA',
    estimatedStudyMinutes: 85,
    executiveSummary:
      'Las tecnologías de registro distribuido (DLT) mantienen un libro mayor compartido, replicado e inmutable mediante criptografía (hashes encadenados, árboles de Merkle y firmas digitales) y algoritmos de consenso. Blockchain es un subtipo de DLT estructurado en bloques enlazados. Según su gobierno y acceso se distinguen redes públicas sin permisos (Ethereum, Bitcoin; PoW o PoS), privadas y permisionadas/consorcio (Hyperledger Fabric, Hyperledger Besu; consensos BFT/PBFT/QBFT o Raft con alta escalabilidad y sin minería costosa), ejecutando lógica determinista en Smart Contracts. En Europa destaca el European Blockchain Partnership (EBP) y su infraestructura pública EBSI, orientada a credenciales académicas, trazabilidad y procesos transfronterizos. Finalmente, la Identidad Digital Autosoberana (SSI) —respaldada por eIDAS2— devuelve al ciudadano el control de sus datos mediante DIDs (W3C), Credenciales Verificables (VCs), Registros de Confianza y Carteras (Wallets) en el triángulo Emisor-Titular-Verificador.',
    normativeAndStandards: [
      'Reglamento (UE) 2024/1183 (eIDAS2): incluye la EUDI Wallet, QEAA y el servicio cualificado de registro electrónico en libro mayor (Qualified Electronic Ledger)',
      'W3C Decentralized Identifiers (DIDs) v1.0 y W3C Verifiable Credentials (VC) Data Model 1.1 / 2.0',
      'UNE 71307-1 (Identidad digital descentralizada / SSI) e ISO/TC 307 (Blockchain y DLT)',
      'RGPD (UE) 2016/679: conflicto derecho de supresión vs inmutabilidad (patrón almacenamiento off-chain + hash on-chain)',
      'EBP (European Blockchain Partnership) y EBSI (European Blockchain Services Infrastructure) / EUROPEUM-EDIC',
    ],
    sections: [
      {
        title: '1. Fundamentos DLT/Blockchain, consenso y tipos de redes',
        content:
          'Toda DLT combina replicación P2P, enlazado criptográfico (hash SHA-256/Keccak-256 y árboles de Merkle para verificar inclusión en O(log N)) y consenso tolerante a fallos bizantinos (BFT) o de caída (CFT). El trilema blockchain advierte de la dificultad de maximizar simultáneamente descentralización, seguridad y escalabilidad. Los Smart Contracts (Solidity en EVM / Go o JS en Chaincode de Fabric) ejecutan reglas automáticamente ante transacciones, dependiendo de Oráculos (ej. Chainlink) para consultar datos externos.',
        table: {
          headers: ['Modelo de red', 'Acceso y escritura', 'Consensos habituales', 'Plataformas / Uso en AAPP'],
          rows: [
            ['Pública (Permissionless)', 'Abierta a cualquier nodo sin autorización', 'PoW (Proof of Work), PoS (Proof of Stake)', 'Bitcoin, Ethereum mainnet; baja idoneidad por privacidad/coste gas en AAPP'],
            ['Consorcio / Permisionada', 'Nodos autorizados por consorcio multi-institucional', 'PBFT, QBFT, IBFT, Raft, PoA (Proof of Authority)', 'EBSI, Alastria (Red T/B), Hyperledger Besu/Fabric; óptima para AAPP'],
            ['Privada', 'Controlada por una sola organización', 'Raft, PoA', 'Auditoría interna/trazabilidad (menos justificada frente a BD tradicional)'],
          ],
        },
      },
      {
        title: '2. Identidad Digital Autosoberana (SSI) y compatibilidad RGPD',
        content:
          'El modelo SSI sustituye la identidad federada centralizada (IdP intermediario que rastrea cada acceso) por un triángulo de confianza descentralizado: Emisor (Issuer, p. ej. una Universidad o Administración que firma una Credencial Verificable), Titular (Holder, ciudadano que guarda la VC en su Wallet y genera una Presentación Verificable VP con divulgación selectiva / ZKP) y Verificador (Verifier, que comprueba la firma del Emisor contra un Registro de Confianza o DID Registry sin necesidad de contactar con el Emisor). Para cumplir el RGPD (derecho de supresión, art. 17), NUNCA se deben grabar datos personales en claro on-chain: se almacenan off-chain (p. ej. en la wallet del usuario o BD cifrada borrable) y en la cadena solo se anclan DIDs institucionales, esquemas, hashes o listas de revocación.',
        keyPoints: [
          'DID (Decentralized Identifier, did:ebsi:..., did:key:...): URI persistente resuelta a un DID Document con claves públicas y endpoints.',
          'Credencial Verificable (VC): equivalente digital criptográfico de un título o carné (JSON-LD o SD-JWT).',
          'Regla de oro RGPD + Blockchain: prohibido almacenar PII en claro en el ledger inmutable; usar almacenamiento off-chain + pruebas criptográficas o hashes con sal.',
        ],
      },
      {
        title: '3. Iniciativas en España y Europa: EBP, EBSI, EUROPEUM y casos de uso AAPP',
        content:
          'En 2018 se constituyó el European Blockchain Partnership (EBP), que desplegó la infraestructura EBSI (European Blockchain Services Infrastructure) basada en redes de nodos operados por los Estados miembros (Hyperledger Besu, compatible EVM). En 2024 se impulsó EUROPEUM-EDIC para dar personalidad jurídica y sostenibilidad operativa a EBSI. En España destacan la red multisectorial Alastria (redes B y T) y la iniciativa estatal sobre credenciales académicas y contratación pública. Los casos de uso más maduros en AAPP son: diplomas universitarios verificables (títulos oficiales), trazabilidad en contratación pública y subvenciones, notariado/evidencias temporales y verificación de cualificaciones profesionales transfronterizas.',
      },
    ],
    andalusiaSpecifics:
      'La Junta de Andalucía participa en el ecosistema nacional de innovación DLT (iniciativas vinculadas a nodos EBSI/Alastria en España y proyectos piloto de la ADA sobre trazabilidad en contratación/subvenciones y credenciales verificables orientadas a la EUDI Wallet, además de entornos de emprendimiento en ciberseguridad y blockchain impulsados en Andalucía como los centros de innovación en Sevilla y Málaga).',
    examTrapsAndHighYield: [
      'DLT es el género y Blockchain es una especie concreta (ej. IOTA Tangle o Hedera Hashgraph son DLT basadas en DAG, no estrictamente cadenas de bloques).',
      'Por compatibilidad RGPD (art. 17 supresión y art. 5 minimización), los datos personales deben quedar OFF-CHAIN; on-chain solo residen DIDs públicos de entidades emisoras, esquemas, hashes/compromisos o estados de revocación.',
      'Diferencia entre CFT (Crash Fault Tolerance, ej. Raft, tolera nodos caídos hasta f en 2f+1) y BFT (Byzantine Fault Tolerance, ej. PBFT/QBFT, tolera nodos maliciosos hasta f en 3f+1).',
      'En SSI, el Verificador no llama al Emisor en tiempo real para validar la credencial (evita correlación/seguimiento); verifica la firma criptográfica consultando la clave pública del DID del Emisor en el registro de confianza.',
      'eIDAS2 (Regl. 2024/1183) introduce explícitamente los "libros mayores electrónicos cualificados" como nuevo servicio de confianza.',
    ],
    flashcards: [
      { front: '¿Cuáles son los 3 roles del triángulo de confianza en SSI?', back: 'Emisor (Issuer), Titular (Holder con su Wallet) y Verificador (Verifier), apoyados en un Registro de Datos Verificables / Trust Registry.' },
      { front: '¿Qué tecnología subyace en la red europea EBSI y cuál es su entidad gestora reciente?', back: 'Nodos permisionados (Hyperledger Besu / EVM) impulsados por el EBP y consolidados bajo el consorcio europeo EUROPEUM-EDIC.' },
      { front: '¿Cuántos nodos toleran fallos bizantinos (BFT) frente a fallos de caída (CFT)?', back: 'BFT (como PBFT) requiere al menos 3f+1 nodos para tolerar f nodos maliciosos; CFT (como Raft) requiere 2f+1 para tolerar f nodos caídos.' },
      { front: '¿Cómo se resuelve la tensión entre inmutabilidad blockchain y derecho al olvido del RGPD?', back: 'Almacenando los datos personales off-chain (en la wallet o BD borrable) y registrando on-chain únicamente hashes con sal o credenciales de entidades públicas.' },
    ],
    essayOutline: {
      introduction:
        'Explicar el paso de bases de datos centralizadas a registros distribuidos compartidos entre múltiples organismos sin autoridad única central, y su encaje con eIDAS2.',
      epigraphs: [
        {
          epigraph: '1. Fundamentos DLT/Blockchain, modelos de red y algoritmos de consenso',
          suggestedMinutes: 20,
          maxPoints: 8,
          mustInclude: ['DLT vs Blockchain, hashes, árboles de Merkle y Smart Contracts/Oráculos', 'Redes públicas vs privadas vs permisionadas/consorcio', 'Consensos: PoW, PoS, PoA, Raft (CFT) y PBFT/QBFT (BFT)'],
        },
        {
          epigraph: '2. Identidad Digital Autosoberana (SSI) y retos jurídicos (RGPD/eIDAS2)',
          suggestedMinutes: 25,
          maxPoints: 9,
          mustInclude: ['Triángulo Emisor-Titular-Verificador y Trust Registry', 'Estándares W3C: DIDs y Verifiable Credentials (ZKP/divulgación selectiva)', 'Compatibilidad RGPD (off-chain vs on-chain) y EUDI Wallet / Libro Mayor Cualificado en eIDAS2'],
        },
        {
          epigraph: '3. Iniciativas europeas y españolas: EBP, EBSI y EUROPEUM',
          suggestedMinutes: 20,
          maxPoints: 7,
          mustInclude: ['EBP y arquitectura de EBSI (Hyperledger Besu)', 'EUROPEUM-EDIC y ecosistemas nacionales (Alastria)', 'Criterios prácticos: cuándo SÍ y cuándo NO usar blockchain frente a una BD'],
        },
        {
          epigraph: '4. Casos de uso en las AAPP y perspectiva en Andalucía',
          suggestedMinutes: 15,
          maxPoints: 6,
          mustInclude: ['Credenciales educativas/profesionales, trazabilidad de subvenciones y contratación pública', 'Pilotos y orientación hacia eIDAS2 en la Junta de Andalucía'],
        },
      ],
      andalusiaHook:
        'Vincular la evolución hacia credenciales verificables y EUDI Wallet con los servicios digitales ciudadanos de la Junta (Carpeta Ciudadana, verificación de titulaciones y ayudas).',
      conclusion:
        'Recalcar que blockchain no es una panacea universal: solo aporta valor en consorcios multi-entidad sin confianza mutua plena, con foco actual en redes permisionadas y SSI bajo eIDAS2.',
      oralDeliveryTips: [
        'Incluir una breve regla de decisión técnica ("árbol de decisión blockchain vs BD relacional") da una madurez excelente ante el tribunal.',
        'Mencionar expresamente DIDs y Verifiable Credentials del W3C y el Reglamento (UE) 2024/1183 (eIDAS2).',
      ],
    },
  },
  // =========================================================================
  // BLOQUE B6 · TELECOMUNICACIONES, REDES, MOVILIDAD E IoT (E55-E70)
  // =========================================================================
  {
    id: 'E55',
    code: 55,
    part: 'especifico',
    block: 'B6 · Telecomunicaciones, Redes, Movilidad e IoT',
    officialTitle:
      'Normas reguladoras de las telecomunicaciones: Ley General de Telecomunicaciones. La Comisión Nacional de los Mercados y la Competencia (CNMC): organización y funciones.',
    examWeight: 'ALTA',
    estimatedStudyMinutes: 80,
    executiveSummary:
      'El marco regulador de las comunicaciones electrónicas en España se rige por la Ley 11/2022, de 28 de junio, General de Telecomunicaciones (LGTel), que transpone el Código Europeo de las Comunicaciones Electrónicas (Directiva (UE) 2018/1972). La LGTel consagra la explotación de redes y prestación de servicios en régimen de libre competencia (comunicación previa al Registro de Operadores, salvo derechos de uso del espectro/numeración), refuerza el Servicio Universal (incluyendo acceso a banda ancha adecuada —al menos 10 Mbps iniciales con objetivo 100 Mbps vía ayudas UNICO—, telefonía y precios asequibles para vulnerables), amplía la protección al usuario final (contratos máx. 24 meses, resumen contractual, portabilidad en 1 día hábil, alertas 112 inverso) y regula las obligaciones de seguridad de redes (transposición de medidas de resiliencia 5G/NIS2). La autoridad reguladora independiente es la CNMC (Ley 3/2013), que ejerce funciones de regulación ex ante de mercados con Poder Significativo de Mercado (PSM), acceso mayorista a fibra/conductos, resolución de conflictos entre operadores y supervisión de numeración/portabilidad, compartiendo competencias con la Secretaría de Estado de Telecomunicaciones e Infraestructuras Digitales (SETELECO / Ministerio para la Transformación Digital), que gestiona el espectro radioeléctrico, la inspección y el Registro de Operadores.',
    normativeAndStandards: [
      'Ley 11/2022, de 28 de junio, General de Telecomunicaciones (LGTel)',
      'Directiva (UE) 2018/1972: Código Europeo de las Comunicaciones Electrónicas (EECC)',
      'Ley 3/2013, de 4 de junio, de creación de la Comisión Nacional de los Mercados y la Competencia (CNMC)',
      'Real Decreto 657/2013 (Estatuto Orgánico de la CNMC) y RD 424/2005 (Servicio Universal y derechos de usuarios)',
      'Real Decreto-ley 7/2022 (Requisitos para garantizar la seguridad de las redes y servicios de comunicaciones electrónicas 5G)',
      'Reglamento (UE) 2015/2120 (Neutralidad de la red / Open Internet y Roaming como en casa)',
    ],
    sections: [
      {
        title: '1. La Ley 11/2022 General de Telecomunicaciones (LGTel): principios y habilitación',
        content:
          'La Ley 11/2022 sustituye a la Ley 9/2014 para adaptar España al Código Europeo (Directiva 2018/1972), ampliando el concepto de servicio de comunicaciones electrónicas para incluir servicios de comunicaciones interpersonales independientes de la numeración (OTT como WhatsApp o Teams en lo relativo a seguridad, interoperabilidad y emergencia). Las telecomunicaciones son servicios de interés general que se prestan en régimen de libre competencia. Para operar basta notificación fehaciente previa al Registro de Operadores; no existe monopolio salvo la gestión soberana del dominio público radioeléctrico y la numeración.',
        keyPoints: [
          'Principios LGTel: fomento de redes de muy alta capacidad (VHCN, fibra/5G), competencia efectiva, neutralidad tecnológica y cohesión territorial.',
          'Despliegue de redes: derecho de ocupación del dominio público y privado (expropiación/servidumbre) y compartición obligatoria de infraestructuras pasivas.',
          'Seguridad de redes: obligación de notificar incidentes significativos y evaluación de riesgos en suministradores de alto riesgo 5G (RDL 7/2022).',
        ],
      },
      {
        title: '2. Obligaciones de servicio público y derechos de los usuarios finales',
        content:
          'La LGTel redefine el Servicio Universal (título III): garantiza a toda la ciudadanía acceso adecuado y disponible a un servicio de banda ancha a precio asequible (fijado inicialmente en al menos 10 Mbps descendentes con evolución a 100 Mbps mediante programas públicos) y comunicaciones de voz en una ubicación fija, suprimiendo la obligación anacrónica de cabinas telefónicas y guías impresas en papel. Para usuarios finales limita la permanencia inicial máxima a 24 meses, exige resumen contractual conciso gratuito, portabilidad numérica en 1 día laborable sin pérdida del servicio y sistemas de alerta pública por catástrofes (ES-Alert / 112 inverso por Cell Broadcast).',
        table: {
          headers: ['Órgano regulador', 'Norma rectora', 'Competencias principales en telecomunicaciones'],
          rows: [
            ['CNMC (Sala de Supervisión Regulatoria)', 'Ley 3/2013 y LGTel 11/2022', 'Análisis de mercados de referencia (PSM), obligaciones mayoristas (NEBA, MARCo), resolución de conflictos entre operadores, portabilidad y tarifas mayoristas/terminación.'],
            ['SETELECO / Ministerio Transformación Digital', 'LGTel 11/2022 y RD estructura', 'Planificación y gestión del dominio público radioeléctrico (CNAF), licitación de espectro, Registro de Operadores, Servicio Universal, inspección y sanción en espectro/equipos.'],
            ['BEREC (ORECE)', 'Regl. (UE) 2018/1971', 'Organismo de Reguladores Europeos; armoniza criterios entre ANRs (como CNMC) en mercados, neutralidad de red y roaming.'],
          ],
        },
      },
      {
        title: '3. La CNMC (Ley 3/2013): estructura orgánica y funciones',
        content:
          'La CNMC es un organismo público con personalidad jurídica propia y plena independencia funcional adscrito administrativamente al Ministerio de Economía, integrado por el Consejo (10 miembros: Presidencia, Vicepresidencia y 8 consejeros nombrados por el Gobierno a propuesta ministerial con comparecencia previa en el Congreso por mandato único de 6 años no renovable) dividido en dos Salas (Sala de Competencia y Sala de Supervisión Regulatoria) y cuatro Direcciones de Instrucción, entre ellas la Dirección de Telecomunicaciones y del Sector Audiovisual. Entre sus competencias clave figuran definir mercados relevantes, imponer obligaciones ex ante a operadores con PSM (como Telefónica en acceso físico/conductos MARCo), resolver conflictos de interconexión/acceso y velar por la competencia.',
      },
    ],
    andalusiaSpecifics:
      'En Andalucía, la LGTel incide directamente en el despliegue de redes de muy alta capacidad (VHCN) en zonas rurales mediante la coordinación entre la Junta de Andalucía (ADA), diputaciones y ayuntamientos para agilizar licencias urbanísticas y compartición de infraestructuras (Puntos de Inclusión Digital / Red NEREA / RCJA). Asimismo, las licitaciones de conectividad de sedes corporativas (RCJA y Andared educativa) se realizan con operadores habilitados en el Registro de Operadores y supervisados bajo reglas de competencia de la CNMC, además de integrar el sistema de alertas masivas ES-Alert en el centro de emergencias 112 Andalucía.',
    examTrapsAndHighYield: [
      'La Ley vigente es la Ley 11/2022 General de Telecomunicaciones (derogó a la anterior Ley 9/2014).',
      'El Registro de Operadores, el Servicio Universal y el espectro radioeléctrico corresponden al Ministerio / SETELECO, NO a la CNMC (aunque antes de 2013/2022 la extinta CMT llevaba el registro; hoy lo lleva el Ministerio/SETELECO tras la Ley 11/2022 y RD 1008/2023).',
      'El mandato de los miembros del Consejo de la CNMC (Ley 3/2013) es de 6 años NO renovable, renovándose parcialmente por mitades.',
      'La Ley 11/2022 eliminó del Servicio Universal la obligatoriedad de las cabinas telefónicas públicas y guías telefónicas en papel, garantizando banda ancha adecuada (>=10 Mbps iniciales).',
      'La duración máxima de permanencia inicial en contratos con consumidores según el Código Europeo/LGTel es de 24 meses.',
    ],
    flashcards: [
      { front: '¿Qué directiva europea transpone la Ley 11/2022 General de Telecomunicaciones?', back: 'La Directiva (UE) 2018/1972 (Código Europeo de las Comunicaciones Electrónicas).' },
      { front: '¿Cuántos miembros componen el Consejo de la CNMC y cuál es la duración de su mandato?', back: '10 miembros (Presidente, Vicepresidente y 8 consejeros), con mandato de 6 años no renovable.' },
      { front: '¿Qué novedad introdujo la LGTel 11/2022 en el Servicio Universal?', back: 'Garantiza acceso a Internet de banda ancha adecuada (desde 10 Mbps) y suprime cabinas telefónicas y guías impresas.' },
      { front: '¿Quién gestiona la planificación y concesión del espectro radioeléctrico en España?', back: 'El Ministerio competente / SETELECO (NO la CNMC, que regula mercados mayoristas, PSM y conflictos).' },
    ],
    essayOutline: {
      introduction:
        'Presentar la evolución desde los antiguos monopolios hacia un mercado liberalizado regulado por el Código Europeo (Dir. 2018/1972) y la Ley 11/2022 (LGTel) para impulsar fibra, 5G y derechos digitales.',
      epigraphs: [
        {
          epigraph: '1. Ley 11/2022 General de Telecomunicaciones: principios y régimen habilitante',
          suggestedMinutes: 25,
          maxPoints: 9,
          mustInclude: ['Transposición Directiva 2018/1972 e inclusión de servicios OTT interpersonales', 'Libre competencia, notificación al Registro de Operadores y despliegue VHCN', 'Seguridad de redes y RDL 7/2022 (5G)'],
        },
        {
          epigraph: '2. Servicio Universal y derechos de los usuarios finales',
          suggestedMinutes: 15,
          maxPoints: 6,
          mustInclude: ['Banda ancha adecuada (10 Mbps -> 100 Mbps) y supresión de cabinas/guías', 'Permanencia máx. 24 meses, resumen contractual, portabilidad 1 día y 112 inverso (ES-Alert)'],
        },
        {
          epigraph: '3. La CNMC (Ley 3/2013): organización, salas y reparto competencial con SETELECO',
          suggestedMinutes: 25,
          maxPoints: 9,
          mustInclude: ['Consejo de 10 miembros (6 años no renovable), Sala de Competencia y Sala de Supervisión Regulatoria', 'Funciones: análisis de mercados PSM, ofertas mayoristas (NEBA/MARCo), conflictos y numeración', 'Reparto frente a SETELECO (espectro, Registro de Operadores, inspección)'],
        },
        {
          epigraph: '4. Impacto territorial y en la Junta de Andalucía',
          suggestedMinutes: 15,
          maxPoints: 6,
          mustInclude: ['Despliegue rural VHCN, agilización de licencias y RCJA/NEREA', 'Sistema ES-Alert en 112 Andalucía'],
        },
      ],
      andalusiaHook:
        'Conectar la regulación LGTel con la contratación pública de la RCJA (lotes con operadores inscritos), la extensión de fibra rural en municipios andaluces y el despliegue de ES-Alert en el 112.',
      conclusion:
        'Destacar el equilibrio institucional entre competencia regulatoria (CNMC), política industrial de conectividad y espectro (SETELECO) y cohesión territorial.',
      oralDeliveryTips: [
        'Dejar claro desde el principio la diferencia competencial entre CNMC (mercados y conflictos) y Ministerio/SETELECO (espectro y registro).',
        'Citar la Ley 11/2022 y la Ley 3/2013 con fechas/números exactos.',
      ],
    },
  },
  {
    id: 'E56',
    code: 56,
    part: 'especifico',
    block: 'B6 · Telecomunicaciones, Redes, Movilidad e IoT',
    officialTitle:
      'El espectro radioeléctrico: Cuadro Nacional de Atribución de Frecuencias (CNAF). Compatibilidad electromagnética (CEM) y reglamentación de equipos de telecomunicación.',
    examWeight: 'MEDIA',
    estimatedStudyMinutes: 70,
    executiveSummary:
      'El espectro radioeléctrico es un bien de dominio público estatal (LGTel 11/2022) cuya planificación y gestión corresponde al Ministerio competente (SETELECO) en consonancia con los Reglamentos de Radiocomunicaciones de la UIT-R y las decisiones de armonización de la UE. El instrumento normativo de ordenación en España es el Cuadro Nacional de Atribución de Frecuencias (CNAF, aprobado por Orden ETD/1449/2021 y actualizaciones posteriores), que estructura las bandas desde 8,3 kHz hasta 3.000 GHz en atribuciones por servicios (fijo, móvil, radiodifusión, satélite, etc.) y notas nacionales (UN - Utilización Nacional) distinguiendo uso privativo (concesión/autorización), especial y común (bandas ISM/SRD sin licencia como Wi-Fi 2,4/5/6 GHz o LoRa 868 MHz). En paralelo, la puesta en el mercado de equipos exige cumplir la Directiva de Equipos Radioeléctricos (RED 2014/53/UE, transpuesta por RD 188/2016) y la Directiva de Compatibilidad Electromagnética (EMC 2014/30/UE, RD 186/2016), que garantizan emisión/inmunidad CEM, seguridad eléctrica y marcado CE.',
    normativeAndStandards: [
      'Ley 11/2022 General de Telecomunicaciones (Título V: Dominio público radioeléctrico) y RD 123/2017 (Reglamento sobre uso del dominio público radioeléctrico)',
      'Orden ETD/1449/2021 por la que se aprueba el Cuadro Nacional de Atribución de Frecuencias (CNAF) y sus modificaciones',
      'Reglamento de Radiocomunicaciones de la UIT-R (Conferencias Mundiales WRC)',
      'Directiva 2014/53/UE (RED - Radio Equipment Directive) y RD 188/2016 (+ Directiva 2022/2380 cargador único USB-C)',
      'Directiva 2014/30/UE (EMC - Compatibilidad Electromagnética) y RD 186/2016; normas armonizadas ETSI/CENELEC (EN 55032 / EN 55035)',
    ],
    sections: [
      {
        title: '1. Dominio público radioeléctrico y el CNAF (bandas y notas UN)',
        content:
          'El CNAF reproduce la tabla de atribuciones de la Región 1 de la UIT (Europa/África) en tres columnas (UIT Región 1, España y Notas UN + observaciones). Según el RD 123/2017, el uso del espectro puede ser: común (bandas libres con límites de potencia PIRE y ciclo de trabajo, ej. Wi-Fi o Bluetooth), especial (uso compartido sin exclusividad, ej. radioaficionados o banda ciudadana) y privativo (derecho exclusivo por concesión administrativa o autorización, p. ej. operadores 5G tras subasta, sujeto a la tasa por reserva del dominio público radioeléctrico). Las notas UN especifican condiciones concretas en España (ej. UN-85 para dispositivos de corto alcance/Wi-Fi, UN-143/158 para 5G).',
        table: {
          headers: ['Banda de frecuencia', 'Servicio / Tecnología principal en España', 'Régimen de uso / Nota clave'],
          rows: [
            ['470 - 694 MHz (UHF)', 'TDT (Radiodifusión TV Digital Terrestre)', 'Uso privativo (700 MHz liberada en 2º Dividendo Digital para 5G)'],
            ['700 MHz (703-788) y 800 MHz', '5G y 4G LTE (gran cobertura rural e interior)', 'Uso privativo por concesión (subasta)'],
            ['863 - 870 MHz (ISM/SRD)', 'LoRaWAN, Sigfox, RFID UHF, telemetría SRD', 'Uso común (exento licencia, máx. 25 mW / duty cycle 1%)'],
            ['2,4 GHz (2400-2483,5 MHz)', 'Wi-Fi (802.11b/g/n/ax), Bluetooth/BLE, Zigbee', 'Uso común (máx. 100 mW PIRE, UN-85)'],
            ['3,4 - 3,8 GHz (Banda C)', '5G NR banda media prioritaria (capacidad + cobertura)', 'Uso privativo (incluye subbandas para redes privadas 5G industriales)'],
            ['5 GHz (5150-5725) y 6 GHz (5945-6425)', 'Wi-Fi 5/6/6E/7 (RLAN)', 'Uso común (con restricciones indoor / DFS / TPC)'],
            ['26 GHz (24,25 - 27,5 GHz)', '5G NR milimétrico (mmWave) ultraalta capacidad', 'Uso privativo (concesiones nacionales y reservas autoprestación)'],
          ],
        },
      },
      {
        title: '2. Compatibilidad Electromagnética (CEM): emisiones e inmunidad',
        content:
          'La Compatibilidad Electromagnética (Directiva 2014/30/UE, RD 186/2016) es la aptitud de un equipo o sistema para funcionar satisfactoriamente en su entorno electromagnético sin producir perturbaciones intolerables a otros equipos. Comprende dos vertientes: limitación de emisiones (radiadas y conducidas por red eléctrica/cables) e inmunidad frente a perturbaciones externas (descargas electrostáticas ESD, transitorios rápidos EFT/burst, sobretensiones surge y campos RF). Los ensayos en cámara anecoica verifican normas armonizadas como EN 55032 (emisiones multimedia/TI, clase A entorno industrial vs clase B residencial más restrictiva) y EN 55035 (inmunidad).',
      },
      {
        title: '3. Reglamentación de equipos de telecomunicación (Directiva RED) y marcado CE',
        content:
          'Cualquier equipo con transmisor o receptor radioeléctrico (incluidos routers Wi-Fi, terminales móviles, sensores IoT) queda regulado por la Directiva RED 2014/53/UE (RD 188/2016), que absorbe seguridad eléctrica (sin límite inferior de tensión), CEM y uso eficiente del espectro evitando interferencias perjudiciales. Además, actos delegados recientes exigen ciberseguridad IoT (art. 3.3 d/e/f: protección de red, datos personales y antifraude) y conector de carga común USB Tipo-C (Directiva 2022/2380). El cumplimiento se acredita mediante Declaración UE de Conformidad y el marcado CE.',
      },
    ],
    andalusiaSpecifics:
      'En Andalucía, los despliegues corporativos de puntos de acceso Wi-Fi en sedes administrativas, centros educativos (Andared) y hospitales del SAS deben respetar escrupulosamente los límites de potencia PIRE, canales DFS (selección dinámica de frecuencias en banda 5 GHz para no interferir con radares meteorológicos/aeronáuticos) y la banda baja de 6 GHz (Wi-Fi 6E/7, 5945-6425 MHz en Europa) regulados en el CNAF. Asimismo, los pliegos de contratación TIC de la Junta exigen marcado CE, cumplimiento de RED/EMC y certificaciones de inmunidad CEM en equipamiento de CPD y centros sanitarios.',
    examTrapsAndHighYield: [
      'España pertenece a la Región 1 de la UIT (Europa, África, Oriente Medio y ex-URSS).',
      'En Europa, Wi-Fi 6E/7 en la banda de 6 GHz solo tiene habilitada la subbanda baja (5945–6425 MHz, 480 MHz), a diferencia de EE. UU. que abrió los 1200 MHz completos hasta 7125 MHz.',
      'Las tres bandas pioneras de 5G en la Unión Europea y España son: 700 MHz (cobertura), 3,5 GHz (3,4-3,8 GHz capacidad) y 26 GHz (mmWave ultraalta densidad).',
      'Los equipos de Clase B (entorno doméstico/residencial) tienen límites de emisión electromagnética MÁS estrictos que los de Clase A (entorno industrial/CPD).',
      'En la banda de 5 GHz (5250-5350 y 5470-5725 MHz) son obligatorios DFS (Dynamic Frequency Selection) y TPC (Transmit Power Control) para proteger radares.',
    ],
    flashcards: [
      { front: '¿Cuáles son los tres tipos de uso del espectro según el RD 123/2017?', back: 'Uso común (libre, ej. Wi-Fi/ISM), uso especial (compartido sin exclusividad, ej. radioaficionados) y uso privativo (exclusivo por concesión o autorización).' },
      { front: '¿Qué tres bandas radioeléctricas son las bandas pioneras del 5G en la UE?', back: '700 MHz (cobertura amplia), 3,4-3,8 GHz (banda media capacidad) y 26 GHz (mmWave alta capacidad).' },
      { front: '¿Qué directivas europeas regulan la CEM y los equipos radioeléctricos?', back: 'Directiva EMC 2014/30/UE (RD 186/2016) para compatibilidad electromagnética y Directiva RED 2014/53/UE (RD 188/2016) para equipos radioeléctricos.' },
      { front: '¿Qué significan DFS y TPC en Wi-Fi de 5 GHz?', back: 'Dynamic Frequency Selection (cambiar de canal si detecta radar) y Transmit Power Control (reducir potencia transmitida).' },
    ],
    essayOutline: {
      introduction:
        'Explicar el carácter escaso del espectro radioeléctrico como dominio público estatal y la doble necesidad de ordenar su uso (CNAF) y garantizar que los dispositivos coexistan sin interferencias (CEM/RED).',
      epigraphs: [
        {
          epigraph: '1. Ordenación del espectro: UIT-R, RD 123/2017 y el CNAF',
          suggestedMinutes: 25,
          maxPoints: 9,
          mustInclude: ['Región 1 UIT y régimen de uso (común, especial, privativo) y tasas', 'Estructura del CNAF (Orden ETD/1449/2021) y notas UN', 'Bandas clave: TDT/700 MHz, 3,5 GHz, 26 GHz (5G), ISM 868 MHz / 2,4-5-6 GHz (Wi-Fi/IoT)'],
        },
        {
          epigraph: '2. Compatibilidad Electromagnética (CEM)',
          suggestedMinutes: 20,
          maxPoints: 8,
          mustInclude: ['Directiva 2014/30/UE (RD 186/2016)', 'Emisiones radiadas/conducidas vs inmunidad (ESD, EFT, surge)', 'Normas EN 55032 / EN 55035 y clases A (industrial) vs B (residencial)'],
        },
        {
          epigraph: '3. Reglamentación de equipos de telecomunicación (Directiva RED)',
          suggestedMinutes: 20,
          maxPoints: 7,
          mustInclude: ['Directiva 2014/53/UE (RD 188/2016): requisitos esenciales y marcado CE', 'Novedades: ciberseguridad IoT (art. 3.3 d/e/f) y cargador único USB-C (Dir. 2022/2380)'],
        },
        {
          epigraph: '4. Consideraciones en redes de la Junta de Andalucía',
          suggestedMinutes: 15,
          maxPoints: 6,
          mustInclude: ['Cumplimiento DFS/TPC y límites PIRE en Wi-Fi RCJA/Andared', 'Requisitos EMC/RED en pliegos TIC y entornos sanitarios SAS'],
        },
      ],
      andalusiaHook:
        'Destacar la relevancia de cumplir DFS/PIRE en despliegues Wi-Fi masivos de Andared/SAS y exigir conformidad CEM Clase B/hospitalaria en equipamiento médico-TIC.',
      conclusion:
        'Resaltar la convergencia entre gestión dinámica del espectro (5G privado, Wi-Fi 6E/7) y nuevos requisitos de ciberseguridad hardware en la Directiva RED.',
      oralDeliveryTips: [
        'Recordar citar la Orden ETD/1449/2021 del CNAF y la distinción entre Región 1 UIT (Europa) y Región 2 (América).',
        'Precisar que en 6 GHz Europa solo abrió la banda baja (5945-6425 MHz).',
      ],
    },
  },
  {
    id: 'E57',
    code: 57,
    part: 'especifico',
    block: 'B6 · Telecomunicaciones, Redes, Movilidad e IoT',
    officialTitle:
      'Redes de telecomunicaciones: medios de transmisión, conmutación, encaminamiento, acceso, interconexión, calidad de servicio, redes de transporte y agregación.',
    examWeight: 'ALTA',
    estimatedStudyMinutes: 90,
    executiveSummary:
      'Las redes de telecomunicaciones integran medios de transmisión guiados (par trenzado UTP/STP/S-FTP, cable coaxial, fibra óptica monomodo OS1/OS2 y multimodo OM1-OM5) y no guiados (radioenlaces microondas, satélite, infrarrojos), sobre los que se implementan paradigmas de conmutación de circuitos (canal físico o slot TDM dedicado, retardo constante pero baja eficiencia en tráfico a ráfagas) frente a conmutación de paquetes (datagramas IP o circuitos virtuales MPLS con multiplexación estadística). En las redes de transporte y agregación de operadores han convivido las jerarquías síncronas TDM (PDH/SDH STM-N con anillos de protección <50 ms) con la red óptica de transporte OTN (ITU-T G.709 "digital wrapper" con FEC hasta 100G/400G/800G), multiplexación por división en longitud de onda CWDM (espaciado 20 nm, hasta 18 canales) y DWDM (espaciado denso 100/50 GHz en banda C 1530-1565 nm, >80 canales amplificados ópticamente con EDFA), y MPLS (conmutación por etiquetas de 32 bits entre LER y LSR, ingeniería de tráfico RSVP-TE y Segment Routing SR-MPLS/SRv6).',
    normativeAndStandards: [
      'ITU-T G.652 / G.657 (Fibras monomodo estándar y resistentes a macrocurvaturas) e ITU-T G.651 (Multimodo)',
      'ITU-T G.707 (SDH - Synchronous Digital Hierarchy) e ITU-T G.709 (OTN - Optical Transport Network)',
      'ITU-T G.694.1 (Grilla DWDM) y G.694.2 (Grilla CWDM)',
      'IETF RFC 3031 (MPLS Architecture), RFC 3270 (MPLS DiffServ) y RFC 8402 (Segment Routing)',
      'Shannon-Hartley (C = B · log2(1 + S/N)) y Teorema de Nyquist-Shannon',
    ],
    sections: [
      {
        title: '1. Medios de transmisión guiados y no guiados; límites físicos',
        content:
          'La capacidad máxima teórica de un canal viene acotada por Nyquist (canal sin ruido: C = 2B·log2(M)) y Shannon-Hartley (canal con ruido blanco gaussiano: C = B·log2(1 + SNR)). En medios guiados metálicos (par trenzado balanceado contra diafonía NEXT/FEXT y ruido EMI) el ancho de banda y alcance decaen rápidamente con la frecuencia; en fibra óptica, la reflexión interna total en el núcleo de sílice permite transmisiones inmunes a EMI con atenuaciones mínimas (~0,2 dB/km en 1550 nm). Las fibras multimodo (núcleo 50 o 62,5 µm, luz LED/VCSEL a 850/1300 nm) sufren dispersión modal limitando el alcance a cientos de metros; las monomodo (núcleo ~9 µm, láser a 1310/1550 nm) eliminan la dispersión modal logrando decenas/cientos de km.',
        table: {
          headers: ['Tecnología Transporte / Agregación', 'Capa / Principio', 'Capacidades típicas', 'Características clave'],
          rows: [
            ['SDH (ITU-T G.707)', 'TDM síncrono (tramas 125 µs)', 'STM-1 (155M), STM-4 (622M), STM-16 (2,5G), STM-64 (10G)', 'Anillos MSP/SNCP con conmutación <50 ms; en migración hacia paquetes/OTN'],
            ['OTN (ITU-T G.709)', 'Envoltorio digital óptico (ODUk/OTUk)', '10G, 40G, 100G, 400G, 800G', 'FEC integrado (ganancia óptica), multiplexa Ethernet/SDH/FC transparentemente'],
            ['CWDM (ITU-T G.694.2)', 'Multiplexación WDM espaciado 20 nm', 'Hasta 18 lambdas (1271–1611 nm)', 'Láseres sin refrigeración (económico), sin amplificación EDFA, alcance <70 km'],
            ['DWDM (ITU-T G.694.1)', 'Multiplexación WDM densa (50/100 GHz)', '80–96+ lambdas (100G-800G por lambda)', 'Banda C (1530–1565 nm), amplificación óptica EDFA, núcleo de operadoras/DCI'],
            ['MPLS / Segment Routing', 'Capa 2,5 (etiquetas de 32 bits)', 'Independiente de velocidad (1G a 400G+)', 'Fast Reroute (<50 ms), Traffic Engineering, L2/L3 VPNs; SR elimina estado LDP/RSVP'],
          ],
        },
      },
      {
        title: '2. Conmutación, encaminamiento, acceso, interconexión y QoS',
        content:
          'La conmutación de circuitos reserva recursos de extremo a extremo durante toda la llamada (garantiza jitter casi nulo pero desperdicia capacidad en silencios). La conmutación de paquetes fragmenta la información en datagramas independientes (sin conexión, IP) o circuitos virtuales (orientados a conexión, MPLS), optimizando el uso del enlace mediante multiplexación estadística a costa de requerir colas y gestión de Calidad de Servicio (QoS: latencia, jitter, pérdida de paquetes y ancho de banda garantizado). En la topología global se distinguen red de acceso (última milla hasta usuario/sede), red de agregación/metro (concentra tráfico hacia troncales Ethernet/MPLS) y red troncal/core (alta capacidad DWDM/OTN/IP-MPLS), interconectadas mediante acuerdos de Peering (en IXP como ESPANIX) y Tránsito.',
      },
      {
        title: '3. MPLS y evolución hacia Segment Routing y redes ópticas elásticas',
        content:
          'En MPLS, los routers de frontera LER (Label Edge Router) añaden o retiran una cabecera de 4 bytes (20 bits Label, 3 bits TC/EXP para CoS/QoS, 1 bit S Bottom-of-Stack, 8 bits TTL) según la FEC (Forwarding Equivalence Class), y los routers internos LSR (Label Switch Router) conmutan etiquetas (swap) a velocidad hardware sin inspeccionar la tabla IP completa. Actualmente, Segment Routing (SR-MPLS y SRv6) simplifica la red eliminando protocolos complejos de señalización de etiquetas (LDP/RSVP-TE) al codificar la ruta deseada en una lista de segmentos controlada desde un controlador SDN.',
      },
    ],
    andalusiaSpecifics:
      'La Red Corporativa de la Junta de Andalucía (RCJA) y su red troncal interprovincial se apoyan en servicios de transporte y agregación de operadores sobre infraestructura de fibra óptica (MPLS L3 VPN / circuitos MetroEthernet / DWDM entre centros de proceso de datos corporativos como los CPDs de Sevilla y respaldo), garantizando acuerdos de nivel de servicio (SLA), redundancia de acceso dual-homing y clases de servicio QoS diferenciadas para voz corporativa, tráfico clínico Diraya (PACS) y aplicaciones de gestión.',
    examTrapsAndHighYield: [
      'En SDH, STM-1 equivale exactamente a 155,52 Mbps (y la trama dura 125 microsegundos, 8.000 tramas/segundo).',
      'CWDM usa espaciado de 20 nm y NO permite amplificación óptica estándar EDFA en todo su rango; DWDM opera en Banda C (1530-1565 nm) con amplificadores EDFA (sin conversión O-E-O).',
      'La cabecera MPLS ("shim header", capa 2,5) mide 32 bits (4 bytes): 20 bits Label, 3 bits TC (antes EXP), 1 bit Bottom of Stack (S) y 8 bits TTL.',
      'La fibra monomodo tiene núcleo ~9 µm (1310/1550 nm) y evita la dispersión modal; la multimodo tiene núcleo 50 o 62,5 µm (850/1300 nm) y sufre dispersión modal.',
      'OTN (ITU-T G.709) incorpora Forward Error Correction (FEC) nativo que mejora el presupuesto óptico y permite monitorización extremo a extremo por capa ODU.',
    ],
    flashcards: [
      { front: '¿Qué diferencia técnica clave separa CWDM de DWDM?', back: 'CWDM usa canales separados 20 nm (máx ~18 canales, láseres sin refrigerar, sin EDFA); DWDM usa canales muy densos (50/100 GHz) en Banda C amplificados por EDFA.' },
      { front: '¿Cómo se distribuyen los 32 bits de una etiqueta MPLS?', back: '20 bits de Etiqueta (Label), 3 bits Traffic Class (QoS), 1 bit S (Bottom of Stack) y 8 bits TTL.' },
      { front: '¿Cuál es la tasa binaria base de SDH (STM-1)?', back: '155,52 Mbps (STM-4 = 622 Mbps, STM-16 = 2,488 Gbps, STM-64 = 9,953 Gbps).' },
      { front: '¿Qué diferencia un LER de un LSR en MPLS?', back: 'El LER (Label Edge Router) opera en la frontera haciendo push/pop de etiquetas; el LSR (Label Switch Router) conmuta (swap) etiquetas en el núcleo.' },
    ],
    essayOutline: {
      introduction:
        'Presentar la arquitectura jerárquica de las redes de telecomunicaciones (acceso, agregación, transporte/core) como soporte físico y lógico de la sociedad digital y los servicios públicos.',
      epigraphs: [
        {
          epigraph: '1. Medios de transmisión y fundamentos físicos (Nyquist/Shannon)',
          suggestedMinutes: 20,
          maxPoints: 7,
          mustInclude: ['Límites de Nyquist y Shannon-Hartley', 'Medios guiados: par trenzado, coaxial y fibra óptica (monomodo G.652/G.657 vs multimodo, dispersión y ventanas 850/1310/1550 nm)', 'Medios no guiados (radioenlaces, satélite)'],
        },
        {
          epigraph: '2. Conmutación, encaminamiento, interconexión y QoS',
          suggestedMinutes: 20,
          maxPoints: 7,
          mustInclude: ['Conmutación de circuitos vs paquetes (datagramas vs circuitos virtuales)', 'Arquitectura acceso-agregación-troncal e interconexión (Peering/IXP y Tránsito)', 'Parámetros QoS (latencia, jitter, packet loss)'],
        },
        {
          epigraph: '3. Redes de transporte y agregación: SDH, OTN, CWDM/DWDM y MPLS',
          suggestedMinutes: 25,
          maxPoints: 10,
          mustInclude: ['SDH (STM-N, <50 ms) y evolución a OTN (ITU-T G.709, FEC)', 'CWDM vs DWDM (Banda C, EDFA)', 'MPLS (LER/LSR, etiqueta 32 bits, TE) y Segment Routing (SR-MPLS/SRv6)'],
        },
        {
          epigraph: '4. Arquitectura en el ámbito corporativo de la Junta de Andalucía',
          suggestedMinutes: 15,
          maxPoints: 6,
          mustInclude: ['Red troncal RCJA, interconexión de CPDs por DWDM/MPLS y QoS para servicios críticos (Diraya/Voz)'],
        },
      ],
      andalusiaHook:
        'Explicar cómo la interconexión de los grandes CPDs corporativos de la Junta y el enlace de sedes críticas en la RCJA emplean transporte óptico redundante y VPN MPLS con clases QoS.',
      conclusion:
        'Sintetizar la convergencia IP-sobre-DWDM/OTN y la simplificación del plano de control mediante Segment Routing y SDN óptico.',
      oralDeliveryTips: [
        'Dibujar mentalmente las 3 ventanas ópticas (850, 1310, 1550 nm) y el salto de STM-1 (155,52 Mbps) a OTN/DWDM.',
        'Recordar siempre los 4 campos exactos de la cabecera MPLS (20+3+1+8 = 32 bits).',
      ],
    },
  },
  {
    id: 'E58',
    code: 58,
    part: 'especifico',
    block: 'B6 · Telecomunicaciones, Redes, Movilidad e IoT',
    officialTitle:
      'Internet y los servicios básicos de Internet: arquitectura TCP/IP, sistema de nombres de dominio (DNS), correo electrónico, navegación web y transferencia de ficheros.',
    examWeight: 'MUY ALTA',
    estimatedStudyMinutes: 90,
    executiveSummary:
      'La arquitectura de Internet se basa en la suite TCP/IP (RFC 1122): capa de transporte orientada a conexión fiable con control de congestión y flujo (TCP, handshake 3 vías, ventana deslizante) frente a transporte ligero sin conexión (UDP), y un ecosistema de protocolos de aplicación estándar. El DNS (UDP/TCP 53) traduce nombres jerárquicos mediante resolución recursiva e iterativa y registros clave (A, AAAA, CNAME, MX, NS, PTR, TXT, SRV), reforzado hoy con autenticidad de zona (DNSSEC) y confidencialidad del transporte (DoT TCP/853 y DoH TCP/443). El correo electrónico combina SMTP (TCP 25 / Submission 587 / SMTPS 465), POP3 (110/995), IMAP4 (143/993) y codificación MIME, blindándose frente a suplantación mediante SPF, DKIM y DMARC (más MTA-STS/DANE y S/MIME). La web ha evolucionado de HTTP/1.1 a HTTP/2 (multiplexación binaria sobre TCP) y HTTP/3 (sobre QUIC/UDP, 0-RTT y sin Head-of-Line blocking), mientras la transferencia segura emplea SFTP (SSH TCP 22) y FTPS.',
    normativeAndStandards: [
      'RFC 1122 / 791 / 793 (TCP) / 768 (UDP) — Suite TCP/IP',
      'RFC 1034 / 1035 (DNS), RFC 4033-4035 (DNSSEC), RFC 7858 (DoT) y RFC 8484 (DoH)',
      'RFC 5321 / 5322 (SMTP), RFC 9051 (IMAP4rev2), RFC 1939 (POP3), RFC 2045 (MIME)',
      'RFC 7208 (SPF), RFC 6376 (DKIM), RFC 7489 (DMARC), RFC 8461 (MTA-STS) y RFC 8551 (S/MIME 4.0)',
      'RFC 9110/9112 (HTTP/1.1), RFC 9113 (HTTP/2), RFC 9114 (HTTP/3) y RFC 9000 (QUIC)',
      'Esquema Nacional de Seguridad (ENS): obligatoriedad de TLS 1.2/1.3, DNSSEC, SPF/DKIM/DMARC en dominios públicos',
    ],
    sections: [
      {
        title: '1. Transporte TCP vs UDP y evolución Web (HTTP/1.1, HTTP/2 y HTTP/3 sobre QUIC)',
        content:
          'TCP garantiza entrega ordenada sin pérdidas ni duplicados mediante establecimiento en 3 vías (SYN, SYN-ACK, ACK), números de secuencia/acuse, ventana deslizante (control de flujo) y algoritmos de control de congestión (Slow Start, AIMD, CUBIC/BBR). UDP (cabecera fija de 8 bytes frente a 20+ bytes de TCP) ofrece mínima latencia para DNS, VoIP, SNMP y QUIC. En la web, HTTP/1.1 sufría bloqueo Head-of-Line (HoL) en capa aplicación; HTTP/2 introdujo multiplexación de streams binarios y compresión HPACK sobre una única conexión TCP (persistiendo el HoL a nivel TCP ante pérdida de paquete); HTTP/3 reemplaza TCP+TLS por QUIC sobre UDP (TLS 1.3 integrado, multiplexación independiente por stream sin HoL de transporte, migración de conexión por Connection ID al cambiar de Wi-Fi a 5G y handshake 0-RTT/1-RTT).',
      },
      {
        title: '2. Sistema de Nombres de Dominio (DNS) y seguridad (DNSSEC, DoT, DoH)',
        content:
          'El DNS forma un árbol invertido distribuido desde los 13 servidores raíz (a..m.root-servers.net en anycast) hasta TLD (.es, .com, .org) y dominios autoritativos (juntadeandalucia.es). Un stub resolver consulta de forma recursiva a su resolver caché, el cual ejecuta consultas iterativas por la jerarquía. Registros fundamentales: A (IPv4), AAAA (IPv6), CNAME (alias, incompatible con otros registros en el mismo nodo), MX (servidores correo con prioridad, menor número = mayor prioridad), NS (servidores autoritativos), PTR (resolución inversa en in-addr.arpa / ip6.arpa), TXT (metadatos, SPF/DKIM/DMARC) y SRV (localización de servicios). DNSSEC firma criptográficamente los registros (RRSIG, DNSKEY, DS, NSEC/NSEC3) garantizando integridad y autenticidad sin cifrar consultas; para privacidad frente a espionaje se usan DoT (DNS over TLS, puerto 853) y DoH (DNS over HTTPS, puerto 443).',
        table: {
          headers: ['Protocolo / Mecanismo', 'Puerto(s) estándar', 'Capa / Transporte', 'Propósito y Seguridad'],
          rows: [
            ['DNS / DNSSEC', '53 UDP (consultas) y TCP (zonas/respuestas >512B)', 'Aplicación (UDP/TCP)', 'Resolución nombres; DNSSEC añade autenticidad e integridad (no confidencialidad)'],
            ['DoT / DoH', '853 TCP (DoT) / 443 TCP-UDP (DoH)', 'TLS / HTTPS', 'Cifrado de consultas DNS entre cliente y resolver'],
            ['SMTP / Submission', '25 TCP (MTA-MTA) / 587 TCP (STARTTLS) / 465 TCP (SMTPS)', 'TCP', 'Envío y retransmisión de correo electrónico (autenticación MSA en 587/465)'],
            ['IMAP4 / POP3', '143 (993 IMAPS) / 110 (995 POP3S)', 'TCP', 'Acceso/sincronización buzón servidor (IMAP4) vs descarga local (POP3)'],
            ['HTTP/2 vs HTTP/3', '80/443 TCP (HTTP/2) / 443 UDP (HTTP/3)', 'TCP+TLS vs QUIC/UDP', 'Navegación web moderna; HTTP/3 elimina HoL blocking de TCP'],
            ['SFTP vs FTPS', '22 TCP (SFTP) / 21+canal datos TCP (FTPS)', 'SSH vs TLS sobre FTP', 'Transferencia segura; SFTP usa un solo puerto (22), ideal para firewalls'],
          ],
        },
      },
      {
        title: '3. Correo electrónico y autenticación anti-spoofing (SPF, DKIM, DMARC)',
        content:
          'El correo separa agentes MUA (cliente), MSA (587), MTA (25) y MDA. MIME permite adjuntos binarios (Base64) y juegos de caracteres UTF-8 sobre texto ASCII de 7 bits. Dado que SMTP carece de autenticación nativa del remitente, se emplean tres controles complementarios en DNS: SPF (registro TXT que lista las IPs autorizadas a enviar en nombre del dominio del `MAIL FROM`), DKIM (firma criptográfica asimétrica de cabeceras y cuerpo mediante clave pública en registro TXT `selector._domainkey.dominio`) y DMARC (política en `_dmarc.dominio` —p=none/quarantine/reject— que exige alineamiento entre el dominio visible `Header From` y SPF o DKIM, además de informes RUA/RUF). Para cifrado punto a punto entre usuarios se emplea S/MIME (certificados X.509) o PGP.',
      },
    ],
    andalusiaSpecifics:
      'En los dominios oficiales de la Junta de Andalucía (juntadeandalucia.es y subdominios), el ENS y las políticas del CCOS exigen despliegue estricto de SPF, DKIM y DMARC en modo restrictivo (`reject`/`quarantine`), DNSSEC en zonas externas, TLS 1.2/1.3 (HTTP/2-HTTP/3) en portales públicos y preferencia por SFTP frente a FTP clásico para intercambios automatizados (por ejemplo con entidades financieras o ficheros GIRO/SUR).',
    examTrapsAndHighYield: [
      'DNS usa UDP/53 por defecto para consultas estándar y TCP/53 para transferencia de zonas (AXFR/IXFR) y respuestas grandes (>512 bytes sin EDNS0).',
      'DNSSEC protege contra envenenamiento de caché (autenticidad e integridad), pero NO cifra las consultas (eso lo hacen DoT puerto 853 y DoH puerto 443).',
      'En registros MX, un valor de preferencia MENOR indica MAYOR prioridad (ej. MX 10 prevalece sobre MX 20).',
      'SPF valida la dirección técnica de retorno (`Return-Path`/`MAIL FROM`), no la cabecera visible `From:`; DMARC es el mecanismo que exige alineamiento con el `Header From`.',
      'HTTP/3 funciona sobre QUIC (transporte UDP, puerto 443), NO sobre TCP; SFTP corre sobre SSH (puerto 22), no tiene nada que ver con FTPS (FTP + TLS en puerto 21/990).',
    ],
    flashcards: [
      { front: '¿Qué diferencia a SPF, DKIM y DMARC?', back: 'SPF autoriza IPs emisoras por DNS; DKIM firma el mensaje con clave del dominio; DMARC verifica alineamiento con el From visible y fija política (none/quarantine/reject).' },
      { front: '¿Qué puertos utilizan DNS, DoT y DoH?', back: 'DNS: 53 UDP/TCP; DoT (DNS over TLS): 853 TCP; DoH (DNS over HTTPS): 443.' },
      { front: '¿Por qué HTTP/3 usa QUIC sobre UDP en lugar de TCP?', back: 'Para eliminar el Head-of-Line blocking en capa de transporte, integrar TLS 1.3 (0-RTT/1-RTT) y permitir migración de conexión al cambiar de IP.' },
      { front: '¿Por qué se prefiere SFTP frente a FTPS detrás de cortafuegos?', back: 'SFTP encapsula comandos y datos en un único flujo cifrado sobre el puerto TCP 22 (SSH), evitando negociar puertos dinámicos secundarios como FTP/FTPS.' },
    ],
    essayOutline: {
      introduction:
        'Exponer cómo la pila TCP/IP y sus protocolos fundacionales (DNS, SMTP, HTTP) sostienen Internet y han evolucionado hacia versiones seguras y de baja latencia exigidas por el ENS.',
      epigraphs: [
        {
          epigraph: '1. Arquitectura TCP/IP: capa de transporte (TCP, UDP y QUIC)',
          suggestedMinutes: 20,
          maxPoints: 7,
          mustInclude: ['Modelo TCP/IP de 4 capas (RFC 1122)', 'TCP (3-way handshake, ventana deslizante, congestión) vs UDP', 'QUIC sobre UDP (TLS 1.3, multiplexación sin HoL)'],
        },
        {
          epigraph: '2. Sistema de Nombres de Dominio (DNS) y extensiones de seguridad',
          suggestedMinutes: 20,
          maxPoints: 8,
          mustInclude: ['Jerarquía (raíz, TLD, autoritativos) y resolución recursiva/iterativa', 'Registros (A, AAAA, CNAME, MX, NS, PTR, TXT, SRV)', 'DNSSEC (autenticidad) vs DoT (853) / DoH (443) (confidencialidad)'],
        },
        {
          epigraph: '3. Correo electrónico (SMTP/IMAP/POP3/MIME) y defensa anti-spoofing',
          suggestedMinutes: 25,
          maxPoints: 9,
          mustInclude: ['Puertos y flujo MSA/MTA/MDA (25, 587, 465, 143/993, 110/995) y MIME', 'SPF, DKIM y DMARC (alineamiento y políticas)', 'S/MIME y MTA-STS'],
        },
        {
          epigraph: '4. Navegación web (HTTP/1.1 -> HTTP/2 -> HTTP/3) y transferencia de ficheros',
          suggestedMinutes: 15,
          maxPoints: 6,
          mustInclude: ['Evolución HTTP/2 vs HTTP/3', 'SFTP (SSH 22) vs FTPS', 'Cumplimiento ENS en portales y correo de la Junta de Andalucía'],
        },
      ],
      andalusiaHook:
        'Vincular el cumplimiento obligatorio del ENS en dominios `juntadeandalucia.es` (DMARC, DNSSEC, TLS 1.3, SFTP) con la seguridad institucional.',
      conclusion:
        'Destacar la tendencia de Internet hacia el cifrado por defecto en todos los planos (QUIC/HTTP3, DoH/DoT, STARTTLS/DMARC).',
      oralDeliveryTips: [
        'Citar con precisión los puertos de cada protocolo y el contraste entre seguridad de integridad (DNSSEC) y privacidad (DoT/DoH).',
        'Explicar el papel del alineamiento de dominios en DMARC frente a SPF aislado.',
      ],
    },
  },
  {
    id: 'E59',
    code: 59,
    part: 'especifico',
    block: 'B6 · Telecomunicaciones, Redes, Movilidad e IoT',
    officialTitle:
      'Sistemas de cableado e interconexión. Normativa de cableado estructurado y redes inalámbricas en edificios y en el ámbito de la Junta de Andalucía.',
    examWeight: 'ALTA',
    estimatedStudyMinutes: 80,
    executiveSummary:
      'El cableado estructurado normaliza una infraestructura física genérica, modular y agnóstica del servicio (voz, datos, PoE, edificios inteligentes) conforme a las normas internacionales ISO/IEC 11801, europea EN 50173 (serie CENELEC) y americana ANSI/TIA-568. Su topología es jerárquica en estrella con tres subsistemas principales: troncal de campus (BD-CD), troncal de edificio/vertical (BD-FD entre distribuidor de edificio y de planta) y cableado horizontal (FD-TO desde el distribuidor de planta hasta la toma de usuario, máximo 90 m de enlace permanente + 10 m de latiguillos = 100 m de canal). Define categorías de par trenzado (Cat5e/Clase D hasta Cat8/Clase I-II) y fibras ópticas multimodo (OM1-OM5) y monomodo (OS1-OS2), además de las reglas de instalación contra incendios (Reglamento CPR UE 305/2011, clasificación Euroclases p. ej. Cca/Dca LSZH) y separación de potencia. En la Junta de Andalucía, la normativa técnica de la RCJA establece prescripciones estrictas para cableado de sedes, cuartos de comunicaciones, etiquetado y despliegue WLAN.',
    normativeAndStandards: [
      'ISO/IEC 11801 (Serie completa 11801-1 a 11801-6: oficinas, CPD, industrial, residencial, edificios inteligentes)',
      'EN 50173 (Norma europea CENELEC) y EN 50174 (Instalación y aseguramiento de la calidad del cableado)',
      'ANSI/TIA-568 (568.0..568.5), TIA-569 (Canalizaciones), TIA-606 (Administración/etiquetado) y TIA-607 (Tierras)',
      'Reglamento (UE) 305/2011 (CPR - Productos de Construcción): Euroclases de reacción al fuego en cables (B2ca, Cca, Dca, Eca) y EN 50575',
      'Normativa técnica de cableado estructurado y electrónica de red/WLAN de la RCJA (Junta de Andalucía)',
    ],
    sections: [
      {
        title: '1. Normativa ISO/IEC 11801, EN 50173 y TIA-568; subsistemas y distancias',
        content:
          'Mientras ANSI/TIA-568 emplea términos como MC/IC/HC y "Categorías" referidas al componente (cable/conector), ISO/IEC 11801 y EN 50173 usan CD/BD/FD y distinguen "Categoría" (componente individual) de "Clase" (rendimiento del enlace/canal completo instalado, p. ej. Cat6A corresponde a Clase EA). El subsistema horizontal tiene un límite estricto en par trenzado: Enlace Permanente (Permanent Link, toma-patch panel) <= 90 metros, y Canal completo (Channel, incluyendo latiguillos en rack y puesto) <= 100 metros. El conexionado de 8 hilos en RJ45 sigue T568A o T568B (manteniendo la misma norma en ambos extremos del enlace).',
        table: {
          headers: ['Categoría (Cable)', 'Clase ISO/EN', 'Ancho de banda', 'Velocidad máx. y alcance canal', 'Uso típico'],
          rows: [
            ['Cat5e', 'Clase D', '100 MHz', '1 Gbps (1000BASE-T) a 100 m', 'Instalaciones antiguas (no recomendada en obra nueva)'],
            ['Cat6', 'Clase E', '250 MHz', '1 Gbps (100 m) / 10 Gbps (hasta 55 m)', 'Puestos básicos (desplazada por Cat6A)'],
            ['Cat6A', 'Clase EA', '500 MHz', '10 Gbps (10GBASE-T) a 100 m', 'Estándar actual en AAPP para puesto y AP Wi-Fi 6/7'],
            ['Cat7 / Cat7A', 'Clase F / FA', '600 / 1000 MHz', '10 Gbps a 100 m (conectores GG45/TERA no RJ45)', 'Poco adoptada en redes estándar por conector propietario'],
            ['Cat8 (8.1 / 8.2)', 'Clase I / II', '2000 MHz (2 GHz)', '25G / 40GBASE-T limitado a 30 m', 'Interconexión Top-of-Rack dentro de CPD'],
          ],
        },
      },
      {
        title: '2. Fibra óptica normalizada (OM1-OM5, OS1-OS2) y apantallamiento',
        content:
          'Para enlaces troncales (campus/vertical) o distancias >100 m se emplea fibra óptica. En multimodo (MMF, núcleo 50 µm salvo OM1 de 62,5 µm) distinguimos OM3 (turquesa, optimizada láser 850 nm, 10G hasta 300 m), OM4 (turquesa/violeta, 10G hasta 400-550 m y 100G hasta 150 m) y OM5 (verde lima, SWDM multiplexación en 850-953 nm). En monomodo (SMF, amarillo, núcleo 9 µm) OS1 (interior, máx. 1 dB/km) y OS2 (exterior/interior baja pérdida de pico de agua, máx. 0,4 dB/km, soporta 10G/100G a decenas de km). En cobre, los tipos según apantallamiento siguen `XX/YTP` (ISO 11801): U/UTP (sin pantalla), F/UTP (pantalla global de lámina), U/FTP (pares apantallados individualmente, ideal contra alien crosstalk en Cat6A) y S/FTP (malla global + lámina por par).',
      },
      {
        title: '3. Seguridad contra incendios (CPR), certificación y normativa JA (RCJA)',
        content:
          'Todo cable instalado de forma permanente en edificios públicos de la UE debe cumplir el Reglamento CPR (UE 305/2011) y la norma EN 50575 con marcado CE y Declaración de Prestaciones (DoP): en edificios de pública concurrencia y centros críticos (hospitales, colegios, sedes JA) se exigen cables libres de halógenos y baja emisión de humos (LSZH) con Euroclases mínimas como Cca-s1b,d1,a1 o B2ca en vías de evacuación. La certificación final con analizador de campo (ej. Fluke) valida parámetros como NEXT, FEXT, Return Loss, Wiremap, Delay Skew y atenuación. Para redes WLAN en edificios, se añade cobertura previa mediante site survey predictivo/activo, alimentación PoE+ (802.3at) o PoE++ (802.3bt) sobre Cat6A doble y separación respecto a fuentes EMI.',
      },
    ],
    andalusiaSpecifics:
      'La Junta de Andalucía dispone de pliegos y normas técnicas corporativas de la RCJA (Red Corporativa de la Junta de Andalucía) y del SAS/Andared que estandarizan las infraestructuras en sedes: exigencia de cableado horizontal mínimo Cat6A (Clase EA) LSZH Euroclase Cca/B2ca, troncales verticales en fibra óptica OS2 (y/o OM4 según distancia), doble toma RJ45 por puesto de trabajo (con soporte PoE para telefonía IP y APs Wi-Fi), racks cerrados de 19" con SAI, toma de tierra dedicada, etiquetado normalizado compatible TIA-606 y entrega obligatoria de documentación as-built junto a la certificación Fluke al 100% de las tomas.',
    examTrapsAndHighYield: [
      'Distancia máxima en cableado horizontal de cobre: 90 metros para el Enlace Permanente (Permanent Link) y 100 metros para el Canal completo (Channel, sumando latiguillos hasta 10 m).',
      'Cat6A opera a 500 MHz (Clase EA) y alcanza 10 Gbps a 100 m; Cat6 solo alcanza 10 Gbps hasta ~55 m (37-55 m según alien crosstalk).',
      'Cat8 (2000 MHz, 25G/40G) tiene una longitud máxima de canal de solo 30 metros (exclusiva para CPD).',
      'En nomenclatura ISO 11801 `S/FTP`: la primera parte (`S/`) indica blindaje global de malla trenzada, y la segunda (`/FTP`) blindaje individual de lámina por cada par.',
      'CPR Euroclase: la escala de reacción al fuego de mejor a peor es Aca > B1ca > B2ca > Cca > Dca > Eca > Fca; además `s` mide opacidad de humos, `d` gotas inflamables y `a` acidez/halógenos.',
    ],
    flashcards: [
      { front: '¿Cuáles son las distancias máximas del enlace permanente y del canal en cableado horizontal?', back: '90 metros para el Enlace Permanente (toma a panel) y 100 metros para el Canal completo (incluyendo latiguillos).' },
      { front: '¿Qué ancho de banda y clase ISO corresponden a Cat6A?', back: '500 MHz y Clase EA (permite 10GBASE-T hasta 100 metros).' },
      { front: '¿Cuál es el alcance máximo y uso de la Categoría 8?', back: '30 metros de canal (2000 MHz, 25/40 Gbps), orientada a interconexión dentro de Centros de Proceso de Datos (CPD).' },
      { front: '¿Qué exige el Reglamento CPR (UE) 305/2011 en cableado de edificios públicos?', back: 'Clasificación Euroclases de reacción al fuego (EN 50575), habitualmente B2ca/Cca LSZH (baja opacidad de humos, sin halógenos) en edificios públicos.' },
    ],
    essayOutline: {
      introduction:
        'Destacar que el cableado estructurado es la capa física pasiva de mayor vida útil en un edificio corporativo (15-20 años), exigiendo normalización rigurosa para soportar redes convergentes PoE, 10G y Wi-Fi 6/7.',
      epigraphs: [
        {
          epigraph: '1. Normativa internacional y subsistemas del cableado estructurado',
          suggestedMinutes: 20,
          maxPoints: 8,
          mustInclude: ['ISO/IEC 11801, EN 50173/50174 y ANSI/TIA-568/569/606/607', 'Subsistemas: campus, vertical/edificio y horizontal', 'Límites 90 m Permanent Link / 100 m Channel y esquemas T568A/B'],
        },
        {
          epigraph: '2. Medios en cableado estructurado: Categorías de cobre y Fibras ópticas',
          suggestedMinutes: 25,
          maxPoints: 9,
          mustInclude: ['Cat5e a Cat8 (frecuencias, Clase D..I, uso de Cat6A y límite 30 m Cat8)', 'Apantallamiento ISO (U/UTP, F/UTP, U/FTP, S/FTP)', 'Fibras OM1-OM5 vs OS1-OS2 y conectores LC/SC/MPO'],
        },
        {
          epigraph: '3. Seguridad contra incendios (CPR), certificación y despliegue WLAN',
          suggestedMinutes: 20,
          maxPoints: 7,
          mustInclude: ['Reglamento CPR 305/2011 (EN 50575, Euroclases B2ca/Cca, s/d/a, LSZH)', 'Certificación de campo (NEXT, FEXT, Return Loss, Skew)', 'Consideraciones físicas para APs WLAN (PoE, doble Cat6A, site survey)'],
        },
        {
          epigraph: '4. Normativa de cableado y WLAN en la Junta de Andalucía (RCJA)',
          suggestedMinutes: 15,
          maxPoints: 6,
          mustInclude: ['Estándar RCJA: Cat6A LSZH, troncales OS2/OM4, racks/SAI, TIA-606 y certificación 100%', 'Especificidades en centros educativos (Andared) y sanitarios (SAS)'],
        },
      ],
      andalusiaHook:
        'Resaltar los requisitos normalizados de la RCJA (Cat6A Euroclase Cca/B2ca, troncales redundantes OS2, PoE para puntos de acceso y VoIP) y el protocolo de recepción con certificación 100%.',
      conclusion:
        'Enfatizar la importancia de invertir en Cat6A/OS2 y cumplimiento CPR como garantía de escalabilidad para Wi-Fi 7, IoT edificio inteligente (Single Pair Ethernet) y PoE de alta potencia.',
      oralDeliveryTips: [
        'Diferenciar bien "Categoría" (componente TIA/ISO) de "Clase" (enlace/canal ISO/EN).',
        'No confundir OM4 (multimodo 50 µm) con OS2 (monomodo 9 µm).',
      ],
    },
  },
  {
    id: 'E60',
    code: 60,
    part: 'especifico',
    block: 'B6 · Telecomunicaciones, Redes, Movilidad e IoT',
    officialTitle:
      'El modelo de referencia OSI de ISO (ISO/IEC 7498): arquitectura de capas, funciones, protocolos, interfaces, unidades de datos y correspondencia con la pila TCP/IP.',
    examWeight: 'ALTA',
    estimatedStudyMinutes: 75,
    executiveSummary:
      'El Modelo de Interconexión de Sistemas Abiertos (OSI), estandarizado por ISO/IEC 7498-1 (e ITU-T X.200), define una arquitectura conceptual en 7 niveles independientes que desacopla las funciones de comunicación mediante encapsulación descendente y desencapsulación ascendente. Cada capa N ofrece servicios a la capa N+1 a través de Puntos de Acceso al Servicio (SAP) intercambiando Unidades de Datos de Interfaz (IDU = SDU + ICI), encapsulando la SDU con su propia información de control de protocolo (PCI) para formar una PDU que actúa como SDU de la capa N-1. Aunque OSI fracasó comercialmente frente a la agilidad de TCP/IP (4 capas en RFC 1122: Acceso a Red, Internet, Transporte y Aplicación), sigue siendo el vocabulario universal para diagnosticar redes, diseñar hardware y ubicar protocolos (Física-bits, Enlace-tramas, Red-paquetes, Transporte-segmentos, Sesión-diálogo, Presentación-sintaxis/cifrado, Aplicación-servicios).',
    normativeAndStandards: [
      'ISO/IEC 7498-1 (ITU-T X.200): Modelo de Referencia Básico OSI',
      'ISO/IEC 7498-2 (Arquitectura de seguridad OSI) e ISO/IEC 7498-4 (Marco de gestión OSI)',
      'ISO/IEC 10731: Convenciones para la definición de servicios OSI (primitivas Request, Indication, Response, Confirm)',
      'IETF RFC 1122 / RFC 1123: Arquitectura de 4 capas de Internet (TCP/IP)',
    ],
    sections: [
      {
        title: '1. Principios de estratificación, entidades, SAP, SDU, ICI y PDU',
        content:
          'Una capa (N) está formada por entidades (N) distribuidas en distintos sistemas que se comunican lógicamente con entidades pares (peer entities) mediante un protocolo (N). La comunicación vertical real ocurre únicamente entre capas adyacentes en el mismo nodo a través de una interfaz usando un (N)-SAP (Service Access Point). La capa (N+1) pasa una IDU compuesta por la (N)-SDU (datos útiles a transportar) y la (N)-ICI (Información de Control de Interfaz local). La entidad (N) añade una cabecera (N)-PCI (y opcionalmente cola) generando la (N)-PDU, la cual se entrega hacia abajo convirtiéndose en la (N-1)-SDU. Existen cuatro primitivas de servicio estándar: Request (solicitud), Indication (aviso), Response (respuesta) y Confirm (confirmación).',
        keyPoints: [
          'Fórmula clave de encapsulación: PDU(N) = PCI(N) + SDU(N), y SDU(N-1) = PDU(N).',
          'Servicios orientados a conexión (requieren establecimiento, transferencia y liberación) vs servicios sin conexión (datagrama independiente).',
          'El modelo OSI es una referencia teórica/descriptiva; TCP/IP implementó protocolos reales primero y los agrupó a posteriori.',
        ],
      },
      {
        title: '2. Las 7 capas OSI y correspondencia exacta con TCP/IP',
        content:
          'Cada capa OSI resuelve un problema acotado de comunicación. En la pila TCP/IP (4 capas en RFC 1122, o 5 en el modelo híbrido didáctico de Tanenbaum), las capas Física y de Enlace se agrupan en "Acceso a Red / Enlace", Red pasa a llamarse "Internet", Transporte mantiene su nombre y las capas 5, 6 y 7 de OSI (Sesión, Presentación y Aplicación) se integran directamente en la capa de "Aplicación" de TCP/IP.',
        table: {
          headers: ['Nivel OSI', 'Nombre', 'PDU oficial', 'Funciones clave y protocolos/dispositivos', 'Equivalencia TCP/IP (RFC 1122)'],
          rows: [
            ['7', 'Aplicación', 'APDU (Datos)', 'Interfaz con aplicaciones de usuario; HTTP, DNS, SMTP, SNMP, SSH', 'Aplicación'],
            ['6', 'Presentación', 'PPDU (Datos)', 'Sintaxis, codificación (ASN.1, UTF-8), compresión y cifrado; TLS conceptual/JPEG/MIME', 'Aplicación'],
            ['5', 'Sesión', 'SPDU (Datos)', 'Control del diálogo (símplex/half/full), tokens y puntos de sincronización/checkpoint; RPC, NetBIOS', 'Aplicación'],
            ['4', 'Transporte', 'TPDU (Segmento/Datagrama)', 'Comunicación extremo a extremo (puertos), fiabilidad, control de flujo y congestión; TCP, UDP, SCTP, QUIC', 'Transporte'],
            ['3', 'Red', 'NPDU (Paquete)', 'Direccionamiento lógico jerárquico y encaminamiento entre redes; IPv4/IPv6, ICMP, OSPF, BGP, Routers', 'Internet'],
            ['2', 'Enlace de datos', 'LPDU (Trama)', 'Subcapas LLC (802.2) y MAC; direccionamiento físico (MAC 48b), acceso al medio y CRC; Ethernet, Wi-Fi, Switch L2', 'Acceso a Red'],
            ['1', 'Física', 'PhPDU (Bit / Símbolo)', 'Transmisión de bits sobre medio físico: voltajes, modulación, conectores, sincronismo; RJ45, fibra, Hub/Repetidor', 'Acceso a Red'],
          ],
        },
      },
      {
        title: '3. Encapsulación, direccionamiento, encaminamiento y seguridad OSI',
        content:
          'A lo largo de la pila operan cuatro planos de direccionamiento: nombres simbólicos/URL (capa 7), puertos de proceso de 16 bits (capa 4), direcciones IP lógicas jerárquicas con encaminamiento hop-by-hop mediante tablas de rutas (capa 3) y direcciones físicas planas MAC de 48 bits en LAN (capa 2, resueltas mediante ARP en IPv4 o NDP en IPv6). Asimismo, la parte 2 de la norma (ISO/IEC 7498-2) define 5 servicios de seguridad OSI (autenticación, control de acceso, confidencialidad, integridad y no repudio) ubicables en distintas capas (ej. IPsec en capa 3, TLS entre capa 4 y 7, MACsec 802.1AE en capa 2).',
      },
    ],
    andalusiaSpecifics:
      'En el diseño de arquitecturas de red de la Junta de Andalucía (RCJA) y en la resolución de incidencias en el CCOS/CAUs técnicos, el modelo OSI sirve de metodología de diagnóstico estructurado (enfoque bottom-up desde nivel físico/óptico hasta aplicación HTTP/SOAP, o divide-y-vencerás desde capa 3 ping/traceroute), así como para situar controles ENS por capas: 802.1X/MACsec (capa 2), cortafuegos e IPsec (capa 3-4), WAF y TLS 1.3 (capas 6-7).',
    examTrapsAndHighYield: [
      'En el modelo TCP/IP original (RFC 1122) son 4 capas: Acceso a Red (Link), Internet, Transporte y Aplicación (NO existe capa Sesión ni Presentación separada).',
      'Orden de las primitivas de servicio OSI en una comunicación confirmada: Request (emisor) -> Indication (receptor) -> Response (receptor) -> Confirm (emisor).',
      'La capa de Enlace (Capa 2) se subdivide según IEEE 802 en dos subcapas: LLC (Logical Link Control, 802.2, superior) y MAC (Media Access Control, inferior).',
      'ICMP e IGMP pertenecen a la capa de Red / Internet (capa 3), aunque van encapsulados dentro de datagramas IP.',
      'ARP suele considerarse un protocolo puente entre Capa 2 y Capa 3 (resuelve IP de capa 3 a MAC de capa 2, encapsulándose directamente en tramas Ethernet sin cabecera IP).',
    ],
    flashcards: [
      { front: '¿Qué relación matemática/lógica une SDU, PCI y PDU en OSI?', back: 'PDU(N) = PCI(N) + SDU(N); al bajar a la capa inferior, PDU(N) pasa a ser la SDU(N-1).' },
      { front: '¿Cuáles son las 4 primitivas de servicio en ISO 10731?', back: 'Request (petición), Indication (indicación al destino), Response (respuesta del destino) y Confirm (confirmación al origen).' },
      { front: '¿Qué funciones corresponden a la capa 5 (Sesión) y capa 6 (Presentación)?', back: 'Sesión: control de diálogo, tokens y checkpoints de recuperación; Presentación: codificación/sintaxis (ASN.1), compresión y cifrado.' },
      { front: '¿Cómo se corresponden las 7 capas OSI con las 4 de TCP/IP (RFC 1122)?', back: 'OSI 1-2 -> Acceso a Red; OSI 3 -> Internet; OSI 4 -> Transporte; OSI 5-6-7 -> Aplicación.' },
    ],
    essayOutline: {
      introduction:
        'Presentar la norma ISO/IEC 7498 (ITU-T X.200) como marco conceptual universal para diseñar redes abiertas interoperables y su relevancia práctica frente a TCP/IP.',
      epigraphs: [
        {
          epigraph: '1. Arquitectura OSI: conceptos formales, interfaces y unidades de datos',
          suggestedMinutes: 20,
          maxPoints: 8,
          mustInclude: ['Entidades pares y protocolos horizontales vs interfaces verticales', 'SAP, IDU, SDU, ICI, PCI y PDU', 'Primitivas Request, Indication, Response, Confirm y servicios orientados/no a conexión'],
        },
        {
          epigraph: '2. Análisis detallado de las 7 capas del modelo OSI',
          suggestedMinutes: 30,
          maxPoints: 10,
          mustInclude: ['Física (bits/modulación) y Enlace (LLC/MAC, tramas, CRC)', 'Red (paquetes, IP, routing) y Transporte (segmentos, extremo a extremo, flujo/congestión)', 'Sesión (checkpoints/diálogo), Presentación (ASN.1/sintaxis/cifrado) y Aplicación'],
        },
        {
          epigraph: '3. Encapsulación, direccionamiento multinivel y seguridad (ISO 7498-2)',
          suggestedMinutes: 15,
          maxPoints: 6,
          mustInclude: ['Proceso completo de encapsulación/desencapsulación', 'Direcciones MAC (L2), IP (L3), Puertos (L4) y Nombres (L7)', 'Servicios de seguridad ISO 7498-2'],
        },
        {
          epigraph: '4. Correspondencia OSI vs pila TCP/IP (RFC 1122) y uso práctico',
          suggestedMinutes: 15,
          maxPoints: 6,
          mustInclude: ['Mapeo 7 capas OSI vs 4 capas TCP/IP (y modelo híbrido 5 capas)', 'Uso en diagnóstico de red y defensa en profundidad ENS/RCJA'],
        },
      ],
      andalusiaHook:
        'Mencionar el uso del modelo OSI para estructurar la defensa en profundidad ENS y las matrices de diagnóstico técnico en los servicios de red de la RCJA.',
      conclusion:
        'Valorar que aunque TCP/IP y los protocolos modernos (como QUIC o túneles VXLAN/MPLS) difuminan fronteras estrictas entre capas, el modelo OSI sigue siendo insustituible para ingeniería y docencia.',
      oralDeliveryTips: [
        'Dejar clara la relación PDU(N) = PCI(N) + SDU(N) y no confundir IDU (interfaz local) con PDU (intercambio entre pares).',
        'Recordar mencionar que ICMP opera en capa 3 aunque encapsule sobre IP.',
      ],
    },
  },
  {
    id: 'E61',
    code: 61,
    part: 'especifico',
    block: 'B6 · Telecomunicaciones, Redes, Movilidad e IoT',
    officialTitle:
      'Tecnologías de acceso: redes de fibra óptica (FTTx, PON, GPON, XG-PON, XGS-PON), tecnologías de acceso móviles e inalámbricas y tecnologías de acceso vía satélite.',
    examWeight: 'ALTA',
    estimatedStudyMinutes: 80,
    executiveSummary:
      'Las tecnologías de acceso ("última milla") conectan las sedes y hogares con la red de agregación del operador. El estándar dominante en banda ancha fija es FTTx (FTTH hasta el hogar/sede, FTTB hasta el edificio, FTTC hasta la acera) sobre redes ópticas pasivas punto-multipunto (PON: OLT en central -> divisor óptico pasivo splitter 1:32/1:64/1:128 -> ONT/ONU en cliente, sin electrónica activa en planta externa). Su evolución pasa por GPON (ITU-T G.984: 2,488 Gbps bajada / 1,244 Gbps subida), XG-PON (G.987: 10G/2,5G asimétrico), XGS-PON (G.9807.1: 10 Gbps simétricos en 1577/1270 nm) y NG-PON2 (G.989: TWDM-PON hasta 40 Gbps) o 50G-PON (G.9804). En acceso inalámbrico fijo (FWA) destacan los despliegues 4G/5G NR (bandas 3,5 GHz y 26 GHz mmWave) y radioenlaces punto a punto en microondas/banda E (60-80 GHz) para zonas rurales o respaldo. Finalmente, el acceso satelital distingue órbitas GEO (35.786 km, latencia ~600 ms RTT, Ka/Ku), MEO (2.000-20.000 km, ej. O3b) y LEO (300-1.200 km, baja latencia ~25-45 ms, constelaciones como Starlink, OneWeb y la futura europea IRIS²).',
    normativeAndStandards: [
      'ITU-T G.984 (GPON), ITU-T G.987 (XG-PON), ITU-T G.9807.1 (XGS-PON) e ITU-T G.989 (NG-PON2)',
      'ITU-T G.9804 (50G-PON / HSP) e IEEE 802.3ah / 802.3av (EPON / 10G-EPON)',
      '3GPP Release 15-18 (5G FWA - Fixed Wireless Access y NTN - Non-Terrestrial Networks)',
      'Reglamento (UE) 2023/588: Programa de Conectividad Segura de la Unión (constelación IRIS²)',
      'RD 346/2011 (Reglamento regulador de las Infraestructuras Comunes de Telecomunicaciones - ICT-2 en edificios)',
    ],
    sections: [
      {
        title: '1. Redes FTTx y arquitectura PON: GPON, XG-PON, XGS-PON y NG-PON2',
        content:
          'Una red PON comparte una única fibra troncal desde la OLT (Optical Line Terminal) mediante divisores ópticos pasivos (splitters, ratios típicos 1:32 o 1:64, hasta ~20 km de alcance) hacia múltiples ONT/ONU (Optical Network Terminal/Unit). En sentido descendente (downstream) transmite por difusión (broadcast) cifrada con AES-128; en sentido ascendente (upstream) emplea TDMA con asignación dinámica de ancho de banda (DBA) y ranging para compensar las distintas distancias de cada ONT sin colisiones. Gracias al uso de distintas longitudes de onda WDM, GPON y XGS-PON pueden coexistir simultáneamente sobre la misma fibra física mediante elementos WDM1r.',
        table: {
          headers: ['Estándar PON', 'Norma ITU-T', 'Velocidad Bajada / Subida', 'Longitudes de onda (Down / Up)', 'Estado / Despliegue'],
          rows: [
            ['BPON', 'G.983', '622 Mbps / 155 Mbps', '1490 / 1310 nm (ATM)', 'Obsoleto (primera generación)'],
            ['GPON', 'G.984', '2,488 Gbps / 1,244 Gbps', '1490 nm / 1310 nm (GEM)', 'Despliegue masivo actual (FTTH residencial y pymes)'],
            ['XG-PON (10G-PON)', 'G.987', '9,953 Gbps / 2,488 Gbps', '1577 nm / 1270 nm', 'Asimétrico; superado en interés por XGS-PON'],
            ['XGS-PON', 'G.9807.1', '9,953 Gbps / 9,953 Gbps (10G simétrico)', '1577 nm / 1270 nm', 'Estándar actual de migración 10G simétrico y sedes'],
            ['NG-PON2', 'G.989', '40 Gbps (4×10G TWDM-PON)', '1596-1603 / 1524-1544 nm', 'Multilambda sintonizable (alto coste ONT); alternativa 50G-PON (G.9804)'],
          ],
        },
      },
      {
        title: '2. Tecnologías de acceso inalámbricas y móviles (FWA 5G, Radioenlaces, WiMAX)',
        content:
          'Cuando el tendido de fibra es inviable por orografía o plazo, se utilizan accesos radioeléctricos fijos (FWA). El antiguo WiMAX (IEEE 802.16) y LMDS han sido desplazados por 4G/5G FWA (CPE exterior conectado a estaciones base en 3,5 GHz o 26 GHz con beamforming masivo MIMO) que ofrece cientos de Mbps sin zanjas. Para conectar sedes aisladas o líneas de respaldo corporativo se emplean radioenlaces punto a punto con visión directa (LoS, respetando la primera zona de Fresnel) en bandas licenciadas (6–38 GHz, banda E 71–86 GHz para varios Gbps) o libres (5 GHz / 60 GHz).',
      },
      {
        title: '3. Acceso vía satélite: órbitas GEO, MEO, LEO y redes no terrestres (NTN)',
        content:
          'El acceso satelital ofrece cobertura universal. Los satélites GEO (35.786 km sobre el ecuador) cubren casi un hemisferio con solo 3 satélites (HTS en banda Ka), pero sufren una latencia física mínima de propagación ~500-600 ms RTT incompatible con voz interactiva o aplicaciones sensibles. Los MEO (8.000-20.000 km, ej. O3b mPOWER) reducen el RTT a ~120-150 ms. Las megaconstelaciones LEO (500-1.200 km, ej. Starlink, OneWeb y la futura constelación soberana europea IRIS²) reducen la latencia a ~25-45 ms con enlaces inter-satelitales ópticos y antenas phased-array, integrándose en el estándar 3GPP 5G NTN (Release 17/18) para conectividad directa.',
      },
    ],
    andalusiaSpecifics:
      'En Andalucía, el despliegue masivo de FTTH (GPON/XGS-PON) cubre la inmensa mayoría de núcleos urbanos y centros educativos/sanitarios de la RCJA; sin embargo, en entornos rurales dispersos, parques naturales, centros forestales (INFOCA) o sedes aisladas se complementa con radioenlaces punto a punto, acceso móvil 4G/5G FWA como respaldo de alta disponibilidad (dual-SIM / SD-WAN) y enlaces satelitales (incluyendo ayudas estatales ÚNICO Demanda Rural vía Hispasat/LEO para garantizar 100-200 Mbps a precio asequible en zonas sin cobertura fija).',
    examTrapsAndHighYield: [
      'En GPON (ITU-T G.984) la velocidad agregada por puerto PON es ~2,5 Gbps bajada / ~1,25 Gbps subida (2,488 / 1,244 Gbps), compartida entre todas las ONTs del splitter.',
      'La "S" en XGS-PON (ITU-T G.9807.1) significa SIMÉTRICO (10 Gbps bajada y 10 Gbps subida), frente a XG-PON (G.987) que es asimétrico (10G/2,5G).',
      'XGS-PON usa 1577 nm (down) y 1270 nm (up), evitando solaparse con GPON (1490 / 1310 nm), lo que permite coexistencia simultánea en la misma fibra.',
      'La órbita geoestacionaria (GEO) se sitúa exactamente a 35.786 km de altitud y genera un retardo de ida y vuelta (RTT) superior a ~500 ms.',
      'El estándar ICT-2 español (RD 346/2011) ya obliga a dotar de fibra óptica monomodo (mínimo 2 fibras por vivienda/local) en edificios de nueva construcción.',
    ],
    flashcards: [
      { front: '¿Qué elementos activos y pasivos componen una red PON?', back: 'OLT (activo, en central) + ODN con splitters ópticos (pasivos, sin alimentación eléctrica) + ONT/ONU (activo, en sede/usuario).' },
      { front: '¿Qué diferencia a XG-PON (G.987) de XGS-PON (G.9807.1)?', back: 'XG-PON es asimétrico (10 Gbps bajada / 2,5 Gbps subida); XGS-PON es simétrico (10 Gbps en ambos sentidos).' },
      { front: '¿Qué velocidades y longitudes de onda usa GPON (ITU-T G.984)?', back: '2,488 Gbps down (1490 nm) y 1,244 Gbps up (1310 nm); la banda de 1550 nm se reservaba para vídeo RF overlay.' },
      { front: 'Compara órbitas satelitales GEO vs LEO en altitud y latencia RTT', back: 'GEO: 35.786 km, RTT ~550-650 ms (3 satélites cubren el globo); LEO: 500-1.200 km, RTT ~25-45 ms (requiere decenas/miles de satélites).' },
    ],
    essayOutline: {
      introduction:
        'Situar las tecnologías de acceso como el tramo crítico entre la red de agregación y el usuario final/sede corporativa, destacando la hegemonía de la fibra y la complementariedad inalámbrica/satelital.',
      epigraphs: [
        {
          epigraph: '1. Redes de fibra óptica FTTx y arquitectura PON (GPON, XG-PON, XGS-PON)',
          suggestedMinutes: 25,
          maxPoints: 10,
          mustInclude: ['Tipologías FTTH/FTTB/FTTC e ICT-2 (RD 346/2011)', 'Arquitectura PON (OLT, splitter pasivo, ONT/ONU, TDMA/DBA/cifrado AES)', 'Evolución ITU-T: BPON, GPON (G.984), XG-PON (G.987), XGS-PON (G.9807.1, 1577/1270 nm), NG-PON2 y 50G-PON'],
        },
        {
          epigraph: '2. Tecnologías de acceso inalámbricas fijas y móviles (FWA 5G y radioenlaces)',
          suggestedMinutes: 20,
          maxPoints: 7,
          mustInclude: ['5G FWA (bandas 3,5/26 GHz, beamforming) frente a WiMAX', 'Radioenlaces punto a punto (LoS, zona de Fresnel, banda E)'],
        },
        {
          epigraph: '3. Acceso vía satélite (GEO, MEO, LEO e IRIS²)',
          suggestedMinutes: 20,
          maxPoints: 7,
          mustInclude: ['Comparativa GEO (35.786 km) vs MEO vs LEO (25-45 ms)', 'Constelaciones HTS/LEO (Starlink, OneWeb, programa europeo IRIS²) y 5G NTN'],
        },
        {
          epigraph: '4. Aplicación en Andalucía: cobertura rural y respaldo en RCJA/INFOCA',
          suggestedMinutes: 15,
          maxPoints: 6,
          mustInclude: ['Conectividad FTTH/XGS-PON de sedes RCJA y respaldo móvil 4G/5G FWA', 'Soluciones satélite/radioenlaces en centros rurales dispersos y emergencias INFOCA'],
        },
      ],
      andalusiaHook:
        'Vincular la combinación de acceso principal FTTH/fibra dedicada con enlaces de respaldo 4G/5G FWA o satélite en sedes rurales, centros forestales INFOCA y dispositivos de emergencia.',
      conclusion:
        'Subrayar la convergencia hacia XGS-PON/50G-PON en fijo y la integración híbrida con 5G FWA y constelaciones LEO/IRIS² para alcanzar el objetivo europeo 2030 de Gigabit universal.',
      oralDeliveryTips: [
        'Dibujar mentalmente el árbol PON con las longitudes de onda exactas (1490/1310 GPON vs 1577/1270 XGS-PON) demuestra dominio de nivel A1.',
        'Recordar que el splitter PON es 100% pasivo (no requiere electricidad en la calle).',
      ],
    },
  },
  {
    id: 'E62',
    code: 62,
    part: 'especifico',
    block: 'B6 · Telecomunicaciones, Redes, Movilidad e IoT',
    officialTitle:
      'Redes inalámbricas IEEE 802.11: estándares, espectro, modulación, técnicas de acceso al medio, seguridad, arquitecturas y gestión. Bluetooth. Redes inalámbricas en la Junta de Andalucía.',
    examWeight: 'MUY ALTA',
    estimatedStudyMinutes: 95,
    executiveSummary:
      'La familia IEEE 802.11 (Wi-Fi) opera en bandas libres ISM/UNII (2,4 GHz, 5 GHz y 6 GHz) empleando acceso al medio CSMA/CA con prevención de colisiones (DIFS, backoff aleatorio, RTS/CTS opcional contra el problema del nodo oculto y vector NAV) en las generaciones clásicas hasta Wi-Fi 5 (802.11ac, 5 GHz, OFDM, DL MU-MIMO), dando un salto disruptivo en Wi-Fi 6/6E (802.11ax: OFDMA multiusuario UL/DL, BSS Coloring, TWT, 1024-QAM y apertura a 6 GHz en 6E) y Wi-Fi 7 (802.11be EHT: canales de 320 MHz, 4096-QAM, Multi-Link Operation MLO y Multi-RU hasta ~46 Gbps teóricos). En seguridad se ha superado WEP (RC4 roto) y WPA/TKIP, pasando por WPA2 (AES-CCMP) hasta WPA3 (SAE Dragonfly resistente a ataques de diccionario offline, Forward Secrecy, OWE cifrado oportunista en redes abiertas y PMF obligatorio 802.11w), junto a 802.1X/EAP/RADIUS en entornos empresariales. El tema incluye Bluetooth Classic (BR/EDR) frente a BLE (Bluetooth Low Energy 4.x/5.x) y las redes Wi-Fi corporativas de la Junta de Andalucía (RCJA, eduroam/Andared).',
    normativeAndStandards: [
      'IEEE 802.11 (a/b/g/n/ac/ax/be) + enmiendas 802.11i (WPA2), 802.11w (PMF), 802.11r/k/v (Fast Roaming), 802.11mc (Wi-Fi RTT)',
      'Wi-Fi Alliance: WPA2, WPA3-Personal (SAE), WPA3-Enterprise (192-bit opcional) y Enhanced Open (OWE, RFC 8110)',
      'IEEE 802.1X (Control de acceso basado en puertos) + EAP-TLS / PEAP / EAP-TTLS + RADIUS (RFC 2865)',
      'Bluetooth SIG: Bluetooth Classic (BR/EDR) y Bluetooth Low Energy (BLE 5.0–5.4, GATT)',
      'CNAF (UN-85 y 6 GHz 5945-6425 MHz) y normativa técnica WLAN de la Junta de Andalucía (RCJA / Andared / eduroam)',
    ],
    sections: [
      {
        title: '1. Evolución IEEE 802.11: bandas, modulaciones y Wi-Fi 5 / 6 / 6E / 7',
        content:
          'En 2,4 GHz existen 13 canales en Europa de 20 MHz separados solo 5 MHz entre centros: únicamente 3 canales no se solapan (1, 6 y 11). En 5 GHz hay hasta 19 canales no solapados de 20 MHz en Europa (requiriendo DFS/TPC en muchos de ellos). En 6 GHz (Wi-Fi 6E y 7 en Europa, 5945–6425 MHz) se añaden 24 canales limpios de 20 MHz (12 de 40, 6 de 80, 3 de 160 o 1 de 320 MHz en Wi-Fi 7). La modulación evolucionó de FHSS/DSSS (802.11/b) a OFDM (a/g/n/ac) y OFDMA (ax/be), que subdivide el canal en Resource Units (RUs) asignables simultáneamente a múltiples clientes reduciendo latencia y mejorando densidad.',
        table: {
          headers: ['Estándar / Nombre', 'Bandas', 'Ancho canal máx.', 'Modulación / MIMO clave', 'Tasa física máx. / Novedad'],
          rows: [
            ['802.11n (Wi-Fi 4)', '2,4 y 5 GHz', '40 MHz', 'OFDM, 64-QAM, MIMO 4×4', '600 Mbps; agregación tramas A-MPDU/A-MSDU'],
            ['802.11ac (Wi-Fi 5)', 'Solo 5 GHz', '80 / 160 MHz', 'OFDM, 256-QAM, DL MU-MIMO', 'Hasta 6,9 Gbps; beamforming estandarizado'],
            ['802.11ax (Wi-Fi 6 / 6E)', '2,4 / 5 (+ 6 GHz en 6E)', '160 MHz', 'OFDMA (UL/DL), 1024-QAM, UL/DL MU-MIMO 8×8', '9,6 Gbps; BSS Coloring, Target Wake Time (TWT)'],
            ['802.11be (Wi-Fi 7)', '2,4 / 5 / 6 GHz', '320 MHz', 'OFDMA Multi-RU, 4096-QAM (4K-QAM), MIMO 16×16', '~46 Gbps; MLO (Multi-Link Operation simultáneo), Preamble Puncturing'],
          ],
        },
      },
      {
        title: '2. Acceso al medio (CSMA/CA), roaming, arquitecturas y gestión',
        content:
          'Al ser el aire un medio half-duplex compartido donde no es viable detectar colisiones mientras se transmite, 802.11 usa CSMA/CA (DCF): escucha del medio (CCA físico + NAV virtual); si está libre durante un intervalo DIFS (mayor que SIFS reservado para ACKs/CTS), espera un backoff aleatorio y transmite. Para mitigar el problema del nodo oculto (dos estaciones que oyen al AP pero no entre sí), se intercambian tramas cortas RTS/CTS antes de los datos. En arquitecturas corporativas se ha pasado de APs autónomos (fat AP) a arquitecturas centralizadas basadas en controlador (WLC local con túneles CAPWAP hacia lightweight APs) o arquitecturas Cloud-managed (SaaS), incorporando roaming rápido mediante 802.11r (Fast BSS Transition), 802.11k (listas de vecinos) y 802.11v (BSS Transition Management).',
      },
      {
        title: '3. Seguridad inalámbrica (WEP -> WPA2 -> WPA3/OWE/802.1X) y Bluetooth',
        content:
          'WEP (RC4 con IV de 24 bits) y WPA-TKIP son totalmente inseguros y prohibidos. WPA2 introdujo CCMP/AES-128 (802.11i) con vulnerabilidades históricas como KRACK o captura del handshake de 4 vías para fuerza bruta offline en modo PSK. WPA3 corrige esto mediante SAE (Simultaneous Authentication of Equals / Dragonfly) que aporta Forward Secrecy y bloquea ataques offline de diccionario, exige PMF (802.11w, protección de tramas de gestión contra deauth attacks) e introduce OWE (Opportunistic Wireless Encryption) para cifrar redes abiertas sin contraseña. En entornos corporativos se usa WPA2/WPA3-Enterprise con IEEE 802.1X (autenticador AP -> servidor RADIUS) y EAP-TLS (certificados X.509 mutuos, máxima seguridad) o PEAP/EAP-TTLS. En WPAN 2,4 GHz, Bluetooth Classic (BR/EDR, hasta 3 Mbps, audio A2DP) convive con BLE (Bluetooth Low Energy, perfil GATT, bajo consumo, Mesh y Direction Finding AoA/AoD en BT 5.x).',
      },
    ],
    andalusiaSpecifics:
      'En la Junta de Andalucía, los despliegues inalámbricos corporativos bajo la RCJA separan estrictamente los SSID corporativos (acceso mediante 802.1X / EAP-TLS o credenciales corporativas RADIUS hacia VLANs segregadas) del SSID de invitados (portal cautivo aislado hacia Internet). En el ámbito educativo (Andared / Centros TIC) y universitario/investigador destaca la presencia de la federación internacional `eduroam` (802.1X/RADIUS federado jerárquicamente) y despliegues gestionados centralmente mediante controladores/plataformas cloud con soporte Wi-Fi 6/6E y políticas de seguridad ENS.',
    examTrapsAndHighYield: [
      'En la banda de 2,4 GHz (canales 1-13 en Europa), los únicos 3 canales no solapados de 20 MHz son 1, 6 y 11 (separación mínima de 25 MHz = 5 canales).',
      '802.11ac (Wi-Fi 5) funciona EXCLUSIVAMENTE en la banda de 5 GHz (no soporta 2,4 GHz); 802.11ax (Wi-Fi 6) recuperó 2,4 GHz y en 6E añadió 6 GHz.',
      'WPA3-Personal sustituye el handshake PSK por SAE (Simultaneous Authentication of Equals) y hace obligatorio PMF (802.11w); OWE cifra redes abiertas públicas.',
      'CSMA/CA usa SIFS (el intervalo más corto, máxima prioridad) para ACK y CTS; DIFS es mayor y se usa para tramas de datos normales.',
      'Wi-Fi 7 (802.11be) introduce MLO (Multi-Link Operation: agregar o conmutar simultáneamente bandas 5+6 GHz o 2,4+5 GHz) y 4096-QAM.',
    ],
    flashcards: [
      { front: '¿Qué tres canales de 2,4 GHz no se solapan entre sí en 20 MHz?', back: 'Los canales 1, 6 y 11 (cada canal ocupa ~22 MHz y sus centros están separados solo 5 MHz).' },
      { front: '¿Qué aporta OFDMA y BSS Coloring en Wi-Fi 6 (802.11ax)?', back: 'OFDMA divide el canal en subportadoras/RUs para servir a múltiples usuarios en paralelo (UL/DL); BSS Coloring identifica redes vecinas para reutilizar el canal sin esperar innecesariamente.' },
      { front: '¿Qué mejoras de seguridad clave incorpora WPA3 frente a WPA2?', back: 'Autenticación SAE (Dragonfly) contra ataques de diccionario offline, Forward Secrecy, PMF (802.11w) obligatorio y modo OWE para redes abiertas.' },
      { front: '¿Qué enmiendas IEEE facilitan el roaming rápido sin cortes en VoIP/Wi-Fi?', back: '802.11k (medición/vecinos), 802.11v (gestión de transición) y 802.11r (Fast BSS Transition).' },
    ],
    essayOutline: {
      introduction:
        'Presentar la ubicuidad de las redes inalámbricas IEEE 802.11 en las sedes administrativas modernas y el salto generacional de Wi-Fi 5 a Wi-Fi 6/6E y Wi-Fi 7 para entornos de alta densidad.',
      epigraphs: [
        {
          epigraph: '1. Estándares IEEE 802.11, espectro y modulaciones (de a/b/g/n/ac a ax/be)',
          suggestedMinutes: 25,
          maxPoints: 9,
          mustInclude: ['Bandas 2,4 GHz (canales 1,6,11), 5 GHz (DFS/TPC) y 6 GHz (Europa 5945-6425)', 'OFDM vs OFDMA (RUs), QAM (hasta 4096-QAM) y MU-MIMO', 'Novedades Wi-Fi 6/6E (TWT, BSS Coloring) y Wi-Fi 7 (320 MHz, MLO)'],
        },
        {
          epigraph: '2. Acceso al medio (CSMA/CA), arquitecturas y gestión corporativa',
          suggestedMinutes: 20,
          maxPoints: 7,
          mustInclude: ['CSMA/CA, SIFS/DIFS, backoff, RTS/CTS y NAV (nodo oculto)', 'APs autónomos vs Controlador WLC (CAPWAP) vs Cloud', 'Roaming 802.11k/v/r y site survey'],
        },
        {
          epigraph: '3. Seguridad Wi-Fi (WPA2, WPA3, OWE, 802.1X) y Bluetooth (Classic vs BLE)',
          suggestedMinutes: 20,
          maxPoints: 8,
          mustInclude: ['Evolución WEP/TKIP -> WPA2 (AES-CCMP) -> WPA3 (SAE, PMF 802.11w, OWE)', '802.1X + EAP-TLS/PEAP + RADIUS', 'Bluetooth BR/EDR vs BLE (GATT, bajo consumo, IoT)'],
        },
        {
          epigraph: '4. Redes inalámbricas en la Junta de Andalucía',
          suggestedMinutes: 15,
          maxPoints: 6,
          mustInclude: ['Segregación de SSIDs corporativo (802.1X) vs invitados en RCJA', 'Despliegues en centros educativos (Andared / eduroam) y hospitales SAS'],
        },
      ],
      andalusiaHook:
        'Detallar la segregación lógica de SSIDs en sedes de la RCJA (autenticación 802.1X/EAP-TLS para puestos corporativos y aislamiento total de red de invitados), así como `eduroam` y Andared.',
      conclusion:
        'Destacar que Wi-Fi 6E/7 junto a WPA3-Enterprise y 802.1X permiten equiparar la red inalámbrica corporativa en capacidad, latencia y seguridad a la red cableada.',
      oralDeliveryTips: [
        'Dejar claro que Wi-Fi 5 (802.11ac) solo operó en 5 GHz y que el salto a OFDMA ocurrió en Wi-Fi 6 (802.11ax).',
        'Explicar el papel del protocolo SAE en WPA3 frente a la vulnerabilidad offline del handshake PSK de WPA2.',
      ],
    },
  },
  {
    id: 'E63',
    code: 63,
    part: 'especifico',
    block: 'B6 · Telecomunicaciones, Redes, Movilidad e IoT',
    officialTitle:
      'Redes IP: direccionamiento, enrutamiento, calidad de servicio. El protocolo IPv6. Transición de IPv4 a IPv6.',
    examWeight: 'MUY ALTA',
    estimatedStudyMinutes: 95,
    executiveSummary:
      'Las redes IP articulan la capa de red (capa 3 OSI) mediante direcciones lógicas jerárquicas y protocolos de encaminamiento dinámico. En IPv4 (32 bits, cabecera variable 20-60 B, agotado en IANA/RIPE) se emplean CIDR (Classless Inter-Domain Routing), VLSM y NAT/PAT (RFC 1918 privado 10/8, 172.16/12, 192.168/16 y CGNAT 100.64/10). El enrutamiento distingue IGP dentro de un Sistema Autónomo —RIPv2 (vector distancia, Bellman-Ford, máx. 15 saltos), OSPF (estado de enlace, Dijkstra SPF, áreas, área 0 backbone) e IS-IS (estado de enlace sobre L2, muy usado en operadoras)— frente al EGP inter-AS BGP-4 (vector de rutas / path-vector sobre TCP 179, RPKI para seguridad). La Calidad de Servicio (QoS) contrapone IntServ (RSVP por flujo, baja escalabilidad) a DiffServ (marcado DSCP 6 bits en cabecera IP y PHB EF/AF/CS en cada salto, colas WFQ/CBWFQ/LLQ, Traffic Shaping con buffer frente a Policing con descarte). IPv6 (128 bits, RFC 8200) simplifica la cabecera a 40 bytes fijos sin checksum ni fragmentación en routers, elimina broadcast (reemplazado por multicast/anycast), sustituye ARP por NDP (ICMPv6), habilita autoconfiguración SLAAC y convive mediante Dual Stack, túneles o NAT64/DNS64.',
    normativeAndStandards: [
      'RFC 791 (IPv4), RFC 1918 (Privadas), RFC 4632 (CIDR) y RFC 6598 (CGNAT 100.64.0.0/10)',
      'RFC 8200 (IPv6 Specification), RFC 4291 (Addressing Architecture), RFC 4861 (NDP), RFC 4862 (SLAAC), RFC 8415 (DHCPv6)',
      'RFC 2328 / 5340 (OSPFv2 / OSPFv3), RFC 2453 (RIPv2), ISO 10589 (IS-IS) y RFC 4271 (BGP-4)',
      'RFC 2474 / 2475 / 4594 (DiffServ / DSCP) y RFC 2205 (IntServ / RSVP)',
      'RFC 6146 / 6147 (NAT64 / DNS64) y RFC 6333 (DS-Lite)',
    ],
    sections: [
      {
        title: '1. Direccionamiento IPv4/VLSM/CIDR y protocolos de enrutamiento dinámico',
        content:
          'CIDR y VLSM superaron las antiguas clases A/B/C permitiendo agregación de rutas (supernetting) y máscaras de longitud variable adaptadas al tamaño real de cada subred. Los routers seleccionan la mejor ruta por Longest Prefix Match (máscara más específica) y, ante igual prefijo entre distintos protocolos, por Distancia Administrativa (ej. Cisco: conectada 0, estática 1, eBGP 20, OSPF 110, IS-IS 115, RIP 120, iBGP 200). Entre sistemas autónomos (AS) opera únicamente BGP-4 (políticas mediante atributos AS-PATH, LOCAL_PREF, MED; portador también de VPNs MP-BGP).',
        keyPoints: [
          'RIPv2: vector distancia, métrica saltos (máx. 15; 16 = inalcanzable), multicast 224.0.0.9 (UDP 520), convergencia lenta.',
          'OSPFv2/v3: estado de enlace (algoritmo Dijkstra), métrica coste (inverso al ancho de banda), multicast 224.0.0.5 y 224.0.0.6, topología en áreas convergentes en Área 0.',
          'BGP-4: path-vector sobre TCP/179; eBGP (entre AS distintos) vs iBGP (mismo AS); RPKI/ROA previene secuestro de prefijos.',
        ],
      },
      {
        title: '2. Calidad de Servicio (QoS): IntServ vs DiffServ, colas y control de tráfico',
        content:
          'DiffServ (RFC 2475) escala en grandes redes marcando cada paquete en los 6 bits DSCP (dentro del byte Traffic Class de IPv6 / ToS de IPv4) y aplicando Per-Hop Behaviors (PHB): EF (Expedited Forwarding, DSCP 46, para VoIP con baja latencia/jitter en cola prioritaria LLQ), AFxy (Assured Forwarding, clases 1-4 con prioridades de descarte) y CS (Class Selector, compatibilidad IP Precedence). Para regular el caudal se diferencia Traffic Policing (descarta o remarca exceso al instante, genera dientes de sierra TCP) de Traffic Shaping (encola el exceso en buffer suavizando ráfagas a costa de latencia adicional).',
      },
      {
        title: '3. IPv6 (RFC 8200) y mecanismos de transición desde IPv4',
        content:
          'IPv6 amplía el espacio a 128 bits (3,4×10^38 direcciones, notación hexadecimal de 8 grupos de 16 bits, compresión única `::`) y optimiza el reenvío en routers con cabecera fija de 40 bytes (sin checksum L3 ni opciones variables, usando cabeceras de extensión encadenadas con Next Header). El Path MTU Discovery es obligatorio porque los routers intermedios NO fragmentan (solo el origen; MTU mínimo IPv6 = 1280 bytes). Para migrar desde IPv4 existen tres estrategias: Dual Stack (pila doble simultánea, recomendada), Túneles (6in4, 6rd, Teredo, GRE) y Traducción (NAT64/DNS64 para clientes solo-IPv6 hacia servidores IPv4, o DS-Lite/464XLAT en operadoras).',
        table: {
          headers: ['Aspecto', 'IPv4 (RFC 791)', 'IPv6 (RFC 8200)', 'Impacto operativo'],
          rows: [
            ['Longitud dirección', '32 bits (4 bytes)', '128 bits (16 bytes)', 'Fin del agotamiento; subred estándar LAN /64'],
            ['Cabecera base', '20–60 bytes (longitud variable, con checksum)', '40 bytes fijos (sin checksum ni IHL)', 'Reenvío hardware más rápido en routers'],
            ['Fragmentación', 'En origen y routers intermedios', 'Solo en el nodo origen (MTU mín. 1280 B)', 'Exige ICMPv6 Packet Too Big (PMTUD)'],
            ['Tipos de dirección', 'Unicast, Multicast, Broadcast', 'Unicast (GUA 2000::/3, LLA fe80::/10, ULA fc00::/7), Multicast (ff00::/8), Anycast', 'Sin broadcast; Link-Local obligatoria en cada interfaz'],
            ['Resolución L2 / Config', 'ARP + DHCPv4', 'NDP (ICMPv6 tipos 133-136) + SLAAC / DHCPv6', 'Autoconfiguración plug-and-play sin servidor DHCP'],
          ],
        },
      },
    ],
    andalusiaSpecifics:
      'La Red Corporativa de la Junta de Andalucía (RCJA) emplea internamente direccionamiento IPv4 privado corporativo segmentado por sedes y organismos con enrutamiento BGP/OSPF sobre el núcleo MPLS y QoS DiffServ (marcando tráfico de voz VoIP EF 46 y aplicaciones clínicas críticas de Diraya/SAS). En los portales públicos externos (DMZ corporativa y sedes electrónicas) y enlaces hacia Red SARA/Internet se impulsa la habilitación de IPv6 en Dual Stack conforme a las recomendaciones europeas y de la AGE (Plan de Transición a IPv6 en la Administración Pública).',
    examTrapsAndHighYield: [
      'IPv6 tiene cabecera fija de 40 bytes (vs 20 bytes mínimo de IPv4), NO tiene campo checksum de cabecera IP y los routers NUNCA fragmentan paquetes IPv6.',
      'El MTU mínimo obligatorio para cualquier enlace que transporte IPv6 es de 1280 bytes (en IPv4 era 68 bytes).',
      'En IPv6 NO existe dirección de broadcast ni protocolo ARP: ambos son sustituidos por Multicast (ej. todos los nodos `ff02::1`) y Neighbor Discovery Protocol (NDP sobre ICMPv6).',
      'Prefijos clave IPv6: `::1/128` loopback, `fe80::/10` Link-Local (obligatoria, no enrutable), `fc00::/7` (`fd00::/8`) Unique Local (equivalente privado), `2000::/3` Global Unicast.',
      'Diferencia Traffic Policing vs Shaping: Policing descarta (o remarca) inmediatamente lo que excede la tasa; Shaping retiene el exceso en un buffer para suavizar la salida.',
    ],
    flashcards: [
      { front: '¿Cuáles son los 3 prefijos Unicast fundamentales en IPv6?', back: 'GUA (Global Unicast, 2000::/3), LLA (Link-Local, fe80::/10, obligatoria en toda interfaz) y ULA (Unique Local, fc00::/7, equivalente a privadas RFC 1918).' },
      { front: '¿Qué sustituye al protocolo ARP y al Broadcast en IPv6?', back: 'NDP (Neighbor Discovery Protocol sobre ICMPv6) sustituye a ARP; el Multicast (ff00::/8) sustituye al Broadcast.' },
      { front: '¿Qué diferencia existe entre OSPF y BGP-4?', back: 'OSPF es un IGP de estado de enlace (algoritmo Dijkstra SPF) intra-AS; BGP-4 es un EGP path-vector sobre TCP/179 entre Sistemas Autónomos.' },
      { front: '¿Qué valor DSCP es el estándar para tráfico de voz (EF)?', back: 'DSCP 46 (Expedited Forwarding - EF), tratado con cola de prioridad estricta (LLQ).' },
    ],
    essayOutline: {
      introduction:
        'Presentar el protocolo IP como eje convergente ("cintura estrecha") de todas las telecomunicaciones modernas y analizar el reto de la transición hacia IPv6 y la garantía de QoS.',
      epigraphs: [
        {
          epigraph: '1. Direccionamiento IPv4 (CIDR/VLSM/NAT) y enrutamiento (RIP, OSPF, IS-IS, BGP-4)',
          suggestedMinutes: 25,
          maxPoints: 9,
          mustInclude: ['CIDR, VLSM, RFC 1918 y CGNAT', 'IGP: RIPv2 vs OSPF (áreas, SPF) vs IS-IS', 'EGP: BGP-4 (TCP 179, path-vector, RPKI) y Distancia Administrativa'],
        },
        {
          epigraph: '2. Calidad de Servicio (QoS): IntServ/RSVP, DiffServ/DSCP y colas',
          suggestedMinutes: 15,
          maxPoints: 6,
          mustInclude: ['IntServ (RSVP) vs DiffServ (DSCP, PHB EF/AF/CS)', 'Planificación de colas (WFQ, CBWFQ, LLQ)', 'Traffic Shaping vs Policing'],
        },
        {
          epigraph: '3. El protocolo IPv6 (RFC 8200) y transición desde IPv4',
          suggestedMinutes: 25,
          maxPoints: 9,
          mustInclude: ['Cabecera fija 40 B, sin checksum, sin fragmentación en routers (MTU 1280 B)', 'Tipos de dirección (GUA, LLA fe80::/10, ULA, Anycast, Multicast)', 'NDP, SLAAC y DHCPv6', 'Mecanismos de transición: Dual Stack, Túneles y NAT64/DNS64'],
        },
        {
          epigraph: '4. Redes IP en las Administraciones Públicas y RCJA',
          suggestedMinutes: 15,
          maxPoints: 6,
          mustInclude: ['Uso de BGP/OSPF y DiffServ (VoIP/Diraya) en RCJA', 'Impulso Dual Stack IPv6 en sedes electrónicas'],
        },
      ],
      andalusiaHook:
        'Relacionar la ingeniería DiffServ (EF 46 para VoIP corporativa y colas priorizadas para aplicaciones sanitarias Diraya) con los requisitos de disponibilidad de la RCJA.',
      conclusion:
        'Recalcar que Dual Stack es la estrategia más limpia de migración hacia IPv6, mientras el agotamiento IPv4 encarece el CGNAT.',
      oralDeliveryTips: [
        'Recordar las cifras exactas de IPv6: 128 bits, cabecera de 40 bytes, MTU mínimo 1280 bytes, subred LAN estándar /64.',
        'Explicar claramente por qué DiffServ desplazó a IntServ en Internet (por escalabilidad sin estado por flujo en el core).',
      ],
    },
  },
  {
    id: 'E64',
    code: 64,
    part: 'especifico',
    block: 'B6 · Telecomunicaciones, Redes, Movilidad e IoT',
    officialTitle:
      'Redes de Nueva Generación (NGN/IMS). Voz sobre IP (VoIP), telefonía sobre IP (ToIP) y comunicaciones unificadas: protocolos, arquitectura y servicios.',
    examWeight: 'MEDIA',
    estimatedStudyMinutes: 75,
    executiveSummary:
      'Las Redes de Nueva Generación (NGN, ITU-T Y.2001) desacoplan la capa de transporte basada en paquetes IP de las capas de control de sesión y servicios, materializándose en las operadoras mediante el subsistema IMS (IP Multimedia Subsystem, 3GPP/ETSI) basado íntegramente en SIP y Diameter. En el plano empresarial y administrativo, la Voz sobre IP (VoIP), la Telefonía sobre IP (ToIP) y las Comunicaciones Unificadas (UC&C: voz, vídeo HD, mensajería, presencia y colaboración) utilizan SIP (RFC 3261, puertos 5060/5061 TLS) para señalización, SDP (RFC 8866) para negociación de capacidades multimedia y RTP/RTCP/SRTP para el transporte del flujo de medios en tiempo real (junto a WebRTC para comunicaciones desde navegador sin plugins). La frontera segura entre la red corporativa e Internet/troncales SIP del operador se protege mediante un SBC (Session Border Controller), aplicando códecs como G.711 (64 kbps sin compresión, máxima calidad RDSI), G.729 (8 kbps alta compresión) u Opus (adaptativo para WebRTC).',
    normativeAndStandards: [
      'ITU-T Y.2001 (NGN) y 3GPP TS 23.228 (Arquitectura IMS: P-CSCF, I-CSCF, S-CSCF, HSS)',
      'IETF RFC 3261 (SIP - Session Initiation Protocol) y RFC 8866 (SDP - Session Description Protocol)',
      'RFC 3550 (RTP/RTCP) y RFC 3711 (SRTP - Secure RTP)',
      'ITU-T H.323 (alternativa clásica) y W3C/IETF WebRTC (ICE, STUN, TURN, DTLS-SRTP)',
      'Códecs ITU-T G.711 (alaw/ulaw), G.722 (banda ancha), G.729 y RFC 6716 (Opus)',
    ],
    sections: [
      {
        title: '1. Arquitectura NGN e IMS (3GPP): transporte, control y servicios',
        content:
          'Frente a las redes tradicionales PSTN/RDSI verticalmente integradas, NGN separa completamente el Plano de Transporte (IP/MPLS), el Plano de Control de Sesión y el Plano de Aplicaciones/Servicios. El núcleo IMS (usado en VoLTE, VoNR 5G y troncales de operadores) se compone de tres funciones CSCF (Call Session Control Function): P-CSCF (Proxy, primer punto de contacto del terminal, compresión y seguridad IPsec/TLS), I-CSCF (Interrogating, puerta de entrada desde otros dominios que consulta al HSS) y S-CSCF (Serving, registra al usuario y ejecuta disparadores hacia Servidores de Aplicaciones SIP), apoyados en el HSS (Home Subscriber Server, vía Diameter) y pasarelas MGCF/MGW hacia la PSTN heredada.',
      },
      {
        title: '2. Protocolos VoIP/ToIP y WebRTC: SIP, SDP, RTP/SRTP y códecs',
        content:
          'SIP es un protocolo de señalización de texto similar a HTTP (métodos REGISTER, INVITE, ACK, BYE, CANCEL, OPTIONS) que localiza usuarios y establece/modifica sesiones sin transportar audio directamente. El cuerpo del INVITE lleva un mensaje SDP que describe dirección IP, puerto UDP y códecs ofrecidos. Una vez negociada la sesión, la voz fluye punto a punto por RTP (pares UDP altos, con RTCP en el puerto impar contiguo monitorizando jitter y pérdida) o cifrada con SRTP. Para atravesar NAT y firewalls en clientes web sin software adicional, WebRTC combina ICE, STUN (descubre IP pública) y TURN (relé cuando falla P2P) junto a DTLS-SRTP.',
        table: {
          headers: ['Protocolo / Elemento', 'Función principal', 'Transporte / Puertos', 'Observaciones clave'],
          rows: [
            ['SIP / SIPS', 'Señalización de llamadas/sesiones (INVITE, REGISTER, BYE)', 'UDP/TCP 5060 · TLS 5061', 'Arquitectura Proxy, Registrar, Redirect Server y User Agents'],
            ['SDP', 'Negociación de parámetros de medios (códec, IP, puerto)', 'Incrustado en cuerpo SIP/WebRTC', 'Texto ASCII clave-valor (v=, o=, c=, m=, a=)'],
            ['RTP / SRTP', 'Transporte de audio/vídeo en tiempo real', 'UDP dinámico par (ej. 16384-32767)', 'SRTP cifra carga útil + autenticación HMAC-SHA1'],
            ['RTCP', 'Telemetría QoS de la sesión (jitter, pérdida, retardo)', 'UDP puerto RTP + 1 (impar)', 'Realimenta ajuste adaptativo de bitrate'],
            ['SBC (Session Border Controller)', 'Cortafuegos de capa sesión VoIP/SIP en frontera', 'Frontera LAN <-> Troncales SIP', 'Oculta topología, corrige NAT SIP, transcodifica y frena DoS/fraude'],
          ],
        },
      },
      {
        title: '3. Códecs de audio, PoE y comunicaciones unificadas (UC&C) en AAPP',
        content:
          'La elección del códec equilibra consumo de ancho de banda y calidad percibida (MOS): G.711 (64 kbps payload, ~87,2 kbps reales con cabeceras Ethernet/IP/UDP/RTP) ofrece calidad telefónica estándar sin compresión; G.729 comprime a 8 kbps (~31,2 kbps con cabeceras) con mayor coste CPU y ligera pérdida MOS; G.722 y Opus aportan audio HD de banda ancha. Las plataformas UC&C corporativas integran centralitas IP-PBX (ej. Asterisk/FreeSWITCH o Cisco CUCM/Avaya), softphones, telefonía PoE en VLAN de Voz dedicada con QoS EF (DSCP 46), mensajería, presencia y videoconferencia integrada.',
      },
    ],
    andalusiaSpecifics:
      'La Junta de Andalucía ha migrado progresivamente las antiguas centralitas TDM/RDSI hacia telefonía IP corporativa (ToIP) integrada sobre la RCJA (enlaces troncales SIP Trunk redundantes con operadores, SBCs perimetrales, VLANs de Voz dedicadas con PoE y calidad de servicio QoS DSCP 46) y servicios de Comunicaciones Unificadas / Centros de Atención al Usuario y Emergencias (112 Andalucía, Salud Responde).',
    examTrapsAndHighYield: [
      'SIP (puerto 5060 UDP/TCP y 5061 TLS) SOLO realiza señalización (establecer, modificar y colgar la llamada); la voz real viaja por RTP (o SRTP) sobre UDP.',
      'RTP usa puertos UDP PARES y su compañero de control RTCP usa el puerto IMPAR inmediatamente superior (N+1).',
      'G.711 tiene una tasa de bits de muestreo de 64 kbps (8.000 muestras/s × 8 bits), pero con cabeceras RTP+UDP+IP+Ethernet consume unos ~87 kbps por sentido.',
      'Un SBC (Session Border Controller) es imprescindible en troncales SIP corporativos porque los firewalls convencionales no inspeccionan adecuadamente SDP/RTP ni evitan fraude telefónico (toll fraud).',
      'H.323 (ITU-T, binario ASN.1) fue el estándar predecesor de VoIP; SIP (IETF, texto tipo HTTP) se impuso ampliamente tanto en empresas como en IMS móvil.',
    ],
    flashcards: [
      { front: '¿Qué puertos usan SIP sin cifrar y SIPS (SIP sobre TLS)?', back: '5060 (UDP/TCP) para SIP; 5061 (TCP/TLS) para SIPS.' },
      { front: '¿Para qué sirve SDP dentro de un mensaje SIP INVITE?', back: 'Para negociar los parámetros de la sesión multimedia (dirección IP, puerto RTP y códecs soportados).' },
      { front: '¿Qué diferencia al códec G.711 de G.729?', back: 'G.711 transmite PCM a 64 kbps sin compresión (mínima latencia, alta calidad MOS); G.729 comprime a 8 kbps ahorrando ancho de banda.' },
      { front: '¿Qué rol desempeña el SBC (Session Border Controller)?', back: 'Cortafuegos y mediador B2BUA de VoIP en la frontera de red: oculta topología interna, resuelve NAT en SIP/RTP, aplica cifrado SRTP/TLS y bloquea fraudes/DoS.' },
    ],
    essayOutline: {
      introduction:
        'Explicar la convergencia histórica de las redes de telefonía conmutada (PSTN) y las redes de datos IP hacia arquitecturas NGN/IMS y comunicaciones unificadas.',
      epigraphs: [
        {
          epigraph: '1. Redes NGN e IMS (3GPP): arquitectura por capas y componentes CSCF',
          suggestedMinutes: 20,
          maxPoints: 7,
          mustInclude: ['Separación transporte / control / servicios (ITU-T Y.2001)', 'IMS: P-CSCF, I-CSCF, S-CSCF, HSS (Diameter) y MGCF/MGW'],
        },
        {
          epigraph: '2. Protocolos VoIP, ToIP y WebRTC: SIP, SDP, RTP/RTCP/SRTP y H.323',
          suggestedMinutes: 25,
          maxPoints: 9,
          mustInclude: ['SIP (5060/5061, métodos REGISTER/INVITE/BYE, Proxy/Registrar)', 'SDP (negociación), RTP (par) / RTCP (impar) / SRTP', 'H.323 vs SIP y WebRTC (ICE/STUN/TURN/DTLS-SRTP)'],
        },
        {
          epigraph: '3. Códecs, ingeniería de red (QoS/PoE/SBC) y Comunicaciones Unificadas',
          suggestedMinutes: 20,
          maxPoints: 8,
          mustInclude: ['G.711 (64 kbps), G.722, G.729 (8 kbps), Opus', 'SBC en troncales SIP, VLAN de voz, PoE y QoS DSCP 46 (EF)', 'Funcionalidades UC&C (presencia, mensajería, softphone, vídeo)'],
        },
        {
          epigraph: '4. Implantación en la Junta de Andalucía',
          suggestedMinutes: 15,
          maxPoints: 6,
          mustInclude: ['Migración a ToIP corporativa sobre RCJA con SIP Trunks redundantes', 'Centros de atención multicanal (Salud Responde, 112)'],
        },
      ],
      andalusiaHook:
        'Destacar cómo la ToIP corporativa en la RCJA exige VLAN de voz segregada, PoE y marcación DSCP EF 46 en todos los saltos de red para garantizar claridad vocal.',
      conclusion:
        'Resaltar la consolidación de SIP/WebRTC y las soluciones UCaaS seguras como base del puesto de trabajo híbrido en la Administración.',
      oralDeliveryTips: [
        'Dejar clara la separación plano de señalización (SIP/SDP) vs plano de medios (RTP/SRTP).',
        'No olvidar citar los tres tipos de CSCF en IMS y el papel crítico del SBC en seguridad.',
      ],
    },
  },
  {
    id: 'E65',
    code: 65,
    part: 'especifico',
    block: 'B6 · Telecomunicaciones, Redes, Movilidad e IoT',
    officialTitle:
      'Redes de área local (LAN): arquitectura, componentes, protocolos. Administración LAN: gestión, monitorización y protocolos (SNMP, RMON, NetFlow/IPFIX).',
    examWeight: 'MUY ALTA',
    estimatedStudyMinutes: 90,
    executiveSummary:
      'Las Redes de Área Local (LAN) siguen la arquitectura IEEE 802, que divide la capa 2 OSI en LLC (IEEE 802.2, común) y MAC (específica del medio, dominada por Ethernet IEEE 802.3 desde 1 Gbps hasta 400 Gbps). En conmutación Ethernet full-duplex actual, CSMA/CD queda obsoleto y los switches L2/L3 mantienen tablas CAM (MAC -> puerto) evitando bucles físicos mediante Spanning Tree (STP 802.1D, RSTP 802.1w con convergencia en milisegundos/segundos y MSTP 802.1s por instancias) o agregando enlaces con LACP (802.3ad / 802.1AX) y MLAG/Stacking. La alimentación eléctrica por par trenzado se estandariza con PoE (802.3af 15,4W, PoE+ 802.3at 30W, PoE++ 802.3bt hasta 60W/90W). La administración LAN abarca control de acceso al puerto NAC con IEEE 802.1X (+ seguridad L2: DHCP Snooping, DAI, Port Security), gestión mediante SNMP v1/v2c/v3 (UDP 161/162, MIBs, OIDs, Get/Set/Trap/Inform) y telemetría de tráfico con NetFlow/IPFIX (flujos L3/L4), sFlow (muestreo de paquetes L2-L7) y RMON.',
    normativeAndStandards: [
      'IEEE 802 (Arquitectura general), IEEE 802.2 (LLC) e IEEE 802.3 (Ethernet 1G/10G/25G/40G/100G/400G)',
      'IEEE 802.3af (PoE), IEEE 802.3at (PoE+) e IEEE 802.3bt (PoE++ Tipo 3 y Tipo 4)',
      'IEEE 802.1D (STP), IEEE 802.1w (RSTP), IEEE 802.1s (MSTP), IEEE 802.1AX / 802.3ad (LACP) e IEEE 802.1X (NAC)',
      'RFC 3411–3418 (SNMPv3), RFC 2819 / 4502 (RMON / RMON2)',
      'RFC 7011 (IPFIX, estándar IETF basado en Cisco NetFlow v9) y RFC 3176 (sFlow)',
    ],
    sections: [
      {
        title: '1. Arquitectura IEEE 802, Ethernet 802.3 y PoE (af/at/bt)',
        content:
          'Ethernet IEEE 802.3 define tramas de 64 a 1518 bytes (1522 B con etiqueta VLAN 802.1Q, o Jumbo Frames ~9000 B en CPD), con preámbulo/SFD, MAC destino/origen (48 bits: 24b OUI + 24b dispositivo), EtherType/Longitud, datos y FCS (CRC-32). En redes conmutadas modernas en full-duplex desaparecen las colisiones (CSMA/CD solo existía en half-duplex/hubs). Para alimentar teléfonos IP, cámaras y puntos de acceso Wi-Fi 6/7 por el mismo cable Cat6A se utiliza Power over Ethernet (PoE).',
        table: {
          headers: ['Estándar PoE', 'Nombre comercial', 'Potencia máx. en PSE (switch)', 'Potencia garantizada en PD (dispositivo)', 'Pares usados / Uso típico'],
          rows: [
            ['IEEE 802.3af', 'PoE (Tipo 1)', '15,4 W', '12,95 W', '2 pares; teléfonos IP básicos, sensores'],
            ['IEEE 802.3at', 'PoE+ (Tipo 2)', '30 W', '25,5 W', '2 pares; APs Wi-Fi 5/6 estándar, cámaras PTZ'],
            ['IEEE 802.3bt Tipo 3', 'PoE++ / 4PPoE', '60 W', '51 W', '4 pares; APs Wi-Fi 6E/7 densos, videoteléfonos'],
            ['IEEE 802.3bt Tipo 4', 'PoE++ Alta potencia', '90 W (hasta 100W)', '71,3 W', '4 pares; iluminación LED, pantallas, mini-PCs/thin clients'],
          ],
        },
      },
      {
        title: '2. Conmutación L2/L3, redundancia (STP/RSTP/MSTP, LACP) y seguridad NAC',
        content:
          'Para evitar tormentas de broadcast en topologías redundantes, Spanning Tree elige un Root Bridge (menor Bridge ID = Prioridad + MAC) y bloquea puertos redundantes. STP clásico (802.1D) tardaba 30–50 segundos en converger; RSTP (802.1w) reduce la convergencia a <1-2 segundos mediante handshake directo (estados Discarding, Learning, Forwarding); MSTP (802.1s) mapea múltiples VLANs a distintas instancias STP para balanceo de carga. LACP (802.3ad/802.1AX) agrupa múltiples enlaces físicos paralelos en un único enlace lógico redundante. En seguridad de acceso LAN (ENS), IEEE 802.1X bloquea el puerto hasta autenticar vía EAP/RADIUS (con MAB para impresoras sin suplicante), complementado con DHCP Snooping, Dynamic ARP Inspection (DAI) y Storm Control.',
      },
      {
        title: '3. Administración y monitorización LAN: SNMP v1/v2c/v3, RMON, NetFlow/IPFIX y sFlow',
        content:
          'SNMP gestiona equipos mediante agentes con bases de información jerárquicas MIB identificadas por OIDs (árbol ISO 1.3.6.1...). SNMPv1 y v2c usan "community strings" en texto claro (inseguro); SNMPv3 añade autenticación HMAC-SHA, integridad y cifrado AES (modelos noAuthNoPriv, authNoPriv, authPriv). Operaciones: Get/GetNext/GetBulk (puerto UDP 161 del agente), Set (configuración) y Trap/Inform (alertas asíncronas al puerto UDP 162 del gestor; Inform exige ACK). Para analizar tráfico detallado se emplean RMON (sondas por segmentos LAN), NetFlow / IPFIX (RFC 7011, agrupa paquetes en flujos por 5-tupla IP/puerto/protocolo en capa 3/4) y sFlow (muestreo estadístico hardware rápido de cabeceras 1 de cada N paquetes).',
      },
    ],
    andalusiaSpecifics:
      'En las sedes de la Junta de Andalucía (RCJA), la electrónica de acceso y distribución exige soporte de PoE+/PoE++, RSTP/MSTP, LACP hacia el núcleo, segmentación por VLANs (datos, voz, gestión, IoT/impresoras, Wi-Fi), control de acceso NAC mediante IEEE 802.1X integrado con el directorio corporativo y monitorización centralizada obligatoria con SNMPv3 (prohibido SNMPv1/v2c por ENS) junto a exportación NetFlow/IPFIX y Syslog hacia el CCOS/SOC para detección de anomalías y movimiento lateral.',
    examTrapsAndHighYield: [
      'SNMP utiliza dos puertos UDP bien diferenciados: 161 en el agente (para consultas Get/Set) y 162 en el gestor/NMS (para recibir Traps e Informs).',
      'Diferencia entre SNMP Trap e Inform: el Trap es un aviso asíncrono sin confirmación; el Inform (introducido en v2c) exige acuse de recibo (ACK) del gestor.',
      'Solo SNMPv3 ofrece autenticación criptográfica y cifrado real (`authPriv`); SNMPv1 y v2c solo usan cadenas de comunidad en claro.',
      'Potencias PoE en el puerto del switch (PSE): 802.3af = 15,4 W; 802.3at = 30 W; 802.3bt Tipo 3 = 60 W y Tipo 4 = 90 W (sobre los 4 pares).',
      'En RSTP (802.1w), los 5 estados clásicos de STP 802.1D (Disabled, Blocking, Listening, Learning, Forwarding) se simplifican a solo 3: Discarding, Learning y Forwarding.',
    ],
    flashcards: [
      { front: '¿Qué puertos UDP utilizan SNMP para consultas y para Traps?', back: 'UDP 161 para peticiones Get/Set hacia el agente; UDP 162 para recepción de Traps/Informs en el gestor.' },
      { front: '¿Qué potencia máxima entrega cada estándar PoE (802.3af, at, bt)?', back: '802.3af (PoE): 15,4 W; 802.3at (PoE+): 30 W; 802.3bt (PoE++): 60 W (Tipo 3) y 90 W (Tipo 4).' },
      { front: '¿Qué diferencia existe entre NetFlow/IPFIX y sFlow?', back: 'NetFlow/IPFIX mantiene caché de flujos completos IP L3/L4 (5-tupla); sFlow hace muestreo estadístico ligero de 1 de cada N paquetes en todas las capas L2-L7.' },
      { front: '¿Qué tres mecanismos protegen la capa 2 frente a suplantaciones en LAN?', back: 'IEEE 802.1X (autenticación de puerto), DHCP Snooping (evita servidores DHCP falsos) y DAI - Dynamic ARP Inspection (evita ARP spoofing).' },
    ],
    essayOutline: {
      introduction:
        'Presentar la evolución de las LAN desde dominios de colisión compartidos hasta redes conmutadas inteligentes de alta velocidad, resilientes, alimentadas por PoE y supervisadas bajo estándares ENS.',
      epigraphs: [
        {
          epigraph: '1. Arquitectura IEEE 802, Ethernet (802.3) y alimentación PoE',
          suggestedMinutes: 20,
          maxPoints: 8,
          mustInclude: ['Subcapas LLC (802.2) y MAC; trama Ethernet 802.3 y desaparición de CSMA/CD en full-duplex', 'Velocidades 1G/10G/25G/40G/100G', 'PoE 802.3af (15,4W), 802.3at (30W) y 802.3bt (60W/90W)'],
        },
        {
          epigraph: '2. Conmutación L2/L3, redundancia y control de acceso (NAC)',
          suggestedMinutes: 20,
          maxPoints: 8,
          mustInclude: ['Tabla MAC y conmutación L2 vs Routing L3/SVI', 'STP (802.1D) -> RSTP (802.1w, 3 estados) -> MSTP (802.1s) y LACP (802.3ad)', 'Seguridad LAN: IEEE 802.1X (EAP/RADIUS), DHCP Snooping y DAI'],
        },
        {
          epigraph: '3. Administración y telemetría LAN: SNMP, RMON, NetFlow/IPFIX y sFlow',
          suggestedMinutes: 25,
          maxPoints: 8,
          mustInclude: ['SNMP v1/v2c vs v3 (authPriv, MIB, OID, Get/Set/Trap/Inform, UDP 161/162)', 'RMON/RMON2', 'NetFlow/IPFIX (RFC 7011) vs sFlow'],
        },
        {
          epigraph: '4. Estándares LAN en la Junta de Andalucía (RCJA y ENS)',
          suggestedMinutes: 15,
          maxPoints: 6,
          mustInclude: ['Obligatoriedad de SNMPv3 y 802.1X por ENS', 'Segregación de VLANs y exportación de flujos hacia CCOS'],
        },
      ],
      andalusiaHook:
        'Resaltar la exigencia en la RCJA de SNMPv3 cifrado (prohibiendo comunidades v2c), control NAC 802.1X y telemetría IPFIX hacia el Centro de Ciberseguridad (CCOS).',
      conclusion:
        'Enfatizar la automatización de la gestión LAN (SD-Access, telemetría streaming gNMI) como evolución natural de SNMP y el acceso Zero Trust por puerto.',
      oralDeliveryTips: [
        'Citar con precisión los códigos IEEE: 802.1D (STP), 802.1w (RSTP), 802.1s (MSTP), 802.3ad (LACP) y 802.1X (NAC).',
        'Distinguir bien Trap (no confirmado) de Inform (confirmado) en SNMP.',
      ],
    },
  },
  {
    id: 'E66',
    code: 66,
    part: 'especifico',
    block: 'B6 · Telecomunicaciones, Redes, Movilidad e IoT',
    officialTitle:
      'Redes virtuales (VLAN) y redes de área extensa (WAN). Redes definidas por software para WAN (SD-WAN).',
    examWeight: 'ALTA',
    estimatedStudyMinutes: 85,
    executiveSummary:
      'La virtualización y segmentación de redes permite aislar dominios de broadcast y políticas de seguridad sobre una infraestructura física compartida. En capa 2 destacan las VLAN IEEE 802.1Q (etiqueta de 4 bytes con TPID 0x8100 y VID de 12 bits -> hasta 4.094 VLANs útiles), QinQ (IEEE 802.1ad para apilar doble etiqueta en proveedores MetroEthernet) y VXLAN (RFC 7348, encapsulación MAC-in-UDP con VNI de 24 bits hasta 16 millones de segmentos sobre redes L3 IP en CPDs modernos). En redes de área extensa (WAN) coexisten circuitos dedicados/MetroEthernet, VPNs MPLS L2/L3 de operador y túneles IPsec sobre Internet. La transformación actual hacia SD-WAN (Software-Defined WAN) desacopla el plano de control (orquestador centralizado) del plano de datos (appliances CPE/vCPE), construyendo una red overlay cifrada IPsec independiente del transporte subyacente (underlay MPLS, FTTH, 4G/5G), con aprovisionamiento Zero-Touch (ZTP), enrutamiento dinámico consciente de aplicación (Application-Aware Routing por latencia/jitter/pérdida) e integración nativa con seguridad cloud (SASE).',
    normativeAndStandards: [
      'IEEE 802.1Q (VLAN Tagging) e IEEE 802.1ad (Provider Bridges / QinQ)',
      'IETF RFC 7348 (VXLAN - Virtual Extensible LAN) y RFC 7432 (BGP EVPN)',
      'IETF RFC 4364 (BGP/MPLS IP VPNs L3) y RFC 4761/4762 (VPLS L2)',
      'MEF 70 / MEF 70.1 (SD-WAN Service Attributes and Services)',
      'IETF RFC 4301 / 7296 (IPsec / IKEv2) y Guía CCN-STIC sobre segmentación de redes y ENS',
    ],
    sections: [
      {
        title: '1. Segmentación y virtualización L2: VLAN 802.1Q, QinQ y VXLAN',
        content:
          'Una VLAN 802.1Q divide un switch físico en múltiples dominios de broadcast lógicos insertando 4 bytes entre la MAC origen y el EtherType: 16 bits TPID (`0x8100`), 3 bits PCP (prioridad CoS 802.1p), 1 bit DEI/CFI y 12 bits VID (4.096 valores, de los cuales 0 y 4095 están reservados -> 4.094 VLANs utilizables, VLAN 1 por defecto nunca recomendable para datos). En enlaces Trunk circulan múltiples VLANs etiquetadas (salvo la VLAN nativa sin etiqueta). Para superar el límite de 4K VLANs y eliminar el bloqueo de puertos STP en grandes centros de datos multi-tenant o redes de operador, se emplean QinQ (802.1ad, doble tag S-VLAN/C-VLAN) y VXLAN (encapsula tramas Ethernet completas dentro de UDP/4789 sobre capa IP, con VNI de 24 bits = 16,7 millones de redes virtuales, típicamente orquestado con plano de control BGP EVPN).',
        keyPoints: [
          'La comunicación entre distintas VLANs requiere obligatoriamente un dispositivo de Capa 3 (Router-on-a-stick o Switch L3 mediante interfaces SVI).',
          'VLAN 802.1Q = máx. 4.094 VLANs útiles (12 bits); VXLAN = máx. 16.777.216 VNIs (24 bits).',
          'Por seguridad ENS, debe cambiarse la VLAN nativa de los trunks a una VLAN no usada y desactivar DTP/VTP automático.',
        ],
      },
      {
        title: '2. Redes de Área Extensa (WAN): MPLS L2/L3 VPN, MetroEthernet e IPsec',
        content:
          'Tradicionalmente, las corporaciones conectaban sus sedes mediante enlaces punto a punto TDM/SDH o servicios privados del operador: MetroEthernet (E-Line punto a punto, E-LAN multipunto VPLS) y MPLS L3 VPN (RFC 4364, donde el router CE del cliente intercambia rutas con el router PE del operador usando tablas VRF separadas por cliente). Aunque MPLS ofrece SLA deterministas de latencia y pérdida, resulta costoso y lento de aprovisionar frente a las necesidades de acceso directo a SaaS/Cloud (Microsoft 365, nubes públicas) y teletrabajo.',
      },
      {
        title: '3. SD-WAN y convergencia SASE (MEF 70)',
        content:
          'SD-WAN traslada los principios SDN a la WAN separando tres planos: Orquestación/Gestión (panel único de políticas y ZTP - Zero Touch Provisioning para sedes nuevas en minutos), Plano de Control (distribuye rutas y claves IPsec vía OMP/BGP) y Plano de Datos (routers SD-WAN que crean túneles overlay cifrados sobre múltiples enlaces underlay heterogéneos: MPLS + fibra FTTH empresarial + 5G). Mediante sondas BFD continuas, SD-WAN mide latencia, jitter y pérdida en cada enlace y conmuta automáticamente en subsegundos la voz hacia la mejor ruta (Application-Aware Routing / FEC), permitiendo además Local Internet Breakout seguro hacia SaaS o integración directa en el borde con servicios cloud SWG/CASB/FWaaS/ZTNA bajo el modelo SASE (Secure Access Service Edge).',
        table: {
          headers: ['Criterio', 'WAN Tradicional (MPLS estática)', 'SD-WAN + SASE'],
          rows: [
            ['Aprovisionamiento sedes', 'Manual por CLI equipo a equipo (semanas)', 'Zero-Touch Provisioning (ZTP) desde plantilla central (minutos)'],
            ['Uso de enlaces (Underlay)', 'Activo-Pasivo habitual (enlace respaldo ocioso)', 'Activo-Activo inteligente por aplicación sobre MPLS + FTTH + 5G'],
            ['Tráfico a Cloud / SaaS', 'Hairpinning (vuelve al CPD central para salir a Internet)', 'Local Breakout seguro hacia SASE / Cloud directo sin latencia extra'],
            ['Cifrado y Seguridad', 'MPLS privada sin cifrado nativo (requiere DMVPN/IPsec aparte)', 'Overlay IPsec automático + firewall/ZTNA integrado (SASE)'],
          ],
        },
      },
    ],
    andalusiaSpecifics:
      'La Red Corporativa de la Junta de Andalucía (RCJA) aplica estrictamente segmentación por VLANs 802.1Q en todas sus sedes (separando puestos corporativos, VoIP, Wi-Fi invitados, impresoras, gestión y equipamiento sanitario biomédico en el SAS) y microsegmentación VXLAN/EVPN en sus nuevos CPDs corporativos definidos por software. En su red WAN de miles de sedes (oficinas, colegios, centros de salud, juzgados), la evolución hacia arquitecturas híbridas con múltiples operadores, respaldos 4G/5G y capacidades SD-WAN permite optimizar costes, resiliencia ante caídas de fibra y acceso seguro a servicios en nube.',
    examTrapsAndHighYield: [
      'Una etiqueta VLAN IEEE 802.1Q añade exactamente 4 bytes (32 bits) a la trama Ethernet, siendo el VID de 12 bits (4.094 VLANs útiles: 1..4094).',
      'VXLAN encapsula tramas Ethernet de capa 2 sobre UDP puerto 4789 (capa 3/4), empleando un identificador VNI de 24 bits (~16 millones de redes virtuales).',
      'Las redes MPLS de operador aíslan el tráfico mediante VRFs y etiquetas, pero NO cifran los datos por defecto; para confidencialidad ENS sobre WAN de terceros se añade IPsec (o MACsec).',
      'SD-WAN separa el plano de control del de datos y habilita el "Local Internet Breakout" (evitando el efecto hairpinning de llevar tráfico SaaS hasta el CPD central).',
      'SASE (Gartner) une SD-WAN (red) + SSE (Security Service Edge: ZTNA, SWG, CASB, FWaaS) en la nube.',
    ],
    flashcards: [
      { front: '¿Cuántos bits tiene el VLAN ID de 802.1Q y cuántas VLANs útiles admite?', back: '12 bits -> 4.096 combinaciones, de las cuales 4.094 son utilizables (0 y 4095 reservadas).' },
      { front: '¿Qué puerto UDP y tamaño de identificador usa VXLAN (RFC 7348)?', back: 'Puerto UDP 4789 y VNI (VXLAN Network Identifier) de 24 bits (hasta ~16,7 millones de segmentos).' },
      { front: '¿Qué problema resuelve el Local Internet Breakout en SD-WAN?', back: 'Evita el "hairpinning" (enviar tráfico destinado a SaaS/Internet hasta el CPD central a través de la WAN), sacándolo cifrado y protegido directamente desde la sede o vía SASE.' },
      { front: '¿Qué es QinQ (IEEE 802.1ad)?', back: 'Apilamiento de doble etiqueta VLAN 802.1Q (S-TAG externa de proveedor + C-TAG interna de cliente) para transportar VLANs de clientes sobre redes MetroEthernet.' },
    ],
    essayOutline: {
      introduction:
        'Explicar cómo la virtualización de red (VLAN/VXLAN) y la evolución de la WAN hacia SD-WAN responden a la necesidad de segmentación por seguridad (Zero Trust/ENS), elasticidad en CPD y consumo cloud.',
      epigraphs: [
        {
          epigraph: '1. Redes virtuales (VLAN IEEE 802.1Q, QinQ 802.1ad y VXLAN)',
          suggestedMinutes: 25,
          maxPoints: 9,
          mustInclude: ['Estructura trama 802.1Q (4B, TPID 0x8100, PCP, VID 12b -> 4094 útiles)', 'Trunks, VLAN nativa, enrutamiento inter-VLAN (SVI)', 'QinQ (802.1ad) y VXLAN (RFC 7348, UDP 4789, VNI 24b, BGP EVPN)'],
        },
        {
          epigraph: '2. Redes de área extensa (WAN) tradicionales',
          suggestedMinutes: 15,
          maxPoints: 6,
          mustInclude: ['Circuitos dedicados y MetroEthernet (E-Line/VPLS)', 'MPLS L2/L3 VPN (CE/PE/P, VRF) y túneles IPsec (IKEv2)'],
        },
        {
          epigraph: '3. Redes definidas por software para WAN (SD-WAN) y SASE',
          suggestedMinutes: 25,
          maxPoints: 9,
          mustInclude: ['Desacoplamiento plano de control/orquestación vs plano de datos', 'Overlay IPsec sobre underlay híbrido (MPLS + FTTH + 5G)', 'ZTP, Application-Aware Routing (BFD), Local Breakout y convergencia SASE'],
        },
        {
          epigraph: '4. Segmentación y conectividad WAN en la Junta de Andalucía',
          suggestedMinutes: 15,
          maxPoints: 6,
          mustInclude: ['Segmentación VLAN por perfil (datos, voz, biomédica SAS, invitados) en RCJA', 'VXLAN en CPDs corporativos y evolución híbrida/SD-WAN de sedes'],
        },
      ],
      andalusiaHook:
        'Vincular la capilaridad territorial de la Junta en las 8 provincias (centros educativos, sanitarios y comarcales) con la resiliencia multi-enlace y segmentación estricta bajo ENS.',
      conclusion:
        'Sintetizar la convergencia de la infraestructura de red en arquitecturas programables extremo a extremo: VXLAN/EVPN en el CPD y SD-WAN/SASE en la conectividad distribuida.',
      oralDeliveryTips: [
        'Dibujar mentalmente la diferencia entre 12 bits (4.094 VLANs) y 24 bits (16M VNIs VXLAN).',
        'Aclarar siempre que MPLS de operador aísla pero no cifra (requiere IPsec si la política ENS lo exige).',
      ],
    },
  },
  {
    id: 'E67',
    code: 67,
    part: 'especifico',
    block: 'B6 · Telecomunicaciones, Redes, Movilidad e IoT',
    officialTitle:
      'Comunicaciones móviles: evolución, tecnologías, arquitectura y estándares (2G, 3G, 4G, 5G). Aplicaciones móviles: tecnologías de desarrollo y distribución.',
    examWeight: 'ALTA',
    estimatedStudyMinutes: 90,
    executiveSummary:
      'Las comunicaciones móviles celulares han evolucionado en cinco generaciones estandarizadas por ETSI/3GPP: desde 2G GSM/GPRS/EDGE (conmutación de circuitos + conmutación de paquetes inicial), 3G UMTS/HSPA+ (WCDMA, acceso todo-IP progresivo), 4G LTE/LTE-Advanced (OFDMA/SC-FDMA, red plana todo-IP con núcleo EPC: MME, SGW, PGW, HSS y voz VoLTE sobre IMS) hasta 5G NR (3GPP Rel. 15+). El 5G introduce arquitectura NSA (Non-Standalone sobre núcleo 4G EPC) y SA (Standalone sobre nuevo núcleo 5GC basado en servicios SBA/HTTP2-JSON con AMF, SMF, UPF y UDM), soportando tres perfiles: eMBB (banda ancha ultrarrápida hasta 10-20 Gbps), URLLC (latencia <1-5 ms y altísima fiabilidad) y mMTC (hasta 1 millón de dispositivos IoT/km²), además de Network Slicing y MEC (Multi-access Edge Computing). En paralelo, el desarrollo de aplicaciones móviles contrapone desarrollo nativo (Kotlin/Jetpack Compose en Android, Swift/SwiftUI en iOS), multiplataforma compilado/nativo (Flutter, React Native, Kotlin Multiplatform), híbrido WebView (Ionic/Capacitor) y PWA (Web Bluetooth/Service Workers), distribuyéndose vía tiendas públicas o MDM/UEM corporativo.',
    normativeAndStandards: [
      '3GPP Releases: Rel. 99/5/6 (3G UMTS/HSPA), Rel. 8/10 (4G LTE/LTE-A), Rel. 15/16/17/18 (5G NR / 5G-Advanced)',
      'ETSI MEC (Multi-access Edge Computing) e IETF/3GPP Network Slicing',
      'Real Decreto-ley 7/2022 (Esquema Nacional de Seguridad de redes y servicios 5G)',
      'OWASP MASVS / MASTG (Mobile Application Security Verification Standard)',
      'RD 1112/2018 (Accesibilidad obligatoria también en aplicaciones móviles del sector público)',
    ],
    sections: [
      {
        title: '1. Evolución celular 2G, 3G, 4G LTE y arquitectura 5G NR (NSA vs SA / 5GC)',
        content:
          'Cada salto generacional optimizó espectro, latencia y arquitectura del núcleo. En 4G LTE desapareció la conmutación de circuitos tradicional: el acceso eNodeB conecta al núcleo EPC (MME señalización, SGW/PGW plano de usuario, HSS base datos). 5G NR (gNodeB con Massive MIMO, Beamforming y espaciado de subportadoras flexible) se desplegó inicialmente en modo NSA (Opción 3x, radio 5G apoyada en core 4G EPC) para acelerar cobertura, evolucionando al modo puro SA (Standalone) con el núcleo 5GC: una arquitectura nativa en la nube basada en microservicios (SBA - Service Based Architecture sobre HTTP/2 y JSON) con separación total de planos CUPS (Control: AMF, SMF, AUSF, UDM, NRF; Usuario: UPF).',
        table: {
          headers: ['Generación', 'Acceso radio / Tecnología', 'Núcleo de red', 'Velocidad pico / Latencia típica', 'Hito distintivo'],
          rows: [
            ['2G (GSM/GPRS/EDGE)', 'TDMA / FDMA (900/1800 MHz)', 'NSS (CS) + SGSN/GGSN (PS)', '~236 kbps (EDGE) / >300 ms', 'Voz digital, SMS, roaming internacional SIM'],
            ['3G (UMTS/HSPA+)', 'WCDMA (2100/900 MHz)', 'Rel.4 CS + PS todo-IP progresivo', 'Hasta 42 Mbps (DC-HSPA+) / ~50-100 ms', 'Internet móvil real y videollamada'],
            ['4G (LTE / LTE-A)', 'OFDMA (DL) / SC-FDMA (UL)', 'EPC todo-IP (MME, SGW, PGW, HSS)', '150 Mbps – 1 Gbps / ~20-40 ms', 'Voz sobre LTE (VoLTE/IMS); Carrier Aggregation'],
            ['5G NR (Rel. 15-18)', 'OFDMA flexible, Massive MIMO, mmWave', '5GC SBA (AMF, SMF, UPF, UDM)', '10–20 Gbps / 1–10 ms (URLLC)', 'eMBB, URLLC, mMTC, Network Slicing, MEC; tendencia 6G (THz/IA)'],
          ],
        },
      },
      {
        title: '2. Pilares de 5G: eMBB, URLLC, mMTC, Network Slicing y MEC',
        content:
          '5G soporta tres familias de casos de uso definidas por UIT-R (IMT-2020): eMBB (Enhanced Mobile Broadband, vídeo 4K/8K, XR), URLLC (Ultra-Reliable Low-Latency Communications, latencia aérea ~1 ms y fiabilidad 99,999%, cirugía remota, automatización industrial, V2X) y mMTC (Massive Machine Type Communications, densidad de 10^6 sensores/km² con bajo consumo). Mediante Network Slicing se crean múltiples redes lógicas aisladas extremo a extremo (RAN + Transporte + 5GC) sobre la misma infraestructura física con SLAs garantizados (ej. un slice dedicado para emergencias/policía y otro para usuarios). MEC acerca el cómputo (UPF local) a la antena o ciudad reduciendo drásticamente el RTT.',
      },
      {
        title: '3. Desarrollo y distribución segura de aplicaciones móviles en AAPP',
        content:
          'Los equipos públicos eligen entre desarrollo Nativo (Kotlin en Android, Swift en iOS: máximo rendimiento, acceso completo a biometría/NFC/hardware, coste doble de mantenimiento), Multiplataforma compilado/bridged (Flutter en Dart con motor propio Impeller/Skia, React Native con JS/Hermes, Kotlin Multiplatform KMP compartiendo lógica de negocio), Híbrido empaquetado en WebView (Ionic/Capacitor, menor rendimiento gráfico) o PWA (Progressive Web Apps ejecutadas en navegador con Service Workers y manifiesto, sin pasar por stores aunque limitadas en APIs nativas iOS/Android). Toda app pública debe cumplir accesibilidad (RD 1112/2018 / EN 301 549), seguridad OWASP MASVS (certificate pinning, almacenamiento seguro Keystore/Keychain, ofuscación, sin secretos hardcodeados) y distribuirse mediante tiendas oficiales (Google Play, Apple App Store) o mediante MDM/UEM corporativo (Android Enterprise / Apple Business Manager) para apps internas.',
      },
    ],
    andalusiaSpecifics:
      'La Junta de Andalucía ofrece aplicaciones móviles ciudadanas de altísima adopción como Salud Andalucía / ClicSalud+ (citas, tarjeta sanitaria digital, historia clínica), iPasen (familias y alumnado vinculada a Séneca), Carpeta Ciudadana JA, Transporte Andalucía / Consorcios y Puntos Vuela, todas sujetas al RD 1112/2018 de accesibilidad móvil. En el plano interno y de emergencias, el GREA / 112 Andalucía y el INFOCA se benefician de coberturas 4G/5G prioritarias y dispositivos corporativos gestionados vía MDM/UEM con acceso seguro a sistemas corporativos.',
    examTrapsAndHighYield: [
      'En 5G NSA (Non-Standalone), la radio es 5G NR pero el núcleo sigue siendo 4G EPC (sin Network Slicing completo ni SBA); las capacidades puras de 5G requieren 5G SA (núcleo 5GC).',
      'Los tres escenarios IMT-2020 de 5G son eMBB (alta velocidad), URLLC (baja latencia y ultra-fiabilidad) y mMTC (IoT masivo).',
      'En 5GC, el plano de usuario lo ejecuta la UPF (User Plane Function), mientras la movilidad la gestiona la AMF y la gestión de sesiones la SMF.',
      'El RDL 7/2022 regula la ciberseguridad de las redes 5G en España (análisis de riesgos de suministradores de alto riesgo y protección del núcleo).',
      'El RD 1112/2018 sobre accesibilidad obliga expresamente tanto a los sitios web como a las APLICACIONES MÓVILES de las Administraciones Públicas (norma EN 301 549).',
    ],
    flashcards: [
      { front: '¿Qué diferencia operativa existe entre 5G NSA y 5G SA?', back: '5G NSA apoya la radio 5G NR sobre un núcleo 4G EPC existente; 5G SA usa un núcleo nativo 5GC basado en microservicios (SBA), habilitando Network Slicing y URLLC reales.' },
      { front: '¿Qué significan los tres perfiles 5G: eMBB, URLLC y mMTC?', back: 'eMBB: banda ancha mejorada; URLLC: comunicaciones ultrafiables y de baja latencia (<5 ms); mMTC: IoT masivo (hasta 1M dispositivos/km²).' },
      { front: '¿Qué función sustituye a SGW/PGW en el plano de datos del núcleo 5GC?', back: 'La UPF (User Plane Function), desacoplada del plano de control (AMF/SMF).' },
      { front: 'Compara desarrollo móvil Nativo, Flutter/React Native y PWA', back: 'Nativo (Kotlin/Swift): máximo acceso hardware y UX; Flutter/RN: base de código única con interfaz nativa/propia; PWA: web instalable sin tiendas ni código nativo.' },
    ],
    essayOutline: {
      introduction:
        'Presentar el doble eje de la movilidad moderna: la evolución de las infraestructuras celulares hasta la quinta generación (5G SA/SBA) y el desarrollo de aplicaciones móviles públicas seguras y accesibles.',
      epigraphs: [
        {
          epigraph: '1. Evolución de las redes móviles: 2G, 3G y 4G LTE/EPC',
          suggestedMinutes: 15,
          maxPoints: 6,
          mustInclude: ['2G GSM/GPRS/EDGE (CS+PS) y 3G UMTS/HSPA+ (WCDMA)', '4G LTE/LTE-A: acceso OFDMA/SC-FDMA, núcleo EPC (MME, SGW, PGW, HSS) y VoLTE/IMS'],
        },
        {
          epigraph: '2. Arquitectura y estándares 5G NR (NSA/SA, 5GC, Slicing, MEC) y 6G',
          suggestedMinutes: 25,
          maxPoints: 10,
          mustInclude: ['5G NSA vs SA y núcleo 5GC SBA (AMF, SMF, UPF, UDM)', 'Perfiles eMBB, URLLC, mMTC', 'Network Slicing, MEC, RDL 7/2022 y horizonte 6G (THz, IA nativa, NTN)'],
        },
        {
          epigraph: '3. Aplicaciones móviles: paradigmas de desarrollo, seguridad y distribución',
          suggestedMinutes: 25,
          maxPoints: 8,
          mustInclude: ['Nativo (Kotlin/Swift), Multiplataforma (Flutter, React Native, KMP), Híbrido y PWA', 'Seguridad OWASP MASVS (Keystore/Keychain, pinning) y accesibilidad RD 1112/2018 (EN 301 549)', 'Distribución en tiendas públicas vs MDM/UEM corporativo'],
        },
        {
          epigraph: '4. Movilidad en la Junta de Andalucía',
          suggestedMinutes: 15,
          maxPoints: 6,
          mustInclude: ['Apps ciudadanas: Salud Andalucía / ClicSalud+, iPasen, Carpeta Ciudadana', 'Gestión MDM de flota corporativa y comunicaciones de emergencia 112/INFOCA'],
        },
      ],
      andalusiaHook:
        'Destacar el éxito de apps masivas de la Junta (iPasen, Salud Andalucía) enfatizando la obligación legal de accesibilidad móvil (RD 1112/2018) y gestión UEM corporativa.',
      conclusion:
        'Subrayar cómo 5G SA + MEC + aplicaciones seguras multiplataforma habilitan servicios públicos en tiempo real desde cualquier lugar.',
      oralDeliveryTips: [
        'Dibujar mentalmente la separación de planos en 5GC (AMF/SMF arriba, UPF abajo) y los 3 vértices del triángulo 5G.',
        'Recordar citar siempre OWASP MASVS y RD 1112/2018 al tratar el desarrollo móvil en AAPP.',
      ],
    },
  },
  {
    id: 'E68',
    code: 68,
    part: 'especifico',
    block: 'B6 · Telecomunicaciones, Redes, Movilidad e IoT',
    officialTitle:
      'Comercio electrónico: modelos, marco legal, pasarelas y medios de pago, seguridad y factura electrónica.',
    examWeight: 'ALTA',
    estimatedStudyMinutes: 85,
    executiveSummary:
      'El comercio electrónico abarca modelos B2C, B2B, B2G/G2C y C2C, regulados en España por la LSSI-CE (Ley 34/2002: deberes de información, contratación electrónica y cookies), la Ley de Defensa de los Consumidores (TRLGDCU: desistimiento de 14 días) y el Reglamento europeo de servicios de pago PSD2 (Directiva 2015/2366), que exige Autenticación Reforzada de Clientes (SCA: al menos 2 factores independientes de conocimiento, posesión e inherencia) implementada en tarjetas mediante 3-D Secure v2 (EMV 3DS). Las pasarelas de pago y TPV virtuales (como Redsys en España, Stripe, o Bizum) protegen los datos de tarjeta bajo el estándar PCI-DSS (tokenización y redirección/iframe). En el ámbito público y empresarial resulta clave la factura electrónica: obligatoria frente a AAPP desde 2015 vía Ley 25/2013 (formato Facturae XML 3.2.x firmado con XAdES y punto general FACe / PUEF), ampliada al B2B entre empresas y autónomos por la Ley 18/2022 ("Crea y Crece", interoperando con estándar europeo EN 16931 / UBL / CII / Peppol), y complementada por el sistema antifraude Veri*factu (RD 1007/2023 de la Ley 11/2021) en software de facturación.',
    normativeAndStandards: [
      'Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE)',
      'Directiva (UE) 2015/2366 (PSD2) y RDL 19/2018 (SCA - Strong Customer Authentication) + EMV 3-D Secure 2.x',
      'PCI-DSS v4.0 (Payment Card Industry Data Security Standard)',
      'Ley 25/2013, de impulso de la factura electrónica y creación del registro contable de facturas en el Sector Público (Facturae / FACe)',
      'Ley 18/2022 ("Crea y Crece": factura electrónica obligatoria B2B) y Directiva 2014/55/UE + norma EN 16931 (Peppol / UBL)',
      'Ley 11/2021 y RD 1007/2023 (Reglamento de requisitos de sistemas informáticos de facturación - Veri*factu)',
    ],
    sections: [
      {
        title: '1. Modelos y marco legal: LSSI-CE (Ley 34/2002) y derechos del consumidor',
        content:
          'Los modelos básicos son B2B (empresa-empresa), B2C (empresa-consumidor), B2G/G2B (empresa-Administración, contratación pública electrónica y tasas) y C2C. La LSSI-CE (Ley 34/2002) impone a todo prestador el principio de país de origen, la obligación de mostrar de forma permanente y gratuita su identidad fiscal/registral y contacto (art. 10), el consentimiento previo para comunicaciones comerciales (art. 21, salvo relación contractual previa), las reglas de consentimiento informado de cookies (art. 22.2 junto a RGPD) y la validez plena de los contratos celebrados por vía electrónica (arts. 23-29). El TRLGDCU reconoce al consumidor un derecho general de desistimiento de 14 días naturales en compras a distancia.',
      },
      {
        title: '2. Pasarelas de pago, PSD2/SCA, 3-D Secure 2 y PCI-DSS',
        content:
          'En un pago online con tarjeta intervienen titular, comercio, TPV virtual/pasarela (PSP como Redsys, Cecabank, Adyen, Stripe), banco adquirente, red de marcas (Visa/Mastercard) y banco emisor. Bajo PSD2, todo pago electrónico requiere Autenticación Reforzada (SCA: 2 de 3 factores entre algo que se SABE —PIN/clave—, se TIENE —móvil/app bancaria— y se ES —huella/FaceID—), canalizada mediante EMV 3-D Secure v2 (flujo frictionless si el riesgo es bajo o challenge biométrico en app). Para evitar almacenar PAN/CVV en los servidores del comercio (alcance PCI-DSS v4.0), la pasarela utiliza redirección o tokenización. En España destacan además las transferencias inmediatas SEPA Instant y Bizum (pago cuenta-a-cuenta vía móvil).',
      },
      {
        title: '3. Factura electrónica (B2G, B2B y Veri*factu)',
        content:
          'La factura electrónica sustituye al papel garantizando autenticidad del origen e integridad del contenido. En España coexisten tres marcos complementarios que el opositor debe distinguir con precisión.',
        table: {
          headers: ['Norma / Ámbito', 'Sujetos obligados', 'Formatos / Arquitectura', 'Estado y clave técnica'],
          rows: [
            ['Ley 25/2013 (B2G / Sector Público)', 'Proveedores de AAPP (obligatorio >5.000 € salvo exención)', 'Facturae XML (3.2.1 / 3.2.2) firmado con XAdES', 'Plena vigencia; Punto General FACe (y PUEF autonómicos)'],
            ['Dir. 2014/55/UE + EN 16931', 'Contratación pública europea transfronteriza', 'UBL 2.1, UN/CEFACT CII (red Peppol 4-corners)', 'Interoperabilidad europea obligatoria en AAPP'],
            ['Ley 18/2022 "Crea y Crece" (B2B)', 'Empresas y profesionales en operaciones B2B', 'Facturae, UBL, CII o EDIFACT (solución pública AEAT + privadas)', 'Pendiente desarrollo reglamentario definitivo; control de morosidad'],
            ['Ley 11/2021 + RD 1007/2023 (Veri*factu)', 'Sistemas informáticos de facturación (pymes/autónomos)', 'Registros encadenados por hash + QR + envío opcional AEAT', 'Lucha contra software de doble uso (no sustituye a Crea y Crece)'],
          ],
        },
      },
    ],
    andalusiaSpecifics:
      'La Junta de Andalucía cuenta con la Plataforma Telemática de Pago y Presentación de Tributos y otros ingresos (Pasarela de Pagos de la Junta de Andalucía / SUR en la ATRIAN), que permite abonar tasas, precios públicos y autoliquidaciones mediante tarjeta (TPV virtual / Redsys con SCA 3DS2), cargo en cuenta en entidades colaboradoras y Bizum, integrándose con Trew@ y VeAja. Asimismo, para la recepción de facturas de proveedores opera el Punto General de Entrada de Facturas Electrónicas de la Comunidad Autónoma de Andalucía (PUEF, conectado con FACe estatal), integrado directamente con el registro contable de facturas de GIRO.',
    examTrapsAndHighYield: [
      'PSD2 (SCA) exige al menos DOS factores independientes de categorías distintas (conocimiento, posesión, inherencia): una contraseña + una pregunta secreta NO es SCA porque ambas son de conocimiento.',
      'No confundir Ley 25/2013 (factura electrónica B2G hacia AAPP, formato Facturae + XAdES + FACe/PUEF) con Ley 18/2022 Crea y Crece (B2B entre empresas) ni con RD 1007/2023 Veri*factu (integridad/antifraude en software de facturación).',
      'El estándar europeo de modelo semántico para factura electrónica es la norma EN 16931 (con sintaxis UBL y CII; Facturae fue adaptado en España).',
      'Según la LSSI-CE (art. 22.2), la instalación de cookies no técnicas/necesarias requiere consentimiento previo e informado del usuario (no basta el "si sigues navegando aceptas").',
      'La Junta de Andalucía dispone de su propio PUEF (Punto Único de Entrada de Facturas) interoperable con FACe e integrado con GIRO.',
    ],
    flashcards: [
      { front: '¿Cuáles son las 3 categorías de factores en la Autenticación Reforzada (SCA) de PSD2?', back: 'Conocimiento (algo que sabes), Posesión (algo que tienes) e Inherencia (algo que eres, biometría). Deben combinarse al menos 2 distintas.' },
      { front: '¿Qué diferencia existe entre Facturae/FACe (Ley 25/2013), Crea y Crece (Ley 18/2022) y Veri*factu (RD 1007/2023)?', back: 'Ley 25/2013 es B2G (proveedores a AAPP); Ley 18/2022 es B2B (empresas entre sí); RD 1007/2023 Veri*factu exige integridad con hash/QR en el software de facturación.' },
      { front: '¿Qué formato y firma usa Facturae en España?', back: 'XML (versiones 3.2.x) firmado electrónicamente con XAdES (EPES/Enveloped).' },
      { front: '¿Qué sistemas gestionan pagos y facturas electrónicas en la Junta de Andalucía?', back: 'La Plataforma/Pasarela de Pagos corporativa (integrada con SUR/ATRIAN y VeAja) y el PUEF conectado con GIRO y FACe.' },
    ],
    essayOutline: {
      introduction:
        'Contextualizar el comercio electrónico y la contratación/facturación digital como pilares tanto de la economía privada como de la relación económica de las AAPP con ciudadanos (tasas) y proveedores (B2G).',
      epigraphs: [
        {
          epigraph: '1. Modelos y marco jurídico: LSSI-CE (Ley 34/2002) y protección al consumidor',
          suggestedMinutes: 15,
          maxPoints: 6,
          mustInclude: ['Modelos B2B, B2C, B2G, C2C', 'LSSI-CE: deber de información (art. 10), spam (art. 21), cookies (art. 22.2), validez contractual', 'TRLGDCU (desistimiento 14 días)'],
        },
        {
          epigraph: '2. Pasarelas, medios de pago y seguridad transaccional',
          suggestedMinutes: 25,
          maxPoints: 9,
          mustInclude: ['Flujo TPV virtual/adquirente/emisor (Redsys, Bizum, SEPA Instant)', 'PSD2 y SCA (2 de 3 factores) + EMV 3-D Secure 2', 'PCI-DSS v4.0 (tokenización, alcance)'],
        },
        {
          epigraph: '3. Factura electrónica: Ley 25/2013 (B2G), Ley 18/2022 (B2B) y Veri*factu',
          suggestedMinutes: 25,
          maxPoints: 9,
          mustInclude: ['Facturae XML + XAdES y FACe', 'Directiva 2014/55/UE, EN 16931 y red Peppol (UBL/CII)', 'Ley 18/2022 Crea y Crece vs RD 1007/2023 Veri*factu (hash encadenado y QR)'],
        },
        {
          epigraph: '4. Pasarela de Pagos y PUEF en la Junta de Andalucía',
          suggestedMinutes: 15,
          maxPoints: 6,
          mustInclude: ['Pasarela de Pagos JA / SUR (ATRIAN) con tarjeta/Bizum desde VeAja', 'PUEF conectado con GIRO y FACe'],
        },
      ],
      andalusiaHook:
        'Detallar la integración fluida entre el Portal/VeAja -> Pasarela de Pagos JA (SUR) y entre proveedores -> PUEF -> Registro Contable GIRO.',
      conclusion:
        'Subrayar el impacto transformador de la factura electrónica obligatoria B2B y Veri*factu en la digitalización fiscal y el control del fraude/morosidad.',
      oralDeliveryTips: [
        'Tener clarísima la distinción entre B2G (Ley 25/2013), B2B (Ley 18/2022) y software certificado Veri*factu (RD 1007/2023), pues es pregunta trampa clásica.',
        'Mencionar el estándar europeo EN 16931 y Peppol.',
      ],
    },
  },
  {
    id: 'E69',
    code: 69,
    part: 'especifico',
    block: 'B6 · Telecomunicaciones, Redes, Movilidad e IoT',
    officialTitle:
      'Redes públicas de transmisión de datos: europeas, nacionales y autonómicas. Planificación y gestión de redes. Red Corporativa de la Junta de Andalucía.',
    examWeight: 'MUY ALTA',
    estimatedStudyMinutes: 90,
    executiveSummary:
      'La interconexión segura entre Administraciones Públicas descansa en redes administrativas dedicadas separadas de la Internet pública. En el plano europeo opera TESTA (Trans-European Services for Telematics between Administrations) en su generación sTESTA / TESTA-ng, una red MPLS cifrada gestionada por la Comisión Europea que interconecta redes nacionales mediante EuroGates (como eIDAS, EUCARIS, IMI o SIS). En el ámbito nacional español actúa la Red SARA (Sistema de Aplicaciones y Redes para las Administraciones, art. 155 Ley 40/2015 y RD 4/2010 ENI), gestionada por la SGAD con Puntos de Presencia (PdP) en comunidades autónomas, ministerios y diputaciones, sustentando SIR, @firma, SCSP, FACe y la salida hacia sTESTA. En Andalucía coexisten dos grandes infraestructuras complementarias: la Red NEREA (Red Administrativa de Andalucía que interconecta diputaciones provinciales, ayuntamientos y entidades locales andaluzas con la Junta y con Red SARA) y la Red Corporativa de la Junta de Andalucía (RCJA), la mayor red administrativa autonómica de España en capilaridad, que integra sedes administrativas, centros educativos (Andared), hospitales y centros de salud (SAS) y sedes judiciales bajo dirección estratégica de la ADA y seguridad del CCOS.',
    normativeAndStandards: [
      'Ley 40/2015 (art. 155: Transmisiones de datos entre Administraciones Públicas) y RD 4/2010 (ENI, art. 13: Red de comunicaciones de las AAPP españolas)',
      'RD 311/2022 (Esquema Nacional de Seguridad - ENS): segregación de redes, cifrado en tránsito y perímetros',
      'Reglamento (UE) 2024/903 (Ley de la Europa Interoperable / Interoperable Europe Act)',
      'Decreto 128/2021 (Estatutos de la Agencia Digital de Andalucía - ADA: competencias sobre la RCJA y Red NEREA)',
      'Normas Técnicas de Interoperabilidad (NTI) de Requisitos de Conexión a la Red de Comunicaciones de las AAPP Españolas (Red SARA)',
    ],
    sections: [
      {
        title: '1. Redes interadministrativas: sTESTA / TESTA-ng (Europa) y Red SARA (España)',
        content:
          'Para evitar exponer tráfico administrativo confidencial a la Internet abierta, las AAPP construyen redes privadas interadministrativas jerárquicas. sTESTA / TESTA-ng es la red troncal IP/MPLS europea cifrada extremo a extremo (incluyendo nodos locales EuroGate en cada Estado miembro), soportando redes europeas como eDelivery, eIDAS, Sistema de Información de Schengen, EUCARIS o aduanas. En España, la Red SARA (regulada en el art. 13 del ENI) constituye la red de alta disponibilidad y malla redundante que conecta AGE, CC. AA. (a través de un PdP autonómico en cada comunidad), Entidades Locales (a menudo mediante redes provinciales/autonómicas o RedIRIS) e instituciones europeas (vía EuroGate de SARA hacia sTESTA).',
        table: {
          headers: ['Red', 'Ámbito territorial', 'Titular / Gestor', 'Conectados y servicios clave'],
          rows: [
            ['sTESTA / TESTA-ng', 'Unión Europea (transfronterizo)', 'Comisión Europea (DG DIGIT)', 'Redes nacionales (vía EuroGates); eIDAS, IMI, eDelivery, EUCARIS'],
            ['Red SARA', 'Nacional (AGE + CCAA + EELL)', 'SGAD (Ministerio Transformación Digital)', 'Puntos de Presencia (PdP); SIR, SCSP, @firma, DEHú, FACe, Cl@ve; enlace a sTESTA'],
            ['RedIRIS / RedIRIS-NOVA', 'Académico e investigador español', 'Red.es (Ministerio)', 'Universidades, centros I+D, eduroam (enlace GEANT europeo)'],
            ['Red NEREA', 'Entidades Locales de Andalucía', 'Junta de Andalucía (ADA) + Diputaciones', 'Ayuntamientos y diputaciones andaluzas <-> Junta <-> Red SARA'],
            ['RCJA', 'Junta de Andalucía y entes', 'Agencia Digital de Andalucía (ADA)', 'Miles de sedes JA, SAS, Educación (Andared) y Justicia; enlace a SARA'],
          ],
        },
      },
      {
        title: '2. Red NEREA y Red Corporativa de la Junta de Andalucía (RCJA)',
        content:
          'La Red NEREA (Red Administrativa de Interconexión de Entidades Locales de Andalucía) facilita el acceso de ayuntamientos y diputaciones provinciales andaluzas a los servicios horizontales autonómicos (MOAD, @ries, Port@firmas) y a la Red SARA de forma segura y sin duplicar enlaces individuales. Por su parte, la RCJA constituye la red privada corporativa multiservicio (voz, datos, vídeo, imagen médica) que une los CPDs corporativos de la Junta con miles de centros distribuidos por las 8 provincias: delegaciones territoriales, centros sanitarios del SAS (alta criticidad), más de 3.500 centros educativos públicos (red Andared), juzgados y centros de empleo, centralizando las salidas seguras hacia Internet (DMZ corporativas, proxies, cortafuegos perimetrales, anti-DDoS) y el Punto de Presencia (PdP) de Red SARA.',
      },
      {
        title: '3. Planificación, contratación y gestión de redes corporativas públicas',
        content:
          'La planificación y gestión de una macro-red como la RCJA abarca: diseño jerárquico de capacidad y redundancia (dual-homing de CPDs y sedes críticas con diversidad de caminos físicos y operadores), definición de Acuerdos de Nivel de Servicio (SLAs de disponibilidad >=99,9% / >=99,99% en hospitales, MTTR, latencia/jitter), licitación de lotes de telecomunicaciones bajo LCSP (acceso fijo, trunking, móvil/FWA), monitorización proactiva 24×7 desde el NOC (SNMPv3, NetFlow/IPFIX, sondas sintéticas), gestión de incidencias/cambios ITIL y coordinación permanente con el Centro de Operaciones de Ciberseguridad (CCOS) bajo el ENS.',
      },
    ],
    andalusiaSpecifics:
      'Tema nuclear de la especialidad TIC en la Junta de Andalucía. La ADA (Decreto 128/2021) ostenta la planificación, contratación unificada y operación de la RCJA (incluyendo redes de sedes administrativas, SAS, Andared educativo y sedes judiciales) y coordina la Red NEREA con las 8 diputaciones provinciales. Todo el tráfico hacia el exterior atraviesa los nodos centrales de salida segura supervisados por el CCOS (Centro de Operaciones de Ciberseguridad de la Junta de Andalucía), garantizando aislamiento de tráfico interadministrativo respecto a Internet mediante la conexión al PdP andaluz de la Red SARA.',
    examTrapsAndHighYield: [
      'La Red SARA (art. 13 del ENI RD 4/2010 y art. 155 Ley 40/2015) NO transporta tráfico abierto por Internet; es una red privada IP/MPLS aislada y cifrada con Puntos de Presencia (PdP) en las CC. AA.',
      'sTESTA / TESTA-ng conecta con la Red SARA española a través de un nodo frontera llamado EuroGate (no conecta directamente con cada ayuntamiento).',
      'No confundir Red NEREA (interconexión de entidades locales —ayuntamientos y diputaciones— de Andalucía) con RCJA (Red Corporativa de las sedes y entes de la propia Junta de Andalucía) ni con Andared (vertiente educativa de la red en colegios/institutos).',
      'RedIRIS (operada por Red.es) es la red académica y de investigación española (conectada a la europea GÉANT), distinta de Red SARA (administrativa).',
      'En los contratos de telecomunicaciones de redes públicas se distingue disponibilidad de enlace frente a MTBF (tiempo medio entre fallos) y MTTR (tiempo medio de reparación).',
    ],
    flashcards: [
      { front: '¿Qué es la Red SARA y en qué norma básica se regula?', back: 'Es la Red de Comunicaciones de las AAPP españolas gestionada por la SGAD; se regula en el art. 13 del ENI (RD 4/2010) y art. 155 de la Ley 40/2015.' },
      { front: '¿Cómo se conectan las redes nacionales españolas (Red SARA) con Europa (sTESTA)?', back: 'A través de un punto frontera cifrado denominado EuroGate ubicado en la Red SARA hacia sTESTA / TESTA-ng.' },
      { front: '¿Qué diferencia existe en Andalucía entre RCJA, Red NEREA y Andared?', back: 'RCJA es la red corporativa de la Junta de Andalucía; Andared da conectividad a los centros educativos públicos; Red NEREA interconecta diputaciones y ayuntamientos andaluces con la Junta y SARA.' },
      { front: '¿Qué organismo gestiona estratégicamente la RCJA desde 2021?', back: 'La Agencia Digital de Andalucía (ADA, Decreto 128/2021), con supervisión de ciberseguridad por el CCOS.' },
    ],
    essayOutline: {
      introduction:
        'Explicar el principio de cooperación interadministrativa (art. 155 Ley 40/2015) y la necesidad de redes públicas privadas, resilientes y aisladas de Internet para intercambiar datos ciudadanos y prestar servicios críticos.',
      epigraphs: [
        {
          epigraph: '1. Redes públicas europeas y nacionales: sTESTA/TESTA-ng, Red SARA y RedIRIS',
          suggestedMinutes: 20,
          maxPoints: 8,
          mustInclude: ['sTESTA / TESTA-ng y EuroGates (Ley de Europa Interoperable)', 'Red SARA (art. 13 ENI, PdPs, servicios SIR/SCSP/@firma/FACe)', 'RedIRIS / GÉANT en el ámbito investigador'],
        },
        {
          epigraph: '2. Redes autonómicas y locales en Andalucía: Red NEREA y RCJA',
          suggestedMinutes: 25,
          maxPoints: 9,
          mustInclude: ['Red NEREA: interconexión de diputaciones y ayuntamientos andaluces <-> Junta <-> SARA', 'RCJA: alcance (sedes administrativas, SAS, Educación/Andared, Justicia), topología de CPDs y salida centralizada a Internet/SARA'],
        },
        {
          epigraph: '3. Planificación, operación y seguridad de redes corporativas',
          suggestedMinutes: 20,
          maxPoints: 7,
          mustInclude: ['Diseño redundante (dual-homing, diversidad de operadores/rutas)', 'Gestión de SLAs (disponibilidad, MTTR, QoS) y NOC (SNMPv3, IPFIX)', 'Seguridad ENS y coordinación con el CCOS'],
        },
        {
          epigraph: '4. Retos de evolución en la Junta de Andalucía (ADA)',
          suggestedMinutes: 15,
          maxPoints: 6,
          mustInclude: ['Competencias de la ADA (Decreto 128/2021)', 'Evolución hacia SD-WAN, conectividad XGS-PON/5G y soporte al modelo Cloud híbrido'],
        },
      ],
      andalusiaHook:
        'Detallar la capilaridad única de la RCJA (miles de centros educativos, hospitalarios y administrativos) y el valor cohesionador de la Red NEREA para los municipios andaluces.',
      conclusion:
        'Resaltar la importancia estratégica de las redes interadministrativas como columna vertebral invisible del principio de "una sola vez" (Once-Only) y de la soberanía operativa pública.',
      oralDeliveryTips: [
        'Estructurar claramente la jerarquía territorial de abajo arriba o arriba abajo: Europa (sTESTA) <-> España (Red SARA) <-> Andalucía (RCJA / Red NEREA).',
        'Citar siempre el art. 13 del ENI y el art. 155 de la Ley 40/2015.',
      ],
    },
  },
  {
    id: 'E70',
    code: 70,
    part: 'especifico',
    block: 'B6 · Telecomunicaciones, Redes, Movilidad e IoT',
    officialTitle:
      'Redes de área personal (WPAN) y de área extensa de baja potencia (LPWAN). Ciudades inteligentes (Smart Cities) e Internet de las Cosas (IoT): conceptos, arquitectura, protocolos y seguridad.',
    examWeight: 'ALTA',
    estimatedStudyMinutes: 90,
    executiveSummary:
      'El Internet de las Cosas (IoT) conecta el mundo físico con plataformas digitales mediante redes inalámbricas de corto alcance WPAN —Bluetooth/BLE, IEEE 802.15.4 (base de Zigbee, Thread y el estándar unificado domótico Matter sobre IPv6/6LoWPAN), RFID pasivo/activo y NFC (13,56 MHz, ISO/IEC 14443)— y redes de largo alcance y ultrabajo consumo LPWAN (alcance de varios km y baterías de 5-10 años) divididas en bandas sin licencia (LoRaWAN con modulación Chirp Spread Spectrum en 868 MHz EU, Sigfox) y bandas licenciadas celulares 3GPP (NB-IoT y LTE-M). La capa de aplicación IoT usa protocolos ligeros como MQTT (TCP 1883/8883, patrón publish/subscribe con broker), CoAP (UDP 5683/5684, REST ligero sobre DTLS) y LwM2M (gestión remota de dispositivos). Las Smart Cities se normalizan en España mediante el CTN 178 de UNE (UNE 178104 plataformas de ciudad, UNE 178201 indicadores) y arquitecturas abiertas europeas como FIWARE (Context Broker con API estándar ETSI NGSI-LD), integrando Edge/Fog Computing, gemelos digitales urbanos y ciberseguridad IoT (ETSI EN 303 645, Directiva RED art. 3.3 y CRA).',
    normativeAndStandards: [
      'IEEE 802.15.4 (capa PHY/MAC para Zigbee, Thread y 6LoWPAN/RFC 4944) e ISO/IEC 14443 / 18092 (NFC 13,56 MHz)',
      'LoRa Alliance (LoRaWAN Regional Parameters EU868), 3GPP Release 13+ (NB-IoT / LTE-M)',
      'ISO/IEC 20922 (MQTT v3.1.1 / v5.0), IETF RFC 7252 (CoAP) y OMA LwM2M',
      'Familia UNE 178 (CTN 178 Smart Cities): UNE 178104 (Sistemas integrales de gestión / Plataforma Smart City), UNE 178201, UNE 178301 (Datos Abiertos)',
      'ETSI GS CIM 009 (NGSI-LD) y plataforma FIWARE (Orion Context Broker)',
      'ETSI EN 303 645 (Seguridad IoT de consumo), Directiva RED (art. 3.3 d/e/f) y Reglamento (UE) 2024/2847 (Cyber Resilience Act - CRA)',
    ],
    sections: [
      {
        title: '1. Tecnologías de conectividad WPAN (corto alcance) y LPWAN (largo alcance)',
        content:
          'Las WPAN cubren distancias personales o de edificio (centímetros a decenas de metros): RFID (LF 125 kHz, HF 13,56 MHz, UHF 860-960 MHz pasivo/activo), NFC (13,56 MHz, <10 cm, pagos y DNIe), BLE (2,4 GHz, sensores wearables/beacons) y la familia IEEE 802.15.4 (2,4 GHz / 868 MHz) sobre la que operan Zigbee, Thread (basado en 6LoWPAN IPv6 mesh nativo) y Matter (capa de aplicación unificada sobre Thread/Wi-Fi/Ethernet). Para cubrir ciudades enteras o entornos rurales/agrícolas con mínimo consumo energético nacen las LPWAN.',
        table: {
          headers: ['Tecnología LPWAN', 'Espectro / Estandarización', 'Modulación / Alcance típico', 'Velocidad / Características clave'],
          rows: [
            ['LoRaWAN', 'Sin licencia ISM (868 MHz EU)', 'CSS (Chirp Spread Spectrum) / 2–15 km', '0,3–50 kbps; permite redes privadas propias (gateways) y Clases A/B/C'],
            ['NB-IoT (Cat-NB1/NB2)', 'Licenciado celular (3GPP Rel. 13+)', 'OFDMA estrecho (180-200 kHz) / 10+ km', '~20–250 kbps; excelente penetración indoor (sótanos/contadores), sin handover voz'],
            ['LTE-M (Cat-M1)', 'Licenciado celular (3GPP)', '1,4 MHz LTE / 5–10 km', 'Hasta 1 Mbps; soporta movilidad (handover) y VoLTE (ideal seguimiento flotas/emergencias)'],
            ['Sigfox', 'Sin licencia ISM (868 MHz EU)', 'UNB (Ultra Narrow Band) / 10–40 km', '100 bps; máx. 140 mensajes uplink/día de 12 bytes (red operada centralizada)'],
          ],
        },
      },
      {
        title: '2. Arquitectura IoT, Edge/Fog Computing y protocolos ligeros (MQTT, CoAP, LwM2M)',
        content:
          'Una arquitectura IoT estándar comprende cuatro capas: Dispositivos/Sensores y Actuadores (Edge), Conectividad/Gateways (Edge/Fog Computing, procesando en cercanía para reducir latencia, tráfico WAN y dependencia cloud), Plataforma IoT (ingestión, device management, reglas) y Aplicaciones/Analítica/Gemelos Digitales. En mensajería, los dispositivos restringidos descartan HTTP pesado y emplean MQTT (publish/subscribe sobre TCP 1883 o TLS 8883 a través de un Broker central con niveles QoS 0/1/2, ideal para telemetría continua) o CoAP (patrón petición/respuesta REST binario sobre UDP 5683 o DTLS 5684 con GET/POST/PUT/DELETE mapeable 1:1 a HTTP), frecuentemente combinado con LwM2M para gestión del ciclo de vida y firmware OTA.',
        keyPoints: [
          'MQTT es Publish/Subscribe sobre TCP (broker central, QoS 0 at-most-once, QoS 1 at-least-once, QoS 2 exactly-once).',
          'CoAP es Request/Response tipo REST sobre UDP + DTLS (cabecera mínima de 4 bytes, soporta multicast).',
          'Edge Computing procesa en el propio dispositivo o gateway local; Fog Computing distribuye nodos intermedios en la red local/metropolitana antes del cloud.',
        ],
      },
      {
        title: '3. Ciudades Inteligentes (Smart Cities: UNE 178, FIWARE) y seguridad IoT',
        content:
          'Para evitar silos verticales urbanos ("una ciudad, una app por cada sensor de basura/riego/tráfico"), España lideró la normalización Smart City a través del comité UNE CTN 178 (destacando UNE 178104 sobre plataformas integrales de gestión de ciudad inteligente). En Europa, la plataforma de referencia abierta es FIWARE, centrada en un Context Broker (Orion) que gestiona entidades de contexto en tiempo real mediante la API estándar ETSI NGSI-LD (JSON-LD), alimentando Cuadros de Mando y Gemelos Digitales urbanos. En seguridad, el ecosistema IoT histórico ha sido el vector más débil (ej. botnet Mirai por contraseñas por defecto); hoy exigen arranque seguro, cifrado TLS/DTLS, actualizaciones OTA firmadas, segmentación de red y cumplimiento de ETSI EN 303 645, Directiva RED art. 3.3 y el nuevo Cyber Resilience Act (Regl. UE 2024/2847).',
      },
    ],
    andalusiaSpecifics:
      'Andalucía es referente europeo en Smart Cities y Smart Region: la Junta impulsa proyectos como Andalucía Smart (Estrategia y Libro Blanco / red de municipios inteligentes) y despliegues basados en estándares FIWARE / NGSI-LD (con fuerte polo de desarrollo e innovación FIWARE en Málaga/Sevilla y en plataformas provinciales de diputaciones), además de proyectos IoT con LoRaWAN y NB-IoT para eficiencia energética en edificios de la Junta, telegestión hídrica/riego inteligente en agricultura, prevención forestal INFOCA (sensores de detección temprana) y gestión turística/movilidad sostenible.',
    examTrapsAndHighYield: [
      'MQTT funciona sobre TCP (puertos 1883 / 8883 TLS) con patrón Publish/Subscribe; CoAP funciona sobre UDP (puertos 5683 / 5684 DTLS) con patrón REST Request/Response.',
      'LoRaWAN opera en bandas ISM sin licencia (868 MHz en Europa) y permite montar redes privadas propias; NB-IoT y LTE-M operan en espectro licenciado celular de operadores (3GPP).',
      'En LoRaWAN existen tres clases de dispositivos: Clase A (menor consumo, escucha solo tras transmitir), Clase B (ventanas programadas por beacon) y Clase C (escucha continua salvo al transmitir, mayor consumo).',
      'El estándar de interfaz de contexto de FIWARE adoptado por ETSI para Smart Cities es NGSI-LD (anteriormente NGSIv2).',
      'La familia normativa española de referencia para Ciudades Inteligentes es la serie UNE 178 (en concreto UNE 178104 para plataformas de gestión de ciudad).',
    ],
    flashcards: [
      { front: 'Compara MQTT y CoAP en transporte, patrón y puertos', back: 'MQTT: TCP (1883/8883 TLS), Publish/Subscribe con Broker (QoS 0,1,2). CoAP: UDP (5683/5684 DTLS), Request/Response REST ligero.' },
      { front: '¿Qué diferencia a NB-IoT de LoRaWAN?', back: 'NB-IoT es estándar celular 3GPP en espectro licenciado del operador; LoRaWAN usa espectro libre ISM (868 MHz EU) y permite desplegar gateways privados.' },
      { front: '¿Qué es FIWARE y qué API estándar utiliza?', back: 'Plataforma open source europea para entornos inteligentes/Smart Cities basada en Context Broker y la API estándar ETSI NGSI-LD (JSON-LD).' },
      { front: '¿Qué normas regulan las Smart Cities en España y la seguridad IoT en Europa?', back: 'Serie UNE 178 (UNE 178104 plataforma ciudad) en España; ETSI EN 303 645, Directiva RED art. 3.3 y Cyber Resilience Act (Regl. 2024/2847) en seguridad IoT.' },
    ],
    essayOutline: {
      introduction:
        'Presentar la convergencia entre redes de sensores de bajo consumo (WPAN/LPWAN), plataformas de datos en tiempo real (FIWARE) y territorios inteligentes para optimizar servicios públicos y sostenibilidad.',
      epigraphs: [
        {
          epigraph: '1. Conectividad WPAN (BLE, 802.15.4/Zigbee/Thread/Matter, RFID/NFC) y LPWAN',
          suggestedMinutes: 25,
          maxPoints: 9,
          mustInclude: ['WPAN: BLE, RFID/NFC (13,56 MHz) e IEEE 802.15.4 (Zigbee, Thread/6LoWPAN, Matter)', 'LPWAN sin licencia: LoRaWAN (868 MHz, CSS, Clases A/B/C) y Sigfox', 'LPWAN licenciada 3GPP: NB-IoT vs LTE-M'],
        },
        {
          epigraph: '2. Arquitectura IoT, Edge/Fog Computing y protocolos ligeros',
          suggestedMinutes: 20,
          maxPoints: 8,
          mustInclude: ['Capas de arquitectura IoT y Edge vs Fog Computing', 'MQTT (TCP 1883/8883, Pub/Sub, QoS 0/1/2)', 'CoAP (UDP 5683/5684 DTLS, REST) y OMA LwM2M'],
        },
        {
          epigraph: '3. Smart Cities (UNE 178, FIWARE, gemelos digitales) y seguridad IoT',
          suggestedMinutes: 20,
          maxPoints: 7,
          mustInclude: ['Familia UNE 178 (UNE 178104) y arquitectura FIWARE / NGSI-LD', 'Gemelos digitales urbanos', 'Seguridad IoT: ETSI EN 303 645, Dir. RED art. 3.3, CRA (2024/2847) y segmentación'],
        },
        {
          epigraph: '4. Iniciativas Smart Region e IoT en Andalucía',
          suggestedMinutes: 15,
          maxPoints: 6,
          mustInclude: ['Andalucía Smart y ecosistema FIWARE en Andalucía', 'Casos de uso: eficiencia energética pública, agricultura/agua e INFOCA'],
        },
      ],
      andalusiaHook:
        'Destacar el liderazgo de Andalucía en Smart Region y plataformas abiertas FIWARE/NGSI-LD en municipios y diputaciones, así como la sensorización agrícola y ambiental (INFOCA).',
      conclusion:
        'Resaltar la necesidad de interoperabilidad abierta (NGSI-LD, Matter) y ciberseguridad desde el diseño (CRA/EN 303 645) para evitar ecosistemas fragmentados e inseguros.',
      oralDeliveryTips: [
        'Dejar clara la tabla comparativa LoRaWAN vs Sigfox vs NB-IoT vs LTE-M y los puertos exactos de MQTT (1883/8883) y CoAP (5683/5684).',
        'Citar la norma UNE 178104 y el Cyber Resilience Act (2024/2847) aporta máxima actualidad normativa.',
      ],
    },
  },
];

