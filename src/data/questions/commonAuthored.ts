import type { Question } from '../../types/ope';

export const COMMON_AUTHORED_QUESTIONS: Question[] = [
  // C01 (5)
  {
    id: 'AUTH_C_001',
    category: 'comun',
    topicId: 'C01',
    relatedTopicIds: ['C01'],
    isHighYield: true,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'Conforme al artículo 168 de la Constitución Española, ¿cuál de los siguientes preceptos del Título I quedaría sometido al procedimiento agravado de reforma constitucional en caso de verse afectado por una reforma parcial?',
    options: [
      'El artículo 14 (igualdad ante la ley).',
      'El artículo 28 (libertad sindical y derecho de huelga).',
      'El artículo 30.2 (objeción de conciencia).',
      'El artículo 53.2 (recurso de amparo constitucional).'
    ],
    correctIndex: 1,
    explanation:
      'El procedimiento agravado del art. 168 CE se exige cuando la reforma parcial afecte al Título Preliminar, al Capítulo II, Sección 1ª del Título I (arts. 15 a 29) o al Título II. El art. 28 está dentro de esa Sección 1ª; el art. 14 precede a la Sección 1ª y los arts. 30.2 y 53.2 están fuera de ella.',
    reference: 'Art. 168.1 CE'
  },
  {
    id: 'AUTH_C_002',
    category: 'comun',
    topicId: 'C01',
    relatedTopicIds: ['C01'],
    isHighYield: true,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'Según el artículo 55.1 de la Constitución Española, durante la vigencia del estado de excepción declarado conforme al artículo 116, NO podrá ser suspendido el derecho recogido en:',
    options: [
      'El artículo 17.3 (información de derechos al detenido y asistencia de abogado).',
      'El artículo 18.2 (inviolabilidad del domicilio).',
      'El artículo 19 (libertad de residencia y circulación).',
      'El artículo 21 (derecho de reunión pacífica y manifestación).'
    ],
    correctIndex: 0,
    explanation:
      'El art. 55.1 CE exceptúa expresamente el apartado 3 del artículo 17 para el supuesto de declaración de estado de excepción; únicamente puede suspenderse el art. 17.3 en el estado de sitio.',
    reference: 'Art. 55.1 CE'
  },
  {
    id: 'AUTH_C_003',
    category: 'comun',
    topicId: 'C01',
    relatedTopicIds: ['C01'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'En relación con la suspensión individual de derechos del artículo 55.2 de la Constitución Española para investigaciones correspondientes a la actuación de bandas armadas o elementos terroristas, señale la opción correcta:',
    options: [
      'Requiere declaración previa del estado de alarma y convalidación del Senado.',
      'Puede suspender la libertad de expresión del artículo 20.1.a) CE por decisión gubernativa.',
      'Alcanza exclusivamente a los derechos de los artículos 17.2, 18.2 y 18.3 CE, mediante ley orgánica y con intervención judicial.',
      'Exime en todo caso del control parlamentario mientras dure la investigación policial.'
    ],
    correctIndex: 2,
    explanation:
      'El art. 55.2 CE permite que una ley orgánica determine la forma y casos en que, de forma individual y con la necesaria intervención judicial y el adecuado control parlamentario, puedan suspenderse para personas determinadas los derechos de los arts. 17.2 (plazo máximo detención), 18.2 (inviolabilidad domicilio) y 18.3 (secreto comunicaciones).',
    reference: 'Art. 55.2 CE'
  },
  {
    id: 'AUTH_C_004',
    category: 'comun',
    topicId: 'C01',
    relatedTopicIds: ['C01'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'En el procedimiento ordinario de reforma constitucional del artículo 167 CE, aprobada la reforma por las Cortes Generales, ¿cuándo se someterá a referéndum para su ratificación?',
    options: [
      'Siempre con carácter preceptivo en el plazo de treinta días.',
      'Cuando así lo solicite, dentro de los quince días siguientes a su aprobación, una décima parte de los miembros de cualquiera de las Cámaras.',
      'Cuando lo solicite el Gobierno o al menos tres Asambleas Legislativas de Comunidades Autónomas en el plazo de un mes.',
      'Únicamente si la reforma no obtuvo mayoría de dos tercios en el Congreso.'
    ],
    correctIndex: 1,
    explanation:
      'El art. 167.3 CE establece el referéndum facultativo cuando lo solicite, dentro de los 15 días siguientes a la aprobación de la reforma, una décima parte (1/10) de los miembros de cualquiera de las Cámaras.',
    reference: 'Art. 167.3 CE'
  },
  {
    id: 'AUTH_C_005',
    category: 'comun',
    topicId: 'C01',
    relatedTopicIds: ['C01'],
    isHighYield: true,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      '¿Cuál de los siguientes principios NO aparece enumerado expresamente en el artículo 9.3 de la Constitución Española?',
    options: [
      'La interdicción de la arbitrariedad de los poderes públicos.',
      'La irretroactividad de las disposiciones sancionadoras no favorables o restrictivas de derechos individuales.',
      'La publicidad de las normas.',
      'La economía, eficacia y coordinación administrativa.'
    ],
    correctIndex: 3,
    explanation:
      'El art. 9.3 CE garantiza: legalidad, jerarquía normativa, publicidad de las normas, irretroactividad de disposiciones sancionadoras no favorables o restrictivas de derechos individuales, seguridad jurídica, responsabilidad e interdicción de la arbitrariedad. La eficacia y coordinación figuran en el art. 103.1 CE y la economía del gasto en el art. 31.2 CE.',
    reference: 'Art. 9.3 y art. 103.1 CE'
  },

  // C02 (5)
  {
    id: 'AUTH_C_006',
    category: 'comun',
    topicId: 'C02',
    relatedTopicIds: ['C02'],
    isHighYield: true,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'En el procedimiento de investidura del artículo 99 de la Constitución Española, el plazo de dos meses para que el Rey disuelva ambas Cámaras y convoque nuevas elecciones si ningún candidato obtiene la confianza se computa a partir de:',
    options: [
      'La constitución de las Cortes Generales.',
      'La primera votación de investidura.',
      'La segunda votación de investidura por mayoría simple.',
      'La ronda de consultas del Rey con los representantes designados por los grupos políticos.'
    ],
    correctIndex: 1,
    explanation:
      'El art. 99.5 CE dispone expresamente que si transcurrido el plazo de dos meses, a partir de la primera votación de investidura, ningún candidato hubiere obtenido la confianza del Congreso, el Rey disolverá ambas Cámaras y convocará nuevas elecciones con el refrendo del Presidente del Congreso.',
    reference: 'Art. 99.5 CE'
  },
  {
    id: 'AUTH_C_007',
    category: 'comun',
    topicId: 'C02',
    relatedTopicIds: ['C02'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'Conforme al artículo 75.2 de la Constitución Española, las Cámaras podrán delegar en las Comisiones Legislativas Permanentes la aprobación de proyectos o proposiciones de ley, EXCEPTUANDO en todo caso:',
    options: [
      'Las leyes ordinarias de bases estatales de régimen local.',
      'La reforma constitucional, las cuestiones internacionales, las leyes orgánicas y de bases y los Presupuestos Generales del Estado.',
      'Los decretos-leyes convalidados tramitados como proyectos de ley por el procedimiento de urgencia.',
      'Las proposiciones de ley procedentes de la iniciativa legislativa popular.'
    ],
    correctIndex: 1,
    explanation:
      'El art. 75.3 CE excluye expresamente de la delegación legislativa en Comisión: la reforma constitucional, las cuestiones internacionales, las leyes orgánicas y de bases y los Presupuestos Generales del Estado.',
    reference: 'Art. 75.3 CE'
  },
  {
    id: 'AUTH_C_008',
    category: 'comun',
    topicId: 'C02',
    relatedTopicIds: ['C02'],
    isHighYield: true,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'Según el artículo 159 de la Constitución Española, ¿cómo se designan los doce Magistrados del Tribunal Constitucional y cuál es la duración de su mandato?',
    options: [
      '4 a propuesta del Congreso (3/5), 4 del Senado (3/5), 2 del Gobierno y 2 del CGPJ (3/5), por un período de 9 años renovándose por tercios cada 3.',
      '6 a propuesta del Congreso (3/5), 4 del Senado (3/5) y 2 del Gobierno, por un período de 6 años sin reelección.',
      '4 a propuesta del Congreso (mayoría absoluta), 4 del Senado (mayoría absoluta), 2 del Tribunal Supremo y 2 del Gobierno, por 9 años.',
      '5 a propuesta del Congreso, 5 del Senado y 2 del Consejo de Estado, por un período de 5 años.'
    ],
    correctIndex: 0,
    explanation:
      'El art. 159.1 y 159.3 CE establece 12 miembros nombrados por el Rey: 4 a propuesta del Congreso (3/5), 4 del Senado (3/5), 2 del Gobierno y 2 del CGPJ (3/5), designados por 9 años y renovándose por terceras partes cada 3 años.',
    reference: 'Art. 159 CE'
  },
  {
    id: 'AUTH_C_009',
    category: 'comun',
    topicId: 'C02',
    relatedTopicIds: ['C02'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'Cuando el Senado opone su veto a un proyecto de ley ordinaria remitido por el Congreso (art. 90 CE), el Congreso podrá ratificar el texto inicial:',
    options: [
      'Únicamente por mayoría de tres quintos en cualquier momento.',
      'Por mayoría absoluta, o por mayoría simple una vez transcurridos dos meses desde la interposición del veto.',
      'Por mayoría simple de forma inmediata sin necesidad de espera.',
      'Mediante comisión mixta paritaria de diputados y senadores cuya decisión es irrecurrible.'
    ],
    correctIndex: 1,
    explanation:
      'Según el art. 90.2 CE, el veto del Senado (aprobado por mayoría absoluta) puede ser superado por el Congreso aprobando el texto inicial por mayoría absoluta o por mayoría simple transcurridos dos meses desde la interposición del mismo.',
    reference: 'Art. 90.2 CE'
  },
  {
    id: 'AUTH_C_010',
    category: 'comun',
    topicId: 'C02',
    relatedTopicIds: ['C02'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      '¿Cuál de las siguientes afirmaciones sobre el Defensor del Pueblo (art. 54 CE y LO 3/1981) es INCORRECTA?',
    options: [
      'Es elegido por las Cortes Generales por mayoría de tres quintos de cada Cámara para un período de cinco años.',
      'Puede interponer recursos de inconstitucionalidad y de amparo ante el Tribunal Constitucional.',
      'Está sujeto a mandato imperativo de las Mesas del Congreso y del Senado en sus actuaciones inspectoras.',
      'Puede supervisar la actividad de las Administraciones Públicas, dando cuenta a las Cortes Generales.'
    ],
    correctIndex: 2,
    explanation:
      'Conforme al art. 6 de la LO 3/1981, el Defensor del Pueblo no está sujeto a mandato imperativo alguno y desempeña sus funciones con autonomía y según su criterio.',
    reference: 'Art. 54 y 162.1 CE; LO 3/1981'
  },

  // C03 (5)
  {
    id: 'AUTH_C_011',
    category: 'comun',
    topicId: 'C03',
    relatedTopicIds: ['C03'],
    isHighYield: true,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      '¿Cuál de las leyes previstas en el artículo 150 de la Constitución Española exige necesariamente rango de Ley Orgánica?',
    options: [
      'Las leyes marco del artículo 150.1 CE.',
      'Las leyes de transferencia o delegación de facultades de titularidad estatal del artículo 150.2 CE.',
      'Las leyes de armonización de disposiciones normativas autonómicas del artículo 150.3 CE.',
      'Todas las leyes del artículo 150 CE deben revestir forma de Ley Orgánica.'
    ],
    correctIndex: 1,
    explanation:
      'Solo el art. 150.2 CE exige Ley Orgánica para transferir o delegar facultades correspondientes a materia de titularidad estatal. Las leyes marco (150.1) y las de armonización (150.3) son leyes ordinarias, si bien la armonización exige apreciación previa de necesidad por mayoría absoluta de cada Cámara.',
    reference: 'Art. 150 CE'
  },
  {
    id: 'AUTH_C_012',
    category: 'comun',
    topicId: 'C03',
    relatedTopicIds: ['C03'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'De acuerdo con el artículo 149.3 de la Constitución Española, en caso de conflicto entre normas del Estado y de una Comunidad Autónoma, las normas del Estado prevalecerán sobre las de las Comunidades Autónomas:',
    options: [
      'En todo caso, con independencia del reparto competencial estatutario.',
      'En todo lo que no esté atribuido a la exclusiva competencia de las Comunidades Autónomas.',
      'Únicamente en las materias reguladas por Ley Orgánica estatal.',
      'Solo cuando medie declaración previa de armonización del Senado.'
    ],
    correctIndex: 1,
    explanation:
      'El art. 149.3 CE establece la cláusula de prevalencia señalando que las normas del Estado prevalecerán, en caso de conflicto, sobre las de las Comunidades Autónomas en todo lo que no esté atribuido a la exclusiva competencia de estas.',
    reference: 'Art. 149.3 CE'
  },
  {
    id: 'AUTH_C_013',
    category: 'comun',
    topicId: 'C03',
    relatedTopicIds: ['C03'],
    isHighYield: true,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'Conforme al artículo 155.1 de la Constitución Española, para adoptar las medidas necesarias a fin de obligar a una Comunidad Autónoma al cumplimiento forzoso de sus obligaciones constitucionales o legales, el Gobierno precisa:',
    options: [
      'Autorización por mayoría de tres quintos del Congreso de los Diputados.',
      'Requerimiento previo al Presidente de la Comunidad Autónoma y, en caso de no ser atendido, aprobación por mayoría absoluta del Senado.',
      'Dictamen vinculante del Tribunal Constitucional y aprobación por mayoría simple de ambas Cámaras.',
      'Acuerdo del Consejo de Política Fiscal y Financiera y convalidación del Congreso en treinta días.'
    ],
    correctIndex: 1,
    explanation:
      'El art. 155.1 CE exige previo requerimiento al Presidente de la Comunidad Autónoma y, de no ser atendido, la aprobación por mayoría absoluta del Senado (no interviene el Congreso).',
    reference: 'Art. 155.1 CE'
  },
  {
    id: 'AUTH_C_014',
    category: 'comun',
    topicId: 'C03',
    relatedTopicIds: ['C03'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'Según el artículo 153 de la Constitución Española, ¿a qué órgano corresponde el control de la actividad de los órganos de las Comunidades Autónomas relativa al ejercicio de funciones delegadas a que se refiere el apartado 2 del artículo 150?',
    options: [
      'Al Tribunal Constitucional en exclusiva.',
      'Al Gobierno, previo dictamen del Consejo de Estado.',
      'Al Tribunal de Cuentas mediante fiscalización previa.',
      'A la Sala de lo Contencioso-Administrativo de la Audiencia Nacional.'
    ],
    correctIndex: 1,
    explanation:
      'El art. 153.b) CE atribuye el control del ejercicio de funciones delegadas del art. 150.2 CE al Gobierno, previo dictamen del Consejo de Estado.',
    reference: 'Art. 153.b) CE'
  },
  {
    id: 'AUTH_C_015',
    category: 'comun',
    topicId: 'C03',
    relatedTopicIds: ['C03'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      '¿Qué establece el artículo 145 de la Constitución Española respecto a las relaciones de colaboración entre Comunidades Autónomas?',
    options: [
      'Permite la federación de Comunidades Autónomas limítrofes previa aprobación por Ley Orgánica.',
      'Prohíbe en todo caso la federación de Comunidades Autónomas y exige autorización de las Cortes Generales para los acuerdos de cooperación distintos de los convenios previstos estatutariamente.',
      'Exige autorización del Tribunal Constitucional para cualquier convenio de gestión de servicios propios.',
      'Prohíbe cualquier convenio interautonómico en materias de competencia exclusiva autonómica.'
    ],
    correctIndex: 1,
    explanation:
      'El art. 145.1 CE prohíbe en todo caso la federación de CCAA, y el art. 145.2 distingue entre convenios de gestión de servicios propios (comunicación a las Cortes) y demás acuerdos de cooperación (que precisan autorización de las Cortes Generales).',
    reference: 'Art. 145 CE'
  },

  // C04 (5)
  {
    id: 'AUTH_C_016',
    category: 'comun',
    topicId: 'C04',
    relatedTopicIds: ['C04'],
    isHighYield: true,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'De acuerdo con el artículo 141.1 de la Constitución Española, cualquier alteración de los límites provinciales habrá de ser aprobada por:',
    options: [
      'El Consejo de Gobierno de la respectiva Comunidad Autónoma mediante Decreto.',
      'Las Cortes Generales mediante Ley Orgánica.',
      'El Gobierno de la Nación mediante Real Decreto acordado en Consejo de Ministros.',
      'Las Diputaciones Provinciales afectadas por mayoría de dos tercios.'
    ],
    correctIndex: 1,
    explanation:
      'El art. 141.1 CE reserva expresamente a las Cortes Generales mediante Ley Orgánica la aprobación de cualquier alteración de los límites provinciales.',
    reference: 'Art. 141.1 CE'
  },
  {
    id: 'AUTH_C_017',
    category: 'comun',
    topicId: 'C04',
    relatedTopicIds: ['C04'],
    isHighYield: true,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'Según el artículo 7.4 de la Ley 7/1985 (LBRL), tras la reforma operada por la Ley 27/2013, las Entidades Locales solo podrán ejercer competencias distintas de las propias y de las atribuidas por delegación cuando:',
    options: [
      'Lo acuerde el Pleno por mayoría simple sin necesidad de informes externos.',
      'No se ponga en riesgo la sostenibilidad financiera del conjunto de la Hacienda municipal ni se incurra en ejecución simultánea del mismo servicio público con otra Administración, requiriéndose informes previos y vinculantes.',
      'Se trate exclusivamente de servicios mínimos obligatorios del artículo 26 LBRL.',
      'Obtengan autorización previa del Parlamento Europeo y del Ministerio de Hacienda.'
    ],
    correctIndex: 1,
    explanation:
      'El art. 7.4 LBRL condiciona el ejercicio de competencias "distintas" (impropias) a la no duplicidad y sostenibilidad financiera del conjunto de la Hacienda municipal, exigiendo informes previos y vinculantes de la Administración competente por razón de la materia y de la que tenga atribuida la tutela financiera.',
    reference: 'Art. 7.4 Ley 7/1985 (LBRL)'
  },
  {
    id: 'AUTH_C_018',
    category: 'comun',
    topicId: 'C04',
    relatedTopicIds: ['C04'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'Conforme al artículo 26.1 de la Ley 7/1985 (LBRL), ¿a partir de qué umbral de población es obligatorio para los municipios prestar los servicios de protección civil, evaluación e información de situaciones de necesidad social y prevención y extinción de incendios?',
    options: [
      'En todos los municipios con independencia de su población.',
      'En los municipios con población superior a 5.000 habitantes.',
      'En los municipios con población superior a 20.000 habitantes.',
      'En los municipios con población superior a 50.000 habitantes.'
    ],
    correctIndex: 2,
    explanation:
      'El art. 26.1.c) LBRL exige esos servicios en municipios con población superior a 20.000 habitantes (junto con instalaciones deportivas de uso público). De 5.000 hab. son parque público, biblioteca y tratamiento de residuos; de 50.000 hab., transporte colectivo urbano y medio ambiente urbano.',
    reference: 'Art. 26.1 Ley 7/1985 (LBRL)'
  },
  {
    id: 'AUTH_C_019',
    category: 'comun',
    topicId: 'C04',
    relatedTopicIds: ['C04'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'Según el artículo 3 de la Ley 7/1985 (LBRL), tienen la consideración de Entidades Locales territoriales obligatorias:',
    options: [
      'El Municipio, la Provincia, la Comarca y el Área Metropolitana.',
      'El Municipio, la Provincia y la Isla en los archipiélagos balear y canario.',
      'El Municipio, la Provincia y la Mancomunidad de municipios.',
      'Exclusivamente el Municipio y la Provincia.'
    ],
    correctIndex: 1,
    explanation:
      'El art. 3.1 LBRL enumera como Entidades Locales territoriales al Municipio, la Provincia y la Isla en los archipiélagos balear y canario. Comarcas, áreas metropolitanas y mancomunidades gozan asimismo de la condición de Entidades Locales en el art. 3.2 LBRL, pero no son territoriales obligatorias.',
    reference: 'Art. 3 Ley 7/1985 (LBRL)'
  },
  {
    id: 'AUTH_C_020',
    category: 'comun',
    topicId: 'C04',
    relatedTopicIds: ['C04', 'C05'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'En el ámbito de la Comunidad Autónoma de Andalucía, ¿qué órgano aprueba la creación o supresión de municipios y la alteración de términos municipales conforme al Estatuto de Autonomía y la LAULA?',
    options: [
      'Las Cortes Generales mediante Ley Orgánica.',
      'El Consejo de Gobierno de la Junta de Andalucía mediante Decreto.',
      'La Diputación Provincial correspondiente por mayoría absoluta.',
      'El Ministerio de Política Territorial.'
    ],
    correctIndex: 1,
    explanation:
      'Conforme al art. 60 EAA y los arts. 90 y ss. de la Ley 5/2010 (LAULA), los procedimientos de creación, fusión, segregación o supresión de municipios y alteración de términos municipales se resuelven por Decreto del Consejo de Gobierno de la Junta de Andalucía.',
    reference: 'Art. 60 EAA; arts. 90 y ss. Ley 5/2010 (LAULA)'
  },

  // C05 (5)
  {
    id: 'AUTH_C_021',
    category: 'comun',
    topicId: 'C05',
    relatedTopicIds: ['C05'],
    isHighYield: true,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'En el régimen de organización de los Municipios de Gran Población (Título X de la Ley 7/1985 LBRL), ¿qué especialidad rige respecto a la composición de la Junta de Gobierno Local?',
    options: [
      'Está prohibido que formen parte de ella personas que no ostenten la condición de concejal.',
      'El Alcalde podrá nombrar como miembros de la Junta de Gobierno Local a personas que no ostenten la condición de concejales, siempre que su número no supere un tercio de sus miembros, excluido el Alcalde.',
      'Sus miembros son elegidos directamente por los vecinos en urna separada.',
      'Sustituye íntegramente al Pleno en la aprobación de ordenanzas fiscales y presupuestos.'
    ],
    correctIndex: 1,
    explanation:
      'El art. 126.2 LBRL permite en los Municipios de Gran Población que el Alcalde nombre miembros de la JGL que no sean concejales hasta el límite de 1/3 del total de miembros (excluido el Alcalde), lo que está prohibido en los municipios de régimen común.',
    reference: 'Art. 126.2 Ley 7/1985 (LBRL)'
  },
  {
    id: 'AUTH_C_022',
    category: 'comun',
    topicId: 'C05',
    relatedTopicIds: ['C05'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'De acuerdo con el artículo 20.1 de la Ley 7/1985 (LBRL), en el régimen común municipal la Junta de Gobierno Local existe con carácter obligatorio:',
    options: [
      'En todos los municipios con independencia de su número de habitantes.',
      'En todos los municipios con población superior a 5.000 habitantes, y en los de menos cuando así lo disponga su reglamento orgánico o lo acuerde el Pleno.',
      'Únicamente en los municipios de más de 20.000 habitantes.',
      'Solamente en las capitales de provincia.'
    ],
    correctIndex: 1,
    explanation:
      'Según el art. 20.1.b) LBRL, la Junta de Gobierno Local es obligatoria en municipios con población superior a 5.000 habitantes y potestativa en los inferiores cuando lo prevea su reglamento orgánico o lo acuerde el Pleno.',
    reference: 'Art. 20.1.b) Ley 7/1985 (LBRL)'
  },
  {
    id: 'AUTH_C_023',
    category: 'comun',
    topicId: 'C05',
    relatedTopicIds: ['C05'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'Conforme al artículo 196 de la LOREG, si en la sesión constitutiva de un Ayuntamiento ningún candidato a Alcalde obtiene la mayoría absoluta de los votos de los concejales:',
    options: [
      'Se celebra una segunda votación a las 48 horas bastando la mayoría simple.',
      'Es proclamado Alcalde el concejal que encabece la lista que haya obtenido mayor número de votos populares en el correspondiente municipio.',
      'Asume la alcaldía el concejal de mayor edad hasta nueva convocatoria electoral.',
      'Designa al Alcalde el Pleno de la Diputación Provincial.'
    ],
    correctIndex: 1,
    explanation:
      'En el régimen electoral municipal del art. 196 LOREG no hay segunda votación: si ninguno obtiene mayoría absoluta de los concejales, queda proclamado Alcalde el concejal que encabece la lista más votada en las elecciones (resolviéndose el empate de votos populares por sorteo).',
    reference: 'Art. 196 LO 5/1985 (LOREG)'
  },
  {
    id: 'AUTH_C_024',
    category: 'comun',
    topicId: 'C05',
    relatedTopicIds: ['C05'],
    isHighYield: true,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'En relación con el Consejo Andaluz de Concertación Local (art. 95 EAA y LAULA), señale la respuesta correcta:',
    options: [
      'Está integrado exclusivamente por alcaldes de municipios de gran población.',
      'Es un órgano mixto de representación paritaria entre la Junta de Andalucía y los gobiernos locales, que informa preceptivamente anteproyectos de ley y disposiciones que afecten a competencias locales.',
      'Depende orgánicamente del Tribunal Superior de Justicia de Andalucía.',
      'Sus resoluciones tienen rango de Ley Orgánica autonómica.'
    ],
    correctIndex: 1,
    explanation:
      'El Consejo Andaluz de Concertación Local es el órgano mixto de relación institucional con composición paritaria de representantes de la Junta de Andalucía y de las entidades locales (art. 95 EAA y Ley 5/2010 LAULA), con función de informe preceptivo en normativa que afecte al régimen local.',
    reference: 'Art. 95 EAA; Ley 5/2010 (LAULA)'
  },
  {
    id: 'AUTH_C_025',
    category: 'comun',
    topicId: 'C05',
    relatedTopicIds: ['C05'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'En la elección de los miembros de las Diputaciones Provinciales (arts. 204-206 LOREG), los Diputados Provinciales son elegidos:',
    options: [
      'Por sufragio universal directo en listas cerradas provinciales coincidiendo con las elecciones autonómicas.',
      'De forma indirecta por partidos judiciales entre los concejales electos de los Ayuntamientos de cada partido judicial, en proporción a los votos obtenidos.',
      'Por designación directa del Consejo de Gobierno de la Comunidad Autónoma.',
      'Por los Alcaldes de todos los municipios de la provincia mediante voto ponderado por población.'
    ],
    correctIndex: 1,
    explanation:
      'Los diputados provinciales se eligen de forma indirecta por partidos judiciales entre los concejales electos de las listas que hayan obtenido algún concejal en el partido judicial, distribuyéndose los escaños mediante D\'Hondt en función de los votos obtenidos en dicho partido judicial.',
    reference: 'Arts. 204-206 LO 5/1985 (LOREG)'
  },

  // C06 (2)
  {
    id: 'AUTH_C_026',
    category: 'comun',
    topicId: 'C06',
    relatedTopicIds: ['C06'],
    isHighYield: true,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'Conforme al artículo 248 del Estatuto de Autonomía para Andalucía (LO 2/2007), en el procedimiento ordinario de reforma estatutaria la aprobación por el Parlamento de Andalucía requiere:',
    options: [
      'Mayoría absoluta de sus miembros, seguida de referéndum y convalidación del Senado.',
      'Mayoría de tres quintos de los miembros del Parlamento, aprobación de las Cortes Generales mediante Ley Orgánica y referéndum positivo de los electores andaluces en el plazo máximo de seis meses.',
      'Mayoría de dos tercios del Parlamento y disolución automática de la Cámara.',
      'Mayoría simple del Parlamento y ratificación por los Plenos de las ocho Diputaciones Provinciales.'
    ],
    correctIndex: 1,
    explanation:
      'El art. 248 EAA exige: iniciativa (Gobierno, 1/5 Parlamento o Cortes), aprobación por mayoría de 3/5 del Parlamento de Andalucía, aprobación por las Cortes Generales mediante Ley Orgánica y referéndum en Andalucía en el plazo máximo de 6 meses.',
    reference: 'Art. 248 LO 2/2007 (EAA)'
  },
  {
    id: 'AUTH_C_027',
    category: 'comun',
    topicId: 'C06',
    relatedTopicIds: ['C06'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'Según el artículo 42.2 del Estatuto de Autonomía para Andalucía, ¿qué potestades comprende una competencia calificada estatutariamente como "ejecutiva"?',
    options: [
      'Únicamente la ejecución material de actos administrativos singulares, sin potestad normativa ni autoorganizativa.',
      'La función ejecutiva, que incluye la potestad de organización de su propia administración y, cuando proceda, la aprobación de disposiciones reglamentarias para la ejecución de la normativa del Estado.',
      'La potestad legislativa plena en el marco de las bases estatales.',
      'Exclusivamente la potestad inspectora y sancionadora por delegación del art. 150.2 CE.'
    ],
    correctIndex: 1,
    explanation:
      'El art. 42.2.3º EAA precisa expresamente que las competencias ejecutivas incluyen la potestad de organización de su propia administración y, cuando proceda, la aprobación de disposiciones reglamentarias para la ejecución de la normativa estatal.',
    reference: 'Art. 42.2.3º LO 2/2007 (EAA)'
  },

  // C07 (2)
  {
    id: 'AUTH_C_028',
    category: 'comun',
    topicId: 'C07',
    relatedTopicIds: ['C07'],
    isHighYield: true,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'De acuerdo con la Ley 2/2021, de 18 de junio, de lucha contra el fraude y la corrupción en Andalucía y protección de la persona denunciante, la Oficina Andaluza contra el Fraude y la Corrupción (OAAF):',
    options: [
      'Es un órgano desconcentrado dependiente orgánicamente de la Consejería competente en materia de Justicia.',
      'Es una entidad de derecho público con personalidad jurídica propia y plena autonomía orgánica y funcional, adscrita al Parlamento de Andalucía.',
      'Forma parte de la estructura orgánica de la Intervención General de la Junta de Andalucía.',
      'Su titular es designado libremente por el Consejo de Gobierno por un mandato indefinido.'
    ],
    correctIndex: 1,
    explanation:
      'La OAAF se configura en la Ley 2/2021 como entidad de derecho público con personalidad jurídica propia y plena autonomía orgánica y funcional, adscrita al Parlamento de Andalucía, siendo su Dirección elegida por el Parlamento (3/5 o mayoría absoluta en segunda votación) por un mandato de 5 años no renovable.',
    reference: 'Ley 2/2021, de 18 de junio'
  },
  {
    id: 'AUTH_C_029',
    category: 'comun',
    topicId: 'C07',
    relatedTopicIds: ['C07'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'Según el Estatuto de Autonomía para Andalucía (art. 101) y la normativa reguladora del Parlamento de Andalucía, ¿cuál es la composición mínima y el mandato ordinario de los diputados del Parlamento?',
    options: [
      'Un mínimo de 100 diputados por un mandato de 5 años.',
      'Un mínimo de 109 diputados por un mandato de 4 años.',
      'Entre 109 y 150 diputados por un mandato de 4 años.',
      'Exactamente 120 diputados por un mandato de 4 años.'
    ],
    correctIndex: 1,
    explanation:
      'El art. 101.1 EAA establece que el Parlamento estará compuesto por un mínimo de 109 Diputados y Diputadas, elegidos por sufragio universal por un mandato de cuatro años.',
    reference: 'Art. 101 LO 2/2007 (EAA)'
  },

  // C08 (5)
  {
    id: 'AUTH_C_030',
    category: 'comun',
    topicId: 'C08',
    relatedTopicIds: ['C08'],
    isHighYield: true,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'En la Comunidad Autónoma de Andalucía (art. 126 EAA), ¿qué fracción de miembros del Parlamento de Andalucía se exige para proponer una moción de censura contra la Presidencia de la Junta?',
    options: [
      'Al menos la décima parte (1/10) de los miembros del Parlamento.',
      'Al menos la quinta parte (1/5) de los miembros del Parlamento.',
      'Al menos la cuarta parte (1/4) de los miembros del Parlamento.',
      'Al menos la tercera parte (1/3) de los miembros del Parlamento.'
    ],
    correctIndex: 2,
    explanation:
      'A diferencia del Congreso estatal (1/10 en el art. 113 CE), el art. 126.1 del Estatuto de Autonomía para Andalucía exige que la moción de censura sea propuesta al menos por una cuarta parte (1/4) de los miembros del Parlamento.',
    reference: 'Art. 126.1 LO 2/2007 (EAA)'
  },
  {
    id: 'AUTH_C_031',
    category: 'comun',
    topicId: 'C08',
    relatedTopicIds: ['C08'],
    isHighYield: true,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'Conforme a la Ley 6/2006, de 24 de octubre, del Gobierno de la Comunidad Autónoma de Andalucía (art. 40), ¿qué órgano colegiado tiene por función preparar las sesiones del Consejo de Gobierno?',
    options: [
      'La Comisión Delegada de Asuntos Económicos.',
      'La Comisión General de Viceconsejeros y Viceconsejeras.',
      'El Consejo Consultivo de Andalucía.',
      'La Junta de Secretarios Generales Técnicos.'
    ],
    correctIndex: 1,
    explanation:
      'El art. 40 de la Ley 6/2006 regula la Comisión General de Viceconsejeros y Viceconsejeras como el órgano encargado de preparar las sesiones del Consejo de Gobierno, examinando los asuntos que hayan de someterse a este.',
    reference: 'Art. 40 Ley 6/2006'
  },
  {
    id: 'AUTH_C_032',
    category: 'comun',
    topicId: 'C08',
    relatedTopicIds: ['C08'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'De acuerdo con el artículo 110 del Estatuto de Autonomía para Andalucía, ¿cuál de las siguientes materias NO puede ser regulada mediante Decreto-ley aprobado por el Consejo de Gobierno?',
    options: [
      'Medidas tributarias coyunturales no excluidas por reserva estatutaria.',
      'Medidas urgentes de simplificación de procedimientos administrativos.',
      'Los derechos establecidos en el Estatuto, el régimen electoral, las instituciones de la Junta y los Presupuestos de la Comunidad Autónoma.',
      'Subvenciones extraordinarias ante catástrofes naturales.'
    ],
    correctIndex: 2,
    explanation:
      'El art. 110.1 EAA prohíbe expresamente que los Decretos-leyes afecten a los derechos establecidos en el Estatuto, al régimen electoral, a las instituciones de la Junta de Andalucía, ni puedan aprobar los Presupuestos de la Comunidad Autónoma.',
    reference: 'Art. 110.1 LO 2/2007 (EAA)'
  },
  {
    id: 'AUTH_C_033',
    category: 'comun',
    topicId: 'C08',
    relatedTopicIds: ['C08'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'En relación con el Consejo Consultivo de Andalucía (art. 129 EAA y Ley 4/2005), señale la afirmación correcta:',
    options: [
      'Tiene su sede en Sevilla y depende jerárquicamente de la Consejería de Justicia.',
      'Tiene su sede en Granada y sus dictámenes son, por regla general, preceptivos pero no vinculantes, salvo que una ley disponga expresamente lo contrario.',
      'Sus dictámenes son siempre vinculantes para el Consejo de Gobierno.',
      'Solo asesora al Parlamento de Andalucía, estando excluidas las Entidades Locales.'
    ],
    correctIndex: 1,
    explanation:
      'El Consejo Consultivo de Andalucía tiene su sede en Granada (Ley 4/2005), goza de autonomía orgánica y funcional, asesora tanto a la Junta como a entidades locales y universidades, y sus dictámenes no son vinculantes salvo excepción legal (como el art. 106 LPAC).',
    reference: 'Art. 129 EAA; Ley 4/2005'
  },
  {
    id: 'AUTH_C_034',
    category: 'comun',
    topicId: 'C08',
    relatedTopicIds: ['C08'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'Según el artículo 127 del Estatuto de Autonomía para Andalucía, ¿en cuál de los siguientes supuestos NO podrá la Presidencia de la Junta decretar la disolución anticipada del Parlamento?',
    options: [
      'Durante el último año de la legislatura ordinaria.',
      'Durante el primer período de sesiones, cuando esté en trámite una moción de censura o antes de que transcurra un año desde la última disolución.',
      'Cuando se haya rechazado el Proyecto de Ley del Presupuesto en el segundo año.',
      'Durante los meses de verano entre períodos de sesiones.'
    ],
    correctIndex: 1,
    explanation:
      'El art. 127.2 EAA impide la disolución anticipada durante el primer período de sesiones, cuando esté en trámite una moción de censura o cuando no haya transcurrido al menos un año desde la última disolución por este procedimiento (salvo disolución automática por falta de investidura).',
    reference: 'Art. 127.2 LO 2/2007 (EAA)'
  },

  // C09 (5)
  {
    id: 'AUTH_C_035',
    category: 'comun',
    topicId: 'C09',
    relatedTopicIds: ['C09'],
    isHighYield: true,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'Conforme a la Ley 9/2007, de 22 de octubre, de la Administración de la Junta de Andalucía (LAJA), ¿qué rango administrativo tienen las personas titulares de las Secretarías Generales Técnicas de las Consejerías?',
    options: [
      'Rango de Viceconsejero.',
      'Rango de Director General.',
      'Rango de Subdirector General.',
      'Rango de Delegado Territorial.'
    ],
    correctIndex: 1,
    explanation:
      'Según el art. 29 de la LAJA, las Secretarías Generales Técnicas tienen rango de Dirección General y ejercen las competencias sobre servicios comunes (asesoría jurídica interna, personal, presupuesto, contratación, etc.) de la Consejería.',
    reference: 'Art. 29 Ley 9/2007 (LAJA)'
  },
  {
    id: 'AUTH_C_036',
    category: 'comun',
    topicId: 'C09',
    relatedTopicIds: ['C09'],
    isHighYield: true,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'Según la tipología de entidades instrumentales de la LAJA (arts. 50-81), ¿cuál de las siguientes entidades tiene naturaleza jurídica privada y NO puede ejercer en ningún caso potestades administrativas?',
    options: [
      'Una Agencia Administrativa.',
      'Una Agencia Pública Empresarial.',
      'Una Agencia de Régimen Especial.',
      'Una Sociedad Mercantil o Fundación del Sector Público Andaluz.'
    ],
    correctIndex: 3,
    explanation:
      'La LAJA distingue entre entidades instrumentales de derecho público (Agencias administrativas, públicas empresariales y de régimen especial) y entidades instrumentales de derecho privado (sociedades mercantiles y fundaciones del sector público andaluz), prohibiendo a estas últimas el ejercicio de potestades administrativas.',
    reference: 'Arts. 52, 75 y 78 Ley 9/2007 (LAJA)'
  },
  {
    id: 'AUTH_C_037',
    category: 'comun',
    topicId: 'C09',
    relatedTopicIds: ['C09'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'De acuerdo con el artículo 56 de la LAJA, la creación de agencias administrativas, agencias públicas empresariales y agencias de régimen especial requiere:',
    options: [
      'Únicamente Orden de la Consejería de Hacienda.',
      'Autorización por Ley del Parlamento de Andalucía y aprobación de sus estatutos mediante Decreto del Consejo de Gobierno.',
      'Acuerdo de la Comisión General de Viceconsejeros publicado en el BOJA.',
      'Aprobación por Real Decreto del Consejo de Ministros previo informe del Consejo Consultivo.'
    ],
    correctIndex: 1,
    explanation:
      'El art. 56 LAJA exige que la creación de cualquier agencia sea autorizada por Ley del Parlamento de Andalucía, produciéndose su efectiva constitución con la aprobación de sus estatutos por Decreto del Consejo de Gobierno.',
    reference: 'Arts. 56-57 Ley 9/2007 (LAJA)'
  },
  {
    id: 'AUTH_C_038',
    category: 'comun',
    topicId: 'C09',
    relatedTopicIds: ['C09'],
    isHighYield: true,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'Según la Ley 3/2005, de 8 de abril, de Incompatibilidades de Altos Cargos de la Administración de la Junta de Andalucía, ¿durante cuánto tiempo tras el cese tienen prohibido los altos cargos prestar servicios en empresas privadas relacionadas directamente con las competencias del cargo desempeñado?',
    options: [
      'Durante 1 año siguiente a la fecha del cese.',
      'Durante 2 años siguientes a la fecha del cese.',
      'Durante 4 años siguientes a la fecha del cese.',
      'No existe limitación tras el cese si no perciben pensión indemnizatoria.'
    ],
    correctIndex: 1,
    explanation:
      'La Ley 3/2005 fija un período de incompatibilidad posterior al cese de 2 años en empresas o sociedades privadas con las que hubiesen tenido relación directa por razón de su cargo o sobre las que hubiesen adoptado resoluciones.',
    reference: 'Art. 7 Ley 3/2005'
  },
  {
    id: 'AUTH_C_039',
    category: 'comun',
    topicId: 'C09',
    relatedTopicIds: ['C09'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'En la organización territorial de la Administración de la Junta de Andalucía (art. 35 y ss. LAJA), ¿quién representa al Gobierno de la Junta de Andalucía en la provincia?',
    options: [
      'La persona titular de la Presidencia de la Diputación Provincial.',
      'La persona titular de la Delegación del Gobierno de la Junta de Andalucía en la provincia.',
      'El Subdelegado del Gobierno en la provincia.',
      'El Secretario General Técnico de mayor antigüedad.'
    ],
    correctIndex: 1,
    explanation:
      'Conforme al art. 36 LAJA, la persona titular de la Delegación del Gobierno de la Junta de Andalucía ostenta la representación del Gobierno de la Junta en la provincia y coordina las Delegaciones Territoriales/Provinciales.',
    reference: 'Arts. 35-38 Ley 9/2007 (LAJA)'
  },

  // C10 (5)
  {
    id: 'AUTH_C_040',
    category: 'comun',
    topicId: 'C10',
    relatedTopicIds: ['C10'],
    isHighYield: true,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'De acuerdo con el artículo 15 del Tratado de la Unión Europea (TUE), el Consejo Europeo:',
    options: [
      'Ejerce conjuntamente con el Parlamento Europeo la función legislativa ordinaria y presupuestaria.',
      'Da a la Unión los impulsos necesarios para su desarrollo y define sus orientaciones y prioridades políticas generales, pero NO ejerce función legislativa alguna.',
      'Está integrado por un Comisario de cada Estado miembro elegido por 5 años.',
      'Tiene su sede permanente en Estrasburgo y rota su Presidencia cada seis meses entre sus miembros.'
    ],
    correctIndex: 1,
    explanation:
      'El art. 15.1 TUE dispone expresamente que el Consejo Europeo dará a la Unión los impulsos necesarios y definirá sus orientaciones políticas generales, sin ejercer función legislativa alguna. La función legislativa corresponde conjuntamente al Parlamento Europeo y al Consejo (de la UE).',
    reference: 'Art. 15.1 TUE'
  },
  {
    id: 'AUTH_C_041',
    category: 'comun',
    topicId: 'C10',
    relatedTopicIds: ['C10'],
    isHighYield: true,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'En el sistema de fuentes del Derecho derivado de la Unión Europea (art. 288 TFUE), ¿qué acto jurídico tiene alcance general, es obligatorio en todos sus elementos y directamente aplicable en cada Estado miembro sin necesidad de norma nacional de transposición?',
    options: [
      'La Directiva.',
      'El Reglamento.',
      'La Recomendación.',
      'El Dictamen.'
    ],
    correctIndex: 1,
    explanation:
      'El art. 288 TFUE define el Reglamento como norma de alcance general, obligatoria en todos sus elementos y directamente aplicable en cada Estado miembro. La Directiva obliga solo en cuanto al resultado, requiriendo transposición.',
    reference: 'Art. 288 TFUE'
  },
  {
    id: 'AUTH_C_042',
    category: 'comun',
    topicId: 'C10',
    relatedTopicIds: ['C10'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      '¿Qué mayoría se requiere por regla general en el Consejo de la Unión Europea cuando decide por mayoría cualificada a propuesta de la Comisión (art. 16.4 TUE)?',
    options: [
      'Un mínimo del 55% de los miembros del Consejo (al menos 15 Estados) que reúnan al menos el 65% de la población de la Unión.',
      'Un mínimo del 65% de los Estados miembros que representen al menos el 55% de la población de la Unión.',
      'Dos tercios de los Estados miembros independientemente de su población.',
      'Mayoría absoluta de los Estados miembros más el voto favorable de los cuatro Estados más poblados.'
    ],
    correctIndex: 0,
    explanation:
      'La regla de la doble mayoría cualificada (art. 16.4 TUE) exige al menos el 55% de los Estados miembros (incluyendo al menos 15 de ellos) que representen como mínimo al 65% de la población de la Unión (la minoría de bloqueo exige al menos 4 miembros).',
    reference: 'Art. 16.4 TUE'
  },
  {
    id: 'AUTH_C_043',
    category: 'comun',
    topicId: 'C10',
    relatedTopicIds: ['C10'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      '¿Cuál de las siguientes instituciones de la Unión Europea tiene su sede en Fráncfort y cuál en Luxemburgo?',
    options: [
      'El Parlamento Europeo en Fráncfort y la Comisión Europea en Luxemburgo.',
      'El Banco Central Europeo en Fráncfort, y el Tribunal de Justicia de la UE y el Tribunal de Cuentas en Luxemburgo.',
      'El Consejo Europeo en Fráncfort y el Comité de las Regiones en Luxemburgo.',
      'El BCE en Luxemburgo y el TJUE en Estrasburgo.'
    ],
    correctIndex: 1,
    explanation:
      'El BCE tiene sede en Fráncfort del Meno; tanto el Tribunal de Justicia de la UE (TJUE) como el Tribunal de Cuentas Europeo tienen su sede en Luxemburgo.',
    reference: 'Protocolo nº 6 sobre sedes de las instituciones UE'
  },
  {
    id: 'AUTH_C_044',
    category: 'comun',
    topicId: 'C10',
    relatedTopicIds: ['C10'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'Conforme al Título IX del Estatuto de Autonomía para Andalucía (arts. 230-239), señale la afirmación correcta sobre la participación de Andalucía ante la Unión Europea:',
    options: [
      'Andalucía carece de competencias para ejecutar directivas europeas aunque recaigan sobre materias exclusivas estatutarias.',
      'La Junta de Andalucía participa en la formación de las posiciones del Estado ante la UE en asuntos que afecten a sus competencias e intereses, cuenta con delegación en Bruselas y participa en el Comité de las Regiones.',
      'El Parlamento de Andalucía tiene voto vinculante en las sesiones del Consejo de la Unión Europea.',
      'La Junta de Andalucía puede suscribir tratados internacionales soberanos de adhesión a la UE.'
    ],
    correctIndex: 1,
    explanation:
      'El Título IX EAA (arts. 230-239) reconoce la participación de Andalucía en la formación de la posición estatal ante la UE (vía CARUE), la aplicación y ejecución del Derecho de la UE en sus competencias, la representación en el Comité de las Regiones y el mantenimiento de una Delegación en Bruselas.',
    reference: 'Arts. 230-239 LO 2/2007 (EAA)'
  },

  // C11 (5)
  {
    id: 'AUTH_C_045',
    category: 'comun',
    topicId: 'C11',
    relatedTopicIds: ['C11'],
    isHighYield: true,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'En la política de cohesión de la Unión Europea para el período 2021-2027 (Reglamento UE 2021/1060), Andalucía se clasifica como:',
    options: [
      'Región más desarrollada (PIB per cápita superior al 100% de la media UE-27).',
      'Región en transición (PIB per cápita entre el 75% y el 100% de la media UE-27).',
      'Región menos desarrollada (PIB per cápita inferior al 75% de la media UE-27).',
      'Región ultraperiférica con exención aduanera plena.'
    ],
    correctIndex: 2,
    explanation:
      'Para el Marco Financiero Plurianual 2021-2027, Andalucía tiene un PIB per cápita inferior al 75% de la media de la UE-27, clasificándose como región menos desarrollada (con tasa máxima de cofinanciación FEDER/FSE+ de hasta el 85%).',
    reference: 'Art. 108 Reglamento (UE) 2021/1060'
  },
  {
    id: 'AUTH_C_046',
    category: 'comun',
    topicId: 'C11',
    relatedTopicIds: ['C11'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'Entre las cuatro libertades fundamentales del mercado interior europeo (art. 26 y ss. TFUE), ¿cuál de ellas prohíbe expresamente las restricciones no solo entre Estados miembros sino también entre Estados miembros y terceros países?',
    options: [
      'La libre circulación de mercancías (art. 28 TFUE).',
      'La libre circulación de trabajadores (art. 45 TFUE).',
      'La libre prestación de servicios (art. 56 TFUE).',
      'La libre circulación de capitales y pagos (art. 63 TFUE).'
    ],
    correctIndex: 3,
    explanation:
      'El art. 63 TFUE es el único precepto de las cuatro libertades que prohíbe las restricciones a los movimientos de capitales y pagos tanto entre Estados miembros como entre Estados miembros y terceros países.',
    reference: 'Art. 63 TFUE'
  },
  {
    id: 'AUTH_C_047',
    category: 'comun',
    topicId: 'C11',
    relatedTopicIds: ['C11'],
    isHighYield: true,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      '¿Qué nuevo fondo se creó en el Marco Financiero Plurianual 2021-2027 dentro de la política de cohesión para mitigar los costes socioeconómicos de la transición climática en territorios dependientes de industrias intensivas o combustibles fósiles (incluyendo provincias andaluzas como Almería, Cádiz y Córdoba)?',
    options: [
      'El Fondo de Cohesión (FC).',
      'El Fondo de Transición Justa (FTJ).',
      'El Fondo Europeo Marítimo, de Pesca y de Acuicultura (FEMPA).',
      'El Fondo de Solidaridad Presupuestaria (FSP).'
    ],
    correctIndex: 1,
    explanation:
      'El Fondo de Transición Justa (FTJ, Reglamento UE 2021/1056) es el primer pilar del Mecanismo para una Transición Justa en el MFP 2021-2027 y apoya la diversificación económica y recualificación laboral en territorios afectados por la descarbonización.',
    reference: 'Reglamento (UE) 2021/1056'
  },
  {
    id: 'AUTH_C_048',
    category: 'comun',
    topicId: 'C11',
    relatedTopicIds: ['C11'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      '¿Cómo se aprueba el Reglamento por el que se establece el Marco Financiero Plurianual (MFP) de la Unión Europea según el artículo 312.2 TFUE?',
    options: [
      'Por mayoría cualificada del Consejo y dictamen consultivo del Parlamento Europeo.',
      'Por el Consejo por unanimidad con arreglo a un procedimiento legislativo especial, previa aprobación del Parlamento Europeo por mayoría de los miembros que lo componen.',
      'Por la Comisión Europea mediante acto delegado ratificado por el Consejo Europeo.',
      'Por procedimiento legislativo ordinario (mayoría simple del Parlamento y cualificada del Consejo).'
    ],
    correctIndex: 1,
    explanation:
      'El art. 312.2 TFUE exige procedimiento legislativo especial: el Consejo aprueba el Reglamento del MFP por UNANIMIDAD, previa aprobación del Parlamento Europeo por mayoría de los miembros que lo componen.',
    reference: 'Art. 312.2 TFUE'
  },
  {
    id: 'AUTH_C_049',
    category: 'comun',
    topicId: 'C11',
    relatedTopicIds: ['C11'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'En el sistema de ingresos del Presupuesto de la Unión Europea, ¿qué nuevo recurso propio se introdujo a partir del 1 de enero de 2021?',
    options: [
      'Un impuesto directo armonizado sobre las nóminas de los empleados públicos europeos.',
      'Una contribución nacional calculada sobre el peso de los residuos de envases de plástico no reciclados.',
      'Un recargo fijo del 2% sobre el Impuesto sobre Sociedades de las pymes.',
      'La cesión íntegra del IRPF de los residentes en regiones más desarrolladas.'
    ],
    correctIndex: 1,
    explanation:
      'La Decisión (UE, Euratom) 2020/2053 sobre recursos propios introdujo desde el 1 de enero de 2021 el recurso basado en los residuos de envases de plástico no reciclados (0,80 €/kg), sumándose a derechos de aduana, recurso IVA y recurso RNB.',
    reference: 'Art. 311 TFUE; Decisión (UE, Euratom) 2020/2053'
  },

  // C12 (2)
  {
    id: 'AUTH_C_050',
    category: 'comun',
    topicId: 'C12',
    relatedTopicIds: ['C12'],
    isHighYield: true,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'En el control judicial de la potestad discrecional de la Administración, ¿qué prohíbe expresamente el artículo 71.2 de la Ley 29/1998 (LJCA) a los órganos jurisdiccionales?',
    options: [
      'Anular un acto administrativo por desviación de poder.',
      'Comprobar la existencia y exactitud de los hechos determinantes que justifican el acto.',
      'Determinar la forma en que han de quedar redactados los preceptos de una disposición general o determinar el contenido discrecional de los actos que anulen.',
      'Condenar en costas a la Administración demandada cuando pierda el pleito.'
    ],
    correctIndex: 2,
    explanation:
      'El art. 71.2 LJCA preserva el núcleo discrecional frente a la sustitución judicial: los órganos jurisdiccionales no podrán determinar la forma en que han de quedar redactados los preceptos de una disposición general en sustitución de los anulados, ni podrán determinar el contenido discrecional de los actos que anulen.',
    reference: 'Art. 71.2 Ley 29/1998 (LJCA)'
  },
  {
    id: 'AUTH_C_051',
    category: 'comun',
    topicId: 'C12',
    relatedTopicIds: ['C12'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'La doctrina y el artículo 70.2 de la LJCA definen la "desviación de poder" como:',
    options: [
      'La emisión de un acto por un órgano manifiestamente incompetente por razón de la materia.',
      'El ejercicio de potestades administrativas para fines distintos de los fijados por el ordenamiento jurídico.',
      'La omisión total y absoluta del procedimiento legalmente establecido.',
      'La revocación de un acto firme favorable sin previa declaración de lesividad.'
    ],
    correctIndex: 1,
    explanation:
      'El art. 70.2 LJCA define la desviación de poder como el ejercicio de potestades administrativas para fines distintos de los fijados por el ordenamiento jurídico (vicio de anulabilidad según el art. 48.1 LPAC), incluso si el fin buscado fuera otro fin público distinto del legalmente previsto.',
    reference: 'Art. 70.2 LJCA; art. 48.1 LPAC'
  },

  // C13 (2)
  {
    id: 'AUTH_C_052',
    category: 'comun',
    topicId: 'C13',
    relatedTopicIds: ['C13'],
    isHighYield: true,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'Conforme a los artículos 37 y 47.2 de la Ley 39/2015 (LPAC), si un Ministro o Consejero dicta una resolución administrativa de carácter particular que vulnera lo dispuesto en un reglamento aprobado por un órgano jerárquicamente inferior (o por sí mismo), dicha resolución:',
    options: [
      'Es válida si invoca razones extraordinarias de urgencia administrativa.',
      'Es meramente anulable y puede convalidarse por el Consejo de Gobierno.',
      'Es nula de pleno derecho por vulnerar el principio de inderogabilidad singular de los reglamentos.',
      'Deroga tácitamente el reglamento para el caso concreto por aplicación del principio de jerarquía orgánica.'
    ],
    correctIndex: 2,
    explanation:
      'El art. 37.1 LPAC consagra la inderogabilidad singular de los reglamentos: las resoluciones administrativas de carácter particular no podrán vulnerar lo establecido en una disposición de carácter general, aunque aquellas procedan de un órgano de igual o superior jerarquía al que dictó la disposición general, siendo nulas según el art. 37.2 LPAC.',
    reference: 'Art. 37 Ley 39/2015 (LPAC)'
  },
  {
    id: 'AUTH_C_053',
    category: 'comun',
    topicId: 'C13',
    relatedTopicIds: ['C13'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'En relación con la impugnación de disposiciones administrativas de carácter general (reglamentos), la Ley 39/2015 establece que:',
    options: [
      'Deben recurrirse previamente en reposición en el plazo de un mes antes de acudir a la vía contenciosa.',
      'Son impugnables mediante recurso de alzada ante el Consejo de Ministros o Consejo de Gobierno.',
      'No cabe recurso en vía administrativa contra las disposiciones administrativas de carácter general.',
      'Su infracción normativa determina la anulabilidad del reglamento, convalidable en seis meses.'
    ],
    correctIndex: 2,
    explanation:
      'El art. 112.3 LPAC dispone tajantemente que contra las disposiciones administrativas de carácter general no cabrá recurso en vía administrativa (sin perjuicio del recurso indirecto contra los actos de aplicación fundado únicamente en la ilegalidad de la disposición). Además, todo reglamento ilegal es nulo de pleno derecho (art. 47.2 LPAC).',
    reference: 'Arts. 47.2 y 112.3 Ley 39/2015 (LPAC)'
  },

  // C14 (2)
  {
    id: 'AUTH_C_054',
    category: 'comun',
    topicId: 'C14',
    relatedTopicIds: ['C14'],
    isHighYield: true,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'Según la Ley 40/2015 (LRJSP), ¿cuáles de las siguientes técnicas de alteración del ejercicio de competencias requieren publicación obligatoria en el Boletín Oficial correspondiente (BOE, BOJA o BOP)?',
    options: [
      'La delegación de competencias y la encomienda de gestión.',
      'La avocación y la suplencia.',
      'La delegación de firma y la avocación.',
      'Todas las técnicas de los artículos 9 a 13 LRJSP sin excepción.'
    ],
    correctIndex: 0,
    explanation:
      'Según los arts. 9.3 y 11.3 LRJSP, tanto la delegación de competencias (y su revocación) como el instrumento de formalización de la encomienda de gestión deben publicarse en el diario oficial correspondiente. La avocación (acuerdo motivado notificado), la delegación de firma y la suplencia no requieren publicación en boletín.',
    reference: 'Arts. 9-13 Ley 40/2015 (LRJSP)'
  },
  {
    id: 'AUTH_C_055',
    category: 'comun',
    topicId: 'C14',
    relatedTopicIds: ['C14'],
    isHighYield: true,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'De acuerdo con el artículo 43.2 de la Ley 39/2015 (LPAC), cuando la notificación por medios electrónicos sea de carácter obligatorio o haya sido expresamente elegida por el interesado, se entenderá rechazada cuando hayan transcurrido:',
    options: [
      '10 días hábiles desde la puesta a disposición sin que se acceda a su contenido.',
      '10 días naturales desde la puesta a disposición de la notificación sin que se acceda a su contenido.',
      '15 días naturales desde el envío del aviso informativo al correo electrónico.',
      '3 días hábiles tras dos intentos infructuosos de acceso en sede electrónica.'
    ],
    correctIndex: 1,
    explanation:
      'El art. 43.2 LPAC fija expresamente el plazo de 10 días NATURALES desde la puesta a disposición de la notificación en la sede electrónica o DEHú para entenderla rechazada (dando por efectuado el trámite y continuando el procedimiento).',
    reference: 'Art. 43.2 Ley 39/2015 (LPAC)'
  },

  // C15 (2)
  {
    id: 'AUTH_C_056',
    category: 'comun',
    topicId: 'C15',
    relatedTopicIds: ['C15'],
    isHighYield: true,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'En la tramitación simplificada del procedimiento administrativo común (art. 96 LPAC), ¿cuál es el plazo máximo de resolución y qué sucede si es preceptivo el dictamen del Consejo Consultivo y este emite criterio contrario a la propuesta?',
    options: [
      'Plazo de 15 días hábiles; el órgano competente puede resolver apartándose del dictamen en tramitación simplificada.',
      'Plazo de 30 días desde la notificación del acuerdo de tramitación simplificada; si el órgano consultivo emite dictamen contrario, el órgano competente deberá continuar el procedimiento por la tramitación ordinaria.',
      'Plazo de 3 meses; el silencio en tramitación simplificada es siempre negativo.',
      'Plazo de 30 días naturales; no cabe solicitar ningún tipo de informe jurídico o consultivo.'
    ],
    correctIndex: 1,
    explanation:
      'Según el art. 96.6 y 96.7 LPAC, el procedimiento simplificado deberá resolverse en 30 días a contar desde el siguiente al que se notifique al interesado el acuerdo de tramitación simplificada; si el órgano consultivo emite dictamen contrario al fondo de la propuesta, el procedimiento continuará por la tramitación ordinaria.',
    reference: 'Art. 96 Ley 39/2015 (LPAC)'
  },
  {
    id: 'AUTH_C_057',
    category: 'comun',
    topicId: 'C15',
    relatedTopicIds: ['C15'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'De acuerdo con el artículo 103 de la Ley 39/2015 (LPAC), la multa coercitiva como medio de ejecución forzosa:',
    options: [
      'Tiene naturaleza de sanción administrativa y es incompatible con la imposición de sanciones económicas.',
      'Es independiente de las sanciones que puedan imponerse con tal carácter y compatible con ellas.',
      'Solo puede aplicarse en obligaciones pecuniarias sustituyendo al apremio sobre el patrimonio.',
      'Puede imponerse sin previa habilitación en norma con rango de ley.'
    ],
    correctIndex: 1,
    explanation:
      'El art. 103.2 LPAC declara expresamente que la multa coercitiva es independiente de las sanciones que puedan imponerse con tal carácter y compatible con ellas, exigiendo autorización por ley en los supuestos del art. 103.1.',
    reference: 'Art. 103 Ley 39/2015 (LPAC)'
  },

  // C16 (2)
  {
    id: 'AUTH_C_058',
    category: 'comun',
    topicId: 'C16',
    relatedTopicIds: ['C16'],
    isHighYield: true,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'Conforme al artículo 107 de la Ley 39/2015 (LPAC), cuando la Administración pretende impugnar ante el orden contencioso-administrativo un acto favorable para los interesados que sea meramente anulable, la declaración de lesividad:',
    options: [
      'Puede adoptarse en cualquier momento sin límite temporal, previo dictamen favorable del Consejo Consultivo.',
      'No podrá adoptarse una vez transcurridos cuatro años desde que se dictó el acto administrativo, y caducará a los seis meses desde su iniciación si no se declara.',
      'Produce la anulación inmediata del acto en vía administrativa sin acudir a los tribunales.',
      'Exige que haya transcurrido el plazo de prescripción de un año.'
    ],
    correctIndex: 1,
    explanation:
      'Según el art. 107 LPAC, la declaración de lesividad de actos anulables no podrá adoptarse transcurridos 4 años desde que se dictó el acto (art. 107.2) y transcurrido el plazo de 6 meses desde la iniciación del procedimiento sin que se hubiera declarado la lesividad, se producirá la caducidad del mismo (art. 107.3).',
    reference: 'Art. 107 Ley 39/2015 (LPAC)'
  },
  {
    id: 'AUTH_C_059',
    category: 'comun',
    topicId: 'C16',
    relatedTopicIds: ['C16'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'De acuerdo con el artículo 112 de la Ley 9/2007 (LAJA), ¿cuáles de los siguientes actos ponen fin a la vía administrativa en la Administración de la Junta de Andalucía?',
    options: [
      'Exclusivamente los del Presidente de la Junta y el Consejo de Gobierno.',
      'Los de las personas titulares de las Consejerías (salvo que una ley establezca recurso ante el Consejo de Gobierno) y los de Viceconsejeros, Secretarios Generales y Directores Generales en materia de personal, entre otros.',
      'Únicamente los actos dictados por las Delegaciones Territoriales en materia sancionadora.',
      'Los actos de trámite no cualificados dictados por Jefaturas de Servicio.'
    ],
    correctIndex: 1,
    explanation:
      'El art. 112 LAJA enumera los actos que ponen fin a la vía administrativa en Andalucía, incluyendo los de Presidencia, Consejo de Gobierno, Comisiones Delegadas, Consejeros (salvo previsión legal en contrario) y los de Viceconsejeros, Secretarios Generales y Directores Generales en materia de personal.',
    reference: 'Art. 112 Ley 9/2007 (LAJA)'
  },

  // C17 (2)
  {
    id: 'AUTH_C_060',
    category: 'comun',
    topicId: 'C17',
    relatedTopicIds: ['C17'],
    isHighYield: true,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'Según el artículo 77 de la Ley 9/2017, de Contratos del Sector Público (LCSP), ¿cuándo es exigible con carácter obligatorio la clasificación del empresario?',
    options: [
      'En todos los contratos de obras y de servicios cuyo valor estimado sea igual o superior a 500.000 euros.',
      'Únicamente en los contratos de obras cuyo valor estimado sea igual o superior a 500.000 euros.',
      'En todos los contratos sujetos a regulación armonizada (SARA), incluidos suministros.',
      'En los contratos de servicios superiores a 221.000 euros.'
    ],
    correctIndex: 1,
    explanation:
      'El art. 77.1 LCSP establece que la clasificación solo es exigible en contratos de OBRAS cuyo valor estimado sea igual o superior a 500.000 euros. Para los contratos de servicios NO es exigible la clasificación (aunque puede servir opcionalmente para acreditar la solvencia si existe grupo/subgrupo equivalente).',
    reference: 'Art. 77.1 Ley 9/2017 (LCSP)'
  },
  {
    id: 'AUTH_C_061',
    category: 'comun',
    topicId: 'C17',
    relatedTopicIds: ['C17'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'Conforme al Decreto 39/2011, de 22 de febrero, sobre organización administrativa para la gestión de la contratación en la Junta de Andalucía, ¿qué vocales deben formar parte necesariamente de las Mesas de Contratación de la Administración de la Junta?',
    options: [
      'Al menos un representante del Consejo Consultivo y otro de la Cámara de Cuentas.',
      'Entre sus vocales figurarán necesariamente un representante del Gabinete Jurídico de la Junta de Andalucía y un representante de la Intervención General de la Junta de Andalucía.',
      'Un representante de la Dirección General de Patrimonio y un miembro del Parlamento de Andalucía.',
      'Únicamente funcionarios del cuerpo técnico del órgano gestor sin intervención jurídica ni fiscal.'
    ],
    correctIndex: 1,
    explanation:
      'El art. 5 del Decreto 39/2011 (en consonancia con el art. 326 LCSP) exige que entre los vocales de la Mesa de Contratación figuren necesariamente un Letrado/representante del Gabinete Jurídico y un representante de la Intervención General.',
    reference: 'Decreto 39/2011, de 22 de febrero'
  },

  // C18 (2)
  {
    id: 'AUTH_C_062',
    category: 'comun',
    topicId: 'C18',
    relatedTopicIds: ['C18'],
    isHighYield: true,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'De acuerdo con el artículo 44.1 de la Ley 9/2017 (LCSP), son susceptibles de Recurso Especial en Materia de Contratación (REMC) los contratos de suministros y servicios cuando su valor estimado sea:',
    options: [
      'Superior a 15.000 euros.',
      'Superior a 60.000 euros.',
      'Superior a 100.000 euros.',
      'Igual o superior al umbral SARA (221.000 euros en CCAA).'
    ],
    correctIndex: 2,
    explanation:
      'El art. 44.1.a) LCSP fija el umbral de acceso al REMC en valor estimado superior a 100.000 € para contratos de suministros y servicios, y superior a 3.000.000 € para contratos de obras y concesiones de obras o servicios.',
    reference: 'Art. 44.1.a) Ley 9/2017 (LCSP)'
  },
  {
    id: 'AUTH_C_063',
    category: 'comun',
    topicId: 'C18',
    relatedTopicIds: ['C18'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'En la LCSP (Ley 9/2017), las modificaciones contractuales NO previstas en el pliego de cláusulas administrativas particulares (art. 205) no podrán superar, aislada o conjuntamente:',
    options: [
      'El 10% del precio inicial del contrato, IVA incluido.',
      'El 20% del precio inicial del contrato, IVA excluido.',
      'El 50% del precio inicial del contrato, IVA excluido.',
      'El 25% del valor estimado inicial, IVA incluido.'
    ],
    correctIndex: 2,
    explanation:
      'El art. 205.2 LCSP exige que las modificaciones no previstas en pliegos no alteren la naturaleza global del contrato y no impliquen una alteración en su cuantía que exceda, aislada o conjuntamente, del 50% del precio inicial del contrato, IVA excluido (mientras que las previstas del art. 204 tienen límite del 20%).',
    reference: 'Art. 205.2 Ley 9/2017 (LCSP)'
  },

  // C19 (2)
  {
    id: 'AUTH_C_064',
    category: 'comun',
    topicId: 'C19',
    relatedTopicIds: ['C19'],
    isHighYield: true,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'Según el artículo 85 de la Ley 39/2015 (LPAC), en los procedimientos sancionadores iniciados únicamente por infracciones pecuniarias, el pago voluntario anticipado y el reconocimiento de responsabilidad por el presunto infractor producen:',
    options: [
      'Una reducción única fija del 10% no acumulable.',
      'Reducciones de al menos el 20% sobre la sanción propuesta cada una, siendo acumulables entre sí (mínimo 40%) y condicionadas al desistimiento o renuncia de cualquier acción o recurso en vía administrativa.',
      'La extinción automática de la responsabilidad sin abono de cantidad alguna.',
      'Una reducción del 50% siempre que se renuncie también al recurso contencioso-administrativo.'
    ],
    correctIndex: 1,
    explanation:
      'El art. 85.3 LPAC prevé reducciones de al menos un 20% por reconocimiento de responsabilidad y al menos un 20% por pago voluntario antes de la resolución, acumulables entre sí (mínimo 40%) y condicionadas al desistimiento o renuncia de acciones o recursos en vía administrativa.',
    reference: 'Art. 85.3 Ley 39/2015 (LPAC)'
  },
  {
    id: 'AUTH_C_065',
    category: 'comun',
    topicId: 'C19',
    relatedTopicIds: ['C19'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'De acuerdo con el artículo 30.1 de la Ley 40/2015 (LRJSP), si las leyes sectoriales que establezcan infracciones y sanciones no fijan plazos de prescripción específicos, las infracciones leves y las sanciones leves prescribirán respectivamente a los:',
    options: [
      '6 meses las infracciones leves y 1 año las sanciones leves.',
      '1 año las infracciones leves y 6 meses las sanciones leves.',
      '1 año en ambos casos.',
      '2 años las infracciones leves y 1 año las sanciones leves.'
    ],
    correctIndex: 0,
    explanation:
      'El art. 30.1 LRJSP fija supletoriamente: infracciones muy graves 3 años, graves 2 años y leves 6 meses; sanciones muy graves 3 años, graves 2 años y leves 1 año.',
    reference: 'Art. 30.1 Ley 40/2015 (LRJSP)'
  },

  // C20 (5)
  {
    id: 'AUTH_C_066',
    category: 'comun',
    topicId: 'C20',
    relatedTopicIds: ['C20', 'C17'],
    isHighYield: true,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'De acuerdo con el artículo 15 y el artículo 284 de la Ley 9/2017 (LCSP), el elemento esencial que diferencia al contrato de concesión de servicios frente a un contrato de servicios con prestaciones directas a la ciudadanía (art. 312) es:',
    options: [
      'Que el contrato tenga una duración superior a cuatro años.',
      'La transferencia del riesgo operacional (de demanda y/o de suministro) al concesionario.',
      'Que la entidad contratante sea una Agencia Pública Empresarial.',
      'La participación obligatoria de capital público en la empresa adjudicataria.'
    ],
    correctIndex: 1,
    explanation:
      'En la LCSP 2017 desapareció el antiguo contrato de gestión de servicios públicos; cuando existe transferencia del riesgo operacional al contratista el contrato es de concesión de servicios (art. 15), y cuando no hay transferencia de riesgo operacional es un contrato de servicios del art. 312.',
    reference: 'Arts. 15 y 312 Ley 9/2017 (LCSP)'
  },
  {
    id: 'AUTH_C_067',
    category: 'comun',
    topicId: 'C20',
    relatedTopicIds: ['C20'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'Conforme al artículo 284.1 de la LCSP, ¿qué servicios públicos NO pueden prestarse en ningún caso mediante contrato de concesión de servicios?',
    options: [
      'Los servicios de transporte urbano colectivo de viajeros.',
      'Los que impliquen el ejercicio de la autoridad inherente a los poderes públicos.',
      'Los servicios sociales asistenciales o deportivos municipales.',
      'Los servicios cuya explotación genere ingresos procedentes de tarifas abonadas por los usuarios.'
    ],
    correctIndex: 1,
    explanation:
      'El art. 284.1 LCSP establece expresamente que en ningún caso podrán prestarse mediante concesión de servicios aquellos que impliquen ejercicio de la autoridad inherente a los poderes públicos.',
    reference: 'Art. 284.1 Ley 9/2017 (LCSP)'
  },
  {
    id: 'AUTH_C_068',
    category: 'comun',
    topicId: 'C20',
    relatedTopicIds: ['C20', 'C04'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'En el ámbito local, según el artículo 85.2 de la Ley 7/1985 (LBRL), la gestión directa de un servicio público mediante entidad pública empresarial local o sociedad mercantil local de capital íntegramente público solo podrá adoptarse cuando:',
    options: [
      'Lo solicite el 10% de los vecinos mediante iniciativa popular.',
      'Quede acreditado mediante memoria justificativa que resulta más sostenible y eficiente que la gestión por la propia entidad o mediante organismo autónomo local.',
      'El municipio cuente con más de 250.000 habitantes.',
      'Se renuncie expresamente a la intervención previa municipal.'
    ],
    correctIndex: 1,
    explanation:
      'El art. 85.2 LBRL prioriza las fórmulas de gestión directa por la propia entidad o por organismo autónomo, exigiendo memoria justificativa que acredite que la entidad pública empresarial o sociedad mercantil es más sostenible y eficiente.',
    reference: 'Art. 85.2 Ley 7/1985 (LBRL)'
  },
  {
    id: 'AUTH_C_069',
    category: 'comun',
    topicId: 'C20',
    relatedTopicIds: ['C20'],
    isHighYield: true,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'En el régimen jurídico de las concesiones de servicios, ¿en qué se diferencia el "secuestro o intervención" del "rescate" de la concesión?',
    options: [
      'El secuestro extingue definitivamente la concesión y el rescate suspende las tarifas.',
      'El secuestro es una medida temporal por incumplimiento grave o imposibilidad transitoria manteniendo la concesión, mientras que el rescate supone la extinción anticipada por razones de interés público asumiendo la Administración la gestión directa.',
      'Ambos términos son sinónimos en la Ley 9/2017 (LCSP).',
      'El rescate procede por incumplimiento culpable del concesionario sin indemnización y el secuestro por mutuo acuerdo.'
    ],
    correctIndex: 1,
    explanation:
      'El secuestro (art. 293 LCSP) es temporal para garantizar la continuidad del servicio mientras se subsanan deficiencias o cesa el incumplimiento, permaneciendo viva la concesión; el rescate (art. 294 LCSP) es una causa de resolución anticipada por razones de interés público con indemnización al concesionario.',
    reference: 'Arts. 293-295 Ley 9/2017 (LCSP)'
  },
  {
    id: 'AUTH_C_070',
    category: 'comun',
    topicId: 'C20',
    relatedTopicIds: ['C20'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'De acuerdo con el artículo 29.6 de la Ley 9/2017 (LCSP), como regla general cuando un contrato de concesión de servicios no comprenda la ejecución de obras y no sea de carácter sanitario, su plazo máximo de duración (incluidas prórrogas) no podrá exceder de:',
    options: [
      '10 años.',
      '25 años.',
      '40 años.',
      '75 años.'
    ],
    correctIndex: 1,
    explanation:
      'El art. 29.6 LCSP limita la duración de las concesiones al tiempo necesario para recuperar inversiones con un tope máximo general de: 40 años si comprende ejecución de obras y explotación (de obras o servicios), 25 años en concesión de servicios sin obras (salvo servicios relacionados con salud humana: 10 años).',
    reference: 'Art. 29.6 Ley 9/2017 (LCSP)'
  },

  // C21 (5)
  {
    id: 'AUTH_C_071',
    category: 'comun',
    topicId: 'C21',
    relatedTopicIds: ['C21'],
    isHighYield: true,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'Conforme al artículo 54.2 de la Ley de Expropiación Forzosa (LEF), NO habrá derecho de reversión de los bienes expropiados cuando:',
    options: [
      'El justiprecio haya sido fijado por mutuo acuerdo entre el expropiante y el expropiado.',
      'La afectación al fin que justificó la expropiación o a otro declarado de utilidad pública o interés social se prolongue durante diez años desde la terminación de la obra o el establecimiento del servicio.',
      'La obra pública se haya ejecutado en menos de dos años desde el acta previa a la ocupación.',
      'El expropiado hubiera cobrado el premio de afección del 5%.'
    ],
    correctIndex: 1,
    explanation:
      'El art. 54.2.b) LEF excluye el derecho de reversión cuando la afectación al fin expropiatorio (o a otro declarado de utilidad pública/interés social) se prolongue efectivamente durante 10 años desde la terminación de la obra o establecimiento del servicio.',
    reference: 'Art. 54.2 Ley de Expropiación Forzosa (LEF)'
  },
  {
    id: 'AUTH_C_072',
    category: 'comun',
    topicId: 'C21',
    relatedTopicIds: ['C21'],
    isHighYield: true,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'Según el artículo 58 de la Ley de Expropiación Forzosa (LEF), ¿cuándo tiene derecho el expropiado a solicitar la "retasación" (nueva evaluación de las cosas o derechos objeto de expropiación)?',
    options: [
      'Si transcurren seis meses desde la iniciación del expediente sin fijarse el justiprecio.',
      'Si transcurren dos años desde la fijación del justiprecio sin haberse ocupado la finca.',
      'Si transcurren cuatro años sin que el pago de la cantidad fijada como justo precio se haga efectivo o se consigne.',
      'Únicamente cuando se tramite el procedimiento de urgencia del artículo 52 LEF.'
    ],
    correctIndex: 2,
    explanation:
      'El art. 58 LEF reconoce el derecho a nueva evaluación (retasación) si transcurrieren cuatro años sin que el pago de la cantidad fijada como justo precio se haga efectivo o se consigne (a diferencia de los 6 meses de los arts. 56 y 57 que devengan intereses de demora).',
    reference: 'Art. 58 Ley de Expropiación Forzosa (LEF)'
  },
  {
    id: 'AUTH_C_073',
    category: 'comun',
    topicId: 'C21',
    relatedTopicIds: ['C21'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'En el procedimiento expropiatorio de urgencia regulado en el artículo 52 de la LEF, ¿cuál es el efecto de la declaración de urgente ocupación acordada por el Consejo de Ministros o el Consejo de Gobierno de la Comunidad Autónoma?',
    options: [
      'Exime a la Administración de abonar el 5% de premio de afección.',
      'Se entenderá cumplido el trámite de declaración de necesidad de la ocupación de los bienes que hayan de ser expropiados según el proyecto y replanteo aprobados.',
      'Impide al expropiado presentar hoja de aprecio ante el Jurado o Comisión de Valoraciones.',
      'Permite ocupar inmediatamente la finca sin levantar acta previa ni consignar depósito previo.'
    ],
    correctIndex: 1,
    explanation:
      'Según el art. 52.1ª LEF, la declaración de urgente ocupación lleva implícita la necesidad de ocupación de los bienes afectados, debiendo procederse posteriormente al acta previa a la ocupación y al depósito previo antes de la toma de posesión.',
    reference: 'Art. 52 Ley de Expropiación Forzosa (LEF)'
  },
  {
    id: 'AUTH_C_074',
    category: 'comun',
    topicId: 'C21',
    relatedTopicIds: ['C21'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'En la Comunidad Autónoma de Andalucía, cuando no exista acuerdo sobre el justiprecio en una expropiación tramitada por la Administración de la Junta o por una Entidad Local andaluza, la fijación administrativa del justo precio corresponde a:',
    options: [
      'La Cámara de Cuentas de Andalucía.',
      'La Comisión Provincial de Valoraciones correspondiente.',
      'El Consejo Consultivo de Andalucía.',
      'El Jurado Central de Expropiación del Ministerio de Hacienda.'
    ],
    correctIndex: 1,
    explanation:
      'En Andalucía, el Decreto 85/2004 atribuye la determinación administrativa del justiprecio en las expropiaciones autonómicas y locales a las Comisiones Provinciales de Valoraciones.',
    reference: 'Decreto 85/2004, de 2 de marzo'
  },
  {
    id: 'AUTH_C_075',
    category: 'comun',
    topicId: 'C21',
    relatedTopicIds: ['C21'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'Según el artículo 2.1 de la Ley de Expropiación Forzosa, ¿quiénes ostentan en exclusiva la titularidad de la potestad expropiatoria ("expropiante")?',
    options: [
      'Cualquier entidad del sector público institucional, incluidas las sociedades mercantiles públicas.',
      'El Estado, la Provincia y el Municipio (y las Comunidades Autónomas en su ámbito territorial y competencial).',
      'Los concesionarios de obras públicas de forma originaria.',
      'Únicamente el Estado mediante Ley Orgánica.'
    ],
    correctIndex: 1,
    explanation:
      'Solo las Administraciones territoriales (Estado, CCAA, Provincia y Municipio) pueden ser sujetos expropiantes; los concesionarios o entidades instrumentales pueden actuar en su caso como beneficiarios.',
    reference: 'Art. 2 LEF; art. 42 EAA'
  },

  // C22 (5)
  {
    id: 'AUTH_C_076',
    category: 'comun',
    topicId: 'C22',
    relatedTopicIds: ['C22'],
    isHighYield: true,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'Conforme al artículo 55 de la Ley 33/2003, del Patrimonio de las Administraciones Públicas (LPAP), la potestad de recuperación de oficio de la posesión indebidamente perdida sobre los bienes patrimoniales deberá ejercitarse:',
    options: [
      'En cualquier tiempo, sin sujeción a plazo de caducidad ni prescripción.',
      'Siempre que la notificación de la recuperación se inicie antes de que transcurra el plazo de un año, contado desde el día siguiente al de la usurpación.',
      'En el plazo máximo de cuatro años desde la inscripción en el Inventario General.',
      'Únicamente previa sentencia firme dictada por el orden jurisdiccional civil.'
    ],
    correctIndex: 1,
    explanation:
      'El art. 55.2 y 55.3 LPAP diferencia claramente: sobre bienes demaniales la recuperación de oficio puede ejercerse en cualquier tiempo; sobre bienes patrimoniales solo procede si se inicia el procedimiento antes de transcurrir un año desde el día siguiente a la usurpación.',
    reference: 'Art. 55 Ley 33/2003 (LPAP)'
  },
  {
    id: 'AUTH_C_077',
    category: 'comun',
    topicId: 'C22',
    relatedTopicIds: ['C22'],
    isHighYield: true,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'Según el artículo 86 de la Ley 33/2003 (LPAP), el uso privativo de bienes de dominio público que determine su ocupación con obras o instalaciones fijas o que, realizándose con instalaciones desmontables o bienes muebles, tenga una duración superior a cuatro años estará sujeto a:',
    options: [
      'Autorización administrativa temporal.',
      'Concesión demanial.',
      'Mutación demanial externa.',
      'Contrato privado de arrendamiento.'
    ],
    correctIndex: 1,
    explanation:
      'El art. 86.2 y 86.3 LPAP exige autorización cuando la ocupación se realice únicamente con instalaciones desmontables o bienes muebles y no exceda de 4 años, y concesión administrativa (demanial) cuando supere los 4 años o se realice con obras o instalaciones fijas.',
    reference: 'Art. 86 Ley 33/2003 (LPAP)'
  },
  {
    id: 'AUTH_C_078',
    category: 'comun',
    topicId: 'C22',
    relatedTopicIds: ['C22'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'De acuerdo con el artículo 30.3 de la LPAP y la jurisprudencia constitucional, ¿qué bienes patrimoniales gozan también de la prerrogativa de inembargabilidad frente a resoluciones judiciales o administrativas de ejecución?',
    options: [
      'Todos los bienes patrimoniales sin excepción.',
      'Ningún bien patrimonial es inembargable.',
      'Los bienes y derechos patrimoniales que se encuentren materialmente afectados a un servicio público o a una función pública.',
      'Exclusivamente los valores mobiliarios cotizados en bolsa.'
    ],
    correctIndex: 2,
    explanation:
      'El art. 30.3 LPAP (recogiendo la doctrina de la STC 166/1998) establece que ningún tribunal ni autoridad administrativa podrá dictar providencia de embargo ni despachar mandamiento de ejecución contra los bienes y derechos patrimoniales cuando se encuentren materialmente afectados a un servicio público o a una función pública (además de otros supuestos tasados).',
    reference: 'Art. 30.3 Ley 33/2003 (LPAP)'
  },
  {
    id: 'AUTH_C_079',
    category: 'comun',
    topicId: 'C22',
    relatedTopicIds: ['C22'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'En la Ley 4/1986, de 5 de mayo, del Patrimonio de la Comunidad Autónoma de Andalucía, ¿qué operación jurídica permite cambiar la afectación de un bien de dominio público a otro fin público distinto o a otra Administración pública sin que el bien pierda su condición demanial?',
    options: [
      'Desafectación tácita.',
      'Mutación demanial.',
      'Desahucio administrativo.',
      'Enajenación directa.'
    ],
    correctIndex: 1,
    explanation:
      'La mutación demanial (art. 71 LPAP y Ley 4/1986) supone la alteración del destino público o del sujeto público titular de la afectación de un bien de dominio público sin que este pase a ser patrimonial.',
    reference: 'Ley 4/1986; art. 71 LPAP'
  },
  {
    id: 'AUTH_C_080',
    category: 'comun',
    topicId: 'C22',
    relatedTopicIds: ['C22'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'Conforme a la Ley 4/1986 del Patrimonio de la Comunidad Autónoma de Andalucía, el Inventario General de Bienes y Derechos de la Comunidad Autónoma está encomendado a:',
    options: [
      'La Cámara de Cuentas de Andalucía.',
      'La Consejería competente en materia de Hacienda (a través de la Dirección General de Patrimonio).',
      'El Consejo Consultivo de Andalucía.',
      'Cada Ayuntamiento respecto de los bienes autonómicos radicados en su término.'
    ],
    correctIndex: 1,
    explanation:
      'La Ley 4/1986 atribuye a la Consejería competente en materia de Hacienda (Dirección General de Patrimonio) la formación, actualización y custodia del Inventario General de Bienes y Derechos de la Comunidad Autónoma de Andalucía.',
    reference: 'Art. 14 Ley 4/1986'
  },

  // C23 (5)
  {
    id: 'AUTH_C_081',
    category: 'comun',
    topicId: 'C23',
    relatedTopicIds: ['C23'],
    isHighYield: true,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'Conforme al artículo 124.4 del TRLGHP (Decreto Legislativo 1/2010), en las subvenciones concedidas por la Administración de la Junta de Andalucía y sus agencias, con carácter general no podrá abonarse al beneficiario un importe superior al:',
    options: [
      '25% de la subvención sin justificación previa.',
      '50% de la subvención sin que se hayan justificado previamente los pagos anteriores, salvo excepciones legalmente previstas.',
      '75% de la subvención en todo caso.',
      '100% de la subvención como pago anticipado obligatorio.'
    ],
    correctIndex: 1,
    explanation:
      'El art. 124.4 TRLGHP fija como regla general en Andalucía que no podrá abonarse al beneficiario un importe superior al 50% de la subvención sin que se justifiquen previamente los pagos anteriores, salvo las excepciones previstas en la Ley del Presupuesto o norma aplicable (ej. importes ≤ 6.000 € o entidades sin ánimo de lucro en supuestos tasados).',
    reference: 'Art. 124.4 TRLGHP (D.Leg 1/2010)'
  },
  {
    id: 'AUTH_C_082',
    category: 'comun',
    topicId: 'C23',
    relatedTopicIds: ['C23'],
    isHighYield: true,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'De acuerdo con los artículos 39 y 42.4 de la Ley 38/2003, General de Subvenciones (LGS), ¿cuál es el plazo de prescripción del derecho de la Administración a reconocer o liquidar el reintegro y cuál el plazo máximo para resolver el procedimiento de reintegro?',
    options: [
      'Prescripción de 2 años y resolución en 6 meses.',
      'Prescripción de 4 años (desde el vencimiento del plazo de justificación) y plazo máximo de resolución de 12 meses (cuyo transcurso produce la caducidad).',
      'Prescripción de 5 años y resolución en 3 meses con silencio positivo.',
      'Prescripción de 4 años y resolución en 6 meses con silencio negativo.'
    ],
    correctIndex: 1,
    explanation:
      'El art. 39 LGS fija un plazo de prescripción de 4 años, mientras que el art. 42.4 LGS establece un plazo máximo de resolución y notificación del procedimiento de reintegro de 12 meses desde la fecha del acuerdo de iniciación, produciendo su vencimiento la caducidad.',
    reference: 'Arts. 39 y 42.4 Ley 38/2003 (LGS)'
  },
  {
    id: 'AUTH_C_083',
    category: 'comun',
    topicId: 'C23',
    relatedTopicIds: ['C23'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'En el ámbito de la Administración de la Junta de Andalucía (art. 120.1 TRLGHP y Decreto 282/2010), el procedimiento de concesión reglado en el que las subvenciones se otorgan en atención a la mera concurrencia de una determinada situación en el perceptor, sin necesidad de establecer comparación entre solicitudes, se denomina:',
    options: [
      'Procedimiento de concurrencia competitiva.',
      'Procedimiento de concesión en concurrencia no competitiva.',
      'Subvención nominativa directa.',
      'Encomienda subvencional.'
    ],
    correctIndex: 1,
    explanation:
      'El art. 120.1 TRLGHP y el Capítulo III del Decreto 282/2010 regulan el procedimiento reglado en régimen de concurrencia no competitiva, en el que las solicitudes se tramitan por orden de entrada hasta agotamiento del crédito sin comparación competitiva.',
    reference: 'Art. 120.1 TRLGHP; Decreto 282/2010'
  },
  {
    id: 'AUTH_C_084',
    category: 'comun',
    topicId: 'C23',
    relatedTopicIds: ['C23'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'Según el artículo 118 del TRLGHP de la Junta de Andalucía, la aprobación de las bases reguladoras de subvenciones corresponde a las personas titulares de las Consejerías mediante Orden, requiriendo previamente informe preceptivo de:',
    options: [
      'Exclusivamente del Parlamento de Andalucía.',
      'La Intervención General de la Junta de Andalucía, del Gabinete Jurídico y de la Secretaría General Técnica correspondiente.',
      'Del Consejo Consultivo de Andalucía en todo caso.',
      'De la Cámara de Cuentas de Andalucía y de la OAAF.'
    ],
    correctIndex: 1,
    explanation:
      'El art. 118.1 TRLGHP exige previamente a la aprobación de las bases reguladoras los informes preceptivos de la Intervención General de la Junta de Andalucía, del Gabinete Jurídico de la Junta de Andalucía y de la Secretaría General Técnica de la Consejería respectiva.',
    reference: 'Art. 118.1 TRLGHP (D.Leg 1/2010)'
  },
  {
    id: 'AUTH_C_085',
    category: 'comun',
    topicId: 'C23',
    relatedTopicIds: ['C23'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'De acuerdo con el artículo 20.8 de la Ley 38/2003 (LGS) y el régimen de publicidad de subvenciones (BDNS/BDSJA), ¿cómo se publica en el BOJA el extracto de una convocatoria de subvenciones de la Junta de Andalucía?',
    options: [
      'El órgano gestor lo envía directamente al BOJA sin comunicación previa a la BDNS.',
      'La Administración concedente remite el texto de la convocatoria a la Base de Datos Nacional de Subvenciones (BDNS), que dará traslado del extracto al diario oficial (BOJA) para su publicación.',
      'Se publica únicamente en el tablón de anuncios físico de la Consejería.',
      'Lo remite directamente la Cámara de Cuentas tras la fiscalización previa.'
    ],
    correctIndex: 1,
    explanation:
      'El art. 20.8 LGS impone que la convocatoria se comunique a la BDNS, siendo esta la que traslada el extracto correspondiente al diario oficial competente (BOJA en Andalucía) para su publicación.',
    reference: 'Art. 20.8 Ley 38/2003 (LGS)'
  },

  // C24 (6 - Ley 5/2023!)
  {
    id: 'AUTH_C_086',
    category: 'comun',
    topicId: 'C24',
    relatedTopicIds: ['C24'],
    isHighYield: true,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      '¿Qué norma autonómica vigente regula con carácter general el empleo público de la Administración de la Junta de Andalucía tras derogar la histórica Ley 6/1985?',
    options: [
      'La Ley 9/2007, de 22 de octubre, de la Administración de la Junta de Andalucía.',
      'La Ley 5/2023, de 7 de junio, de la Función Pública de Andalucía.',
      'El Decreto Legislativo 1/2010, de 2 de marzo.',
      'La Ley 30/1984, de Medidas para la Reforma de la Función Pública.',
    ],
    correctIndex: 1,
    explanation:
      'La Ley 5/2023, de 7 de junio, de la Función Pública de Andalucía (LFPA), derogó la Ley 6/1985, de Ordenación de la Función Pública de la Junta de Andalucía, y constituye el marco normativo autonómico propio de desarrollo del TREBEP.',
    reference: 'Ley 5/2023, de 7 de junio (LFPA)'
  },
  {
    id: 'AUTH_C_087',
    category: 'comun',
    topicId: 'C24',
    relatedTopicIds: ['C24'],
    isHighYield: true,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'Conforme al artículo 10.1 del TREBEP (RDL 5/2015) y la Ley 5/2023 de Función Pública de Andalucía, el nombramiento de personal funcionario interino por exceso o acumulación de tareas tendrá un plazo máximo de duración de:',
    options: [
      'Seis meses dentro de un período de doce meses.',
      'Nueve meses dentro de un período de dieciocho meses.',
      'Tres años prorrogables por doce meses más.',
      'Dos años improrrogables.'
    ],
    correctIndex: 1,
    explanation:
      'Tras la modificación del art. 10.1.d) TREBEP por la Ley 20/2021 (y recogido en la Ley 5/2023), el nombramiento interino por exceso o acumulación de tareas tiene un máximo de 9 meses dentro de un período de 18 meses (mientras que por plaza vacante el límite es de 3 años).',
    reference: 'Art. 10.1.d) TREBEP; art. 14 Ley 5/2023'
  },
  {
    id: 'AUTH_C_088',
    category: 'comun',
    topicId: 'C24',
    relatedTopicIds: ['C24'],
    isHighYield: true,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'Una de las principales innovaciones de la Ley 5/2023, de la Función Pública de Andalucía, en materia de estructuración directiva y progresión profesional es:',
    options: [
      'La supresión de los subgrupos A1 y A2 sustituyéndolos por categorías laborales.',
      'La regulación del personal directivo público profesional y la implantación de la carrera profesional horizontal vinculada a la evaluación obligatoria del desempeño.',
      'La eliminación del concurso de méritos como procedimiento normal de provisión de puestos.',
      'La equiparación automática del personal eventual con los funcionarios de carrera tras cuatro años.'
    ],
    correctIndex: 1,
    explanation:
      'La Ley 5/2023 introduce y regula de forma completa el personal directivo público profesional (arts. 18-24), la evaluación del desempeño con carácter obligatorio y periódico, y la carrera profesional horizontal (progresión por tramos sin cambiar de puesto).',
    reference: 'Arts. 18-24 y Títulos IV-V Ley 5/2023 (LFPA)'
  },
  {
    id: 'AUTH_C_089',
    category: 'comun',
    topicId: 'C24',
    relatedTopicIds: ['C24'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'Según el artículo 89.2 del TREBEP (RDL 5/2015) y la regulación de situaciones administrativas en la Ley 5/2023, para solicitar la excedencia voluntaria por interés particular el personal funcionario de carrera deberá haber prestado servicios efectivos en cualquiera de las Administraciones Públicas durante un período mínimo inmediatamente anterior de:',
    options: [
      '2 años.',
      '3 años.',
      '5 años.',
      '10 años.'
    ],
    correctIndex: 2,
    explanation:
      'El art. 89.2 TREBEP exige haber prestado servicios efectivos en cualquiera de las Administraciones Públicas durante un período mínimo de 5 años inmediatamente anteriores para poder obtener la excedencia voluntaria por interés particular (si bien las leyes autonómicas pueden modular su régimen en los términos básicos).',
    reference: 'Art. 89.2 TREBEP; Título VII Ley 5/2023'
  },
  {
    id: 'AUTH_C_090',
    category: 'comun',
    topicId: 'C24',
    relatedTopicIds: ['C24'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'En relación con el régimen de incompatibilidades del personal al servicio de la Administración de la Junta de Andalucía (Ley 53/1984 y Decreto 524/2008), señale la respuesta correcta:',
    options: [
      'El ejercicio de una actividad privada profesional por un funcionario solo debe comunicarse a posteriori en la declaración de la renta.',
      'El desempeño de actividades privadas requiere el previo reconocimiento expreso de compatibilidad antes de su inicio.',
      'Los funcionarios del subgrupo A1 tienen prohibido ejercer cualquier actividad de creación literaria o artística.',
      'El Decreto 524/2008 atribuye la resolución de incompatibilidades al Parlamento de Andalucía.'
    ],
    correctIndex: 1,
    explanation:
      'Conforme al art. 14 de la Ley 53/1984 y al Decreto 524/2008, de 16 de diciembre, el ejercicio de actividades privadas por el personal al servicio de la Administración de la Junta requiere el previo reconocimiento de compatibilidad dictado por el órgano competente en Función Pública.',
    reference: 'Ley 53/1984; Decreto 524/2008'
  },
  {
    id: 'AUTH_C_091',
    category: 'comun',
    topicId: 'C24',
    relatedTopicIds: ['C24'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'Según el VI Convenio Colectivo del Personal Laboral de la Administración de la Junta de Andalucía, ¿en cuántos grupos profesionales se clasifica el personal laboral comprendido en su ámbito?',
    options: [
      'En tres grupos (A, B y C).',
      'En cuatro subgrupos (A1, A2, C1 y C2).',
      'En cinco grupos profesionales (Grupos I, II, III, IV y V).',
      'En seis niveles retributivos sin agrupación profesional.'
    ],
    correctIndex: 2,
    explanation:
      'El VI Convenio Colectivo del Personal Laboral de la Administración de la Junta de Andalucía estructura las categorías profesionales en cinco grupos profesionales numerados del I al V en función de la titulación y funciones.',
    reference: 'VI Convenio Colectivo Personal Laboral JA'
  },

  // C25 (5 - TRLGHP!)
  {
    id: 'AUTH_C_092',
    category: 'comun',
    topicId: 'C25',
    relatedTopicIds: ['C25'],
    isHighYield: true,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'De acuerdo con el artículo 190.2 del Estatuto de Autonomía para Andalucía y el artículo 36 del TRLGHP (Decreto Legislativo 1/2010), el Consejo de Gobierno debe remitir el Proyecto de Ley del Presupuesto de la Comunidad Autónoma al Parlamento de Andalucía:',
    options: [
      'Antes del 1 de octubre de cada año.',
      'Antes del 1 de noviembre de cada año.',
      'Antes del 15 de diciembre de cada año.',
      'Dentro de los treinta días siguientes al inicio del ejercicio presupuestario.'
    ],
    correctIndex: 1,
    explanation:
      'A diferencia de los Presupuestos Generales del Estado (antes del 1 de octubre, art. 134.3 CE), el Estatuto de Autonomía de Andalucía (art. 190.2) y el art. 36 TRLGHP fijan como plazo límite antes del 1 de noviembre de cada año.',
    reference: 'Art. 190.2 EAA; art. 36 TRLGHP'
  },
  {
    id: 'AUTH_C_093',
    category: 'comun',
    topicId: 'C25',
    relatedTopicIds: ['C25'],
    isHighYield: true,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'En la estructura del presupuesto de gastos del TRLGHP de la Junta de Andalucía (clasificación económica), ¿a qué concepto corresponde respectivamente el Capítulo 5 de gastos y el Capítulo 6 de gastos?',
    options: [
      'Capítulo 5: Gastos financieros; Capítulo 6: Transferencias de capital.',
      'Capítulo 5: Fondo de contingencia y otros imprevistos; Capítulo 6: Inversiones reales.',
      'Capítulo 5: Ingresos patrimoniales; Capítulo 6: Activos financieros.',
      'Capítulo 5: Transferencias corrientes; Capítulo 6: Inversiones reales.'
    ],
    correctIndex: 1,
    explanation:
      'En la clasificación económica del estado de gastos: Cap. 1 Personal, Cap. 2 Bienes corrientes y servicios, Cap. 3 Financieros, Cap. 4 Transferencias corrientes, Cap. 5 Fondo de contingencia y otros imprevistos, Cap. 6 Inversiones reales, Cap. 7 Transferencias de capital, Cap. 8 Activos financieros y Cap. 9 Pasivos financieros.',
    reference: 'Art. 34 TRLGHP (D.Leg 1/2010)'
  },
  {
    id: 'AUTH_C_094',
    category: 'comun',
    topicId: 'C25',
    relatedTopicIds: ['C25'],
    isHighYield: true,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'En las fases de ejecución del presupuesto de gastos reguladas en el artículo 52 del TRLGHP (y gestionadas mediante documentos contables en GIRO), ¿qué fase se define como el acto mediante el cual se acuerda, tras el cumplimiento de los trámites legales, la realización de gastos previamente autorizados por un importe exactamente determinado, vinculando a la Administración frente a terceros?',
    options: [
      'Fase A (Autorización del gasto).',
      'Fase D (Disposición o compromiso del gasto).',
      'Fase O (Reconocimiento de la obligación).',
      'Fase P (Ordenación del pago).'
    ],
    correctIndex: 1,
    explanation:
      'La fase D (Disposición o compromiso del gasto) es la que perfecciona la relación jurídica frente a un tercero por un importe exactamente determinado tras la fase previa e interna de Autorización (fase A). La fase O reconoce la obligación exigible tras acreditar el cumplimiento de la prestación.',
    reference: 'Art. 52 TRLGHP (D.Leg 1/2010)'
  },
  {
    id: 'AUTH_C_095',
    category: 'comun',
    topicId: 'C25',
    relatedTopicIds: ['C25'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'Según el artículo 46 del TRLGHP, ¿qué modificación presupuestaria permite incrementar los créditos del presupuesto de gastos como consecuencia de la realización de determinados ingresos no previstos o superiores a los contemplados en el presupuesto inicial (por ejemplo, transferencias finalistas o reintegros)?',
    options: [
      'Transferencia de crédito.',
      'Generación de crédito.',
      'Incorporación de remanente.',
      'Crédito extraordinario.'
    ],
    correctIndex: 1,
    explanation:
      'Las generaciones de crédito (art. 46 TRLGHP) incrementan los créditos presupuestarios en la cuantía de ingresos efectivamente recaudados o con compromiso firme de aportación no previstos o superiores a los presupuestados inicialmente.',
    reference: 'Art. 46 TRLGHP (D.Leg 1/2010)'
  },
  {
    id: 'AUTH_C_096',
    category: 'comun',
    topicId: 'C25',
    relatedTopicIds: ['C25'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'Si la Ley del Presupuesto de la Comunidad Autónoma de Andalucía no llegara a aprobarse antes del primer día del ejercicio económico correspondiente (art. 190.4 EAA y art. 37 TRLGHP):',
    options: [
      'Se paraliza todo pago de nóminas hasta que el Parlamento apruebe un crédito extraordinario.',
      'Se considerará automáticamente prorrogado el presupuesto del ejercicio inmediato anterior hasta la aprobación y publicación del nuevo en el BOJA.',
      'El Consejo de Gobierno aprueba el presupuesto definitivo mediante Decreto-ley.',
      'Se prorroga únicamente el presupuesto de ingresos, quedando suspendidos los capítulos 2 y 6 de gastos.'
    ],
    correctIndex: 1,
    explanation:
      'Tanto el art. 190.4 EAA como el art. 37 TRLGHP prevén la prórroga automática del presupuesto del ejercicio inmediato anterior hasta la aprobación y publicación del nuevo en el BOJA (sin afectar la prórroga a créditos que correspondan a programas o actuaciones que terminaran en el ejercicio prorrogado).',
    reference: 'Art. 190.4 EAA; art. 37 TRLGHP'
  },

  // C26 (5)
  {
    id: 'AUTH_C_097',
    category: 'comun',
    topicId: 'C26',
    relatedTopicIds: ['C26'],
    isHighYield: true,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'Conforme al artículo 90 del TRLGHP de la Junta de Andalucía, ¿en cuál de los siguientes supuestos el reparo formulado por la Intervención General (IGJA) en el ejercicio de la función interventora tiene efecto SUSPENSIVO sobre la tramitación del expediente?',
    options: [
      'Siempre que exista cualquier defecto formal subsanable en la memoria justificativa.',
      'Cuando se base en insuficiencia de crédito o inadecuación del propuesto, incompetencia orgánica relevante, omisión de requisitos o trámites esenciales o derive de comprobaciones materiales.',
      'Únicamente en los expedientes tramitados por sociedades mercantiles del sector público andaluz.',
      'Nunca, los reparos de la IGJA son meramente informativos sin efecto suspensivo.'
    ],
    correctIndex: 1,
    explanation:
      'El art. 90.2 TRLGHP establece cuatro causas tasadas en las que el reparo suspende la tramitación del expediente hasta su solventación: insuficiencia/inadecuación de crédito, falta de competencia del órgano, omisión de requisitos/trámites esenciales y disconformidad en comprobaciones materiales de obras/suministros/servicios.',
    reference: 'Art. 90.2 TRLGHP (D.Leg 1/2010)'
  },
  {
    id: 'AUTH_C_098',
    category: 'comun',
    topicId: 'C26',
    relatedTopicIds: ['C26'],
    isHighYield: true,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'En el sistema de control financiero de la Comunidad Autónoma de Andalucía, cuando el órgano gestor mantiene su disconformidad frente a un reparo suspensivo emitido por una Intervención Delegada y ratificado por la Intervención General (art. 91 TRLGHP), ¿a qué órgano corresponde resolver definitivamente la discrepancia como regla general en la AJA?',
    options: [
      'A la Cámara de Cuentas de Andalucía.',
      'Al Consejo de Gobierno (o a la persona titular de la Consejería en los supuestos específicamente previstos).',
      'Al Parlamento de Andalucía mediante proposición no de ley.',
      'Al Tribunal Superior de Justicia de Andalucía.'
    ],
    correctIndex: 1,
    explanation:
      'Según el art. 91 TRLGHP, si se mantiene la discrepancia tras elevarla a la Intervención General de la Junta de Andalucía, corresponde resolver definitivamente al Consejo de Gobierno (o a la persona titular de la Consejería en los supuestos previstos reglamentariamente según cuantía/ámbito).',
    reference: 'Art. 91 TRLGHP; Decreto 92/2022'
  },
  {
    id: 'AUTH_C_099',
    category: 'comun',
    topicId: 'C26',
    relatedTopicIds: ['C26', 'C07'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'En relación con la Cámara de Cuentas de Andalucía (art. 130 EAA y Ley 1/1988), señale la afirmación correcta sobre sus atribuciones:',
    options: [
      'Ejerce tanto la función fiscalizadora como la función jurisdiccional contable exclusiva en Andalucía.',
      'Ejerce el control externo fiscalizador económico-financiero sobre el sector público andaluz y las corporaciones locales, pero carece de jurisdicción contable propia (reservada al Tribunal de Cuentas estatal).',
      'Depende orgánicamente de la Consejería de Hacienda como órgano de control interno.',
      'Sus Consejeros son nombrados libremente por el Presidente de la Junta sin intervención parlamentaria.'
    ],
    correctIndex: 1,
    explanation:
      'La Cámara de Cuentas de Andalucía ejerce el control externo fiscalizador dependiente del Parlamento de Andalucía, pero el enjuiciamiento de la responsabilidad contable (función jurisdiccional) corresponde en exclusiva al Tribunal de Cuentas del Estado (art. 136 CE y art. 130 EAA).',
    reference: 'Art. 130 EAA; Ley 1/1988'
  },
  {
    id: 'AUTH_C_100',
    category: 'comun',
    topicId: 'C26',
    relatedTopicIds: ['C26'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'Según el TRLGHP y el Decreto 92/2022, ¿qué modalidad de control interno ejerce de forma ordinaria la IGJA sobre las sociedades mercantiles y fundaciones del sector público andaluz?',
    options: [
      'La función interventora previa en todas las fases A, D, O y P.',
      'El control financiero permanente y la auditoría pública (control posterior de legalidad, eficacia, eficiencia y economía).',
      'El recurso especial en materia de contratación.',
      'Ninguno, al tratarse de entidades de derecho privado están exentas de control por la IGJA.'
    ],
    correctIndex: 1,
    explanation:
      'Las sociedades mercantiles públicas y fundaciones del sector público andaluz no están sometidas a fiscalización previa (función interventora), sino al control financiero permanente y a la auditoría pública ejercidos por la IGJA (art. 93 TRLGHP).',
    reference: 'Arts. 93-94 TRLGHP; Decreto 92/2022'
  },
  {
    id: 'AUTH_C_101',
    category: 'comun',
    topicId: 'C26',
    relatedTopicIds: ['C26'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'De acuerdo con el artículo 95 del TRLGHP, el control financiero de subvenciones ejercido por la Intervención General de la Junta de Andalucía:',
    options: [
      'Se limita exclusivamente al examen formal de la orden de convocatoria antes de su publicación.',
      'Puede ejercerse directamente sobre los beneficiarios y, en su caso, entidades colaboradoras, para verificar la adecuada obtención, disfrute y aplicación de las subvenciones.',
      'Solo puede practicarse previo mandamiento judicial del orden penal.',
      'Corresponde únicamente a las Secretarías Generales Técnicas de cada Consejería.'
    ],
    correctIndex: 1,
    explanation:
      'El art. 95 TRLGHP faculta a la IGJA para ejercer el control financiero de subvenciones sobre órganos gestores, entidades colaboradoras y personas o entidades beneficiarias, con deber de colaboración de todos ellos.',
    reference: 'Art. 95 TRLGHP (D.Leg 1/2010)'
  },

  // C27 (5 - Decreto 622/2019 y DL 3/2024!)
  {
    id: 'AUTH_C_102',
    category: 'comun',
    topicId: 'C27',
    relatedTopicIds: ['C27'],
    isHighYield: true,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'De acuerdo con el Decreto 622/2019, de 27 de diciembre, de administración electrónica, simplificación de procedimientos y racionalización organizativa de la Junta de Andalucía, ¿cómo se articula el registro de entrada y salida de documentos de la Administración de la Junta?',
    options: [
      'Mediante registros electrónicos independientes e incomunicados en cada Delegación Territorial.',
      'Mediante un Registro Electrónico Único para toda la Administración de la Junta de Andalucía y sus entidades instrumentales vinculadas.',
      'Exclusivamente a través del Registro Electrónico General de la Administración General del Estado.',
      'Mediante registros presenciales exclusivamente para procedimientos sancionadores y subvencionales.'
    ],
    correctIndex: 1,
    explanation:
      'El art. 26 del Decreto 622/2019 establece la existencia de un Registro Electrónico Único en la Administración de la Junta de Andalucía, operativo las 24 horas todos los días del año e interconectado con el SIR estatal.',
    reference: 'Art. 26 Decreto 622/2019'
  },
  {
    id: 'AUTH_C_103',
    category: 'comun',
    topicId: 'C27',
    relatedTopicIds: ['C27'],
    isHighYield: true,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'Conforme al artículo 14.1 del Real Decreto 203/2021 y al artículo 68.4 de la Ley 39/2015, si un sujeto obligado a relacionarse por medios electrónicos presenta su solicitud presencialmente en papel y la subsana posteriormente por vía electrónica tras ser requerido, ¿qué fecha se considerará como fecha de presentación de la solicitud?',
    options: [
      'La fecha en que presentó inicialmente la solicitud en papel en la oficina de registro.',
      'La fecha en que haya sido realizada la subsanación electrónica.',
      'El día siguiente al vencimiento del plazo de subsanación.',
      'No puede subsanarse; se dicta resolución de inadmisión directa sin requerimiento.'
    ],
    correctIndex: 1,
    explanation:
      'Tanto el art. 68.4 LPAC como el art. 14.1 del RD 203/2021 establecen que se requerirá al interesado para que subsane a través de su presentación electrónica y que, a estos efectos, se considerará como fecha de presentación de la solicitud aquella en que haya sido realizada la subsanación.',
    reference: 'Art. 68.4 LPAC; art. 14.1 RD 203/2021'
  },
  {
    id: 'AUTH_C_104',
    category: 'comun',
    topicId: 'C27',
    relatedTopicIds: ['C27'],
    isHighYield: true,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'El Decreto-ley 3/2024, de 6 de febrero, de medidas de simplificación y racionalización administrativa de la Junta de Andalucía, impulsa principalmente:',
    options: [
      'La supresión del Registro Electrónico Único para volver a expedientes en papel en materias urbanísticas.',
      'La sustitución de autorizaciones previas por declaraciones responsables y comunicaciones cuando sea procedente, el refuerzo del principio de dato único/interoperabilidad y la automatización procedimental.',
      'La obligatoriedad de aportar certificados tributarios en papel compulsados en todas las subvenciones.',
      'La ampliación general de los plazos máximos de resolución de tres a seis meses.'
    ],
    correctIndex: 1,
    explanation:
      'El Decreto-ley 3/2024 acomete una amplia reforma normativa de simplificación administrativa en Andalucía potenciando declaraciones responsables/comunicaciones, el principio de "una sola vez" (interoperabilidad sin aportar datos ya obrantes), la gestión por procesos y la automatización mediante RPA/IA supervisada.',
    reference: 'Decreto-ley 3/2024, de 6 de febrero'
  },
  {
    id: 'AUTH_C_105',
    category: 'comun',
    topicId: 'C27',
    relatedTopicIds: ['C27'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'Conforme al artículo 42 de la Ley 40/2015 (LRJSP) y al artículo 40 del Decreto 622/2019, ¿qué sistemas de firma electrónica pueden utilizarse en una actuación administrativa automatizada?',
    options: [
      'Únicamente la firma manuscrita escaneada de la persona titular de la Consejería.',
      'Sello electrónico de Administración Pública u órgano/entidad pública, o Código Seguro de Verificación (CSV) vinculado a la Administración actuante.',
      'Exclusivamente sistema Cl@ve PIN del funcionario instructor.',
      'No requieren ningún sistema de firma electrónica al ser automáticas.'
    ],
    correctIndex: 1,
    explanation:
      'El art. 42 LRJSP y el Decreto 622/2019 permiten emplear en actuaciones administrativas automatizadas el sello electrónico de Administración Pública/órgano/organismo o el Código Seguro de Verificación (CSV) que permita comprobar la integridad del documento en sede electrónica.',
    reference: 'Arts. 41-42 LRJSP; art. 40 Decreto 622/2019'
  },
  {
    id: 'AUTH_C_106',
    category: 'comun',
    topicId: 'C27',
    relatedTopicIds: ['C27'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'Según el artículo 31.2 de la Ley 39/2015 (LPAC) y el Real Decreto 203/2021, la presentación de documentos en un registro electrónico en un día inhábil:',
    options: [
      'Se rechaza técnicamente por el registro electrónico hasta el siguiente día hábil.',
      'Se entenderá realizada en la primera hora del primer día hábil siguiente, salvo que una norma permita expresamente la recepción en día inhábil.',
      'Se computa con fecha del día inhábil a todos los efectos de cómputo de plazos administrativos.',
      'Obliga al ciudadano a ratificar presencialmente la solicitud en una OAMR.'
    ],
    correctIndex: 1,
    explanation:
      'El art. 31.2.b) LPAC dispone que la presentación en un día inhábil se entenderá realizada en la primera hora del primer día hábil siguiente (salvo norma expresa en contrario), rigiendo el calendario oficial de días inhábiles de la sede electrónica correspondiente.',
    reference: 'Art. 31.2 LPAC; art. 38 RD 203/2021'
  },

  // C28 (5)
  {
    id: 'AUTH_C_107',
    category: 'comun',
    topicId: 'C28',
    relatedTopicIds: ['C28', 'C15'],
    isHighYield: true,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'De acuerdo con el artículo 14.2 de la Ley 39/2015 (LPAC), ¿en qué supuesto están obligados a relacionarse por medios electrónicos los empleados de las Administraciones Públicas?',
    options: [
      'Para absolutamente cualquier trámite administrativo, aunque sea estrictamente privado y ajeno a su puesto.',
      'Únicamente para los trámites y actuaciones que realicen con las Administraciones Públicas por razón de su condición de empleado público, en la forma en que se determine reglamentariamente por cada Administración.',
      'Solo los funcionarios del subgrupo A1 y el personal directivo.',
      'Nunca, al ser personas físicas gozan siempre del derecho de elección del art. 14.1 LPAC.'
    ],
    correctIndex: 1,
    explanation:
      'El art. 14.2.e) LPAC obliga a los empleados públicos a relacionarse electrónicamente para los trámites y actuaciones que realicen con las Administraciones Públicas por razón de su condición de empleado público (ej. nóminas, permisos, provisión), conservando el derecho de elección en su esfera particular salvo otro título de obligación.',
    reference: 'Art. 14.2.e) Ley 39/2015 (LPAC)'
  },
  {
    id: 'AUTH_C_108',
    category: 'comun',
    topicId: 'C28',
    relatedTopicIds: ['C28'],
    isHighYield: true,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'Conforme al artículo 11.2 de la Ley 39/2015 (LPAC), el uso obligatorio de firma electrónica (y no meramente de identificación) por parte de los interesados solo será exigible para:',
    options: [
      'Consultar el estado de tramitación de un expediente en la Carpeta Ciudadana.',
      'Formular solicitudes, presentar declaraciones responsables o comunicaciones, interponer recursos, desistir de acciones y renunciar a derechos.',
      'Descargar un certificado de empadronamiento o un recibo informativo.',
      'Solicitar cita previa en una Oficina de Asistencia en Materia de Registros.'
    ],
    correctIndex: 1,
    explanation:
      'El art. 11.1 LPAC establece que con carácter general bastará acreditar la identidad (art. 9), requiriéndose únicamente el uso obligatorio de firma (art. 11.2) para esos cinco actos tasados que implican manifestación de voluntad jurídica relevante.',
    reference: 'Art. 11.2 Ley 39/2015 (LPAC)'
  },
  {
    id: 'AUTH_C_109',
    category: 'comun',
    topicId: 'C28',
    relatedTopicIds: ['C28'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'Según el artículo 12.2 de la Ley 39/2015 (LPAC), si una persona física no obligada a relacionarse electrónicamente no dispone de los medios electrónicos necesarios para identificarse o firmar en un procedimiento, un funcionario habilitado podrá realizarlo válidamente por ella:',
    options: [
      'De oficio sin necesidad de autorización del interesado.',
      'Previa identificación del ciudadano y prestación de su consentimiento expreso para esta actuación, de lo que deberá quedar constancia para los casos de discrepancia o litigio.',
      'Únicamente mediante poder notarial inscrito en el Registro Mercantil.',
      'Solo si el procedimiento tiene cuantía inferior a 3.000 euros.'
    ],
    correctIndex: 1,
    explanation:
      'El art. 12.2 LPAC permite la asistencia mediante funcionario habilitado inscrito en el Registro de Funcionarios Habilitados, exigiendo identificación del interesado y su consentimiento expreso con constancia documental.',
    reference: 'Art. 12.2 Ley 39/2015 (LPAC)'
  },
  {
    id: 'AUTH_C_110',
    category: 'comun',
    topicId: 'C28',
    relatedTopicIds: ['C28'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'En relación con el aviso de puesta a disposición de una notificación electrónica al dispositivo o correo electrónico informado por el interesado (art. 41.6 LPAC), señale la afirmación correcta:',
    options: [
      'Si el correo electrónico de aviso no se envía por fallo técnico, la notificación electrónica deviene nula de pleno derecho.',
      'La falta de práctica de este aviso no impedirá que la notificación sea considerada plenamente válida.',
      'El plazo para recurrir empieza a contar desde que el interesado abre el correo de aviso informativo.',
      'Sustituye íntegramente al acceso a la sede electrónica o a la DEHú.'
    ],
    correctIndex: 1,
    explanation:
      'El art. 41.6 LPAC establece expresamente que la falta de práctica del aviso informativo previo no impedirá que la notificación puesta a disposición en la sede o DEHú sea considerada plenamente válida.',
    reference: 'Art. 41.6 Ley 39/2015 (LPAC)'
  },
  {
    id: 'AUTH_C_111',
    category: 'comun',
    topicId: 'C28',
    relatedTopicIds: ['C28'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      '¿Qué Real Decreto aprobó el vigente Esquema Nacional de Seguridad (ENS) en el ámbito de la Administración Electrónica, sustituyendo al anterior de 2010?',
    options: [
      'El Real Decreto 4/2010, de 8 de enero.',
      'El Real Decreto 1112/2018, de 7 de septiembre.',
      'El Real Decreto 311/2022, de 3 de mayo.',
      'El Real Decreto 203/2021, de 30 de marzo.'
    ],
    correctIndex: 2,
    explanation:
      'El Real Decreto 311/2022, de 3 de mayo, regula el vigente Esquema Nacional de Seguridad (derogando el RD 3/2010). El RD 4/2010 es el ENI y el RD 1112/2018 regula la accesibilidad de sitios web y aplicaciones móviles del sector público.',
    reference: 'Real Decreto 311/2022, de 3 de mayo (ENS)'
  },

  // C29 (2)
  {
    id: 'AUTH_C_112',
    category: 'comun',
    topicId: 'C29',
    relatedTopicIds: ['C29'],
    isHighYield: true,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'Conforme al artículo 6.1 del Reglamento (UE) 2016/679 (RGPD), ¿cuál de las siguientes bases de legitimación NO es aplicable al tratamiento de datos realizado por las autoridades públicas en el ejercicio de sus funciones?',
    options: [
      'El cumplimiento de una obligación legal aplicable al responsable del tratamiento (art. 6.1.c).',
      'El cumplimiento de una misión realizada en interés público o en el ejercicio de poderes públicos conferidos al responsable (art. 6.1.e).',
      'La satisfacción de intereses legítimos perseguidos por el responsable del tratamiento o por un tercero (art. 6.1.f).',
      'La protección de intereses vitales del interesado o de otra persona física (art. 6.1.d).'
    ],
    correctIndex: 2,
    explanation:
      'El último párrafo del art. 6.1 RGPD dispone expresamente que la letra f) ("interés legítimo") no será de aplicación al tratamiento realizado por las autoridades públicas en el ejercicio de sus funciones.',
    reference: 'Art. 6.1 RGPD (Reglamento UE 2016/679)'
  },
  {
    id: 'AUTH_C_113',
    category: 'comun',
    topicId: 'C29',
    relatedTopicIds: ['C29'],
    isHighYield: true,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'Según el artículo 33 del RGPD y la LOPDGDD (LO 3/2018), cuando se produzca una violación de la seguridad de los datos personales que entrañe un riesgo para los derechos y libertades de las personas físicas, el responsable del tratamiento deberá notificarla a la autoridad de control competente:',
    options: [
      'En el plazo máximo de 24 horas desde la detección técnica.',
      'Sin dilación indebida y, de ser posible, a más tardar en 72 horas después de que haya tenido constancia de ella.',
      'En el plazo de 10 días hábiles junto con la memoria anual del DPD.',
      'Únicamente si afecta a más de 1.000 interesados.'
    ],
    correctIndex: 1,
    explanation:
      'El art. 33.1 RGPD exige notificar las brechas de seguridad a la autoridad de control (AEPD o CTPDA en el sector público andaluz) sin dilación indebida y, de ser posible, a más tardar en 72 horas desde que se tuvo constancia, salvo que sea improbable que constituya un riesgo.',
    reference: 'Art. 33.1 RGPD; LO 3/2018'
  },

  // C30 (5)
  {
    id: 'AUTH_C_114',
    category: 'comun',
    topicId: 'C30',
    relatedTopicIds: ['C30'],
    isHighYield: true,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'De acuerdo con el artículo 32 de la Ley 1/2014, de 24 de junio, de Transparencia Pública de Andalucía, si transcurre el plazo máximo de 20 días hábiles (o su prórroga) sin que se haya dictado y notificado resolución expresa a una solicitud de acceso a la información pública:',
    options: [
      'La solicitud se entenderá desestimada por silencio negativo, igual que en la Ley estatal 19/2013.',
      'La solicitud se entenderá estimada por silencio positivo (salvo los límites legales o de protección de datos aplicables).',
      'Se produce automáticamente la caducidad del expediente de acceso.',
      'El solicitante debe presentar una nueva solicitud motivada en el plazo de diez días.'
    ],
    correctIndex: 1,
    explanation:
      'A diferencia del art. 20.4 de la Ley estatal 19/2013 (silencio desestimatorio al mes), el art. 32.1 y 32.2 de la Ley 1/2014 de Transparencia Pública de Andalucía fija el plazo máximo de 20 días hábiles y establece que la solicitud no resuelta en plazo se entenderá ESTIMADA (silencio positivo).',
    reference: 'Art. 32 Ley 1/2014, de Transparencia Pública de Andalucía'
  },
  {
    id: 'AUTH_C_115',
    category: 'comun',
    topicId: 'C30',
    relatedTopicIds: ['C30'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'Frente a una resolución expresa o presunta en materia de derecho de acceso a la información pública dictada por la Administración de la Junta de Andalucía o una entidad local andaluza, ¿qué recurso administrativo especial y potestativo puede interponerse antes de acudir a la vía contencioso-administrativa?',
    options: [
      'Recurso de alzada obligatorio ante el Consejo de Gobierno.',
      'Reclamación ante el Consejo de Transparencia y Protección de Datos de Andalucía en el plazo de un mes.',
      'Recurso extraordinario de revisión ante la Cámara de Cuentas de Andalucía.',
      'Reclamación ante el Defensor del Pueblo Andaluz con efecto vinculante.'
    ],
    correctIndex: 1,
    explanation:
      'Conforme al art. 33 de la Ley 1/2014 (en relación con el art. 24 Ley 19/2013), cabe reclamación potestativa previa al contencioso ante el Consejo de Transparencia y Protección de Datos de Andalucía (CTPDA) en el plazo de 1 mes, que sustituye a los recursos administrativos ordinarios.',
    reference: 'Arts. 33 y 43 Ley 1/2014'
  },
  {
    id: 'AUTH_C_116',
    category: 'comun',
    topicId: 'C30',
    relatedTopicIds: ['C30'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'Según la Ley 1/2014 de Transparencia Pública de Andalucía (art. 24) y la Ley 19/2013 (art. 17.3), respecto a la motivación de una solicitud de acceso a la información pública:',
    options: [
      'El solicitante debe acreditar siempre un interés legítimo directo y motivar jurídicamente su petición.',
      'El solicitante no está obligado a motivar su solicitud de acceso a la información, sin perjuicio de que pueda exponer los motivos por los que solicita la información.',
      'La ausencia de motivación es causa automática de inadmisión a trámite.',
      'Solo están exentos de motivar la solicitud las personas jurídicas y medios de comunicación.'
    ],
    correctIndex: 1,
    explanation:
      'El derecho de acceso a la información pública no exige acreditar interés legítimo ni motivar la solicitud (art. 24 Ley 1/2014 y art. 17.3 Ley 19/2013), aunque el solicitante pueda exponer motivos que ayuden a ponderar posibles límites.',
    reference: 'Art. 24 Ley 1/2014; art. 17.3 Ley 19/2013'
  },
  {
    id: 'AUTH_C_117',
    category: 'comun',
    topicId: 'C30',
    relatedTopicIds: ['C30'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'Conforme a la Ley 7/2017, de 27 de diciembre, de Participación Ciudadana de Andalucía, ¿qué naturaleza jurídica tienen los resultados de los procesos de participación ciudadana regulados en dicha ley?',
    options: [
      'Tienen carácter jurídicamente vinculante para el Parlamento y sustituyen el procedimiento legislativo.',
      'No tienen carácter jurídicamente vinculante para las Administraciones Públicas andaluzas, sin perjuicio del deber de motivar la decisión adoptada respecto de las propuestas.',
      'Son impugnables directamente mediante recurso de amparo ante el Tribunal Constitucional.',
      'Obligan automáticamente a modificar los créditos del Presupuesto de la Comunidad Autónoma.'
    ],
    correctIndex: 1,
    explanation:
      'La Ley 7/2017 configura la participación ciudadana como derecho orientado a enriquecer la toma de decisiones públicas, estableciendo expresamente que los procesos participativos no alteran la titularidad decisoria ni tienen carácter jurídicamente vinculante (exigiendo motivación de respuesta).',
    reference: 'Ley 7/2017, de 27 de diciembre'
  },
  {
    id: 'AUTH_C_118',
    category: 'comun',
    topicId: 'C30',
    relatedTopicIds: ['C30'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      '¿Qué entidades privadas están sujetas a obligaciones de publicidad activa conforme al artículo 5 de la Ley 1/2014 de Transparencia Pública de Andalucía?',
    options: [
      'Todas las sociedades anónimas y limitadas domiciliadas en Andalucía con independencia de si reciben fondos públicos.',
      'Las entidades privadas que perciban ayudas o subvenciones públicas en cuantía superior a 100.000 euros anuales o cuando al menos el 40% de sus ingresos anuales procedan de ayudas públicas (siempre que alcancen un mínimo de 5.000 euros).',
      'Únicamente los bancos y cajas de ahorros.',
      'Ninguna entidad privada está sujeta a la Ley 1/2014.'
    ],
    correctIndex: 1,
    explanation:
      'El art. 5.4 de la Ley 1/2014 (en línea con el art. 3.b Ley 19/2013) sujeta a publicidad activa a entidades privadas que perciban durante un año ayudas o subvenciones públicas > 100.000 € o cuando al menos el 40% de sus ingresos anuales sean ayudas públicas y alcancen como mínimo 5.000 €.',
    reference: 'Art. 5 Ley 1/2014'
  },

  // C31 (5)
  {
    id: 'AUTH_C_119',
    category: 'comun',
    topicId: 'C31',
    relatedTopicIds: ['C31'],
    isHighYield: true,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'La Estrategia de Especialización Inteligente para la Sostenibilidad de Andalucía 2021-2027 (S4Andalucía / RIS3) constituye una condición favorecedora exigida por la Unión Europea principalmente para programar las inversiones del fondo:',
    options: [
      'Fondo Europeo Agrícola de Garantía (FEAGA).',
      'Fondo Europeo de Desarrollo Regional (FEDER) en el objetivo de una Europa más inteligente.',
      'Fondo de Cohesión.',
      'Fondo Europeo Marítimo y de Pesca (FEMPA).'
    ],
    correctIndex: 1,
    explanation:
      'Las estrategias RIS3 (en Andalucía, S4Andalucía 2021-2027) son la condición habilitante temática exigida por el Reglamento (UE) 2021/1060 para la inversión en I+D+i y competitividad financiada con el FEDER.',
    reference: 'S4Andalucía 2021-2027; Reglamento (UE) 2021/1060'
  },
  {
    id: 'AUTH_C_120',
    category: 'comun',
    topicId: 'C31',
    relatedTopicIds: ['C31'],
    isHighYield: true,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      '¿Qué Ley autonómica regula el Sistema Andaluz del Conocimiento, sus agentes (universidades, organismos de investigación, parques tecnológicos) y el Plan Andaluz de Investigación, Desarrollo e Innovación (PAIDI)?',
    options: [
      'La Ley 16/2007, de 3 de diciembre, Andaluza de la Ciencia y el Conocimiento.',
      'La Ley 9/2007, de la Administración de la Junta de Andalucía.',
      'La Ley 5/2010, de Autonomía Local de Andalucía.',
      'La Ley 1/2014, de Transparencia Pública de Andalucía.'
    ],
    correctIndex: 0,
    explanation:
      'La Ley 16/2007, de 3 de diciembre, Andaluza de la Ciencia y el Conocimiento, ordena el Sistema Andaluz del Conocimiento (SAC), sus agentes y el PAIDI como instrumento de planificación estratégica en I+D+i.',
    reference: 'Ley 16/2007, Andaluza de la Ciencia y el Conocimiento'
  },
  {
    id: 'AUTH_C_121',
    category: 'comun',
    topicId: 'C31',
    relatedTopicIds: ['C31', 'C18'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'En materia de Compra Pública de Innovación (CPI), ¿qué modalidad queda excluida del ámbito de aplicación general de la Ley 9/2017 (LCSP) conforme a su artículo 8 cuando la Administración no se reserva en exclusiva los resultados de la I+D y comparte riesgos y beneficios?',
    options: [
      'La Compra Pública de Tecnología Innovadora (CPTI).',
      'La Asociación para la Innovación.',
      'La Compra Pública Precomercial (CPP).',
      'El contrato de suministro de equipos informáticos estándar.'
    ],
    correctIndex: 2,
    explanation:
      'El art. 8 LCSP excluye los contratos de servicios de investigación y desarrollo (Compra Pública Precomercial) salvo que concurran dos requisitos cumulativos: que los beneficios pertenezcan exclusivamente al poder adjudicador para su utilización en el ejercicio de su actividad y que el servicio prestado sea remunerado íntegramente por este.',
    reference: 'Art. 8 Ley 9/2017 (LCSP)'
  },
  {
    id: 'AUTH_C_122',
    category: 'comun',
    topicId: 'C31',
    relatedTopicIds: ['C31'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'En el ámbito interno de la Administración de la Junta de Andalucía, ¿qué entidad lidera la gestión del conocimiento, las comunidades de práctica y los programas de innovación pública para el personal empleado público?',
    options: [
      'La Cámara de Cuentas de Andalucía.',
      'El Instituto Andaluz de Administración Pública (IAAP).',
      'El Consejo Consultivo de Andalucía.',
      'El Tribunal Administrativo de Recursos Contractuales (TARCJA).'
    ],
    correctIndex: 1,
    explanation:
      'El Instituto Andaluz de Administración Pública (IAAP), agencia administrativa adscrita a la Consejería competente en Administración Pública, impulsa la innovación pública interna, comunidades de práctica, formación y gestión del conocimiento.',
    reference: 'Decreto 277/2009 (Estatutos del IAAP)'
  },
  {
    id: 'AUTH_C_123',
    category: 'comun',
    topicId: 'C31',
    relatedTopicIds: ['C31'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      '¿Qué enfoque incorpora la S4Andalucía 2021-2027 respecto a la anterior Estrategia RIS3 Andalucía 2014-2020?',
    options: [
      'Elimina la transformación digital para centrarse únicamente en el sector primario.',
      'Integra la sostenibilidad y la doble transición verde y digital como ejes transversales de especialización inteligente.',
      'Sustituye a las universidades públicas andaluzas como agentes del conocimiento.',
      'Restringe las ayudas exclusivamente a empresas multinacionales fuera de la UE.'
    ],
    correctIndex: 1,
    explanation:
      'S4Andalucía ("Smart Specialisation Strategy for Sustainability") incorpora la dimensión de sostenibilidad (S4) alineada con el Pacto Verde Europeo y la transición digital.',
    reference: 'S4Andalucía 2021-2027'
  },

  // C32 (5)
  {
    id: 'AUTH_C_124',
    category: 'comun',
    topicId: 'C32',
    relatedTopicIds: ['C32'],
    isHighYield: true,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'Conforme al Decreto 317/2003, de 18 de noviembre, regulador de las Cartas de Servicios en la Junta de Andalucía, el incumplimiento de un compromiso de calidad declarado en una Carta de Servicios:',
    options: [
      'Genera automáticamente derecho a indemnización económica por responsabilidad patrimonial objetiva sin acreditar daño efectivo.',
      'Da lugar a la adopción de las medidas de subsanación o compensación previstas en la propia Carta, sin que genere por sí solo derecho a indemnización patrimonial automática.',
      'Conlleva la nulidad de pleno derecho de todos los actos administrativos dictados por ese órgano durante el año.',
      'Habilita al ciudadano a interponer recurso especial en materia de contratación.'
    ],
    correctIndex: 1,
    explanation:
      'El Decreto 317/2003 exige incluir en las Cartas de Servicios las medidas de subsanación o compensación ante incumplimientos de compromisos, aclarando que dicho incumplimiento no genera por sí solo derecho a indemnización por responsabilidad patrimonial.',
    reference: 'Decreto 317/2003, de 18 de noviembre'
  },
  {
    id: 'AUTH_C_125',
    category: 'comun',
    topicId: 'C32',
    relatedTopicIds: ['C32'],
    isHighYield: true,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'En la Junta de Andalucía, ¿qué órgano o agencia tiene atribuida la competencia en materia de evaluación de políticas públicas y de análisis de evaluabilidad de planes y programas estratégicos?',
    options: [
      'La Intervención General de la Junta de Andalucía.',
      'El Instituto Andaluz de Administración Pública (IAAP).',
      'La Oficina Andaluza contra el Fraude y la Corrupción.',
      'El Consejo Económico y Social de Andalucía.'
    ],
    correctIndex: 1,
    explanation:
      'El IAAP ostenta en la Junta de Andalucía las competencias en evaluación de políticas públicas (evaluabilidad ex ante, seguimiento y evaluación de resultados e impacto) y mejora organizativa.',
    reference: 'Decreto 277/2009; competencias IAAP'
  },
  {
    id: 'AUTH_C_126',
    category: 'comun',
    topicId: 'C32',
    relatedTopicIds: ['C32'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'Respecto al Libro de Sugerencias y Reclamaciones de la Junta de Andalucía (Decreto 262/1988), la presentación de una reclamación por un ciudadano sobre el funcionamiento de un servicio:',
    options: [
      'Interrumpe los plazos establecidos para interponer los recursos administrativos de alzada o reposición.',
      'No tiene en ningún caso la calificación de recurso administrativo ni suspende o interrumpe los plazos establecidos en la normativa vigente.',
      'Debe resolverse obligatoriamente por Decreto del Consejo de Gobierno.',
      'Exige representación por abogado y procurador.'
    ],
    correctIndex: 1,
    explanation:
      'Las quejas o reclamaciones en el Libro de Sugerencias y Reclamaciones tienen por objeto mejorar la calidad del servicio (con deber de respuesta en plazo, habitualmente 15 días hábiles), pero NO son recursos administrativos ni interrumpen plazos legales.',
    reference: 'Decreto 262/1988, de 2 de agosto'
  },
  {
    id: 'AUTH_C_127',
    category: 'comun',
    topicId: 'C32',
    relatedTopicIds: ['C32'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'De acuerdo con el Decreto 317/2003, la aprobación de una Carta de Servicios en la Administración de la Junta de Andalucía requiere:',
    options: [
      'Ley del Parlamento de Andalucía.',
      'Informe previo favorable del órgano directivo competente en materia de inspección y calidad de los servicios y publicación de la resolución aprobatoria en el BOJA.',
      'Aprobación por el Consejo de Ministros previa consulta al Comité de las Regiones.',
      'Dictamen preceptivo del Consejo Consultivo de Andalucía.'
    ],
    correctIndex: 1,
    explanation:
      'El Decreto 317/2003 exige informe favorable previo del órgano competente en organización, inspección y calidad de los servicios antes de su aprobación por resolución y publicación en el BOJA.',
    reference: 'Decreto 317/2003, de 18 de noviembre'
  },
  {
    id: 'AUTH_C_128',
    category: 'comun',
    topicId: 'C32',
    relatedTopicIds: ['C32'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      '¿Qué herramienta europea de autoevaluación de la gestión de la calidad está diseñada específicamente para las Administraciones Públicas inspirándose en el modelo EFQM?',
    options: [
      'El modelo CAF (Common Assessment Framework / Marco Común de Evaluación).',
      'La norma ISO 27001 exclusivamente para seguridad informática.',
      'El cuadro de mando de estabilidad presupuestaria.',
      'El índice de precios de consumo armonizado.'
    ],
    correctIndex: 0,
    explanation:
      'El Marco Común de Evaluación (CAF) es el modelo gratuito y específico desarrollado en el marco de la UE (EUPAN) para facilitar la autoevaluación de la calidad total en las organizaciones del sector público.',
    reference: 'Modelo CAF / Decreto 317/2003'
  },

  // C33 (2)
  {
    id: 'AUTH_C_129',
    category: 'comun',
    topicId: 'C33',
    relatedTopicIds: ['C33'],
    isHighYield: true,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'De acuerdo con el artículo 38 de la Ley 31/1995, de Prevención de Riesgos Laborales (LPRL), la constitución de un Comité de Seguridad y Salud de composición paritaria es obligatoria en todas las empresas o centros de trabajo que cuenten con:',
    options: [
      '10 o más trabajadores.',
      '30 o más trabajadores.',
      '50 o más trabajadores.',
      '100 o más trabajadores.'
    ],
    correctIndex: 2,
    explanation:
      'El art. 38.2 LPRL establece que se constituirá un Comité de Seguridad y Salud en todas las empresas o centros de trabajo que cuenten con 50 o más trabajadores, formado por los Delegados de Prevención y representantes del empresario/Administración en igual número.',
    reference: 'Art. 38.2 Ley 31/1995 (LPRL)'
  },
  {
    id: 'AUTH_C_130',
    category: 'comun',
    topicId: 'C33',
    relatedTopicIds: ['C33'],
    isHighYield: true,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      '¿Qué norma regula específicamente la estructura organizativa de prevención de riesgos laborales para el personal al servicio de la Administración de la Junta de Andalucía (Unidades de Prevención, Comités y coordinación)?',
    options: [
      'El Decreto 304/2011, de 11 de octubre.',
      'El Decreto 622/2019, de 27 de diciembre.',
      'La Ley 5/2023, de 7 de junio.',
      'El Decreto 317/2003, de 18 de noviembre.'
    ],
    correctIndex: 0,
    explanation:
      'El Decreto 304/2011, de 11 de octubre, regula la estructura organizativa de prevención de riesgos laborales para el personal al servicio de la Administración de la Junta de Andalucía mediante Unidades de Prevención, Centros de PRL y órganos de participación.',
    reference: 'Decreto 304/2011, de 11 de octubre'
  },

  // C34 (5)
  {
    id: 'AUTH_C_131',
    category: 'comun',
    topicId: 'C34',
    relatedTopicIds: ['C34', 'C35'],
    isHighYield: true,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'De acuerdo con la Ley Orgánica 3/2007 y la Ley 12/2007 de Andalucía, se entiende por "presencia o composición equilibrada" la presencia de mujeres y hombres de forma que, en el conjunto a que se refiera, las personas de cada sexo:',
    options: [
      'Sean exactamente el 50% en todos los órganos unipersonales y colegiados.',
      'No superen el 60% ni sean menos del 40%.',
      'No superen el 70% ni sean menos del 30%.',
      'Supongan al menos un tercio del total de miembros.'
    ],
    correctIndex: 1,
    explanation:
      'Tanto la Disposición Adicional 1ª de la LO 3/2007 como el art. 3.10 de la Ley 12/2007 de Andalucía definen la representación equilibrada mediante la horquilla 40%-60% para cada sexo.',
    reference: 'D.A. 1ª LO 3/2007; art. 3.10 Ley 12/2007'
  },
  {
    id: 'AUTH_C_132',
    category: 'comun',
    topicId: 'C34',
    relatedTopicIds: ['C34'],
    isHighYield: true,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'La situación en que una disposición, criterio o práctica aparentemente neutros pone a personas de un sexo en desventaja particular con respecto a personas del otro, salvo que pueda justificarse objetivamente en atención a una finalidad legítima y que los medios para alcanzarla sean necesarios y adecuados, constituye:',
    options: [
      'Discriminación directa por razón de sexo.',
      'Discriminación indirecta por razón de sexo.',
      'Acción positiva temporal.',
      'Segregación horizontal voluntaria.'
    ],
    correctIndex: 1,
    explanation:
      'Esta es la definición legal exacta de discriminación indirecta por razón de sexo (art. 6.2 LO 3/2007 y art. 3.2 Ley 12/2007).',
    reference: 'Art. 6.2 LO 3/2007; art. 3.2 Ley 12/2007'
  },
  {
    id: 'AUTH_C_133',
    category: 'comun',
    topicId: 'C34',
    relatedTopicIds: ['C34'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      '¿Qué diferencia conceptual distingue al "acoso sexual" del "acoso por razón de sexo" en la normativa de igualdad?',
    options: [
      'El acoso sexual solo puede darse fuera del horario laboral y el acoso por razón de sexo dentro.',
      'El acoso sexual exige un comportamiento verbal o físico de naturaleza sexual, mientras que el acoso por razón de sexo consiste en un comportamiento realizado en función del sexo de la persona sin requerir naturaleza sexual.',
      'El acoso por razón de sexo no se considera discriminatorio si no existe reiteración de seis meses.',
      'Son exactamente sinónimos jurídicos.'
    ],
    correctIndex: 1,
    explanation:
      'El art. 7 LO 3/2007 distingue ambas figuras: el acoso sexual es de naturaleza sexual, mientras que el acoso por razón de sexo se realiza en función del sexo (por ejemplo, hostigamiento por embarazo o maternidad), teniendo ambos por propósito o efecto atentar contra la dignidad y crear un entorno intimidatorio, degradante u ofensivo.',
    reference: 'Art. 7 LO 3/2007'
  },
  {
    id: 'AUTH_C_134',
    category: 'comun',
    topicId: 'C34',
    relatedTopicIds: ['C34'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'En el análisis del mercado de trabajo desde la perspectiva de género, la barrera invisible que dificulta o impide a las mujeres promocionar hasta los puestos de alta dirección y responsabilidad se conoce como:',
    options: [
      'Segregación horizontal.',
      'Techo de cristal (manifestación de segregación vertical).',
      'Transversalidad de género (mainstreaming).',
      'Discriminación positiva.'
    ],
    correctIndex: 1,
    explanation:
      'El "techo de cristal" alude a la segregación vertical (obstáculos invisibles en la carrera profesional hacia la cúspide directiva), mientras que la segregación horizontal refleja la concentración en determinados sectores feminizados o masculinizados.',
    reference: 'Conceptos generales de igualdad de género'
  },
  {
    id: 'AUTH_C_135',
    category: 'comun',
    topicId: 'C34',
    relatedTopicIds: ['C34'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'Según el artículo 11 de la LO 3/2007, las medidas específicas de "acción positiva" adoptadas por los poderes públicos en favor de las mujeres para corregir situaciones patentes de desigualdad de hecho respecto de los hombres:',
    options: [
      'Tienen carácter permanente e indefinido aunque desaparezca la desigualdad.',
      'Subsistirán mientras existan tales situaciones y habrán de ser razonables y proporcionadas en relación con el objetivo perseguido.',
      'Están prohibidas por vulnerar el principio de igualdad formal del art. 14 CE.',
      'Solo pueden ser aprobadas mediante reforma constitucional agravada.'
    ],
    correctIndex: 1,
    explanation:
      'Las medidas de acción positiva (art. 11 LO 3/2007) son temporales ("en tanto subsistan dichas situaciones"), razonables y proporcionadas al objetivo de hacer real y efectiva la igualdad constitucional (art. 9.2 CE).',
    reference: 'Art. 11 LO 3/2007; art. 9.2 CE'
  },

  // C35 (5)
  {
    id: 'AUTH_C_136',
    category: 'comun',
    topicId: 'C35',
    relatedTopicIds: ['C35'],
    isHighYield: true,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'Conforme al artículo 8 de la Ley 12/2007, de 26 de noviembre, para la promoción de la igualdad de género en Andalucía, ¿a qué Consejería está adscrita la Comisión de Impacto de Género en los Presupuestos?',
    options: [
      'A la Consejería competente en materia de Igualdad, a través del Instituto Andaluz de la Mujer.',
      'A la Consejería competente en materia de Hacienda.',
      'A la Consejería competente en materia de Empleo.',
      'Al Parlamento de Andalucía directamente.'
    ],
    correctIndex: 1,
    explanation:
      'El art. 8 de la Ley 12/2007 (y el Decreto 20/2010) adscribe la Comisión de Impacto de Género en los Presupuestos a la Consejería competente en materia de Hacienda, con participación paritaria de representantes de las Consejerías y del IAM.',
    reference: 'Art. 8 Ley 12/2007; Decreto 20/2010'
  },
  {
    id: 'AUTH_C_137',
    category: 'comun',
    topicId: 'C35',
    relatedTopicIds: ['C35'],
    isHighYield: true,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'Tras la modificación operada por la Ley 7/2018, de 30 de julio, sobre la Ley 13/2007, de medidas de prevención y protección integral contra la violencia de género en Andalucía, señale la afirmación correcta sobre el concepto y acreditación de la violencia de género:',
    options: [
      'Se limita estrictamente a la violencia física ejercida por el cónyuge o pareja actual con sentencia condenatoria firme.',
      'Abarca toda violencia ejercida sobre las mujeres por el hecho de serlo (exista o no relación afectiva, incluyendo violencia sexual, económica, vicaria, trata y ciberviolencia) y permite la acreditación administrativa sin necesidad de denuncia judicial previa.',
      'Exige siempre orden de alejamiento penal para acceder a cualquier recurso asistencial del IAM.',
      'Excluye expresamente a las hijas e hijos menores del entorno violento.'
    ],
    correctIndex: 1,
    explanation:
      'La Ley 7/2018 reformó la Ley 13/2007 ampliando el concepto de violencia de género más allá de la pareja/expareja (violencia sexual, trata, mutilación, violencia vicaria, violencia digital, etc.), reconociendo a hijas e hijos menores y habilitando la acreditación administrativa mediante informes de servicios sociales o centros especializados sin exigir denuncia judicial previa.',
    reference: 'Arts. 1 bis, 3 y 30 bis Ley 13/2007 (modif. Ley 7/2018)'
  },
  {
    id: 'AUTH_C_138',
    category: 'comun',
    topicId: 'C35',
    relatedTopicIds: ['C35'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'De acuerdo con la Ley 12/2007, modificada por la Ley 9/2018, de 8 de octubre, ¿en qué departamentos de la Administración de la Junta de Andalucía deben existir Unidades de Igualdad de Género?',
    options: [
      'Únicamente en la Consejería competente en materia de Igualdad.',
      'En todas las Consejerías de la Administración de la Junta de Andalucía.',
      'Solo en las Consejerías con presupuesto superior a mil millones de euros.',
      'Exclusivamente en las Agencias de Régimen Especial.'
    ],
    correctIndex: 1,
    explanation:
      'El art. 60 de la Ley 12/2007 (reforzado por la Ley 9/2018) y el Decreto 275/2010 establecen la existencia obligatoria de una Unidad de Igualdad de Género en cada una de las Consejerías de la Administración de la Junta de Andalucía.',
    reference: 'Art. 60 Ley 12/2007 (modif. Ley 9/2018); Decreto 275/2010'
  },
  {
    id: 'AUTH_C_139',
    category: 'comun',
    topicId: 'C35',
    relatedTopicIds: ['C35'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'Según el artículo 114 del Estatuto de Autonomía para Andalucía y el Decreto 17/2012, en el procedimiento de elaboración de las leyes y disposiciones reglamentarias de la Comunidad Autónoma:',
    options: [
      'El informe de impacto por razón de género es meramente potestativo cuando la norma trate materias tecnológicas o económicas.',
      'Se debe emitir preceptivamente un informe sobre el impacto por razón de género (previo análisis de pertinencia de género), que abarca también las disposiciones reglamentarias y planes aprobados por el Consejo de Gobierno.',
      'Solo se exige evaluación de impacto de género en las leyes de presupuestos.',
      'El informe lo emite exclusivamente la Cámara de Cuentas.'
    ],
    correctIndex: 1,
    explanation:
      'El art. 114 EAA, desarrollado por el art. 6.2 de la Ley 12/2007 y el Decreto 17/2012, exige preceptivamente la valoración del impacto por razón de género (determinando primero si la norma/plan es pertinente al género o no) en todos los anteproyectos de ley, proyectos reglamentarios y planes que apruebe el Consejo de Gobierno.',
    reference: 'Art. 114 EAA; art. 6.2 Ley 12/2007; Decreto 17/2012'
  },
  {
    id: 'AUTH_C_140',
    category: 'comun',
    topicId: 'C35',
    relatedTopicIds: ['C35'],
    isHighYield: false,
    source: 'Banco A1.2019 (Elaboración propia)',
    statement:
      'De acuerdo con el artículo 13 de la Ley 12/2007 (modificada por la Ley 9/2018), la Administración de la Junta de Andalucía NO podrá contratar ni conceder subvenciones o ayudas públicas a empresas o entidades que:',
    options: [
      'Cuenten con menos de diez personas trabajadoras en plantilla.',
      'Hayan sido sancionadas por resolución administrativa firme o condenadas por sentencia judicial firme por alentar o tolerar prácticas laborales consideradas discriminatorias, o incumplan las obligaciones legales sobre planes de igualdad.',
      'Tengan su domicilio fiscal en otra Comunidad Autónoma.',
      'Hayan sido adjudicatarias de un contrato menor en el ejercicio anterior.'
    ],
    correctIndex: 1,
    explanation:
      'La Ley 12/2007 (reforzada por la Ley 9/2018 y en línea con el art. 71.1.d LCSP) prohíbe otorgar ayudas, subvenciones o contratos públicos a entidades sancionadas o condenadas por discriminación laboral o violencia, o que incumplan la obligación de contar con plan de igualdad cuando sea legalmente exigible.',
    reference: 'Art. 13 Ley 12/2007 (modif. Ley 9/2018)'
  }
];

