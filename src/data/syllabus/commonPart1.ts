import type { SyllabusTopic } from '../../types/ope';

export const COMMON_TOPICS_1: SyllabusTopic[] = [
  {
    id: 'C01',
    code: 1,
    part: 'comun',
    block: 'Bloque I · Derecho Constitucional y Organización Territorial',
    officialTitle:
      'La Constitución Española de 1978: valores superiores y principios constitucionales. El Estado social y democrático de Derecho. Derechos y deberes fundamentales. Garantías y suspensión. Reforma constitucional.',
    examWeight: 'MUY ALTA',
    estimatedStudyMinutes: 90,
    executiveSummary:
      'La Constitución Española (CE) de 1978, aprobada por las Cortes el 31 de octubre, ratificada en referéndum el 6 de diciembre, sancionada el 27 de diciembre y publicada y entrada en vigor el 29 de diciembre de 1978, constituye la norma suprema del ordenamiento jurídico (art. 9.1). El Título Preliminar (arts. 1-9) consagra los valores superiores del ordenamiento (libertad, justicia, igualdad y pluralismo político), la forma política de Monarquía parlamentaria, la unidad e indisolubilidad de la Nación española junto al derecho a la autonomía y los principios garantizados del art. 9.3. El Título I (arts. 10-55) articula los derechos fundamentales y sus garantías multinivel (art. 53), su suspensión en estados excepcionales o investigaciones terroristas (art. 55) y la figura del Defensor del Pueblo (art. 54). El Título X (arts. 166-169) establece un procedimiento rígido de reforma constitucional, diferenciando la vía ordinaria (art. 167) de la agravada (art. 168).',
    normativeAndStandards: [
      'Constitución Española de 1978: Título Preliminar (arts. 1-9), Título I (arts. 10-55) y Título X (arts. 166-169).',
      'Ley Orgánica 4/1981, de 1 de junio, de los estados de alarma, excepción y sitio.',
      'Ley Orgánica 2/1979, de 3 de octubre, del Tribunal Constitucional (recurso de amparo).',
      'Ley 62/1978 y Ley 29/1998 (LJCA, procedimiento especial de protección de derechos fundamentales).'
    ],
    sections: [
      {
        title: '1. Estructura, valores superiores y principios constitucionales',
        content:
          'La CE consta de Preámbulo, 169 artículos divididos en un Título Preliminar y 10 Títulos numerados, 4 Disposiciones Adicionales, 9 Transitorias, 1 Derogatoria y 1 Final. El art. 1.1 define España como un Estado social y democrático de Derecho que propugna como valores superiores la libertad, la justicia, la igualdad y el pluralismo político. La soberanía nacional reside en el pueblo español (art. 1.2) y la forma política es la Monarquía parlamentaria (art. 1.3). El art. 9.2 obliga a los poderes públicos a promover las condiciones para que la libertad e igualdad sean reales y efectivas, y el art. 9.3 garantiza siete principios esenciales.',
        keyPoints: [
          'Principios del art. 9.3 CE: legalidad, jerarquía normativa, publicidad de las normas, irretroactividad de disposiciones sancionadoras no favorables o restrictivas de derechos individuales, seguridad jurídica, responsabilidad e interdicción de la arbitrariedad de los poderes públicos.',
          'Diferencia entre parte dogmática (Título Preliminar y Título I) y parte orgánica (Títulos II a IX).',
          'Reformas realizadas hasta la fecha: art. 13.2 (1992), art. 135 (2011) y art. 49 (2024), todas por la vía del art. 167 CE.'
        ]
      },
      {
        title: '2. Derechos fundamentales, principios rectores y sistema de garantías (arts. 10-54)',
        content:
          'El art. 10.1 sitúa la dignidad de la persona y los derechos inviolables como fundamento del orden político. El art. 10.2 ordena interpretar los derechos conforme a la Declaración Universal de Derechos Humanos y tratados internacionales ratificados por España. El Título I se estructura en cinco capítulos, destacando la gradación de garantías del art. 53 en tres niveles de protección según la ubicación del derecho.',
        keyPoints: [
          'Nivel máximo (art. 14, Sección 1ª Cap. II arts. 15-29 y art. 30.2 objeción de conciencia): reserva de Ley Orgánica (art. 81), contenido esencial, procedimiento judicial preferente y sumario y recurso de amparo ante el TC.',
          'Nivel ordinario (Sección 2ª Cap. II arts. 30-38): vinculan a todos los poderes públicos, reserva de ley ordinaria y respeto al contenido esencial (recurso de inconstitucionalidad, sin amparo salvo 30.2).',
          'Principios rectores (Cap. III arts. 39-52): informan la legislación positiva, práctica judicial y actuación de los poderes públicos; solo son alegables ante la jurisdicción ordinaria de acuerdo con las leyes que los desarrollen (art. 53.3).'
        ],
        table: {
          headers: ['Categoría Título I', 'Artículos', 'Reserva de Ley', 'Amparo Constitucional'],
          rows: [
            ['Igualdad y Derechos Fundamentales', 'Art. 14 y arts. 15-29', 'Ley Orgánica (arts. 15-29)', 'Sí (previo agotamiento vía judicial)'],
            ['Objeción de conciencia', 'Art. 30.2', 'Ley ordinaria', 'Sí (mención expresa art. 53.2)'],
            ['Derechos y deberes ciudadanos', 'Arts. 30-38 (salvo 30.2)', 'Ley ordinaria', 'No'],
            ['Principios rectores', 'Arts. 39-52', 'Desarrollo legislativo', 'No (alegables según ley desarrollo)']
          ]
        }
      },
      {
        title: '3. Suspensión de derechos (art. 55) y estados excepcionales (art. 116)',
        content:
          'El art. 55 distingue la suspensión general (art. 55.1) y la suspensión individual (art. 55.2). La suspensión general solo procede cuando se acuerde la declaración del estado de excepción o de sitio (nunca en estado de alarma, que solo permite limitar ciertos derechos como la circulación, sin suspenderlos). La suspensión individual afecta a personas determinadas en investigaciones sobre bandas armadas o elementos terroristas, regulada por Ley Orgánica con necesaria intervención judicial y adecuado control parlamentario.',
        keyPoints: [
          'Estado de alarma (art. 116.2): declarado por el Gobierno mediante decreto en Consejo de Ministros por máximo 15 días, dando cuenta al Congreso; prórroga autorizada por el Congreso. No suspende derechos.',
          'Estado de excepción (art. 116.3): declarado por el Gobierno previa autorización del Congreso, máximo 30 días prorrogables por otros 30. Puede suspender arts. 17 (excepto 17.3 asistencia letrada e información de derechos), 18.2, 18.3, 19, 20.1.a y d, 20.5, 21, 28.2 y 37.2.',
          'Estado de sitio (art. 116.4): declarado por mayoría absoluta del Congreso a propuesta exclusiva del Gobierno; además de los anteriores, puede suspender el art. 17.3.',
          'Suspensión individual (art. 55.2): solo alcanza a los arts. 17.2 (plazo máximo detención 72h ampliable 48h), 18.2 (inviolabilidad domicilio) y 18.3 (secreto comunicaciones).'
        ]
      },
      {
        title: '4. Reforma constitucional (Título X, arts. 166-169)',
        content:
          'La iniciativa de reforma corresponde al Gobierno, al Congreso, al Senado y a las Asambleas Legislativas de las CCAA (art. 166, que remite al art. 87.1 y 87.2, excluyendo expresamente la iniciativa legislativa popular del art. 87.3). Existen dos procedimientos según la materia afectada y un límite temporal en el art. 169.',
        keyPoints: [
          'Procedimiento ordinario (art. 167): 3/5 de cada Cámara; si no hay acuerdo, comisión paritaria; si persiste desacuerdo, basta mayoría absoluta del Senado y 2/3 del Congreso. Referéndum facultativo si lo solicita 1/10 de cualquiera de las Cámaras en los 15 días siguientes a la aprobación.',
          'Procedimiento agravado (art. 168): revisión total o parcial que afecte al Título Preliminar, Cap. II Sección 1ª del Título I (arts. 15-29; ¡ojo: el art. 14 está fuera de la Sección 1ª!) o Título II (Corona). Exige 2/3 cada Cámara, disolución inmediata de las Cortes, ratificación de las nuevas Cámaras, aprobación por 2/3 de ambas y referéndum obligatorio.',
          'Art. 169: No podrá iniciarse la reforma constitucional en tiempo de guerra o de vigencia de alguno de los estados previstos en el art. 116.'
        ]
      }
    ],
    andalusiaSpecifics:
      'El Estatuto de Autonomía para Andalucía (LO 2/2007) desarrolla en su Título I (arts. 12-41) un catálogo propio de derechos sociales, deberes y políticas públicas plenamente alineado con el Título I CE, respetando las competencias estatales del art. 149.1.1ª CE sobre regulación de las condiciones básicas de igualdad.',
    examTrapsAndHighYield: [
      'TRAMPA: El art. 14 CE (igualdad) goza de recurso de amparo (art. 53.2), pero NO está dentro de la Sección 1ª del Cap. II (arts. 15-29), por lo que su reforma seguiría el art. 167 y no el art. 168 CE.',
      'TRAMPA: El art. 17.3 CE (derecho a ser informado de los derechos y asistencia de abogado al detenido) NO puede suspenderse en el estado de excepción, únicamente en el estado de sitio.',
      'El estado de alarma NO permite la suspensión de derechos fundamentales del art. 55.1 CE (STC 148/2021).',
      'La iniciativa legislativa popular (art. 87.3 CE) está EXCLUIDA de la iniciativa de reforma constitucional (art. 166 CE).',
      'Solo es obligatoria la Ley Orgánica para desarrollar los derechos de la Sección 1ª del Cap. II (arts. 15-29), no para el art. 14 ni la Sección 2ª (arts. 30-38).'
    ],
    flashcards: [
      {
        front: '¿Qué derechos pueden suspenderse de forma individual según el art. 55.2 CE?',
        back: 'Art. 17.2 (duración máxima de la detención preventiva), art. 18.2 (inviolabilidad del domicilio) y art. 18.3 (secreto de las comunicaciones).'
      },
      {
        front: '¿Cuál es el plazo para solicitar referéndum facultativo en una reforma del art. 167 CE?',
        back: '15 días siguientes a la aprobación por las Cortes Generales, a petición de una décima parte de los miembros de cualquiera de las Cámaras.'
      },
      {
        front: '¿Qué artículo del Título I fuera de los arts. 15-29 goza de recurso de amparo?',
        back: 'El art. 14 (igualdad ante la ley) y el art. 30.2 (objeción de conciencia).'
      },
      {
        front: '¿Qué prohíbe el art. 169 CE respecto a la reforma constitucional?',
        back: 'Iniciar la reforma constitucional en tiempo de guerra o de vigencia de alguno de los estados del art. 116 (alarma, excepción y sitio).'
      }
    ]
  },
  {
    id: 'C02',
    code: 2,
    part: 'comun',
    block: 'Bloque I · Derecho Constitucional y Organización Territorial',
    officialTitle:
      'Órganos constitucionales: la Corona, las Cortes Generales, el Gobierno, el Poder Judicial, el Tribunal Constitucional, el Tribunal de Cuentas y el Defensor del Pueblo.',
    examWeight: 'MUY ALTA',
    estimatedStudyMinutes: 95,
    executiveSummary:
      'El sistema institucional diseñado por la CE de 1978 se articula sobre la separación de poderes y los órganos de garantía constitucional. La Corona (Título II) simboliza la unidad y permanencia del Estado con actos refrendados. Las Cortes Generales (Título III) ostentan la potestad legislativa, aprueban los Presupuestos y controlan la acción del Gobierno mediante un sistema bicameral imperfecto. El Gobierno (Título IV) dirige la política interior y exterior y la Administración, respondiendo solidariamente ante el Congreso. El Poder Judicial (Título VI) administra justicia con independencia bajo el gobierno del CGPJ. Completan la arquitectura el Tribunal Constitucional (Título IX) como intérprete supremo de la CE, el Tribunal de Cuentas (art. 136) y el Defensor del Pueblo (art. 54).',
    normativeAndStandards: [
      'CE 1978: Títulos II (56-65), III (66-96), IV (97-107), V (108-116), VI (117-127), IX (159-165), arts. 54 y 136.',
      'Ley Orgánica 5/1985, del Régimen Electoral General (LOREG) y Ley 50/1997, del Gobierno.',
      'Ley Orgánica 6/1985, del Poder Judicial (LOPJ) y Ley Orgánica 2/1979, del Tribunal Constitucional (LOTC).',
      'Ley Orgánica 3/1981, del Defensor del Pueblo, y Ley Orgánica 2/1982, del Tribunal de Cuentas.'
    ],
    sections: [
      {
        title: '1. La Corona y el refrendo (Título II, arts. 56-65)',
        content:
          'El Rey es el Jefe del Estado, símbolo de su unidad y permanencia, arbitra y modera el funcionamiento regular de las instituciones. Su persona es inviolable y no está sujeta a responsabilidad (art. 56.3), por lo que sus actos deben ser refrendados (art. 64) para ser válidos, careciendo de validez sin refrendo salvo lo dispuesto en el art. 65.2 (nombramiento y relevo libre de los miembros civiles y militares de su Casa).',
        keyPoints: [
          'Sujetos refrendantes (art. 64): Presidente del Gobierno, Ministros competentes, y el Presidente del Congreso en tres supuestos del art. 99 (propuesta y nombramiento del Presidente del Gobierno, y disolución automática si pasan 2 meses sin investidura).',
          'Sucesión (art. 57): orden regular de primogenitura y representación, prefiriendo la línea anterior a la posterior, el grado más próximo al más remoto, el varón a la mujer y la persona de más edad a la de menos.',
          'Regencia (art. 59): por minoría de edad o inhabilitación del Rey reconocida por las Cortes Generales.'
        ]
      },
      {
        title: '2. Las Cortes Generales: composición y función legislativa (Título III)',
        content:
          'Las Cortes Generales representan al pueblo español y están formadas por el Congreso de los Diputados y el Senado (art. 66). El Congreso se compone de entre 300 y 400 Diputados (350 según la LOREG) elegidos por sufragio universal, libre, igual, directo y secreto, en circunscripción provincial (2 mínimo por provincia + 1 Ceuta y 1 Melilla). El Senado es la Cámara de representación territorial: 4 senadores por provincia (3 en islas mayores, 1 en islas menores, 2 en Ceuta y 2 en Melilla) más los designados por las Asambleas Legislativas de las CCAA (1 por CCAA y 1 más por cada millón de habitantes).',
        keyPoints: [
          'Iniciativa legislativa (art. 87): Gobierno (proyectos de ley, con prioridad), Congreso, Senado, Asambleas de las CCAA e Iniciativa Legislativa Popular (mínimo 500.000 firmas acreditadas; excluida en materias de Ley Orgánica, tributarias, carácter internacional y prerrogativa de gracia).',
          'Tramitación Senado (art. 90): dispone de 2 meses (20 días naturales si el proyecto es declarado urgente por el Gobierno o el Congreso) para oponer veto por mayoría absoluta o introducir enmiendas. El Congreso levanta el veto por mayoría absoluta inmediata o por mayoría simple transcurridos 2 meses.',
          'Diputación Permanente (art. 78): mínimo 21 miembros en cada Cámara, vela por los poderes cuando las Cámaras no estén reunidas o hayan expirado.'
        ]
      },
      {
        title: '3. Gobierno, relaciones con las Cortes y Poder Judicial',
        content:
          'El Gobierno (art. 98) se compone del Presidente, de los Vicepresidentes en su caso, de los Ministros y de los demás miembros que establezca la ley. El Presidente se inviste por mayoría absoluta en primera votación o mayoría simple 48 horas después (art. 99). El Poder Judicial emana del pueblo y se administra en nombre del Rey por Jueces y Magistrados independientes, inamovibles, responsables y sometidos únicamente al imperio de la ley (art. 117).',
        keyPoints: [
          'Cuestión de confianza (art. 112): planteada por el Presidente previa deliberación del Consejo de Ministros sobre su programa o declaración de política general; se otorga por mayoría simple.',
          'Moción de censura constructiva (art. 113): propuesta al menos por la décima parte de los Diputados (35), incluye candidato alternativo, se vota pasados al menos 5 días (2 primeros para mociones alternativas) y requiere mayoría absoluta del Congreso.',
          'CGPJ (art. 122): órgano de gobierno del Poder Judicial, integrado por el Presidente del TS y 20 vocales nombrados por el Rey por 5 años (12 entre Jueces y Magistrados y 8 entre abogados y juristas de reconocida competencia con más de 15 años de ejercicio, elegidos 10 por el Congreso y 10 por el Senado por mayoría de 3/5).'
        ]
      },
      {
        title: '4. Tribunal Constitucional, Tribunal de Cuentas y Defensor del Pueblo',
        content:
          'El Tribunal Constitucional es el intérprete supremo de la CE e independiente de los demás órganos constitucionales. El Tribunal de Cuentas es el supremo órgano fiscalizador de las cuentas y gestión económica del Estado y del sector público, dependiente directamente de las Cortes Generales. El Defensor del Pueblo es el alto comisionado de las Cortes Generales para la defensa de los derechos del Título I.',
        table: {
          headers: ['Órgano', 'Composición / Titular', 'Mandato', 'Elección / Nombramiento'],
          rows: [
            ['Tribunal Constitucional (art. 159)', '12 Magistrados', '9 años (renovación por tercios cada 3)', '4 Congreso (3/5), 4 Senado (3/5), 2 Gobierno, 2 CGPJ (3/5)'],
            ['Tribunal de Cuentas (art. 136)', '12 Consejeros de Cuentas', '9 años', '6 Congreso (3/5) y 6 Senado (3/5)'],
            ['Defensor del Pueblo (art. 54)', '1 titular (y 2 Adjuntos)', '5 años', 'Congreso y Senado por mayoría de 3/5']
          ]
        }
      }
    ],
    andalusiaSpecifics:
      'En Andalucía tienen reflejo institucional propio el Parlamento de Andalucía, la Presidencia y el Consejo de Gobierno, el TSJA (con sede en Granada), la Cámara de Cuentas de Andalucía y el Defensor del Pueblo Andaluz.',
    examTrapsAndHighYield: [
      'TRAMPA: El plazo de 2 meses de disolución automática del art. 99.5 CE se cuenta desde la PRIMERA votación de investidura, no desde la consulta del Rey ni desde la segunda votación.',
      'TRAMPA: El veto del Senado (por mayoría absoluta) puede ser levantado por el Congreso por mayoría absoluta de inmediato o por mayoría SIMPLE transcurridos 2 meses desde su interposición.',
      'El art. 65.2 CE es el único supuesto donde el Rey nombra y releva libremente sin refrendo (miembros civiles y militares de su Casa), junto a la distribución de la cantidad global de su presupuesto (art. 65.1).',
      'Las Cortes Generales pueden delegar en Comisiones Legislativas Permanentes la aprobación de proyectos/proposiciones de ley (art. 75.2), EXCEPTUANDO reforma constitucional, cuestiones internacionales, leyes orgánicas, leyes de bases y Presupuestos Generales del Estado.',
      'El Presidente del Tribunal Constitucional es nombrado por el Rey a propuesta del propio Pleno del TC por un período de 3 años (reelegible una sola vez).'
    ],
    flashcards: [
      {
        front: '¿Quién refrenda la propuesta y nombramiento del Presidente del Gobierno?',
        back: 'El Presidente del Congreso de los Diputados (art. 64.1 CE).'
      },
      {
        front: '¿Qué materias excluye el art. 87.3 CE de la Iniciativa Legislativa Popular?',
        back: 'Materias propias de Ley Orgánica, tributarias o de carácter internacional, ni en lo relativo a la prerrogativa de gracia (y tampoco reforma constitucional art. 166).'
      },
      {
        front: '¿Cómo se compone el Tribunal Constitucional y por cuánto tiempo se eligen sus magistrados?',
        back: '12 miembros nombrados por el Rey por 9 años (4 Congreso 3/5, 4 Senado 3/5, 2 Gobierno, 2 CGPJ 3/5), renovándose por terceras partes cada 3 años.'
      },
      {
        front: '¿Qué mayoría exige la moción de censura y quién puede presentarla?',
        back: 'Presentada por al menos 1/10 de los Diputados con candidato alternativo; requiere mayoría absoluta del Congreso para prosperar (art. 113 CE).'
      }
    ]
  },
  {
    id: 'C03',
    code: 3,
    part: 'comun',
    block: 'Bloque I · Derecho Constitucional y Organización Territorial',
    officialTitle:
      'La organización territorial del Estado en la Constitución. Las Comunidades Autónomas y los Estatutos de Autonomía. Delimitación de competencias entre el Estado y las Comunidades Autónomas.',
    examWeight: 'ALTA',
    estimatedStudyMinutes: 80,
    executiveSummary:
      'El Título VIII de la CE (arts. 137-158) organiza territorialmente el Estado en municipios, provincias y las Comunidades Autónomas que se constituyan, todas con autonomía para la gestión de sus respectivos intereses (art. 137), bajo los principios de unidad, autonomía y solidaridad (art. 2 y art. 138). Los Estatutos de Autonomía son la norma institucional básica de cada Comunidad Autónoma, aprobados como Ley Orgánica (art. 147). El sistema de reparto competencial pivota sobre los arts. 148, 149 y 150 CE, completado por el bloque de constitucionalidad, las reglas de prevalencia y supletoriedad (art. 149.3) y los mecanismos de control estatal (arts. 153 y 155).',
    normativeAndStandards: [
      'CE 1978: art. 2 y Título VIII (arts. 137-158).',
      'Ley Orgánica 8/1980, de 22 de septiembre, de Financiación de las Comunidades Autónomas (LOFCA).',
      'Ley Orgánica 2/2007, de 19 de marzo, de reforma del Estatuto de Autonomía para Andalucía.'
    ],
    sections: [
      {
        title: '1. Principios generales y vías de acceso a la autonomía',
        content:
          'La autonomía es un derecho dispositivo reconocido en el art. 2 CE a las nacionalidades y regiones, garantizando el art. 138 el principio de solidaridad y la prohibición de privilegios económicos o sociales entre Estatutos. La iniciativa autonómica podía ejercerse por la vía general o lenta (art. 143, techo inicial del art. 148 ampliable a los 5 años) o por la vía especial o rápida (art. 151, techo competencial máximo inmediato y estructura institucional del art. 152: Asamblea Legislativa, Consejo de Gobierno, Presidente y Tribunal Superior de Justicia).',
        keyPoints: [
          'Art. 139 CE: Todos los españoles tienen los mismos derechos y obligaciones en cualquier parte del territorio del Estado, y ninguna autoridad podrá obstaculizar la libertad de circulación y establecimiento de personas y bienes.',
          'Andalucía fue la única Comunidad Autónoma que accedió a la autonomía por la vía del art. 151 CE mediante referéndum el 28 de febrero de 1980.',
          'Art. 145.1 CE: Se prohíbe en todo caso la federación de Comunidades Autónomas.'
        ]
      },
      {
        title: '2. Los Estatutos de Autonomía (art. 147 CE)',
        content:
          'Dentro de los términos de la CE, los Estatutos son la norma institucional básica de cada Comunidad Autónoma y el Estado los reconoce y ampara como parte integrante de su ordenamiento jurídico (art. 147.1). Tienen naturaleza jurídica dual: norma autonómica suprema y Ley Orgánica del Estado.',
        keyPoints: [
          'Contenido mínimo obligatorio (art. 147.2): denominación de la Comunidad, delimitación del territorio, denominación/organización/sede de las instituciones autónomas propias, y competencias asumidas y bases para el traspaso de servicios.',
          'Reforma (art. 147.3): se ajustará al procedimiento establecido en los mismos Estatutos y requerirá, en todo caso, la aprobación por las Cortes Generales mediante Ley Orgánica.',
          'Para los Estatutos del art. 151 (como Andalucía), la reforma exige además referéndum del cuerpo electoral autonómico.'
        ]
      },
      {
        title: '3. Delimitación de competencias (arts. 148, 149 y 150 CE)',
        content:
          'La CE establece un sistema de doble lista y cláusula residual. El art. 148 enumera competencias que podían asumir inicialmente las CCAA; el art. 149.1 relaciona 32 materias sobre las que el Estado ostenta competencia exclusiva (si bien en muchas solo reserva la legislación básica o las bases, permitiendo desarrollo legislativo y ejecución autonómica). El art. 149.3 fija la cláusula residual a favor de las CCAA si la asumen en sus Estatutos, la cláusula de prevalencia del Derecho estatal en caso de conflicto en lo no atribuido en exclusiva a las CCAA, y la supletoriedad del Derecho estatal.',
        table: {
          headers: ['Instrumento Art. 150 CE', 'Naturaleza jurídica', 'Finalidad y límites'],
          rows: [
            ['Art. 150.1 Leyes Marco', 'Ley ordinaria estatal', 'Atribuyen a todas o alguna CCAA facultad de dictar normas legislativas en materias estatales dentro de principios/bases estatales'],
            ['Art. 150.2 Leyes de Transferencia o Delegación', 'Ley Orgánica', 'Transfieren o delegan facultades correspondientes a materia de titularidad estatal susceptibles por su propia naturaleza'],
            ['Art. 150.3 Leyes de Armonización', 'Ley ordinaria (previa apreciación necesidad por mayoría absoluta de cada Cámara)', 'Establecen principios necesarios para armonizar disposiciones normativas de las CCAA cuando lo exija el interés general']
          ]
        }
      },
      {
        title: '4. Control sobre la actividad de las CCAA y financiación',
        content:
          'El art. 153 enumera los cuatro controles ordinarios sobre las CCAA: Tribunal Constitucional (constitucionalidad de disposiciones con fuerza de ley), Gobierno previo dictamen del Consejo de Estado (ejercicio de funciones delegadas del art. 150.2), Jurisdicción Contencioso-Administrativa (administración autónoma y normas reglamentarias) y Tribunal de Cuentas (control económico y presupuestario). El art. 155 regula la coerción estatal extraordinaria si una CCAA incumpliere obligaciones constitucionales o atentare gravemente al interés general de España, previo requerimiento al Presidente de la CCAA y aprobación por mayoría absoluta del Senado.',
        keyPoints: [
          'Conflictos de competencia ante el TC: positivos (reivindicación de competencia invadida, requerimiento previo facultativo para el Gobierno y obligatorio para las CCAA en 2 meses) y negativos.',
          'Financiación autonómica (arts. 156-158 CE): autonomía financiera coordinada con la Hacienda estatal y solidaridad (Fondo de Compensación Interterritorial para gastos de inversión en territorios menos desarrollados).'
        ]
      }
    ],
    andalusiaSpecifics:
      'El Título II del Estatuto de Autonomía (arts. 42-88) clasifica las competencias de Andalucía en exclusivas (potestad legislativa, reglamentaria y ejecutiva), compartidas (potestad legislativa y reglamentaria en el marco de bases estatales) y ejecutivas (gestión y potestad reglamentaria organizativa). Destaca la cláusula subrogatoria del art. 42.3.',
    examTrapsAndHighYield: [
      'TRAMPA: Las leyes marco (150.1) y las leyes de armonización (150.3) son leyes ORDINARIAS (aunque el 150.3 exige apreciación previa de necesidad por mayoría absoluta de ambas Cámaras), mientras que las de transferencia o delegación (150.2) son siempre LEY ORGÁNICA.',
      'TRAMPA: El art. 149.1.18ª atribuye al Estado la competencia exclusiva sobre las "bases del régimen jurídico de las Administraciones Públicas y del régimen estatutario de sus funcionarios" y sobre el "procedimiento administrativo común".',
      'El control del Gobierno sobre las CCAA con dictamen previo del Consejo de Estado (art. 153.b) solo se aplica a las competencias delegadas por el art. 150.2, no a las competencias estatutarias propias.',
      'Las medidas del art. 155 CE requieren requerimiento previo al Presidente de la Comunidad Autónoma y aprobación por MAYORÍA ABSOLUTA del Senado (no interviene el Congreso).',
      'Los convenios de colaboración entre CCAA para gestión de servicios propios requieren comunicación a las Cortes Generales; los demás acuerdos de cooperación requieren autorización previa de las Cortes (art. 145.2 CE).'
    ],
    flashcards: [
      {
        front: '¿Qué mayoría y Cámara autoriza las medidas de coerción estatal del art. 155 CE?',
        back: 'Mayoría absoluta del Senado, previo requerimiento al Presidente de la Comunidad Autónoma y, en caso de no ser atendido, a propuesta del Gobierno.'
      },
      {
        front: '¿Qué tres reglas contiene el artículo 149.3 CE?',
        back: '1) Cláusula residual (materias no atribuidas expresamente al Estado pueden corresponder a las CCAA en sus Estatutos); 2) Prevalencia del Derecho estatal si no es competencia exclusiva autonómica; 3) Supletoriedad del Derecho estatal.'
      },
      {
        front: '¿Qué exige el art. 145.2 CE para los convenios y acuerdos de cooperación entre CCAA?',
        back: 'Los convenios para gestión/prestación de servicios propios exigen comunicación a las Cortes (si Estatuto lo prevé); los demás acuerdos de cooperación requieren autorización de las Cortes Generales.'
      },
      {
        front: '¿Quién controla el ejercicio de competencias delegadas por el art. 150.2 CE según el art. 153.b CE?',
        back: 'El Gobierno de la Nación, previo dictamen del Consejo de Estado.'
      }
    ]
  },
  {
    id: 'C04',
    code: 4,
    part: 'comun',
    block: 'Bloque I · Derecho Constitucional y Organización Territorial',
    officialTitle:
      'La Administración Local: regulación constitucional y tipología de entes locales. Distribución de competencias entre el Estado y las Comunidades Autónomas. La Ley 7/1985, Reguladora de las Bases del Régimen Local. Organización territorial en Andalucía.',
    examWeight: 'ALTA',
    estimatedStudyMinutes: 75,
    executiveSummary:
      'La CE garantiza la autonomía de municipios (art. 140) y provincias (art. 141) y la suficiencia de sus haciendas locales (art. 142). El régimen local tiene carácter bifronte: corresponde al Estado dictar las bases del régimen jurídico (art. 149.1.18ª CE, plasmadas en la Ley 7/1985 LBRL, modificada por la Ley 27/2013 LRSAL) y a las CCAA el desarrollo legislativo y ejecución (en Andalucía, Título III EAA y LAULA Ley 5/2010). La LBRL distingue entre entidades locales territoriales necesarias (municipio, provincia, isla) y otras entidades locales de carácter potestativo (comarcas, áreas metropolitanas, mancomunidades), además de articular la clasificación de competencias en propias, delegadas y distintas.',
    normativeAndStandards: [
      'CE 1978: arts. 137, 140, 141, 142 y 149.1.18ª.',
      'Ley 7/1985, de 2 de abril, Reguladora de las Bases del Régimen Local (LBRL), modificada por Ley 27/2013 (LRSAL).',
      'Estatuto de Autonomía para Andalucía (LO 2/2007): Título III (arts. 89-98).',
      'Ley 5/2010, de 11 de junio, de Autonomía Local de Andalucía (LAULA).'
    ],
    sections: [
      {
        title: '1. Garantía constitucional y régimen bifronte',
        content:
          'Los arts. 140 y 141 CE consagran la personalidad jurídica plena del municipio y la personalidad jurídica propia de la provincia (como entidad local determinada por la agrupación de municipios y división territorial para el cumplimiento de las actividades del Estado). El art. 142 exige que las Haciendas locales dispongan de medios suficientes mediante tributos propios y participación en los del Estado y de las CCAA. El TC ha definido el régimen local como bifronte: legislación básica estatal (LBRL y TRLRHL) más legislación de desarrollo autonómica.',
        keyPoints: [
          'Cualquier alteración de los límites provinciales debe ser aprobada por las Cortes Generales mediante Ley Orgánica (art. 141.1 CE).',
          'En los archipiélagos, las islas tendrán además su administración propia en forma de Cabildos (Canarias) o Consejos (Baleares) (art. 141.4 CE).',
          'La autonomía local es una garantía institucional que asegura un núcleo indisponible de competencias propias y capacidad de autoorganización, pero carece de potestad legislativa.'
        ]
      },
      {
        title: '2. Tipología de Entidades Locales en la LBRL (art. 3)',
        content:
          'El art. 3 LBRL diferencia las entidades locales territoriales obligatorias de aquellas otras que gozan de la condición de entidades locales según su creación por la legislación autonómica o la asociación voluntaria municipal. Tras la Ley 27/2013 (LRSAL), las entidades de ámbito territorial inferior al municipio (EATIM) perdieron la condición básica de entidad local en el art. 3 LBRL, manteniéndose las existentes y regulándose en Andalucía las Entidades Locales Autónomas (ELA) conforme a la LAULA.',
        table: {
          headers: ['Categoría', 'Entidades (art. 3 LBRL)', 'Notas clave'],
          rows: [
            ['Entidades Locales Territoriales (art. 3.1)', 'Municipio, Provincia, Isla (en archipiélagos)', 'Existencia constitucional obligatoria (arts. 140-141 CE)'],
            ['Otras Entidades Locales (art. 3.2)', 'Comarcas, Áreas Metropolitanas, Mancomunidades de municipios', 'Creación potestativa por ley autonómica (comarcas/áreas) o asociación voluntaria (mancomunidades)'],
            ['Nivel inframunicipal en Andalucía', 'Entidades Locales Autónomas (ELA) y Entidades Vecinales', 'Reguladas en el art. 97 EAA y la LAULA (Ley 5/2010)']
          ]
        }
      },
      {
        title: '3. Sistema de competencias locales en la LBRL tras la Ley 27/2013',
        content:
          'El art. 7 LBRL clasifica las competencias de las Entidades Locales en propias, atribuidas por delegación y distintas de las propias y de las atribuidas por delegación (art. 7.4). Las competencias propias solo pueden determinarse por Ley y se ejercen en régimen de autonomía y bajo la propia responsabilidad. Las competencias distintas exigen informes previos de inexistencia de duplicidades (Administración competente por razón de la materia) y de sostenibilidad financiera (Administración que tenga atribuida la tutela financiera).',
        keyPoints: [
          'Art. 25 LBRL: lista de materias en las que el municipio ejercerá en todo caso competencias propias en los términos de la legislación estatal y autonómica.',
          'Art. 26 LBRL (servicios mínimos obligatorios): todos los municipios (alumbrado, cementerio, recogida de residuos, limpieza viaria, abastecimiento agua, alcantarillado, acceso núcleos, pavimentación); >5.000 hab. (parque público, biblioteca pública, tratamiento de residuos); >20.000 hab. (protección civil, servicios sociales, prevención/extinción incendios, instalaciones deportivas); >50.000 hab. (transporte colectivo urbano de viajeros y medio ambiente urbano).',
          'Art. 27 LBRL: la delegación de competencias debe mejorar la eficiencia, evitar duplicidades y acompañarse de la correspondiente dotación presupuestaria (mínimo 5 años de duración salvo excepción).'
        ]
      },
      {
        title: '4. Organización territorial en Andalucía (Título III EAA y LAULA)',
        content:
          'El art. 89 EAA establece que Andalucía se organiza territorialmente en municipios, provincias y demás entidades territoriales que puedan crearse por ley. La LAULA (Ley 5/2010) regula las competencias locales, la cooperación territorial, las mancomunidades, comarcas, áreas metropolitanas, consorcios y las ELA, así como los procedimientos de creación, fusión, segregación y alteración de términos municipales.',
        keyPoints: [
          'Art. 60 EAA: atribuye a Andalucía la competencia exclusiva en régimen local respetando el art. 149.1.18ª CE.',
          'Art. 97 EAA: reconoce las comarcas y prevé las entidades locales de ámbito territorial inferior al municipio (ELA en la LAULA).',
          'En Andalucía corresponde al Consejo de Gobierno aprobar la alteración de términos municipales (creación/supresión de municipios) conforme a los arts. 90 y ss. LAULA (mínimo 5.000 habitantes para crear nuevos municipios por segregación según LBRL art. 13.2 tras LRSAL).'
        ]
      }
    ],
    andalusiaSpecifics:
      'El Título III EAA (arts. 89-98) blinda las competencias propias de los municipios andaluces (art. 92), define la provincia como entidad local y ámbito territorial de desconcentración de la Junta (art. 96) y crea el Consejo Andaluz de Concertación Local (art. 95).',
    examTrapsAndHighYield: [
      'TRAMPA: La alteración de límites PROVINCIALES exige Ley ORGÁNICA de las Cortes Generales (art. 141.1 CE); en cambio, la alteración de términos MUNICIPALES la aprueba la Comunidad Autónoma (Consejo de Gobierno en Andalucía).',
      'TRAMPA: En el art. 26 LBRL, el servicio de "tratamiento de residuos" es obligatorio en municipios de >5.000 habitantes (mientras que la "recogida de residuos" es para todos); "protección civil" y "servicios sociales" desde >20.000; "transporte colectivo urbano" y "medio ambiente urbano" desde >50.000.',
      'Las competencias distintas de las propias y delegadas (art. 7.4 LBRL) requieren dos informes previos vinculantes: no duplicidad y sostenibilidad financiera.',
      'Las mancomunidades de municipios tienen personalidad jurídica y capacidad jurídica propias para el cumplimiento de sus fines específicos, creadas por asociación voluntaria de municipios.',
      'Para crear un nuevo municipio por segregación, la LBRL (art. 13.2) exige un núcleo de población territorialmente diferenciado de al menos 4.000 habitantes tras la reforma (inicialmente 5.000 en LRSAL 2013, reducido a 4.000 por el RDL 6/2023).'
    ],
    flashcards: [
      {
        front: '¿Qué requisitos exige el art. 7.4 LBRL para que una Entidad Local ejerza competencias distintas de las propias y delegadas?',
        back: 'Que no se ponga en riesgo la sostenibilidad financiera del conjunto de la Hacienda municipal ni se incurra en ejecución simultánea del mismo servicio público (informes previos de sostenibilidad financiera y de inexistencia de duplicidades).'
      },
      {
        front: '¿Qué servicios mínimos impone el art. 26 LBRL solo a municipios de más de 50.000 habitantes?',
        back: 'Transporte colectivo urbano de viajeros y medio ambiente urbano.'
      },
      {
        front: '¿Cómo se aprueban las alteraciones de los límites provinciales?',
        back: 'Por las Cortes Generales mediante Ley Orgánica (art. 141.1 CE).'
      },
      {
        front: '¿Qué entidades locales son territoriales obligatorias según el art. 3.1 LBRL?',
        back: 'El Municipio, la Provincia y la Isla en los archipiélagos balear y canario.'
      }
    ]
  },
  {
    id: 'C05',
    code: 5,
    part: 'comun',
    block: 'Bloque I · Derecho Constitucional y Organización Territorial',
    officialTitle:
      'El Municipio y la Provincia: organización, competencias y elección de sus miembros. Regímenes municipales especiales. La Ley 5/2010 de Autonomía Local de Andalucía (LAULA) y el Consejo Andaluz de Concertación Local.',
    examWeight: 'ALTA',
    estimatedStudyMinutes: 85,
    executiveSummary:
      'El Municipio es la entidad local básica de la organización territorial del Estado, integrada por territorio, población y organización (Ayuntamiento). Su organización de régimen común incluye Alcalde, Tenientes de Alcalde, Pleno y, en determinados supuestos, Junta de Gobierno Local y Comisiones. La Provincia se gobierna por la Diputación Provincial, cuyos miembros se eligen indirectamente por partidos judiciales entre los concejales electos. La LBRL contempla regímenes especiales como el Concejo Abierto (art. 29) y el Régimen de Municipios de Gran Población (Título X). En Andalucía, la LAULA (Ley 5/2010) sistematiza 27 ámbitos de competencias propias municipales, las competencias de asistencia provincial y la colaboración mediante el Consejo Andaluz de Concertación Local.',
    normativeAndStandards: [
      'Ley 7/1985 (LBRL): arts. 11-48 y Título X (arts. 121-138).',
      'Ley Orgánica 5/1985 (LOREG): arts. 176-209 (elecciones municipales y provinciales).',
      'Ley 5/2010, de 11 de junio, de Autonomía Local de Andalucía (LAULA).',
      'Ley 20/2007, de 17 de diciembre, y Decreto regulador del Consejo Andaluz de Concertación Local.'
    ],
    sections: [
      {
        title: '1. Organización y competencias municipales (régimen común y elección)',
        content:
          'El gobierno y la administración municipal corresponden al Ayuntamiento (Alcalde y Concejales). Existen órganos necesarios y órganos complementarios. El número de concejales varía según tramos de población (LOREG art. 179), eligiéndose por sufragio universal mediante sistema proporcional D\'Hondt con barrera del 5% de votos válidos en la circunscripción municipal única.',
        keyPoints: [
          'Órganos necesarios en todos los Ayuntamientos (art. 20.1 LBRL): Alcalde, Tenientes de Alcalde, Pleno y Comisión Especial de Cuentas.',
          'Junta de Gobierno Local: obligatoria en municipios con población superior a 5.000 habitantes, y en los de menos cuando así lo disponga su reglamento orgánico o lo acuerde el Pleno. Integrada por el Alcalde y un número de concejales no superior al tercio del número legal.',
          'Elección del Alcalde (art. 196 LOREG): pueden ser candidatos todos los concejales que encabecen sus listas; resulta elegido quien obtenga mayoría absoluta de votos de los concejales; si ninguno la alcanza, es proclamado Alcalde el concejal que encabece la lista más votada en las elecciones (en caso de empate, por sorteo).'
        ]
      },
      {
        title: '2. Regímenes municipales especiales: Concejo Abierto y Gran Población',
        content:
          'El art. 29 LBRL regula el Concejo Abierto (gobierno por Alcalde y Asamblea vecinal de todos los electores) para municipios que tradicionalmente cuenten con este singular régimen o que por su localización geográfica u otras circunstancias resulte aconsejable, previo acuerdo por mayoría de dos tercios del Ayuntamiento, petición mayoritaria de vecinos y aprobación de la CCAA. El Título X LBRL (arts. 121-138) regula el Régimen de Organización de los Municipios de Gran Población.',
        table: {
          headers: ['Supuesto Título X LBRL', 'Requisito poblacional / institucional', 'Especialidad organizativa'],
          rows: [
            ['Aplicación directa (art. 121.1.a/b)', 'Municipios > 250.000 hab.; o capitales de provincia > 175.000 hab.', 'Órganos directivos, Asesoría Jurídica, Consejo Social de la Ciudad, Comisiones de Sugerencias y Reclamaciones'],
            ['Por decisión Parlamento autonómico (art. 121.1.c/d)', 'Capitales de provincia, capitales autonómicas o sedes de instituciones autonómicas; o > 75.000 hab. con circunstancias económicas/sociales/históricas', 'Junta de Gobierno Local puede incluir miembros no concejales hasta 1/3 del total; Distritos obligatorios y Órgano para la resolución de reclamaciones económico-administrativas']
          ]
        }
      },
      {
        title: '3. La Provincia: Diputación Provincial, competencias y elección',
        content:
          'La Diputación Provincial está integrada por el Presidente, los Vicepresidentes, la Junta de Gobierno y el Pleno (art. 32 LBRL). Sus competencias propias (art. 36 LBRL) se centran en coordinar los servicios municipales entre sí, prestar asistencia y cooperación jurídica, económica y técnica a los municipios (especialmente a los de menor capacidad económica y de gestión, y garantizar los servicios mínimos del art. 26 en municipios < 20.000 hab.), prestar servicios supramunicipales y aprobar anualmente un plan provincial de cooperación a las obras y servicios de competencia municipal.',
        keyPoints: [
          'Elección de Diputados Provinciales (arts. 204-206 LOREG): elección indirecta por partidos judiciales en función de los votos obtenidos por cada partido/coalición en las elecciones municipales dentro del partido judicial; los diputados se eligen entre los concejales de los ayuntamientos del partido judicial.',
          'Elección del Presidente de la Diputación (art. 207 LOREG): mayoría absoluta en primera votación o mayoría simple en segunda votación.'
        ]
      },
      {
        title: '4. La LAULA (Ley 5/2010) y el Consejo Andaluz de Concertación Local',
        content:
          'La Ley 5/2010, de Autonomía Local de Andalucía, desarrolla el Título III del EAA protegiendo la autonomía local y el principio de subsidiariedad. En su art. 9 enumera las competencias propias municipales en 27 materias concretas, garantizando que su transferencia o regulación posterior no merme la capacidad decisoria local. Regula la asistencia provincial (arts. 11-15), los instrumentos de cooperación (mancomunidades, consorcios, áreas metropolitanas), las Entidades Locales Autónomas (ELA) y la alteración de términos municipales.',
        keyPoints: [
          'Art. 9 LAULA: blinda competencias municipales en ordenación de tráfico, servicios sociales comunitarios, gestión de residuos urbanos, abastecimiento de agua, ordenación urbanística, policía local, turismo, cultura, etc.',
          'Las Entidades Locales Autónomas (ELA) se crean por Decreto del Consejo de Gobierno de la Junta de Andalucía para núcleos separados dentro de un término municipal, gobernadas por una Junta Vecinal y un Alcalde/Presidente de ELA.',
          'Consejo Andaluz de Concertación Local (art. 95 EAA): órgano mixto de carácter permanente de relación institucional entre la Junta de Andalucía y los gobiernos locales, con representación paritaria de la Administración autonómica y de los municipios y provincias (a través de la FAMP), siendo preceptivo su informe en proyectos de ley y reglamentos autonómicos que afecten al régimen o competencias locales.'
        ]
      }
    ],
    andalusiaSpecifics:
      'La LAULA (Ley 5/2010) es norma de cabecera en las oposiciones de la Junta de Andalucía: prohíbe a las leyes sectoriales vaciar las competencias propias municipales del art. 9, impone el informe preceptivo del Consejo Andaluz de Concertación Local y establece la dotación financiera (PATRICA - Participación de las Entidades Locales en los Tributos de la Comunidad Autónoma).',
    examTrapsAndHighYield: [
      'TRAMPA: En los Municipios de Gran Población (Título X LBRL), la Junta de Gobierno Local puede estar integrada por miembros que NO ostenten la condición de concejal (siempre que su número no supere un tercio del total de miembros, excluido el Alcalde); en régimen común TODOS deben ser concejales.',
      'TRAMPA: La Junta de Gobierno Local solo es obligatoria en régimen común a partir de > 5.000 habitantes (o cuando lo prevea el reglamento orgánico/Pleno); en cambio, la Comisión Especial de Cuentas es obligatoria en TODOS los municipios.',
      'El Presidente de la Diputación se elige por mayoría absoluta en 1ª votación o SIMPLE en 2ª (a diferencia del Alcalde, donde si no hay mayoría absoluta en 1ª votación resulta proclamado quien encabece la lista más votada, sin 2ª votación).',
      'En Andalucía, el Consejo Andaluz de Concertación Local tiene composición PARITARIA entre la Junta de Andalucía y las Entidades Locales.',
      'En el régimen de Gran Población, los grupos políticos pueden proponer a personas que no sean concejales solo si lo autoriza la ley: para la JGL del art. 126.2 LBRL el Alcalde puede nombrar libremente a miembros no concejales hasta el límite mencionado.'
    ],
    flashcards: [
      {
        front: '¿Cómo se elige al Alcalde si ningún candidato obtiene mayoría absoluta en la votación del Pleno?',
        back: 'Es proclamado Alcalde el concejal que encabece la lista que haya obtenido mayor número de votos populares en el municipio (art. 196 LOREG).'
      },
      {
        front: '¿A partir de qué población es obligatoria la Junta de Gobierno Local en el régimen común?',
        back: 'En municipios con población superior a 5.000 habitantes (y en los de menos si lo dispone el reglamento orgánico o acuerda el Pleno).'
      },
      {
        front: '¿Qué es el Consejo Andaluz de Concertación Local?',
        back: 'Órgano mixto y paritario entre la Junta de Andalucía y los gobiernos locales (art. 95 EAA) que informa preceptivamente anteproyectos de ley y disposiciones que afecten a las entidades locales.'
      },
      {
        front: '¿Qué umbral de votos exige la LOREG en las elecciones municipales para entrar en el reparto D\'Hondt?',
        back: 'El 5% de los votos válidos emitidos en la circunscripción municipal.'
      }
    ]
  },
  {
    id: 'C06',
    code: 6,
    part: 'comun',
    block: 'Bloque II · Comunidad Autónoma de Andalucía y Unión Europea',
    officialTitle:
      'La Comunidad Autónoma de Andalucía: antecedentes histórico-culturales y el Estatuto de Autonomía. Fundamento, estructura y contenido básico. Competencias de la Comunidad Autónoma y procedimiento de reforma estatutaria.',
    examWeight: 'MUY ALTA',
    estimatedStudyMinutes: 85,
    executiveSummary:
      'Andalucía accedió a la autonomía plena por la vía del art. 151 CE tras el histórico referéndum del 28 de febrero de 1980 (desbloqueado en Almería mediante la LO 13/1980), promulgándose su primer Estatuto de Autonomía (Estatuto de Carmona) por LO 6/1981, de 30 de diciembre. La reforma integral vigente se aprobó mediante la Ley Orgánica 2/2007, de 19 de marzo (ratificada en referéndum el 18 de febrero de 2007), que consta de Preámbulo, 250 artículos distribuidos en un Título Preliminar y 10 Títulos (11 Títulos en total), 5 Disposiciones Adicionales, 2 Transitorias, 1 Derogatoria y 3 Finales. Define la organización institucional (Junta de Andalucía), un extenso catálogo de derechos sociales, las competencias exclusivas, compartidas y ejecutivas (Título II) y dos procedimientos de reforma estatutaria (arts. 248 y 249).',
    normativeAndStandards: [
      'Ley Orgánica 2/2007, de 19 de marzo, de reforma del Estatuto de Autonomía para Andalucía (EAA).',
      'Constitución Española de 1978: arts. 147, 151, 152 y Disposición Transitoria 2ª.',
      'Ley Orgánica 6/1981, de 30 de diciembre, del Estatuto de Autonomía para Andalucía (precedente histórico).'
    ],
    sections: [
      {
        title: '1. Antecedentes históricos y proceso autonómico (28-F y LO 6/1981)',
        content:
          'El Preámbulo y el art. 1 del Estatuto recogen los hitos del andalucismo histórico: la Constitución de Antequera (1883), la Asamblea de Ronda (1918) impulsada por Blas Infante (Padre de la Patria Andaluza, fijando la bandera blanca y verde, el escudo y el himno) y el Anteproyecto de Estatuto de Córdoba (1933). Tras las manifestaciones del 4 de diciembre de 1977 y el Pacto de Antequera (1978), Andalucía inició la vía del art. 151 CE, celebrándose el referéndum del 28 de febrero de 1980; al no alcanzar Almería el voto favorable de la mayoría absoluta del censo, las Cortes aprobaron la LO 13/1980 que permitió completar el proceso y aprobar el Estatuto de Carmona (LO 6/1981).',
        keyPoints: [
          'Art. 3 EAA: los símbolos de Andalucía son la bandera (tres franjas horizontales verde, blanca y verde), el escudo (Hércules entre columnas con dos leones y la leyenda "Andalucía por sí, para España y la Humanidad") y el himno.',
          'Art. 4 EAA: La capital de Andalucía es la ciudad de Sevilla, sede del Parlamento, de la Presidencia de la Junta y del Consejo de Gobierno; la sede del TSJA está en la ciudad de Granada.',
          'Art. 5 EAA: Gozan de la condición política de andaluces los ciudadanos españoles que tengan vecindad administrativa en cualquiera de los municipios de Andalucía, así como los residentes en el extranjero que tuvieron su última vecindad administrativa en Andalucía y sus descendientes si lo solicitan.'
        ]
      },
      {
        title: '2. Estructura y contenido básico de la LO 2/2007',
        content:
          'La LO 2/2007 cuenta con 250 artículos repartidos en 11 Títulos (Título Preliminar + Títulos I a X), además de 5 Disposiciones Adicionales, 2 Transitorias, 1 Derogatoria y 3 Finales. Es imprescindible dominar la correspondencia exacta de cada Título para el examen tipo test.',
        table: {
          headers: ['Título', 'Artículos', 'Contenido principal'],
          rows: [
            ['Título Preliminar', 'Arts. 1-11', 'Realidad nacional, territorio, símbolos, capital (Sevilla), condición de andaluz, objetivos básicos'],
            ['Título I', 'Arts. 12-41', 'Derechos sociales, deberes y políticas públicas'],
            ['Título II', 'Arts. 42-88', 'Competencias de la Comunidad Autónoma (clasificación y materias)'],
            ['Título III', 'Arts. 89-98', 'Organización territorial de la Comunidad Autónoma'],
            ['Título IV', 'Arts. 99-139', 'Organización institucional de la Junta de Andalucía'],
            ['Título V', 'Arts. 140-155', 'El Poder Judicial en Andalucía (TSJA y Consejo de Justicia de Andalucía)'],
            ['Título VI', 'Arts. 156-194', 'Economía, Empleo y Hacienda'],
            ['Título VII', 'Arts. 195-206', 'Medio Ambiente'],
            ['Título VIII', 'Arts. 207-217', 'Medios de comunicación social'],
            ['Título IX', 'Arts. 218-247', 'Relaciones institucionales de la Comunidad Autónoma (Estado, otras CCAA, UE, acción exterior)'],
            ['Título X', 'Arts. 248-250', 'Reforma del Estatuto']
          ]
        }
      },
      {
        title: '3. Clasificación de competencias (art. 42 EAA)',
        content:
          'El art. 42.2 EAA sistematiza las competencias de la Comunidad Autónoma en tres categorías: exclusivas, compartidas y ejecutivas, más las competencias en relación con la aplicación del Derecho de la Unión Europea (art. 42.2.4º).',
        keyPoints: [
          'Exclusivas: comprenden la potestad legislativa, la potestad reglamentaria y la función ejecutiva, íntegramente y sin perjuicio de las competencias atribuidas al Estado por la CE.',
          'Compartidas: comprenden la potestad legislativa, la potestad reglamentaria y la función ejecutiva, en el marco de las bases que fije el Estado en normas con rango de ley (excepto en los supuestos determinados en la CE o en el Estatuto).',
          'Ejecutivas: comprenden la función ejecutiva, que incluye la potestad de organización de su propia administración y, en general, todas las funciones y actividades que el ordenamiento atribuye a la Administración Pública y, cuando proceda, la aprobación de disposiciones reglamentarias para la ejecución de la normativa del Estado.',
          'Alcance territorial (art. 43): las competencias se ejercen en el ámbito territorial de Andalucía, sin perjuicio de la eficacia extraterritorial en los supuestos previstos estatutaria o legalmente.'
        ]
      },
      {
        title: '4. Reforma del Estatuto (Título X, arts. 248-250)',
        content:
          'El Título X regula dos procedimientos de reforma: el procedimiento ordinario (art. 248) y el procedimiento simplificado (art. 249), además de la retirada de la propuesta (art. 250).',
        keyPoints: [
          'Procedimiento ordinario (art. 248): iniciativa del Gobierno, del Parlamento a propuesta de una quinta parte (1/5) de sus miembros, o de las Cortes Generales. Requiere aprobación del Parlamento de Andalucía por mayoría de tres quintos (3/5), aprobación de las Cortes Generales mediante Ley Orgánica y, finalmente, referéndum positivo de los electores andaluces en el plazo máximo de 6 meses.',
          'Procedimiento simplificado (art. 249): cuando la reforma no afecte a las relaciones de la Comunidad Autónoma con el Estado, el Parlamento elabora el proyecto de reforma y consulta a las Cortes Generales; si en 30 días desde su recepción las Cortes no se declaran afectadas, se convoca directamente el referéndum (previa autorización estatal) y posteriormente las Cortes aprueban la Ley Orgánica.',
          'Art. 250: El Parlamento de Andalucía puede retirar la propuesta de reforma en cualquier momento de su tramitación en las Cortes Generales antes de la votación final.'
        ]
      }
    ],
    andalusiaSpecifics:
      'La Junta de Andalucía (art. 99 EAA) es la institución en que se organiza políticamente el autogobierno de la Comunidad Autónoma, integrada por el Parlamento, la Presidencia de la Junta y el Consejo de Gobierno (y como instituciones estatutarias vinculadas: Defensor del Pueblo Andaluz, Consejo Consultivo, Cámara de Cuentas, Consejo Audiovisual de Andalucía y Consejo Económico y Social).',
    examTrapsAndHighYield: [
      'TRAMPA: El Estatuto de Andalucía tiene 250 artículos y 11 Títulos (Título Preliminar + Títulos I al X). En preguntas tipo test suelen poner "10 títulos" para confundir con el número del último título.',
      'TRAMPA: En el procedimiento ordinario de reforma (art. 248), la mayoría en el Parlamento de Andalucía es de 3/5 (no 2/3), la iniciativa parlamentaria requiere 1/5 de los diputados y el referéndum es OBLIGATORIO siempre.',
      'El Título IV es "Organización institucional de la Junta de Andalucía" (arts. 99-139) y el Título V es "El Poder Judicial en Andalucía" (arts. 140-155).',
      'La sede del TSJA está en Granada (art. 4.2 EAA), mientras que la capital (Sevilla) acoge Parlamento, Presidencia y Consejo de Gobierno (art. 4.1 EAA).',
      'La competencia de ejecución (art. 42.2.3º EAA) NO solo ejecuta actos, sino que incluye la potestad de autoorganización y la aprobación de reglamentos ejecutivos de la normativa estatal cuando proceda.'
    ],
    flashcards: [
      {
        front: '¿Cuántos artículos y Títulos tiene el Estatuto de Autonomía para Andalucía (LO 2/2007)?',
        back: '250 artículos divididos en 11 Títulos (Título Preliminar + Títulos I a X), además de 5 D. Adicionales, 2 Transitorias, 1 Derogatoria y 3 Finales.'
      },
      {
        front: '¿Qué mayoría exige el art. 248 EAA en el Parlamento de Andalucía para aprobar la reforma estatutaria?',
        back: 'Mayoría de tres quintos (3/5) de los miembros del Parlamento, seguida de Ley Orgánica de las Cortes Generales y referéndum en Andalucía en 6 meses.'
      },
      {
        front: '¿Qué institución tiene su sede en Granada según el art. 4.2 del Estatuto?',
        back: 'El Tribunal Superior de Justicia de Andalucía (TSJA) (y también el Consejo Consultivo por su ley reguladora).'
      },
      {
        front: '¿Cuál es el orden de los Títulos I a V del Estatuto de Autonomía?',
        back: 'I: Derechos sociales, deberes y políticas públicas; II: Competencias; III: Organización territorial; IV: Organización institucional; V: Poder Judicial en Andalucía.'
      }
    ]
  },
  {
    id: 'C07',
    code: 7,
    part: 'comun',
    block: 'Bloque II · Comunidad Autónoma de Andalucía y Unión Europea',
    officialTitle:
      'Organización institucional de la Comunidad Autónoma de Andalucía (I): El Parlamento de Andalucía. El Tribunal Superior de Justicia de Andalucía. El Defensor del Pueblo Andaluz. La Cámara de Cuentas de Andalucía. La Oficina Andaluza contra el Fraude y la Corrupción.',
    examWeight: 'ALTA',
    estimatedStudyMinutes: 80,
    executiveSummary:
      'El Parlamento de Andalucía (arts. 100-116 EAA) representa al pueblo andaluz, ejerce la potestad legislativa, aprueba los Presupuestos e impulsa y controla la acción del Consejo de Gobierno. El Tribunal Superior de Justicia de Andalucía (arts. 140-144 EAA) culmina la organización judicial en Andalucía con sede en Granada. Como órganos de garantía y control dependientes o vinculados al Parlamento destacan el Defensor del Pueblo Andaluz (art. 128 EAA, Ley 9/1983), la Cámara de Cuentas de Andalucía (art. 130 EAA, Ley 1/1988) y la Oficina Andaluza contra el Fraude y la Corrupción (OAAF, Ley 2/2021), entidad de derecho público adscrita al Parlamento encargada de prevenir e investigar fraudes y proteger a las personas denunciantes.',
    normativeAndStandards: [
      'Estatuto de Autonomía para Andalucía (LO 2/2007): arts. 100-116, 128, 130 y 140-144.',
      'Reglamento del Parlamento de Andalucía.',
      'Ley 9/1983, de 1 de diciembre, del Defensor del Pueblo Andaluz.',
      'Ley 1/1988, de 17 de marzo, de la Cámara de Cuentas de Andalucía.',
      'Ley 2/2021, de 18 de junio, de lucha contra el fraude y la corrupción en Andalucía y protección de la persona denunciante.'
    ],
    sections: [
      {
        title: '1. El Parlamento de Andalucía (arts. 100-116 EAA)',
        content:
          'El Parlamento es inviolable y está compuesto por un mínimo de 109 Diputados y Diputadas (fijado actualmente en 109 por la Ley Electoral de Andalucía 1/1986), elegidos por sufragio universal, igual, libre, directo y secreto en circunscripción provincial por un mandato de 4 años. Gozan de inviolabilidad por opiniones y votos en el ejercicio de su cargo, y durante su mandato no pueden ser detenidos ni retenidos salvo en caso de flagrante delito, correspondiendo la decisión sobre inculpación, prisión, procesamiento y juicio al TSJA (fuera de Andalucía, Sala de lo Penal del TS).',
        keyPoints: [
          'Organización interna: Presidente, Mesa, Junta de Portavoces, Pleno, Comisiones (permanentes y no permanentes) y Diputación Permanente.',
          'Periodos ordinarios de sesiones: dos al año, el primero de septiembre a diciembre y el segundo de febrero a junio (total 8 meses, igual que las Cortes Generales pero iniciándose en febrero/septiembre).',
          'Potestad legislativa: leyes ordinarias, leyes de mayoría cualificada previstas en el Estatuto (ej. electoral 3/5 o mayoría absoluta según materia) y convalidación de Decretos-leyes en el plazo improrrogable de 30 días.'
        ]
      },
      {
        title: '2. El Tribunal Superior de Justicia de Andalucía (arts. 140-144 EAA)',
        content:
          'El TSJA es el órgano jurisdiccional en que culmina la organización judicial en Andalucía y es competente para conocer de los recursos y procedimientos en los distintos órdenes jurisdiccionales de acuerdo con las leyes estatales (LOPJ). Su sede radica en Granada, sin perjuicio de las Salas de lo Contencioso-Administrativo y de lo Social ubicadas en Sevilla y Málaga.',
        keyPoints: [
          'Presidente del TSJA: nombrado por el Rey a propuesta del CGPJ con participación del Consejo de Justicia de Andalucía (art. 143 EAA) y representa al Poder Judicial en Andalucía.',
          'El art. 140 EAA atribuye al TSJA competencias en última instancia en materia autonómica (sin perjuicio de la competencia del Tribunal Supremo para unificación de doctrina y casación).',
          'El EAA crea el Consejo de Justicia de Andalucía (art. 144) como órgano de gobierno de la administración de justicia en Andalucía (cuyas competencias ejecutivas están delimitadas por la STC 31/2010 y la LOPJ).'
        ]
      },
      {
        title: '3. Defensor del Pueblo Andaluz y Cámara de Cuentas',
        content:
          'El Defensor del Pueblo Andaluz (art. 128 EAA y Ley 9/1983) es el comisionado del Parlamento para la defensa de los derechos y libertades comprendidos en el Título I CE y Título I EAA, pudiendo supervisar la actividad de las Administraciones públicas andaluzas y entes locales. La Cámara de Cuentas de Andalucía (art. 130 EAA y Ley 1/1988) es el órgano de control externo de la actividad económica y presupuestaria de la Junta, entes locales y demás sector público andaluz.',
        table: {
          headers: ['Institución', 'Norma reguladora', 'Elección y mandato', 'Función principal'],
          rows: [
            ['Defensor del Pueblo Andaluz', 'Art. 128 EAA / Ley 9/1983', 'Parlamento por 3/5; mandato 5 años', 'Supervisión AAPP andaluzas y defensa derechos; informa al Parlamento'],
            ['Cámara de Cuentas de Andalucía', 'Art. 130 EAA / Ley 1/1988', '7 Consejeros elegidos por Parlamento (3/5); 6 años', 'Control externo económico-presupuestario del sector público andaluz'],
            ['OAAF (Oficina Andaluza Antifraude)', 'Ley 2/2021', 'Dirección elegida por Parlamento (3/5 o abs. en 2ª); 5 años no renovable', 'Prevención/investigación fraude y corrupción; protección denunciantes']
          ]
        }
      },
      {
        title: '4. La Oficina Andaluza contra el Fraude y la Corrupción (OAAF - Ley 2/2021)',
        content:
          'Creada por la Ley 2/2021, de 18 de junio, la OAAF es una entidad de derecho público con personalidad jurídica propia y plena autonomía orgánica y funcional, adscrita al Parlamento de Andalucía, con sede en Sevilla. Su ámbito subjetivo abarca a las instituciones de la Junta, la Administración de la Junta y sus entidades instrumentales, universidades públicas andaluzas, entidades locales andaluzas y personas físicas/jurídicas receptoras de fondos públicos.',
        keyPoints: [
          'Competencias: prevención, formación, investigación e inspección ante posibles casos de uso o destino irregular de fondos públicos, conflictos de intereses o conductas corruptas, dando traslado al Ministerio Fiscal o autoridad competente si hay indicios de delito.',
          'Protección de la persona denunciante (canal interno y canal externo, confidencialidad, anonimato y prohibición de represalias durante un período de garantía, coordinado con la Ley estatal 2/2023).'
        ]
      }
    ],
    andalusiaSpecifics:
      'La Ley 2/2021 de creación de la OAAF es un contenido de especial relevancia en las convocatorias de la Junta de Andalucía posteriores a 2021, junto con las mayorías parlamentarias de designación (3/5) de las instituciones comisionadas.',
    examTrapsAndHighYield: [
      'TRAMPA: El Parlamento de Andalucía tiene un MÍNIMO de 109 diputados según el art. 101.1 EAA (a diferencia del Congreso CE que fija entre 300 y 400). La Ley Electoral de Andalucía 1/1986 fija exactamente 109.',
      'TRAMPA: El mandato del Defensor del Pueblo Andaluz es de 5 años (renovable), el de los Consejeros de la Cámara de Cuentas de 6 años, y el de la Dirección de la OAAF es de 5 años NO renovable.',
      'La OAAF está adscrita al PARLAMENTO de Andalucía (no al Consejo de Gobierno ni a la Consejería de Presidencia) para garantizar su independencia.',
      'En el Parlamento de Andalucía las diputadas y diputados tienen fuero especial ante el TSJA (si los hechos ocurren en Andalucía) y ante el Tribunal Supremo (si ocurren fuera).',
      'La Cámara de Cuentas fiscaliza tanto a la Junta de Andalucía y sus agencias como a las Corporaciones Locales andaluzas y universidades públicas.'
    ],
    flashcards: [
      {
        front: '¿Cuántos Diputados forman el Parlamento de Andalucía según el art. 101 EAA?',
        back: 'Un mínimo de 109 Diputados y Diputadas (fijado actualmente en 109 por la Ley Electoral de Andalucía).'
      },
      {
        front: '¿A qué institución está adscrita la Oficina Andaluza contra el Fraude y la Corrupción (Ley 2/2021)?',
        back: 'Al Parlamento de Andalucía, como entidad de derecho público con personalidad jurídica propia y plena autonomía orgánica y funcional.'
      },
      {
        front: '¿Cómo se elige y cuál es el mandato de la persona titular de la Dirección de la OAAF?',
        back: 'Elegida por el Parlamento de Andalucía por mayoría de 3/5 (o mayoría absoluta en segunda votación) para un mandato de 5 años no renovable.'
      },
      {
        front: '¿Qué mayoría parlamentaria exige la elección del Defensor del Pueblo Andaluz y de los Consejeros de la Cámara de Cuentas?',
        back: 'Tres quintos (3/5) de los miembros del Parlamento de Andalucía.'
      }
    ]
  },
  {
    id: 'C08',
    code: 8,
    part: 'comun',
    block: 'Bloque II · Comunidad Autónoma de Andalucía y Unión Europea',
    officialTitle:
      'Organización institucional de la Comunidad Autónoma de Andalucía (II): La Presidencia de la Junta de Andalucía. El Consejo de Gobierno. Comisiones Delegadas. La Comisión General de Viceconsejeros y Viceconsejeras. El Consejo Consultivo de Andalucía.',
    examWeight: 'MUY ALTA',
    estimatedStudyMinutes: 80,
    executiveSummary:
      'La Presidencia de la Junta y el Consejo de Gobierno integran el poder ejecutivo autonómico, regulados en el Título IV del EAA (arts. 117-127) y en la Ley 6/2006, de 24 de octubre, del Gobierno de la Comunidad Autónoma de Andalucía. El Presidente dirige y coordina la acción del Consejo de Gobierno, ostenta la suprema representación de la Comunidad Autónoma y la ordinaria del Estado en Andalucía. El Consejo de Gobierno ejerce la función ejecutiva y administrativa y la potestad reglamentaria, apoyándose en las Comisiones Delegadas del Gobierno y en la Comisión General de Viceconsejeros y Viceconsejeras. El Consejo Consultivo de Andalucía (art. 129 EAA y Ley 4/2005) actúa como superior órgano consultivo con sede en Granada.',
    normativeAndStandards: [
      'Estatuto de Autonomía para Andalucía (LO 2/2007): arts. 109-110, 117-127 y 129.',
      'Ley 6/2006, de 24 de octubre, del Gobierno de la Comunidad Autónoma de Andalucía.',
      'Ley 4/2005, de 8 de abril, del Consejo Consultivo de Andalucía.'
    ],
    sections: [
      {
        title: '1. La Presidencia de la Junta de Andalucía (arts. 117-118 EAA y Ley 6/2006)',
        content:
          'La persona titular de la Presidencia de la Junta es elegida de entre los miembros del Parlamento de Andalucía y nombrada por el Rey (con refrendo del Presidente del Gobierno estatal). Tras las consultas oportunas, el Presidente del Parlamento propone un candidato en el plazo de 15 días desde la constitución de la Cámara. Para ser elegido requiere mayoría absoluta en primera votación; de no obtenerla, se celebra nueva votación a las 48 horas bastando mayoría simple. Si transcurrido el plazo de 2 meses a partir de la primera votación ningún candidato hubiera obtenido mayoría simple, el Parlamento queda automáticamente disuelto y el Presidente en funciones convoca nuevas elecciones.',
        keyPoints: [
          'Doble representación (art. 117.1 EAA): suprema representación de la Comunidad Autónoma y ordinaria del Estado en Andalucía.',
          'Atribuciones principales (art. 10 Ley 6/2006): representar, dirigir la acción del Consejo de Gobierno, nombrar y separar libremente a Vicepresidentes y Consejeros, dictar decretos de estructura de Consejerías, convocar elecciones, plantear cuestión de confianza (art. 125 EAA) y disolver anticipadamente el Parlamento previa deliberación del Consejo de Gobierno (art. 127 EAA).',
          'Disolución anticipada (art. 127 EAA): no puede acordarse durante el primer período de sesiones, ni cuando esté en trámite una moción de censura, ni antes de transcurrir un año desde la anterior disolución.'
        ]
      },
      {
        title: '2. El Consejo de Gobierno (arts. 119-123 EAA y Ley 6/2006)',
        content:
          'El Consejo de Gobierno es el órgano colegiado que ejerce las funciones ejecutivas y administrativas de la Junta de Andalucía, integrado por el Presidente, los Vicepresidentes en su caso y los Consejeros. Responde políticamente ante el Parlamento de forma solidaria, sin perjuicio de la responsabilidad directa de cada miembro por su gestión. Ejerce la iniciativa legislativa, la potestad reglamentaria general (art. 119.3 EAA y art. 44 Ley 6/2006) y dicta Decretos Legislativos (art. 109 EAA) y Decretos-leyes (art. 110 EAA).',
        keyPoints: [
          'Decretos-leyes andaluces (art. 110 EAA): en caso de extraordinaria y urgente necesidad; NO pueden afectar a derechos establecidos en el Estatuto, régimen electoral, instituciones de la Junta, ni aprobar los Presupuestos. Se someten a debate y votación de totalidad en el Parlamento en el plazo improrrogable de 30 días desde su promulgación.',
          'Cuestión de confianza (art. 125 EAA): planteada por el Presidente previa deliberación del Consejo de Gobierno; otorgada por mayoría simple.',
          'Moción de censura (art. 126 EAA): propuesta por al menos una cuarta parte (1/4) de los miembros del Parlamento (¡ojo: diferente del 1/10 estatal!), con candidato alternativo y votación tras 5 días por mayoría absoluta.'
        ]
      },
      {
        title: '3. Comisiones Delegadas y Comisión General de Viceconsejeros',
        content:
          'La Ley 6/2006 regula órganos colegiados de apoyo y coordinación interna del ejecutivo autonómico para agilizar la toma de decisiones y preparar las sesiones del Consejo de Gobierno.',
        table: {
          headers: ['Órgano', 'Regulación (Ley 6/2006)', 'Composición y función'],
          rows: [
            ['Comisiones Delegadas del Gobierno', 'Arts. 38-39', 'Creadas por Decreto del Consejo de Gobierno; integradas por los titulares de Consejerías que determine el decreto. Coordinan políticas comunes de varias Consejerías y elaboran directrices.'],
            ['Comisión General de Viceconsejeros y Viceconsejeras', 'Art. 40', 'Presidida por la Vicepresidencia o persona titular de la Consejería de Presidencia, integrada por todos los Viceconsejeros y la persona titular de la Secretaría General de la Presidencia (o secretaría). Prepara las sesiones del Consejo de Gobierno.']
          ]
        }
      },
      {
        title: '4. El Consejo Consultivo de Andalucía (art. 129 EAA y Ley 4/2005)',
        content:
          'Es el superior órgano consultivo del Consejo de Gobierno y de la Administración de la Junta de Andalucía, así como de las entidades locales andaluzas y universidades públicas en los supuestos legales. Goza de autonomía orgánica y funcional y tiene su sede en Granada. Sus dictámenes no son vinculantes salvo que una ley establezca expresamente lo contrario (ej. revisión de oficio de actos nulos art. 106 LPAC).',
        keyPoints: [
          'Composición (Ley 4/2005): Presidencia (nombrada por Decreto del Consejo de Gobierno entre juristas de reconocido prestigio con >15 años experiencia), Consejeros Permanentes (hasta 6, nombrados por 6 años), Consejeros Electivos (nombrados por 5 años entre juristas) y Consejeros Natos (como ex-Presidentes de la Junta o titulares de altos cargos determinados).',
          'Dictamen preceptivo (art. 17 Ley 4/2005): anteproyectos de reforma estatutaria, anteproyectos de ley que regulen derechos del Título I o materias institucionales determinadas, proyectos de decretos legislativos, proyectos de reglamentos que se dicten en ejecución de las leyes y sus modificaciones, revisión de oficio, recursos extraordinarios de revisión, interpretación/resolución de contratos administrativos cuando haya oposición del contratista, y reclamaciones de responsabilidad patrimonial a partir de la cuantía legalmente establecida.'
        ]
      }
    ],
    andalusiaSpecifics:
      'En Andalucía, las mociones de censura requieren 1/4 de los diputados autonómicos (frente al 1/10 del Congreso estatal), los decretos-leyes están regulados directamente en el art. 110 EAA y la Comisión General de Viceconsejeros es el órgano clave de filtro previo al Consejo de Gobierno.',
    examTrapsAndHighYield: [
      'TRAMPA: Para presentar una moción de censura en Andalucía (art. 126 EAA) se exige la firma de al menos la CUARTA PARTE (1/4) de los miembros del Parlamento (28 diputados de 109), NO la décima parte como en el Congreso CE.',
      'TRAMPA: El Presidente de la Junta debe ser necesariamente miembro del Parlamento de Andalucía (art. 118.1 EAA), mientras que en el Congreso el candidato a Presidente del Gobierno del art. 99 CE NO requiere ser diputado.',
      'La Comisión General de Viceconsejeros y Viceconsejeras prepara los asuntos que se someten al Consejo de Gobierno y está regulada en el art. 40 de la Ley 6/2006.',
      'Las Comisiones Delegadas del Gobierno se crean, modifican o suprimen por Decreto del Consejo de Gobierno.',
      'El Consejo Consultivo de Andalucía tiene su sede en Granada (Ley 4/2005) y es preceptivo su dictamen en los reglamentos que se dicten en EJECUCIÓN de las leyes (no en reglamentos meramente organizativos).'
    ],
    flashcards: [
      {
        front: '¿Qué fracción de diputados del Parlamento de Andalucía se exige para presentar una moción de censura?',
        back: 'Al menos una cuarta parte (1/4) de los miembros del Parlamento (art. 126 EAA).'
      },
      {
        front: '¿Qué materias excluye el art. 110 EAA de los Decretos-leyes de la Junta de Andalucía?',
        back: 'Los derechos establecidos en el Estatuto, el régimen electoral, las instituciones de la Junta de Andalucía y los Presupuestos de la Comunidad Autónoma.'
      },
      {
        front: '¿Qué función cumple la Comisión General de Viceconsejeros y Viceconsejeras (art. 40 Ley 6/2006)?',
        back: 'Preparar las sesiones del Consejo de Gobierno, examinando todos los asuntos que vayan a someterse a su aprobación.'
      },
      {
        front: '¿Dónde tiene su sede el Consejo Consultivo de Andalucía y cuál es su naturaleza?',
        back: 'En Granada; es el superior órgano consultivo del Consejo de Gobierno, Administración de la Junta y entidades locales, con autonomía orgánica y funcional (Ley 4/2005).'
      }
    ]
  },
  {
    id: 'C09',
    code: 9,
    part: 'comun',
    block: 'Bloque II · Comunidad Autónoma de Andalucía y Unión Europea',
    officialTitle:
      'La Administración de la Comunidad Autónoma de Andalucía: la Ley 9/2007 (LAJA). Principios, organización central y territorial. Entidades instrumentales. Régimen de incompatibilidades de altos cargos (Ley 3/2005).',
    examWeight: 'MUY ALTA',
    estimatedStudyMinutes: 90,
    executiveSummary:
      'La Administración de la Junta de Andalucía (AJA) sirve con objetividad a los intereses generales y actúa con personalidad jurídica única bajo la dirección del Consejo de Gobierno (art. 133 EAA y Ley 9/2007, de 22 de octubre, LAJA). Su estructura combina órganos centrales (Consejerías y sus órganos directivos) y órganos territoriales provinciales (Delegaciones del Gobierno de la Junta y Delegaciones Territoriales/Provinciales), junto a una amplia Administración instrumental clasificada en agencias (administrativas, públicas empresariales y de régimen especial) y entidades instrumentales privadas (sociedades mercantiles y fundaciones del sector público andaluz). La Ley 3/2005 regula las incompatibilidades y declaraciones patrimoniales de los altos cargos.',
    normativeAndStandards: [
      'Ley 9/2007, de 22 de octubre, de la Administración de la Junta de Andalucía (LAJA).',
      'Estatuto de Autonomía para Andalucía: arts. 133-139.',
      'Ley 3/2005, de 8 de abril, de Incompatibilidades de Altos Cargos de la Administración de la Junta de Andalucía y de Declaración de Actividades, Bienes, Intereses y Retribuciones.'
    ],
    sections: [
      {
        title: '1. Principios de organización y órganos centrales (LAJA)',
        content:
          'La AJA ajusta su actividad a los principios de jerarquía, descentralización funcional, desconcentración funcional y territorial, coordinación, cooperación, buena administración, proximidad, transparencia, eficacia, eficiencia y programación. En la organización central, cada Consejería se estructura en órganos superiores (Consejero) y órganos directivos centrales.',
        keyPoints: [
          'Consejeros: jefatura superior de la Consejería, ejercen la potestad reglamentaria en su ámbito organizativo interno (órdenes) y cuando les habilite la ley.',
          'Viceconsejeros: segunda autoridad de la Consejería, sustituyen al Consejero en vacante/ausencia/enfermedad, ejercen la jefatura superior de todo el personal y asisten a la Comisión General de Viceconsejeros.',
          'Secretarios Generales (coordinación de un conjunto de sectores homogéneos de actividad, rango de Viceconsejero si así se prevé o asimilado), Secretarios Generales Técnicos (servicios comunes de la Consejería: asesoría jurídica interna, presupuesto, contratación, personal, rango de Director General) y Directores Generales (gestión directa de áreas funcionales).'
        ]
      },
      {
        title: '2. Organización territorial de la Junta de Andalucía',
        content:
          'En cada provincia existe una Delegación del Gobierno de la Junta de Andalucía, bajo la dependencia orgánica de la Consejería competente en Presidencia y funcional de las respectivas Consejerías, cuyo titular representa al Gobierno de la Junta en la provincia. Además, existen Delegaciones Provinciales o Delegaciones Territoriales de las distintas Consejerías (con competencia en una o varias áreas sectoriales según decreto de estructura), coordinadas por la Comisión Provincial de Coordinación.',
        keyPoints: [
          'Delegados del Gobierno de la Junta: nombrados por Decreto del Consejo de Gobierno a propuesta de la persona titular de la Consejería de Presidencia.',
          'Delegados Territoriales/Provinciales: nombrados por Decreto del Consejo de Gobierno a propuesta de la Consejería o Consejerías competentes.',
          'También existen servicios periféricos integrados en las Delegaciones Territoriales y oficinas comarcales o locales.'
        ]
      },
      {
        title: '3. Entidades instrumentales del sector público andaluz (arts. 50-81 LAJA)',
        content:
          'Para la gestión descentralizada de servicios públicos y actividades prestacionales o económicas, la LAJA establece una tipología cerrada de entidades instrumentales dotadas de personalidad jurídica propia diferenciada, agrupadas en Agencias (entidades de derecho público) y Entidades instrumentales privadas.',
        table: {
          headers: ['Tipo de Entidad Instrumental', 'Naturaleza y Régimen Jurídico', 'Ejemplos representativos'],
          rows: [
            ['Agencia Administrativa (arts. 65-67)', 'Derecho público. Se rige por derecho administrativo. Puede ejercer potestades administrativas (salvo expropiatoria si no se le atribuye).', 'IAAP, IECA (Estadística), ACCUA'],
            ['Agencia Pública Empresarial (arts. 68-70)', 'Derecho público en formación voluntad y potestades; derecho privado en tráfico jurídico, contratación y personal laboral (puede tener funcionarios adscritos).', 'APA (Puertos), AGAPA, SANDETEL'],
            ['Agencia de Régimen Especial (arts. 71-74)', 'Derecho público con régimen singular autorizado por ley para fines especiales (potestades y régimen mixto de personal/gestión).', 'ATRIAN (Agencia Tributaria), SAE (Servicio Andaluz de Empleo), SAS'],
            ['Sociedad Mercantil del Sector Público Andaluz', 'Derecho privado (participación directa/indirecta > 50% o control efectivo). Nunca ejerce potestades públicas.', 'VEIASA, CETURSA, Extenda/TRADE (según transformación)'],
            ['Fundación del Sector Público Andaluz', 'Derecho privado (> 50% aportación o mayoría en Patronato). Sin potestades administrativas.', 'Fundación Barenboim-Said, Fundaciones de investigación']
          ]
        }
      },
      {
        title: '4. Altos cargos e incompatibilidades (Ley 3/2005)',
        content:
          'La Ley 3/2005 establece un régimen estricto de dedicación absoluta para los altos cargos de la Junta (Presidente, Vicepresidentes, Consejeros, Viceconsejeros, Secretarios Generales, SGT, Directores Generales, Delegados del Gobierno/Territoriales y máximos responsables de entidades instrumentales). Prohíbe compatibilizar el cargo con cualquier otra función o actividad pública o privada retribuida o no, salvo las excepciones tasadas (mera administración del patrimonio personal/familiar, docencia universitaria no retribuida o puntual, producción literaria/artística sin relación con el puesto).',
        keyPoints: [
          'Limitación post-cargo (período de enfriamiento): durante los 2 años siguientes a la fecha de su cese, no podrán prestar servicios en empresas privadas con las que hubiesen tenido relación directa por razón de su cargo o sobre cuyas materias hubiesen adoptado resoluciones.',
          'Obligación de presentar declaraciones de actividades, bienes, intereses y retribuciones al tomar posesión, al cesar y anualmente, publicándose en el BOJA y en el Portal de Transparencia.'
        ]
      }
    ],
    andalusiaSpecifics:
      'La tipología de las tres clases de Agencias de la LAJA (administrativa, pública empresarial y de régimen especial) junto con la posición del Secretario General Técnico (rango Director General) y del Viceconsejero (sustitución del Consejero) constituyen preguntas recurrentes en todos los cuerpos A1 de la Junta.',
    examTrapsAndHighYield: [
      'TRAMPA: En la LAJA, los Secretarios Generales Técnicos tienen rango de DIRECTOR GENERAL (no de Viceconsejero), mientras que los Secretarios Generales pueden tener rango de Viceconsejero o superior a Director General según decreto.',
      'TRAMPA: Las entidades instrumentales privadas (sociedades mercantiles y fundaciones públicas) NO pueden en ningún caso ejercer potestades administrativas que impliquen ejercicio de autoridad.',
      'La creación de agencias administrativas, públicas empresariales y de régimen especial requiere siempre autorización por LEY del Parlamento de Andalucía (art. 56 LAJA), aprobándose sus estatutos por Decreto del Consejo de Gobierno.',
      'La prohibición post-cese de altos cargos de la Ley 3/2005 dura 2 AÑOS desde el cese.',
      'El art. 101.2 LAJA regula la creación y organización administrativa, y el art. 112 LAJA determina qué actos ponen fin a la vía administrativa en Andalucía.'
    ],
    flashcards: [
      {
        front: '¿Qué rango administrativo tiene un Secretario General Técnico en la LAJA?',
        back: 'Rango de Director General (art. 29 LAJA), gestionando los servicios comunes de la Consejería.'
      },
      {
        front: '¿Qué tres tipos de agencias existen según la Ley 9/2007 (LAJA)?',
        back: 'Agencias administrativas, agencias públicas empresariales y agencias de régimen especial.'
      },
      {
        front: '¿Cuánto tiempo dura la incompatibilidad post-cese de un alto cargo según la Ley 3/2005?',
        back: 'Durante los 2 años siguientes a la fecha de su cese en empresas relacionadas directamente con las competencias ejercidas.'
      },
      {
        front: '¿Cómo se crean las Agencias de la Administración de la Junta de Andalucía?',
        back: 'Su creación debe ser autorizada por Ley del Parlamento de Andalucía, y su efectiva constitución se produce con la aprobación de sus estatutos mediante Decreto del Consejo de Gobierno.'
      }
    ]
  },
  {
    id: 'C10',
    code: 10,
    part: 'comun',
    block: 'Bloque II · Comunidad Autónoma de Andalucía y Unión Europea',
    officialTitle:
      'La Unión Europea: Tratados originarios y modificativos. Las Instituciones de la Unión Europea. Representación y participación de Andalucía ante la UE. El Derecho de la Unión Europea y sus fuentes.',
    examWeight: 'ALTA',
    estimatedStudyMinutes: 85,
    executiveSummary:
      'La Unión Europea se fundamenta en el Tratado de la Unión Europea (TUE) y el Tratado de Funcionamiento de la Unión Europea (TFUE), tras la reforma de Lisboa (2007, en vigor el 1 de diciembre de 2009), otorgando además el mismo valor jurídico que los Tratados a la Carta de los Derechos Fundamentales (art. 6 TUE). Su marco institucional (art. 13 TUE) está integrado por siete instituciones con un reparto equilibrado entre representación ciudadana (Parlamento), estatal (Consejo Europeo y Consejo) e interés supranacional (Comisión), además de órganos de control y monetarios (TJUE, BCE y Tribunal de Cuentas). El ordenamiento jurídico de la UE goza de primacía y efecto directo frente al derecho interno. El Título IX del Estatuto de Autonomía (arts. 230-239) regula la participación de Andalucía en los asuntos europeos.',
    normativeAndStandards: [
      'Tratado de la Unión Europea (TUE) y Tratado de Funcionamiento de la Unión Europea (TFUE), versión consolidada tras Lisboa.',
      'Carta de los Derechos Fundamentales de la Unión Europea (art. 6.1 TUE).',
      'Estatuto de Autonomía para Andalucía (LO 2/2007): arts. 230-239.'
    ],
    sections: [
      {
        title: '1. Evolución de los Tratados: originarios y modificativos',
        content:
          'El proceso de integración europea nació con tres Tratados originarios: París (1951, CECA, en vigor 1952 y extinguido en 2002) y Roma (1957, CEE y EURATOM, en vigor 1 de enero de 1958). Los Tratados modificativos ampliaron competencias e instituciones hasta el vigente Tratado de Lisboa.',
        keyPoints: [
          'Acta Única Europea (1986, vigor 1987): impulso del mercado interior para 1992 y cohesión económica y social.',
          'Tratado de Maastricht o TUE (1992, vigor 1 noviembre 1993): crea la Unión Europea basada en tres pilares, la ciudadanía de la Unión y la Unión Económica y Monetaria (euro).',
          'Tratado de Ámsterdam (1997, vigor 1999) y Tratado de Niza (2001, vigor 2003): reformas institucionales ante la gran ampliación al Este.',
          'Tratado de Lisboa (firmado 13 diciembre 2007, vigor 1 diciembre 2009): dota a la UE de personalidad jurídica única, elimina la estructura de pilares, convierte la Carta de Derechos Fundamentales en vinculante y generaliza el procedimiento legislativo ordinario (codecisión).'
        ]
      },
      {
        title: '2. Las siete Instituciones de la Unión Europea (art. 13 TUE)',
        content:
          'El art. 13 TUE enumera siete instituciones principales de la UE, auxiliadas por órganos consultivos como el Comité Económico y Social Europeo (CESE) y el Comité de las Regiones (CdR).',
        table: {
          headers: ['Institución', 'Sede principal', 'Composición y función esencial'],
          rows: [
            ['Parlamento Europeo', 'Estrasburgo (plenos) / Bruselas / Luxemburgo', 'Hasta 750 diputados + Presidente (720 en legislatura 2024-2029), elegidos por 5 años. Colegislador y autoridad presupuestaria con el Consejo.'],
            ['Consejo Europeo', 'Bruselas', 'Jefes de Estado o de Gobierno + Presidente del Consejo Europeo (mandato 2,5 años renovable 1 vez) + Presidente de la Comisión. Impulso y orientaciones políticas generales (sin función legislativa).'],
            ['Consejo (de la UE)', 'Bruselas / Luxemburgo', 'Un representante ministerial por Estado miembro; presidencia rotatoria semestral (salvo Asuntos Exteriores). Colegislador y decisión por doble mayoría cualificada (55% Estados y 65% población).'],
            ['Comisión Europea', 'Bruselas', 'Un Comisario por Estado miembro (mandato 5 años). Monopolio casi exclusivo de iniciativa legislativa, guardiana de los Tratados y ejecución presupuestaria.'],
            ['Tribunal de Justicia de la UE (TJUE)', 'Luxemburgo', 'Tribunal de Justicia y Tribunal General. Garantiza el respeto del Derecho en la interpretación y aplicación de los Tratados.'],
            ['Banco Central Europeo (BCE)', 'Fráncfort', 'Política monetaria de la eurozona y estabilidad de precios.'],
            ['Tribunal de Cuentas Europeo', 'Luxemburgo', 'Fiscalización externa de ingresos y gastos de la Unión.']
          ]
        }
      },
      {
        title: '3. El Derecho de la Unión Europea y sus fuentes (art. 288 TFUE)',
        content:
          'El ordenamiento jurídico de la UE es autónomo y se divide en Derecho originario (Tratados constitutivos y modificativos, protocolos y Carta de Derechos Fundamentales) y Derecho derivado (actos jurídicos del art. 288 TFUE dictados por las instituciones), junto a principios generales y jurisprudencia del TJUE.',
        keyPoints: [
          'Reglamento: alcance general, obligatorio en todos sus elementos y directamente aplicable en cada Estado miembro (efecto directo pleno, no requiere transposición).',
          'Directiva: obliga al Estado miembro destinatario en cuanto al resultado que deba conseguirse, dejando a las autoridades nacionales la elección de la forma y los medios (requiere transposición en plazo; si vence sin transponer y es clara, precisa e incondicional tiene efecto directo vertical).',
          'Decisión: obligatoria en todos sus elementos; si designa destinatarios, solo es obligatoria para estos.',
          'Recomendaciones y Dictámenes: NO son vinculantes.',
          'Principios estructurales: Primacía del Derecho de la UE sobre el derecho interno (sentencia Costa/ENEL), Efecto Directo (Van Gend en Loos) y Responsabilidad patrimonial del Estado incumplidor (Francovich).'
        ]
      },
      {
        title: '4. Participación de la Junta de Andalucía ante la UE (arts. 230-239 EAA)',
        content:
          'El Título IX del Estatuto reconoce el derecho de la Junta de Andalucía a participar en la formación de la posición española ante las instituciones de la UE en las materias que afecten a sus competencias o intereses (especialmente a través de la CARUE —Conferencia para Asuntos Relacionados con la Unión Europea—). Andalucía cuenta con una Delegación permanente en Bruselas y participa activamente en el Comité de las Regiones.',
        keyPoints: [
          'Art. 232 EAA: Andalucía aplica y ejecuta el Derecho de la UE en el ámbito de sus competencias.',
          'Art. 234 EAA: Participación en el Comité de las Regiones y presencia en delegaciones españolas ante el Consejo de la UE cuando se traten materias de su competencia exclusiva.',
          'Control de subsidiariedad: el Parlamento de Andalucía emite dictámenes motivados en el mecanismo de alerta temprana sobre propuestas legislativas europeas.'
        ]
      }
    ],
    andalusiaSpecifics:
      'La Junta de Andalucía desarrolla y ejecuta el Derecho de la Unión en las materias estatutarias (art. 42.2.4º y 232 EAA) y canaliza su presencia institucional mediante la Delegación de la Junta en Bruselas y su representación en el Comité de las Regiones.',
    examTrapsAndHighYield: [
      'TRAMPA: El Consejo Europeo NO ejerce función legislativa alguna (art. 15.1 TUE); las funciones legislativas y presupuestarias las comparten el Parlamento Europeo y el Consejo (de la Unión Europea).',
      'TRAMPA: Una Directiva vencida y no transpuesta puede tener efecto directo VERTICAL (frente al Estado), pero el TJUE niega el efecto directo HORIZONTAL (entre particulares).',
      'La doble mayoría cualificada en el Consejo (art. 16.4 TUE) exige al menos el 55% de los Estados miembros (mínimo 15) que representen al menos el 65% de la población de la Unión (la minoría de bloqueo exige al menos 4 Estados).',
      'La Carta de los Derechos Fundamentales NO forma parte físicamente del texto del Tratado de Lisboa, pero el art. 6.1 TUE le otorga el mismo valor jurídico que los Tratados.',
      'El Presidente del Consejo Europeo es elegido por mayoría cualificada por 2,5 años (renovable una sola vez), mientras que la Presidencia del Consejo de la UE rota semestralmente entre Estados miembros.'
    ],
    flashcards: [
      {
        front: '¿Cuáles son las siete instituciones oficiales de la UE según el art. 13 TUE?',
        back: 'Parlamento Europeo, Consejo Europeo, Consejo, Comisión Europea, Tribunal de Justicia de la UE, Banco Central Europeo y Tribunal de Cuentas.'
      },
      {
        front: '¿Qué diferencia esencial existe entre un Reglamento y una Directiva (art. 288 TFUE)?',
        back: 'El Reglamento tiene alcance general, es obligatorio en todos sus elementos y directamente aplicable; la Directiva obliga solo en cuanto al resultado, requiriendo transposición nacional.'
      },
      {
        front: '¿Qué exige la regla de la doble mayoría cualificada en el Consejo de la UE?',
        back: 'El voto favorable de al menos el 55% de los Estados miembros (mínimo 15) que reúnan al menos el 65% de la población total de la UE.'
      },
      {
        front: '¿Qué tratados dieron origen a las Comunidades Europeas y qué Tratado otorgó personalidad jurídica única a la UE?',
        back: 'Originarios: París 1951 (CECA) y Roma 1957 (CEE y EURATOM). Personalidad jurídica única a la UE: Tratado de Lisboa (2007, en vigor 1/12/2009).'
      }
    ]
  },
  {
    id: 'C11',
    code: 11,
    part: 'comun',
    block: 'Bloque II · Comunidad Autónoma de Andalucía y Unión Europea',
    officialTitle:
      'Las libertades básicas del mercado interior europeo. Políticas comunes. La política regional y los fondos estructurales (FEDER, FSE+, FTJ). El Presupuesto de la Unión Europea.',
    examWeight: 'ALTA',
    estimatedStudyMinutes: 75,
    executiveSummary:
      'El mercado interior implica un espacio sin fronteras interiores en el que están garantizadas las cuatro libertades fundamentales: libre circulación de mercancías, personas, servicios y capitales (art. 26 TFUE). Junto a ellas se despliegan políticas comunes (agrícola PAC, pesquera PPC, competencia, transportes, unión económica y monetaria) y la política de cohesión económica, social y territorial (arts. 174-178 TFUE), financiada en el Marco Financiero Plurianual 2021-2027 mediante fondos como el FEDER, el FSE+ y el Fondo de Transición Justa (FTJ), junto al Mecanismo de Recuperación y Resiliencia (NextGenerationEU). El Presupuesto anual de la UE se rige por el Marco Financiero Plurianual (MFP) y el sistema de recursos propios.',
    normativeAndStandards: [
      'TFUE: arts. 26-66 (Mercado interior y cuatro libertades), arts. 174-178 (Cohesión) y arts. 310-325 (Disposiciones financieras y Presupuesto UE).',
      'Reglamento (UE) 2021/1060 sobre disposiciones comunes (RDC) de los fondos de cohesión 2021-2027.',
      'Reglamentos específicos 2021-2027: FEDER (2021/1058), FSE+ (2021/1057) y FTJ (2021/1056).',
      'Reglamento (UE, Euratom) 2020/2093 por el que se establece el Marco Financiero Plurianual 2021-2027.'
    ],
    sections: [
      {
        title: '1. Las cuatro libertades del mercado interior y políticas comunes',
        content:
          'El mercado interior (art. 26.2 TFUE) garantiza la libre circulación de mercancías (unión aduanera, supresión de derechos de aduana y restricciones cuantitativas arts. 28-37 TFUE), personas (libre circulación de trabajadores art. 45 TFUE y libertad de establecimiento art. 49 TFUE), servicios (art. 56 TFUE, Directiva Bolkestein 2006/123) y capitales y pagos (art. 63 TFUE, única libertad que se extiende también a terceros países).',
        keyPoints: [
          'Política Agrícola Común (PAC, arts. 38-44 TFUE): pagos directos FEAGA y desarrollo rural FEADER.',
          'Política de Competencia (arts. 101-109 TFUE): prohibición de cárteles/acuerdos restrictivos, abuso de posición dominante y control de ayudas de Estado (art. 107 TFUE).',
          'Unión Económica y Monetaria (arts. 119-144 TFUE): política monetaria única (euro, BCE) y coordinación de políticas económicas nacionales.'
        ]
      },
      {
        title: '2. Política regional, de cohesión y Fondos Estructurales 2021-2027',
        content:
          'La política de cohesión (art. 174 TFUE) pretende reducir las diferencias entre los niveles de desarrollo de las diversas regiones. Para el período 2021-2027, el Reglamento (UE) 2021/1060 clasifica las regiones en tres categorías según su PIB per cápita respecto a la media de la UE-27: menos desarrolladas (< 75%, categoría en la que se encuentra Andalucía en 2021-2027), en transición (75%-100%) y más desarrolladas (> 100%).',
        table: {
          headers: ['Fondo', 'Siglas', 'Objetivo principal 2021-2027'],
          rows: [
            ['Fondo Europeo de Desarrollo Regional', 'FEDER', 'Cohesión económica y territorial: I+D+i, digitalización, pymes, transición ecológica, infraestructuras y desarrollo urbano sostenible'],
            ['Fondo Social Europeo Plus', 'FSE+', 'Cohesión social: empleo, educación, formación profesional, inclusión social y lucha contra la pobreza (integra antiguo FSE, IEJ y FEAD)'],
            ['Fondo de Transición Justa', 'FTJ', 'Mitigar el impacto socioeconómico de la transición climática en territorios dependientes de combustibles fósiles o industrias intensivas (en Andalucía: Almería, Cádiz, Córdoba)'],
            ['Fondo de Cohesión', 'FC', 'Solo Estados miembros cuya RNB per cápita sea < 90% de la media UE (España ya no es elegible en 2021-2027)']
          ]
        }
      },
      {
        title: '3. El Presupuesto de la Unión Europea y el Marco Financiero Plurianual',
        content:
          'El Presupuesto anual de la UE debe respetar los límites de gasto establecidos en el Marco Financiero Plurianual (MFP, mínimo 5 años; el vigente abarca 2021-2027), aprobado por el Consejo por unanimidad previa aprobación del Parlamento Europeo (art. 312 TFUE). El presupuesto anual se aprueba conjuntamente por el Parlamento Europeo y el Consejo mediante un procedimiento presupuestario especial (art. 314 TFUE).',
        keyPoints: [
          'Principios presupuestarios (art. 310 TFUE): unidad y veracidad, anualidad, equilibrio (no puede incurrir en déficit ordinario), unidad de cuenta (euro), universalidad, especialidad, buena gestión financiera y transparencia.',
          'Sistema de Recursos Propios (art. 311 TFUE): recursos propios tradicionales (derechos de aduana), recurso basado en el IVA, recurso basado en los residuos de envases de plástico no reciclados (nuevo en 2021) y recurso basado en la Renta Nacional Bruta (RNB) de cada Estado miembro (el mayoritario).',
          'NextGenerationEU (NGEU): instrumento extraordinario temporal de recuperación (750.000 M€ a precios de 2018) cuyo pilar principal es el Mecanismo de Recuperación y Resiliencia (MRR), financiado mediante emisión de deuda por la Comisión.'
        ]
      }
    ],
    andalusiaSpecifics:
      'En el marco financiero 2021-2027, Andalucía vuelve a clasificarse como "región menos desarrollada" (<75% PIB per cápita medio de la UE), recibiendo una importante dotación de FEDER y FSE+ (hasta el 85% de tasa de cofinanciación comunitaria) y beneficiándose además del Fondo de Transición Justa en las provincias de Almería, Cádiz y Córdoba.',
    examTrapsAndHighYield: [
      'TRAMPA: El Fondo de Cohesión se aplica a ESTADOS miembros con RNB < 90% de la media UE (España dejó de recibirlo hace varios marcos), mientras que FEDER y FSE+ se asignan por REGIONES (y Andalucía sí los recibe como región menos desarrollada < 75%).',
      'TRAMPA: La libre circulación de CAPITALES y pagos (art. 63 TFUE) prohíbe las restricciones tanto entre Estados miembros como entre Estados miembros y terceros países, a diferencia de las otras tres libertades.',
      'El Presupuesto ordinario de la UE se rige por el principio de EQUILIBRIO entre ingresos y gastos (art. 310.1 TFUE), lo que impide financiar gastos corrientes ordinarios con déficit (siendo NextGenerationEU una excepción extraordinaria respaldada por Decisión de Recursos Propios).',
      'El Marco Financiero Plurianual (MFP) se aprueba por UNANIMIDAD del Consejo previa aprobación del Parlamento Europeo (art. 312.2 TFUE).',
      'En el período 2021-2027, el FSE+ fusionó el antiguo FSE, la Iniciativa de Empleo Juvenil (IEJ) y el Fondo de Ayuda Europea para las Personas Más Desfavorecidas (FEAD).'
    ],
    flashcards: [
      {
        front: '¿En qué categoría de regiones de cohesión 2021-2027 se encuadra Andalucía y qué umbral supone?',
        back: 'Región menos desarrollada (PIB per cápita inferior al 75% de la media de la UE-27), con tasa máxima de cofinanciación de hasta el 85%.'
      },
      {
        front: '¿Qué es el Fondo de Transición Justa (FTJ)?',
        back: 'Un nuevo fondo del MFP 2021-2027 integrado en la política de cohesión para apoyar a territorios vulnerables afectados por la transición hacia la neutralidad climática.'
      },
      {
        front: '¿Cuál es el recurso propio más importante del Presupuesto de la UE y cuál se introdujo en 2021?',
        back: 'El recurso basado en la Renta Nacional Bruta (RNB) es el mayoritario; en 2021 se introdujo el recurso propio basado en los residuos de envases de plástico no reciclados.'
      },
      {
        front: '¿Cómo se aprueba el Marco Financiero Plurianual (MFP) de la UE?',
        back: 'Por el Consejo de la UE por unanimidad, previa aprobación del Parlamento Europeo por mayoría de los miembros que lo componen (art. 312 TFUE).'
      }
    ]
  },
  {
    id: 'C12',
    code: 12,
    part: 'comun',
    block: 'Bloque III · Derecho Administrativo, Contratos y Actividad Administrativa',
    officialTitle:
      'La Administración Pública: concepto y caracteres. El principio de legalidad y las potestades administrativas. La discrecionalidad administrativa y su control.',
    examWeight: 'MEDIA',
    estimatedStudyMinutes: 65,
    executiveSummary:
      'La Administración Pública constituye una organización instrumental integrada en el Poder Ejecutivo, dotada de personalidad jurídica única para el cumplimiento de sus fines (art. 3.4 LRJSP) y sometida plenamente a la ley y al Derecho en el servicio objetivo a los intereses generales (art. 103.1 CE). Su posición jurídica se caracteriza por el régimen de autotutela declarativa y ejecutiva y el ejercicio de potestades administrativas regladas o discrecionales. La distinción entre potestad discrecional y conceptos jurídicos indeterminados resulta clave para articular las técnicas de control jurisdiccional de la discrecionalidad (elementos reglados, hechos determinantes, desviación de poder y principios generales del derecho).',
    normativeAndStandards: [
      'CE 1978: arts. 9.3, 103 y 106.1.',
      'Ley 40/2015, de 1 de octubre, de Régimen Jurídico del Sector Público (LRJSP): art. 3.',
      'Ley 29/1998, de 13 de julio, reguladora de la Jurisdicción Contencioso-Administrativa (LJCA): arts. 70.2 y 71.2.'
    ],
    sections: [
      {
        title: '1. Concepto, caracteres y principios de la Administración Pública',
        content:
          'Desde una perspectiva subjetiva/orgánica, la Administración Pública es el conjunto de órganos y entes públicos personificados que ejercen la función administrativa bajo la dirección del Gobierno. El art. 103.1 CE fija sus caracteres constitucionales: sirve con objetividad los intereses generales y actúa de acuerdo con los principios de eficacia, jerarquía, descentralización, desconcentración y coordinación, con sometimiento pleno a la ley y al Derecho. El art. 3.4 LRJSP dispone que cada una de las Administraciones Públicas actúa para el cumplimiento de sus fines con personalidad jurídica única.',
        keyPoints: [
          'Principio de autotutela: declarativa (presunción de validez de los actos y obligación inmediata de cumplimiento) y ejecutiva (ejecución forzosa por sus propios medios sin acudir previamente al juez).',
          'Ámbito del sector público (art. 2 LRJSP): distingue entre Administraciones Públicas (AGE, CCAA, Entidades Locales y organismos públicos y entidades de derecho público vinculadas/dependientes) y el resto del sector público institucional (sociedades mercantiles, fundaciones, consorcios privados, etc.).'
        ]
      },
      {
        title: '2. Principio de legalidad y potestades administrativas',
        content:
          'El sometimiento pleno a la ley y al Derecho (art. 103.1 CE) implica la vinculación positiva de la Administración a la legalidad: no solo no puede vulnerar la ley, sino que requiere una previa habilitación normativa (potestad) para actuar válidamente, especialmente cuando incide en la esfera de derechos de los ciudadanos. Las potestades administrativas son poderes jurídicos irrenunciables, inalienables e imprescriptibles atribuidos por el ordenamiento para satisfacer intereses públicos.',
        table: {
          headers: ['Criterio de clasificación', 'Potestad Reglada', 'Potestad Discrecional'],
          rows: [
            ['Grado de predeterminación legal', 'La norma agota todas las condiciones de ejercicio y la única solución jurídica válida', 'La norma deja un margen de apreciación y elección entre varias soluciones igualmente válidas para el interés general'],
            ['Control judicial', 'Pleno: el juez sustituye la decisión administrativa si es contraria a la norma', 'Control de límites: el juez anula si hay vicio, pero no puede determinar el contenido discrecional de los actos anulados (art. 71.2 LJCA)']
          ]
        }
      },
      {
        title: '3. Discrecionalidad, conceptos jurídicos indeterminados y técnicas de control',
        content:
          'Mientras la discrecionalidad permite elegir entre varias alternativas jurídicamente indiferentes o válidas, el concepto jurídico indeterminado (ej. "buena fe", "justiprecio", "urgencia", "ruina") remite a una realidad que solo admite una única solución justa en el caso concreto, aunque exista un halo de incertidumbre en los casos límite.',
        keyPoints: [
          'Control de los elementos reglados: toda potestad discrecional tiene al menos cuatro elementos reglados (existencia misma de la potestad, extensión, competencia del órgano y procedimiento/fin).',
          'Control de los hechos determinantes: los tribunales verifican la existencia, exactitud y calificación real de los hechos que sirven de base al acto.',
          'Control por desviación de poder (art. 70.2 LJCA): ejercicio de potestades administrativas para fines distintos de los fijados por el ordenamiento jurídico (incluso si el fin perseguido es otro fin público distinto al previsto en la norma).',
          'Control mediante Principios Generales del Derecho: proporcionalidad, igualdad, buena fe, confianza legítima e interdicción de la arbitrariedad de los poderes públicos (art. 9.3 CE).'
        ]
      }
    ],
    andalusiaSpecifics:
      'La LAJA (art. 3) incorpora expresamente a los principios de actuación de la Administración de la Junta de Andalucía el principio de buena administración, la simplicidad, la proximidad a la ciudadanía y la responsabilidad por la gestión pública, vinculando la discrecionalidad a la motivación reforzada (art. 35.1.i LPAC).',
    examTrapsAndHighYield: [
      'TRAMPA: La desviación de poder (art. 70.2 LJCA) existe aunque la Administración persiga un fin público lícito, si este es DISTINTO al fin específico para el que la norma atribuyó esa potestad.',
      'TRAMPA: Los órganos jurisdiccionales NO pueden determinar la forma en que han de quedar redactados los preceptos de una disposición general ni determinar el contenido discrecional de los actos que anulen (art. 71.2 LJCA).',
      'En los conceptos jurídicos indeterminados existe UNA ÚNICA solución justa en su núcleo de certeza, a diferencia de la discrecionalidad administrativa.',
      'La autotutela administrativa NO exime del control judicial posterior: el art. 106.1 CE establece que los Tribunales controlan la potestad reglamentaria y la legalidad de la actuación administrativa, así como el sometimiento de esta a los fines que la justifican.'
    ],
    flashcards: [
      {
        front: '¿Qué es la desviación de poder según el art. 70.2 LJCA?',
        back: 'El ejercicio de potestades administrativas para fines distintos de los fijados por el ordenamiento jurídico (constituye vicio de anulabilidad del art. 48.1 LPAC).'
      },
      {
        front: '¿Qué diferencia hay entre discrecionalidad administrativa y concepto jurídico indeterminado?',
        back: 'La discrecionalidad permite elegir entre varias soluciones igualmente válidas; el concepto jurídico indeterminado admite una única solución justa aplicable al caso concreto.'
      },
      {
        front: '¿Cuáles son las cuatro técnicas clásicas de control judicial de la discrecionalidad?',
        back: '1) Control de los elementos reglados; 2) Control de los hechos determinantes; 3) Desviación de poder; 4) Principios Generales del Derecho (incluyendo interdicción de arbitrariedad art. 9.3 CE).'
      },
      {
        front: '¿Qué prohíbe expresamente el art. 71.2 LJCA a los jueces y tribunales?',
        back: 'Determinar la forma en que han de quedar redactados los preceptos de una disposición general sustituida o determinar el contenido discrecional de los actos que anulen.'
      }
    ]
  },
  {
    id: 'C13',
    code: 13,
    part: 'comun',
    block: 'Bloque III · Derecho Administrativo, Contratos y Actividad Administrativa',
    officialTitle:
      'Las fuentes del Derecho Administrativo. Jerarquía normativa. La Ley. Disposiciones del Gobierno con fuerza de ley. El Reglamento: concepto, clases, límites y procedimiento de elaboración.',
    examWeight: 'ALTA',
    estimatedStudyMinutes: 80,
    executiveSummary:
      'El sistema de fuentes del Derecho Administrativo se ordena conforme a los principios de jerarquía normativa (art. 9.3 CE y art. 128.3 LPAC) y competencia. Junto a la Constitución, los Tratados y el Derecho de la UE, la Ley (orgánica u ordinaria) ocupa el rango primario, compartido con las normas gubernamentales con fuerza de ley: Decretos-leyes (art. 86 CE y art. 110 EAA) y Decretos legislativos (arts. 82-85 CE y art. 109 EAA). El Reglamento es toda norma jurídica escrita dictada por la Administración con rango inferior a la ley, sometido a límites materiales y formales y a un procedimiento de elaboración regulado en el Título VI LPAC y en el art. 45 de la Ley 6/2006 en Andalucía.',
    normativeAndStandards: [
      'CE 1978: arts. 81-86, 93-97 y 103.1.',
      'Ley 39/2015 (LPAC): Título VI (arts. 127-133) y art. 37 (inderogabilidad singular).',
      'Ley 50/1997, del Gobierno (arts. 22-28) y Ley 6/2006, del Gobierno de la CAA (arts. 44-45).'
    ],
    sections: [
      {
        title: '1. Jerarquía normativa y clases de Leyes',
        content:
          'El ordenamiento jurídico sigue el principio de jerarquía (art. 9.3 CE y art. 1.2 CC), combinado con el principio de competencia entre ordenamiento estatal, autonómico y de la UE. Las leyes orgánicas (art. 81 CE) no son jerárquicamente superiores a las ordinarias, sino que operan sobre un ámbito material reservado (desarrollo de derechos fundamentales y libertades públicas, Estatutos de Autonomía, régimen electoral general y las demás previstas en la CE) y exigen mayoría absoluta del Congreso en una votación final sobre el conjunto.',
        keyPoints: [
          'En Andalucía, la potestad legislativa corresponde al Parlamento de Andalucía (art. 106 EAA); las leyes andaluzas son promulgadas por la Presidencia de la Junta en nombre del Rey y se publican en el BOJA y en el BOE, entrando en vigor conforme a su previsión o a los 20 días de su publicación en el BOJA.'
        ]
      },
      {
        title: '2. Disposiciones del Gobierno con fuerza de ley',
        content:
          'Tanto la Constitución (arts. 82-86) como el Estatuto de Autonomía de Andalucía (arts. 109-110) habilitan al Poder Ejecutivo para dictar normas con rango de ley en dos supuestos tasados.',
        table: {
          headers: ['Norma con fuerza de ley', 'Presupuesto y forma de habilitación', 'Límites materiales y control'],
          rows: [
            ['Decreto-ley (art. 86 CE / art. 110 EAA)', 'Extraordinaria y urgente necesidad; disposición provisional dictada directamente por el Gobierno / Consejo de Gobierno', 'Excluidas materias: instituciones básicas del Estado/Junta, derechos Título I CE/Estatuto, régimen de CCAA, derecho electoral y Presupuestos (en EAA). Convalidación o derogación en 30 días por el Congreso / Parlamento.'],
            ['Decreto Legislativo (arts. 82-85 CE / art. 109 EAA)', 'Delegación expresa de las Cortes/Parlamento mediante Ley de Bases (textos articulados) o Ley ordinaria (textos refundidos)', 'No cabe subdelegación ni delegación en materias de Ley Orgánica; la Ley de Bases no puede autorizar su propia modificación ni dictar normas retroactivas.']
          ]
        }
      },
      {
        title: '3. El Reglamento: concepto, clases y límites',
        content:
          'El Reglamento es una norma jurídica general dictada por el Gobierno o la Administración en virtud de su potestad reglamentaria (art. 97 CE, art. 119.3 EAA, art. 128 LPAC), subordinada a la Ley. A diferencia del acto administrativo (que se agota en su cumplimiento), el reglamento innova el ordenamiento jurídico y se consolida con su aplicación reiterada.',
        keyPoints: [
          'Clases: por su relación con la ley: ejecutivos (desarrollan una ley previa), independientes (materias organizativas o sin reserva de ley) y de necesidad (situaciones excepcionales). Por su procedencia: estatales (Reales Decretos y Órdenes Ministeriales), autonómicos (Decretos del Consejo de Gobierno y Órdenes de Consejerías) y locales (Ordenanzas y Reglamentos orgánicos).',
          'Límites materiales: reserva de ley, jerarquía normativa (art. 128.3 LPAC), prohibición de tipificar delitos/faltas/infracciones administrativas o tributos sin habilitación legal (art. 128.2 LPAC) e irretroactividad de disposiciones sancionadoras o restrictivas de derechos.',
          'Inderogabilidad singular (art. 37 LPAC): las resoluciones administrativas de carácter particular no podrán vulnerar lo establecido en una disposición de carácter general, aunque aquellas procedan de un órgano de igual o superior jerarquía al que dictó la disposición general (nulas de pleno derecho).'
        ]
      },
      {
        title: '4. Procedimiento de elaboración y control (Título VI LPAC y art. 45 Ley 6/2006)',
        content:
          'El Título VI LPAC regula los principios de buena regulación (necesidad, eficacia, proporcionalidad, seguridad jurídica, transparencia y eficiencia, art. 129) y la participación ciudadana. El art. 133 LPAC exige una consulta pública previa a través del portal web antes de elaborar el texto (omisible en normas presupuestarias, organizativas o sin impacto significativo), así como audiencia e información pública (mínimo 15 días hábiles o 7 en tramitación urgente). En Andalucía se rige además por el art. 45 de la Ley 6/2006.',
        keyPoints: [
          'Trámites clave en la Junta de Andalucía (art. 45 Ley 6/2006): memoria justificativa y memoria económica, informe de evaluación de impacto de género (Ley 12/2007 y Decreto 17/2012), informe de la Secretaría General Técnica, dictamen del Gabinete Jurídico de la Junta de Andalucía, audiencia a ciudadanos/organizaciones (no inferior a 15 días hábiles) y dictamen preceptivo del Consejo Consultivo cuando sea reglamento ejecutivo.',
          'Los reglamentos que vulneren la Constitución, las leyes o regulen materias reservadas a ley son NULOS DE PLENO DERECHO (art. 47.2 LPAC), no meramente anulables.'
        ]
      }
    ],
    andalusiaSpecifics:
      'En Andalucía la potestad reglamentaria general corresponde al Consejo de Gobierno (Decretos) y a las Consejerías en materias propias de su departamento u organización interna cuando medie habilitación (Órdenes, art. 44.2 Ley 6/2006). Los anteproyectos normativos requieren informe de evaluación de impacto de género obligatorio.',
    examTrapsAndHighYield: [
      'TRAMPA: Todo reglamento ilegal es siempre NULO DE PLENO DERECHO (art. 47.2 LPAC), NUNCA meramente anulable, y no cabe recurso administrativo directo contra disposiciones de carácter general (art. 112.3 LPAC), debiendo impugnarse directamente ante la jurisdicción contencioso-administrativa.',
      'TRAMPA: La relación entre Ley Orgánica y Ley Ordinaria se rige por el principio de COMPETENCIA (material), no por el de jerarquía.',
      'La inderogabilidad singular de los reglamentos (art. 37 LPAC) impide que un órgano superior dicte un acto singular dispensando la aplicación de un reglamento dictado por un órgano inferior.',
      'El plazo de convalidación o derogación de un Decreto-ley (estatal o andaluz) es de 30 DÍAS desde su promulgación.',
      'En la Junta de Andalucía, la entrada en vigor de las leyes autonómicas se produce según su publicación en el BOJA (el BOE tiene efectos meramente de publicidad estatal).'
    ],
    flashcards: [
      {
        front: '¿Qué consecuencia jurídica tiene la vulneración de una ley por un reglamento según el art. 47.2 LPAC?',
        back: 'La nulidad de pleno derecho de la disposición administrativa (no la anulabilidad).'
      },
      {
        front: '¿Cabe recurso administrativo directo contra un reglamento según el art. 112.3 LPAC?',
        back: 'No. Contra las disposiciones administrativas de carácter general no cabrá recurso en vía administrativa (solo cabe recurso indirecto impugnando el acto de aplicación).'
      },
      {
        front: '¿Qué establece el principio de inderogabilidad singular del art. 37 LPAC?',
        back: 'Que las resoluciones particulares no pueden vulnerar lo establecido en un reglamento, aunque las dicte un órgano de igual o superior jerarquía al que lo aprobó.'
      },
      {
        front: '¿Qué límites prohíbe el art. 83 CE a las Leyes de Bases en la delegación legislativa?',
        back: 'No pueden autorizar la modificación de la propia ley de bases ni facultar para dictar normas con carácter retroactivo.'
      }
    ]
  },
  {
    id: 'C14',
    code: 14,
    part: 'comun',
    block: 'Bloque III · Derecho Administrativo, Contratos y Actividad Administrativa',
    officialTitle:
      'Los órganos administrativos (Ley 40/2015): competencia, alteración del ejercicio y órganos colegiados. El acto administrativo (Ley 39/2015): elementos, motivación, eficacia, notificación, silencio, invalidez y revisión.',
    examWeight: 'MUY ALTA',
    estimatedStudyMinutes: 100,
    executiveSummary:
      'El Capítulo II del Título Preliminar de la Ley 40/2015 (arts. 5-24) regula la creación de órganos, la irrenunciabilidad de la competencia y las técnicas de alteración de su ejercicio (delegación, avocación, encomienda de gestión, delegación de firma y suplencia), así como el régimen de los órganos colegiados. Por su parte, la Ley 39/2015 (arts. 34-52) disciplina el acto administrativo: sus elementos, la exigencia de motivación (art. 35), la presunción de validez y eficacia, las reglas de notificación (con preferencia electrónica), el silencio administrativo (arts. 24-25) y el régimen de invalidez (nulidad de pleno derecho del art. 47 frente a anulabilidad del art. 48) y conservación.',
    normativeAndStandards: [
      'Ley 40/2015, de 1 de octubre (LRJSP): arts. 5-22 (órganos administrativos y colegiados).',
      'Ley 39/2015, de 1 de octubre (LPAC): arts. 21-25 (obligación de resolver y silencio) y Título III (arts. 34-52, actos administrativos).',
      'Ley 9/2007 (LAJA): arts. 88-109 (órganos colegiados y alteración competencias en Andalucía).'
    ],
    sections: [
      {
        title: '1. Órganos administrativos y alteración de competencias (arts. 8-13 LRJSP)',
        content:
          'La competencia es irrenunciable y se ejercerá por los órganos administrativos que la tengan atribuida como propia, salvo los casos de delegación o avocación (art. 8.1 LRJSP). La encomienda de gestión, la delegación de firma y la suplencia no suponen alteración de la titularidad de la competencia, aunque sí de los elementos determinantes de su ejercicio.',
        table: {
          headers: ['Técnica (LRJSP)', '¿Altera titularidad o ejercicio?', 'Publicación oficial', 'Límites / Notas clave'],
          rows: [
            ['Delegación de competencias (art. 9)', 'Solo ejercicio (NO titularidad)', 'SÍ (BOE/BOJA)', 'Indelegables: asuntos Jefatura Estado/Presidencia/Cortes, disposiciones generales, resolución recursos en órgano que dictó el acto. Revocable en todo momento; prohíbe subdelegación salvo ley.'],
            ['Avocación (art. 10)', 'Solo ejercicio puntual', 'NO (acuerdo motivado notificado)', 'De órgano superior sobre inferior (o delegante sobre delegado). Contra el acuerdo de avocación NO cabe recurso autónomo.'],
            ['Encomienda de gestión (art. 11)', 'Actividades materiales o técnicas (NO competencia)', 'SÍ (diario oficial)', 'No puede tener por objeto prestaciones propias de los contratos del sector público (LCSP).'],
            ['Delegación de firma (art. 12)', 'Solo firma de resoluciones/actos', 'NO', 'Debe hacerse constar la autoridad de procedencia; no altera la competencia del delegante.'],
            ['Suplencia (art. 13)', 'Sustitución temporal titular', 'NO', 'Por vacante, ausencia, enfermedad o abstención/recusación.']
          ]
        }
      },
      {
        title: '2. Órganos colegiados (arts. 15-22 LRJSP y arts. 88-96 LAJA)',
        content:
          'Los órganos colegiados de las distintas Administraciones pueden constituirse y celebrar sesiones de forma presencial o a distancia (art. 17 LRJSP). Para su válida constitución se requiere la asistencia, presencial o a distancia, del Presidente y Secretario (o quienes les suplan) y la de la mitad, al menos, de sus miembros. Las convocatorias deben remitirse al menos con 48 horas de antelación salvo urgencia. En Andalucía, los arts. 88-96 LAJA detallan reglas propias (incluyendo el voto de calidad del Presidente para dirimir empates).',
        keyPoints: [
          'Responsabilidad: quedan exentos de responsabilidad quienes voten en contra o se abstengan (art. 17.6 LRJSP); los miembros natos o representativos de las AAPP no pueden abstenerse en las votaciones (art. 19.3.c LRJSP).',
          'Secretario: si es miembro tiene voz y voto; si no es miembro tiene voz pero no voto.'
        ]
      },
      {
        title: '3. El acto administrativo: elementos, motivación, notificación y silencio',
        content:
          'El acto administrativo requiere competencia y procedimiento legal (art. 34 LPAC). El art. 35 LPAC exige motivación sucinta de hechos y fundamentos de derecho en nueve supuestos (actos que limiten derechos subjetivos o intereses legítimos, resuelvan recursos o procedimientos de revisión, se separen del criterio precedente o del dictamen consultivo, acuerdos de suspensión o ampliación de plazos, actos en ejercicio de potestades discrecionales, etc.). Los actos producen efectos desde la fecha en que se dicten (art. 39), demorándose si están supeditados a notificación o publicación.',
        keyPoints: [
          'Notificación (arts. 40-44): debe cursarse en el plazo de 10 días desde dictado el acto. En papel (art. 42): si nadie se hace cargo en el primer intento, se repite por una sola vez en una hora distinta dentro de los 3 días siguientes (con margen de al menos 3 horas si fue antes/después de las 15:00). Electrónica (art. 43): se entiende rechazada tras 10 días naturales desde puesta a disposición sin acceder.',
          'Silencio en solicitudes del interesado (art. 24 LPAC): regla general POSITIVO, salvo norma con rango de ley o Derecho UE que establezca lo contrario, o excepciones tasadas (derecho de petición art. 29 CE, transferencia de facultades sobre dominio público o servicio público, actividades que puedan dañar el medio ambiente, responsabilidad patrimonial y recursos administrativos —excepto el de alzada interpuesto contra la desestimación por silencio de una solicitud inicial—).',
          'Silencio en procedimientos iniciados de oficio (art. 25 LPAC): desestimatorio si pudieran derivarse reconocimientos de derechos, y caducidad si se ejercen potestades sancionadoras o de intervención susceptibles de producir efectos desfavorables.'
        ]
      },
      {
        title: '4. Invalidez (arts. 47-52 LPAC): nulidad vs anulabilidad',
        content:
          'La regla general en Derecho Administrativo es la anulabilidad (art. 48), siendo la nulidad de pleno derecho (art. 47) una excepción tasada de efectos imprescriptibles (ex tunc) e insubsanables.',
        keyPoints: [
          'Nulidad de pleno derecho (art. 47.1): a) lesionen derechos susceptibles de amparo; b) dictados por órgano manifiestamente incompetente por razón de la materia o del territorio; c) contenido imposible; d) constitutivos de infracción penal o dictados como consecuencia de ésta; e) prescindiendo total y absolutamente del procedimiento legalmente establecido o de las normas esenciales de formación de voluntad de órganos colegiados; f) actos expresos o presuntos contrarios al ordenamiento por los que se adquieren facultades o derechos careciendo de los requisitos esenciales; g) cualquier otro previsto en disposición con rango de ley.',
          'Anulabilidad (art. 48): cualquier infracción del ordenamiento jurídico, incluida la desviación de poder; el defecto de forma solo determina anulabilidad si el acto carece de requisitos formales indispensables o da lugar a indefensión; actuaciones fuera de tiempo solo si así lo impone la naturaleza del término o plazo.',
          'Principio de conservación: la nulidad o anulabilidad de un acto no implicará la de los sucesivos independientes (art. 49); conversión de actos viciados (art. 50); conservación de actos y trámites (art. 51); convalidación de actos anulables subsanando vicios (art. 52, posible en incompetencia jerárquica o falta de autorización).'
        ]
      }
    ],
    andalusiaSpecifics:
      'La LAJA en sus arts. 101-109 adapta la delegación, avocación y suplencia a la estructura de Consejerías y Delegaciones, exigiendo la publicación de delegaciones y encomiendas en el BOJA. Además, en el art. 101.4 LAJA recuerda que las resoluciones dictadas por delegación se consideran dictadas por el órgano delegante.',
    examTrapsAndHighYield: [
      'TRAMPA: El doble silencio positivo (art. 24.1 LPAC) se produce ÚNICAMENTE cuando se interpone recurso de ALZADA contra la desestimación por silencio de una solicitud inicial (no aplica en reposición ni en el recurso contra las excepciones del art. 24.1, salvo el ámbito concreto de la ley).',
      'TRAMPA: En la nulidad del art. 47.1.b LPAC solo produce nulidad la incompetencia manifiesta por razón de la MATERIA o del TERRITORIO; la incompetencia JERÁRQUICA produce anulabilidad (art. 48) y es convalidable por el superior jerárquico (art. 52.3).',
      'La notificación electrónica se entiende rechazada a los 10 días NATURALES (no hábiles) desde la puesta a disposición sin acceso.',
      'La encomienda de gestión NO puede tener por objeto prestaciones propias de los contratos regulados en la LCSP (art. 11.2 LRJSP).',
      'En la Ley 40/2015 (art. 12), a diferencia de la antigua Ley 30/1992, desapareció la prohibición general de delegación de firma en resoluciones sancionadoras (aunque en normas sectoriales o autonómicas deba revisarse su regulación).'
    ],
    flashcards: [
      {
        front: '¿En qué plazo se entiende rechazada una notificación por medios electrónicos si el interesado no accede a su contenido?',
        back: 'Transcurridos 10 días naturales desde la puesta a disposición de la notificación sin que se acceda a su contenido (art. 43.2 LPAC).'
      },
      {
        front: '¿Qué tipo de incompetencia produce nulidad de pleno derecho y cuál es convalidable?',
        back: 'La incompetencia manifiesta por razón de la materia o del territorio produce nulidad (art. 47.1.b); la incompetencia jerárquica produce anulabilidad y es convalidable por el superior jerárquico (art. 52.3).'
      },
      {
        front: '¿Cuándo se produce el llamado "doble silencio positivo" en el art. 24.1 LPAC?',
        back: 'Cuando se interpone recurso de alzada contra la desestimación por silencio administrativo de una solicitud y transcurren 3 meses sin resolver (salvo en las materias excluidas de silencio positivo como dominio público o responsabilidad patrimonial).'
      },
      {
        front: '¿Requiere publicación oficial la delegación de firma o la suplencia en la Ley 40/2015?',
        back: 'No. Solo requieren publicación oficial la delegación de competencias (art. 9) y la encomienda de gestión (art. 11).'
      }
    ]
  },
  {
    id: 'C15',
    code: 15,
    part: 'comun',
    block: 'Bloque III · Derecho Administrativo, Contratos y Actividad Administrativa',
    officialTitle:
      'El procedimiento administrativo común en la Ley 39/2015: principios, abstención y recusación, interesados y sus derechos. Fases del procedimiento, ejecución forzosa y tramitación simplificada.',
    examWeight: 'MUY ALTA',
    estimatedStudyMinutes: 95,
    executiveSummary:
      'La Ley 39/2015 (LPAC) regula de manera uniforme el procedimiento administrativo común, digitalizando su tramitación (expediente electrónico art. 70) y sistematizando las garantías de las personas (art. 13) y de los interesados en el procedimiento (art. 53). El Título IV articula el iter procedimental en cuatro fases —iniciación, ordenación, instrucción y finalización— más la ejecución forzosa (arts. 97-105) y la tramitación simplificada (art. 96, plazo de resolución 30 días). En paralelo, los arts. 23-24 de la Ley 40/2015 garantizan la imparcialidad mediante la abstención y la recusación.',
    normativeAndStandards: [
      'Ley 39/2015, de 1 de octubre (LPAC): arts. 3-14, 53 y Título IV (arts. 54-105).',
      'Ley 40/2015, de 1 de octubre (LRJSP): arts. 23 y 24 (abstención y recusación).'
    ],
    sections: [
      {
        title: '1. Abstención, recusación, interesados y derechos (arts. 13 vs 53 LPAC)',
        content:
          'Los arts. 23 y 24 LRJSP establecen cinco causas de abstención y recusación para garantizar la objetividad: interés personal, vínculo matrimonial/parentesco (4º consanguinidad, 2º afinidad), amistad íntima o enemistad manifiesta, haber intervenido como perito o testigo, y relación de servicio en los dos últimos años con persona natural o jurídica interesada. La LPAC diferencia claramente los derechos generales de todas las personas ante las AAPP (art. 13) de los derechos específicos del interesado dentro de un procedimiento en curso (art. 53).',
        keyPoints: [
          'La recusación puede promoverse por los interesados en cualquier momento de la tramitación y SUSPENDE la tramitación del procedimiento hasta su resolución por el superior en 3 días (art. 24 LRJSP).',
          'Art. 13 LPAC (derechos de las personas): comunicarse mediante Punto de Acceso General, ser asistidas en el uso de medios electrónicos, lenguas cooficiales, acceso a la información pública, ser tratadas con respeto y deferencia, exigir responsabilidades, obtención/utilización de medios de identificación y firma, y protección de datos.',
          'Art. 53 LPAC (derechos del interesado): conocer el estado de tramitación, sentido del silencio y órgano competente; identificar a autoridades y personal; no presentar documentos originales ni datos ya obrantes en poder de las AAPP (art. 28.2 y 28.3); formular alegaciones y aportar documentos en cualquier fase anterior al trámite de audiencia; presunción de no existencia de responsabilidad administrativa mientras no se demuestre lo contrario (sancionadores).'
        ]
      },
      {
        title: '2. Iniciación, ordenación e instrucción del procedimiento',
        content:
          'El procedimiento se inicia de oficio (por propia iniciativa, orden superior, petición razonada de otros órganos o denuncia) o a solicitud del interesado (arts. 54-69). Si la solicitud no reúne los requisitos, se requiere subsanación en el plazo de 10 días (ampliable hasta 5 días en procedimientos no selectivos/competitivos). La ordenación se rige por el impulso de oficio y el principio de celeridad (art. 71-75). La instrucción comprende alegaciones, prueba, informes, audiencia e información pública.',
        table: {
          headers: ['Trámite procedimental', 'Plazo general (LPAC)', 'Regla / Efecto clave'],
          rows: [
            ['Subsanación de solicitud (art. 68)', '10 días (ampliable 5 más)', 'Si no subsana, se tiene por desistido previa resolución'],
            ['Cumplimiento de trámites por interesados (art. 73)', '10 días', 'Si no cumple, puede declararse decaído en su derecho al trámite'],
            ['Período de prueba (art. 77)', 'No superior a 30 días ni inferior a 10', 'Prueba extraordinaria no superior a 10 días'],
            ['Emisión de informes (art. 80)', '10 días', 'Por defecto son facultativos y no vinculantes; si no se emiten, pueden proseguir actuaciones salvo preceptivos'],
            ['Trámite de audiencia (art. 82)', 'No inferior a 10 días ni superior a 15', 'Inmediatamente antes de redactar la propuesta de resolución; prescindible si solo figuran hechos/pruebas aducidos por interesado'],
            ['Información pública (art. 83)', 'No inferior a 20 días', 'Comparecer no otorga por sí solo condición de interesado, pero da derecho a respuesta razonada']
          ]
        }
      },
      {
        title: '3. Finalización y tramitación simplificada (arts. 84-96 LPAC)',
        content:
          'Ponen fin al procedimiento: la resolución (expresa y congruente, sin agravar la situación inicial en solicitudes —prohibición de reformatio in peius—), el desistimiento (de la solicitud, permite nuevo procedimiento), la renuncia (del derecho, extingue la acción), la declaración de caducidad (por paralización imputable al interesado tras advertencia y transcurso de 3 meses), la imposibilidad material de continuarlo por causas sobrevenidas y la terminación convencional (acuerdos/pactos).',
        keyPoints: [
          'Tramitación simplificada (art. 96): cuando razones de interés público o la falta de complejidad del procedimiento así lo aconsejen (acordada de oficio o a solicitud del interesado; en cualquier momento anterior a la resolución puede volver a tramitación ordinaria).',
          'Plazo máximo en tramitación simplificada: 30 días desde el día siguiente al que se notifique el acuerdo de tramitación simplificada; comprende únicamente inicio, subsanación si procede, alegaciones (5 días), audiencia (solo si resolución desfavorable), informe servicio jurídico/órgano consultivo (solo si preceptivos; si consultivo es contrario, pasa a ordinaria) y resolución.'
        ]
      },
      {
        title: '4. Ejecución forzosa (arts. 97-105 LPAC)',
        content:
          'Las Administraciones Públicas no pueden iniciar ninguna actuación material de ejecución de resoluciones que limite derechos sin que previamente haya sido adoptada la resolución que le sirva de fundamento jurídico (art. 97). Previo apercibimiento, los actos son inmediatamente ejecutivos salvo suspensión o necesidad de aprobación superior, empleándose cuatro medios de ejecución forzosa respetando el principio de proporcionalidad (el menos restrictivo de la libertad individual).',
        keyPoints: [
          '1) Apremio sobre el patrimonio: para deudas líquidas de cantidad pecuniaria.',
          '2) Ejecución subsidiaria: actos no personalísimos que pueden ser realizados por sujeto distinto del obligado (a costa de este).',
          '3) Multa coercitiva: independiente y compatible con las sanciones administrativas, en actos personalísimos donde no quepa compulsión o no sea conveniente, o cuando el obligado pueda encargar la ejecución a otro.',
          '4) Compulsión sobre las personas: solo en obligaciones personalísimas de no hacer o soportar y cuando la ley expresamente lo autorice.'
        ]
      }
    ],
    andalusiaSpecifics:
      'El art. 28.2 y 28.3 LPAC junto con el Decreto 622/2019 consolidan en la Junta de Andalucía el derecho a no aportar documentos que ya obren en poder de la Administración actuante o hayan sido elaborados por cualquier Administración, recabándose electrónicamente a través de la Plataforma de Intermediación de Datos (SCSP).',
    examTrapsAndHighYield: [
      'TRAMPA: La abstención y recusación están reguladas en la Ley 40/2015 (LRJSP, arts. 23-24), NO en la Ley 39/2015 (LPAC). Además, los motivos de abstención NO implican necesariamente invalidez de los actos por sí solos (art. 23.4 LRJSP).',
      'TRAMPA: La caducidad del procedimiento iniciado a solicitud del interesado (art. 95) por paralización imputable al mismo requiere advertencia previa y transcurso de 3 MESES, y NO produce por sí sola la prescripción de las acciones.',
      'En el art. 96 LPAC (tramitación simplificada), si el dictamen del órgano consultivo (como el Consejo Consultivo) es contrario a la propuesta, el procedimiento pasa automáticamente a tramitación ORDINARIA.',
      'Las multas coercitivas son COMPATIBLES con las sanciones que puedan imponerse, al tener naturaleza ejecutiva y no sancionadora (art. 103.2 LPAC).',
      'Los informes en el procedimiento son, salvo disposición expresa en contrario, FACULTATIVOS y NO VINCULANTES (art. 80.1 LPAC).'
    ],
    flashcards: [
      {
        front: '¿Cuál es el plazo máximo de resolución en la tramitación simplificada del art. 96 LPAC?',
        back: '30 días a contar desde el siguiente al que se notifique al interesado el acuerdo de tramitación simplificada.'
      },
      {
        front: '¿Qué diferencia existe entre desistimiento y renuncia (arts. 93-94 LPAC)?',
        back: 'El desistimiento afecta solo a la solicitud o procedimiento en curso (pudiendo volver a ejercitarse el derecho); la renuncia afecta al derecho mismo, extinguiéndolo.'
      },
      {
        front: '¿Cuáles son los cuatro medios de ejecución forzosa del art. 100 LPAC?',
        back: 'Apremio sobre el patrimonio, ejecución subsidiaria, multa coercitiva y compulsión sobre las personas.'
      },
      {
        front: '¿Qué ocurre si un informe preceptivo no determinante no se emite en el plazo de 10 días (art. 80 LPAC)?',
        back: 'Se podrán proseguir las actuaciones, cualquiera que sea el carácter del informe solicitado, excepto en los supuestos de informes preceptivos que sean determinantes para la resolución (donde se puede suspender el plazo hasta 3 meses).'
      }
    ]
  },
  {
    id: 'C16',
    code: 16,
    part: 'comun',
    block: 'Bloque III · Derecho Administrativo, Contratos y Actividad Administrativa',
    officialTitle:
      'La revisión de los actos en vía administrativa: revisión de oficio y recursos administrativos. El fin de la vía administrativa (LPAC y art. 112 LAJA). La Jurisdicción Contencioso-Administrativa (Ley 29/1998).',
    examWeight: 'MUY ALTA',
    estimatedStudyMinutes: 95,
    executiveSummary:
      'El Título V de la Ley 39/2015 (arts. 106-126) articula dos vías de revisión en sede administrativa: la revisión de oficio por iniciativa propia o acción de nulidad (art. 106 para actos y disposiciones nulos; art. 107 declaración de lesividad para actos anulables; art. 109 revocación de actos de gravamen y rectificación de errores materiales), y los recursos administrativos interpuestos por los interesados (alzada, potestativo de reposición y extraordinario de revisión). La impugnación en vía contencioso-administrativa (Ley 29/1998, LJCA) exige agotar previamente la vía administrativa en los términos del art. 114 LPAC y del art. 112 LAJA en Andalucía.',
    normativeAndStandards: [
      'Ley 39/2015 (LPAC): Título V (arts. 106-126).',
      'Ley 9/2007 (LAJA): art. 112 (actos que agotan la vía administrativa en Andalucía).',
      'Ley 29/1998, de 13 de julio, reguladora de la Jurisdicción Contencioso-Administrativa (LJCA).'
    ],
    sections: [
      {
        title: '1. Revisión de oficio, lesividad y revocación (arts. 106-111 LPAC)',
        content:
          'La Administración puede revisar sus propios actos sin acudir a recurso ciudadano según el tipo de vicio o gravamen. La revisión de actos nulos (art. 106) requiere dictamen FAVORABLE del Consejo de Estado u órgano consultivo autonómico (Consejo Consultivo de Andalucía) y carece de límite temporal para iniciarla (si bien el art. 110 impide la revisión cuando por prescripción de acciones, tiempo transcurrido u otras circunstancias sea contraria a la equidad, buena fe o derechos de particulares).',
        keyPoints: [
          'Revisión de actos nulos (art. 106): de oficio o a solicitud del interesado; para disposiciones generales nulas solo de oficio; caducidad en 6 meses si se inicia de oficio (y silencio negativo si se inició a solicitud).',
          'Declaración de lesividad de actos anulables favorables (art. 107): la Administración no puede anularlos directamente; debe declararlos lesivos para el interés público en el plazo máximo de 4 años desde que se dictó el acto (caducidad del expediente de lesividad a los 6 meses), para impugnarlos posteriormente ante el orden contencioso-administrativo.',
          'Revocación de actos de gravamen o desfavorables (art. 109.1): en cualquier momento mientras no haya transcurrido el plazo de prescripción, siempre que no constituya dispensa o exención no permitida ni sea contraria a la igualdad o interés público.',
          'Rectificación de errores materiales, de hecho o aritméticos (art. 109.2): en cualquier momento.'
        ]
      },
      {
        title: '2. Fin de la vía administrativa y recursos administrativos',
        content:
          'Ponen fin a la vía administrativa (art. 114 LPAC): resoluciones de recursos de alzada, resoluciones de órganos sin superior jerárquico, resoluciones sancionadoras o de responsabilidad patrimonial, acuerdos/pactos finalizadores, y en Andalucía los actos enumerados en el art. 112 LAJA (los de la Presidencia, Consejo de Gobierno, Consejeros salvo previsión legal de alzada, Viceconsejeros y titulares de órganos directivos centrales en materia de personal o cuando resuelvan por delegación de órgano que agota vía, y los de máximos órganos de Agencias cuando sus estatutos lo prevean).',
        table: {
          headers: ['Recurso', 'Objeto', 'Plazo interposición', 'Plazo resolución y silencio'],
          rows: [
            ['Alzada (arts. 121-122)', 'Actos que NO ponen fin a la vía administrativa (ante el mismo órgano o el superior jerárquico)', '1 mes (acto expreso); en cualquier momento desde día siguiente al silencio (acto presunto)', '3 meses. Silencio NEGATIVO (salvo doble silencio alzada contra silencio inicial)'],
            ['Potestativo de Reposición (arts. 123-124)', 'Actos que SÍ ponen fin a la vía administrativa (ante el mismo órgano)', '1 mes (acto expreso); en cualquier momento desde día siguiente al silencio (acto presunto)', '1 mes. Silencio siempre NEGATIVO'],
            ['Extraordinario de Revisión (arts. 125-126)', 'Actos firmes en vía administrativa por 4 causas tasadas (error hecho documental, aparición documentos esenciales, documentos/testimonios falsos por sentencia firme, prevaricación/cohecho/violencia por sentencia firme)', '4 años (causa 1ª error de hecho) / 3 meses desde conocimiento documentos o firmeza sentencia (causas 2ª, 3ª y 4ª)', '3 meses. Silencio NEGATIVO']
          ]
        }
      },
      {
        title: '3. La Jurisdicción Contencioso-Administrativa (Ley 29/1998 LJCA)',
        content:
          'El orden jurisdiccional contencioso-administrativo conoce de las pretensiones deducidas en relación con la actuación de las Administraciones Públicas sujeta al Derecho Administrativo, disposiciones generales inferiores a la ley, decretos legislativos cuando excedan límites de delegación, inactividad y vía de hecho (arts. 1-2 LJCA). Se estructura en Juzgados de lo Contencioso-Administrativo, Juzgados Centrales, Salas de los TSJ (TSJA en Andalucía), Sala de la Audiencia Nacional y Sala Tercera del Tribunal Supremo.',
        keyPoints: [
          'Plazo general de interposición del recurso contencioso-administrativo (art. 46 LJCA): 2 meses desde notificación/publicación de acto expreso o disposición; 6 meses en actos presuntos (aunque la jurisprudencia del TC y TS admite interposición sin sujeción a plazo en silencio negativo); 2 meses en lesividad desde día siguiente a la declaración.',
          'Procedimiento abreviado (art. 78 LJCA): ante los Juzgados (y Centrales) para cuestiones de personal que no afecten al nacimiento/extinción de la relación de servicio de funcionarios de carrera, extranjería, inadmisión de asilo político, disciplina deportiva en dopaje y cuantías que no superen 30.000 euros.',
          'Recurso de casación ante el TS (art. 86-93 LJCA): basado en el "interés casacional objetivo para la formación de jurisprudencia", sin cuantía mínima tras la reforma de 2015.'
        ]
      }
    ],
    andalusiaSpecifics:
      'En Andalucía debe memorizarse el art. 112 LAJA: ponen fin a la vía administrativa los actos de la Presidencia, del Consejo de Gobierno y de sus Comisiones Delegadas, los de las personas titulares de las Consejerías (salvo que una ley prevea recurso ante el Consejo de Gobierno), los de Viceconsejeros/Secretarios Generales/Directores Generales en materia de personal y en general los dictados por delegación de órganos cuyas resoluciones agoten la vía.',
    examTrapsAndHighYield: [
      'TRAMPA: La revisión de oficio del art. 106 LPAC exige dictamen FAVORABLE (vinculante) del Consejo de Estado o Consejo Consultivo autonómico; no basta con que sea preceptivo.',
      'TRAMPA: El plazo de interposición de los recursos de alzada y reposición frente a actos PRESUNTOS es "en cualquier momento a partir del día siguiente a aquel en que, de acuerdo con su normativa específica, se produzcan los efectos del silencio" (desde 2015 ya NO son 3 meses).',
      'Contra la resolución de un recurso de alzada NO cabe ningún otro recurso administrativo, salvo el extraordinario de revisión cuando concurra alguna de sus cuatro causas (art. 122.3 LPAC).',
      'La interposición de cualquier recurso administrativo NO suspende por sí sola la ejecución del acto impugnado (art. 117.1 LPAC), salvo que el órgano competente acuerde la suspensión (silencio positivo a los 30 días desde la entrada en el registro del órgano competente para decidir sobre la suspensión, art. 117.3).',
      'En el procedimiento abreviado del art. 78 LJCA, el umbral de cuantía es hasta 30.000 euros.'
    ],
    flashcards: [
      {
        front: '¿Qué plazo tiene la Administración para declarar lesivo un acto anulable favorable (art. 107 LPAC) y cuándo caduca el expediente?',
        back: 'No podrá adoptarse una vez transcurridos 4 años desde que se dictó el acto administrativo; el procedimiento de lesividad caduca a los 6 meses desde su iniciación.'
      },
      {
        front: '¿En qué plazo se entiende concedida la suspensión de la ejecución solicitada en un recurso administrativo (art. 117.3 LPAC)?',
        back: 'Transcurrido 1 mes (o 30 días según redacción literal art. 117.3: "un mes") desde que la solicitud de suspensión haya tenido entrada en el registro electrónico de la Administración competente para decidir sin haberse dictado y notificado resolución expresa.'
      },
      {
        front: '¿Cuál es el umbral económico del procedimiento abreviado en la LJCA (art. 78)?',
        back: 'Asuntos cuya cuantía no supere los 30.000 euros (además de cuestiones de personal salvo nacimiento/extinción relación de servicio de funcionarios de carrera, extranjería, asilo y dopaje).'
      },
      {
        front: '¿Qué actos agotan la vía administrativa en Andalucía según el art. 112 LAJA respecto al personal?',
        back: 'Además de los del Presidente, Consejo de Gobierno y Consejeros, las resoluciones de Viceconsejeros, Secretarios Generales y Directores Generales en materia de personal (salvo que expresamente se prevea alzada).'
      }
    ]
  },
  {
    id: 'C17',
    code: 17,
    part: 'comun',
    block: 'Bloque III · Derecho Administrativo, Contratos y Actividad Administrativa',
    officialTitle:
      'Contratos del Sector Público (I): Ley 9/2017 (LCSP). Ámbito subjetivo, calificación de los contratos y contratos SARA. El órgano de contratación en la Junta de Andalucía (Decreto 39/2011). Capacidad y solvencia.',
    examWeight: 'MUY ALTA',
    estimatedStudyMinutes: 90,
    executiveSummary:
      'La Ley 9/2017, de 8 de noviembre, de Contratos del Sector Público (LCSP), transpone las Directivas 2014/23/UE y 2014/24/UE, imponiendo los principios de libertad de acceso, publicidad, transparencia, igualdad y no discriminación, integridad y eficiencia. Su ámbito subjetivo (art. 3) distingue tres círculos concéntricos: Sector Público, Poderes Adjudicadores y Administraciones Públicas. Define los cinco contratos típicos (obras, concesión de obras, concesión de servicios, suministro y servicios) y los contratos sujetos a regulación armonizada (SARA). En Andalucía, el Decreto 39/2011 ordena la estructura orgánica de contratación, mesas y registro de contratos.',
    normativeAndStandards: [
      'Ley 9/2017, de 8 de noviembre, de Contratos del Sector Público (LCSP): arts. 1-37 y 61-98.',
      'Decreto 39/2011, de 22 de febrero, por el que se establece la organización administrativa para la gestión de la contratación de la Administración de la Junta de Andalucía y sus entidades instrumentales.',
      'Reglamentos Delegados UE sobre actualización de umbrales SARA (2024-2025: 5.538.000 € / 221.000 € / 143.000 €).'
    ],
    sections: [
      {
        title: '1. Ámbito subjetivo de la LCSP (art. 3): tres círculos',
        content:
          'El nivel de intensidad de la LCSP varía según la naturaleza de la entidad contratante: todas las entidades del Sector Público (círculo más amplio), los Poderes Adjudicadores (círculo intermedio) y las Administraciones Públicas (círculo más estricto).',
        keyPoints: [
          'Administraciones Públicas (art. 3.2): AGE, CCAA, Entidades Locales, entidades gestoras/servicios comunes de la Seguridad Social, organismos autónomos (agencias administrativas en JA), universidades públicas, autoridades administrativas independientes y consorcios/otras entidades de derecho público no financiadas mayoritariamente por ingresos de mercado.',
          'Poderes Adjudicadores (art. 3.3): todas las AAPP + fundaciones públicas + mutuas colaboradoras de la Seguridad Social + cualquier otra entidad con personalidad jurídica propia creada específicamente para satisfacer necesidades de interés general que no tengan carácter industrial o mercantil, siempre que un poder adjudicador financie mayoritariamente su actividad, controle su gestión o nombre a más de la mitad de su órgano de administración (ej. agencias públicas empresariales o sociedades mercantiles no mercantiles en sentido estricto).',
          'Resto de entes del Sector Público no poder adjudicador (art. 3.1): ej. sociedades mercantiles públicas con carácter industrial o mercantil.'
        ]
      },
      {
        title: '2. Calificación de los contratos y contratos SARA (arts. 12-27)',
        content:
          'Los contratos del sector público se califican como contratos administrativos (celebrados por una AP y pertenecientes a los tipos típicos o declarados administrativos especiales, regidos por Derecho Administrativo y jurisdicción contencioso-administrativa) o contratos privados (los celebrados por entidades que no sean AAPP y determinados contratos de AAPP como servicios financieros o suscripciones, regidos en preparación y adjudicación por LCSP —actos separables— y en efectos y extinción por Derecho privado).',
        table: {
          headers: ['Tipo de Contrato (LCSP)', 'Umbral SARA 2024-2025 (IVA excluido)', 'Nota distintiva'],
          rows: [
            ['Obras y Concesión de Obras / Concesión de Servicios', '≥ 5.538.000 €', 'En concesiones hay transferencia del riesgo operacional al concesionario'],
            ['Suministros y Servicios (AGE y organismos vinculados)', '≥ 143.000 €', 'Incluye compra, arrendamiento financiero o con opción de compra'],
            ['Suministros y Servicios (CCAA, Entidades Locales y resto poderes adjudicadores)', '≥ 221.000 €', 'Contratos de servicios del Anexo IV (sociales, sanitarios, etc.): ≥ 750.000 €']
          ]
        }
      },
      {
        title: '3. Órgano de contratación en la Junta de Andalucía (Decreto 39/2011)',
        content:
          'En la Administración de la Junta de Andalucía, los órganos de contratación son las personas titulares de las Consejerías y de la Presidencia/Dirección de las Agencias (con posibles delegaciones en órganos directivos y territoriales). El Decreto 39/2011 regula la Comisión Consultiva de Contratación Pública (órgano colegiado consultivo en materia de contratación pública adscrito a la Consejería competente en Hacienda), las Mesas de Contratación (asistencia técnica al órgano de contratación en la valoración de ofertas, formadas por Presidente, al menos cuatro vocales incluidos un Letrado del Gabinete Jurídico y un representante de la Intervención, y un Secretario) y el Registro de Contratos y el Registro de Licitadores de la Comunidad Autónoma de Andalucía.',
        keyPoints: [
          'En contratos de especial cuantía o alcance puede requerirse autorización previa del Consejo de Gobierno (ej. gastos plurianuales fuera de límites o contratos de cuantía superior al límite fijado en la Ley del Presupuesto de la JA, tradicionalmente ≥ 12.000.000 €).'
        ]
      },
      {
        title: '4. Capacidad, prohibiciones y solvencia de los licitadores (arts. 65-98 LCSP)',
        content:
          'Solo podrán contratar con el sector público las personas naturales o jurídicas, españolas o extranjeras, que tengan plena capacidad de obrar, no estén incursas en prohibición de contratar (art. 71: condenas firmes, no estar al corriente de obligaciones tributarias o con la Seguridad Social, incumplimiento cuota reserva 2% discapacidad en empresas ≥ 50 trabajadores o falta de plan de igualdad en empresas ≥ 50 trabajadores) y acrediten su solvencia económica y financiera y técnica o profesional (o la clasificación exigible).',
        keyPoints: [
          'Clasificación empresarial (art. 77): es EXIGIBLE y obligatoria únicamente en contratos de OBRAS cuyo valor estimado sea igual o superior a 500.000 euros; en contratos de servicios NO es exigible la clasificación (aunque sirve como medio alternativo para acreditar la solvencia si está dentro del grupo correspondiente).'
        ]
      }
    ],
    andalusiaSpecifics:
      'En Andalucía, el Decreto 39/2011 regula la Comisión Consultiva de Contratación Pública y la composición obligatoria de las Mesas de Contratación (con presencia preceptiva de un representante del Gabinete Jurídico y otro de la Intervención General de la Junta). La plataforma electrónica de contratación es SIREC (Sistema de Relaciones Electrónicas en materia de Contratación).',
    examTrapsAndHighYield: [
      'TRAMPA: Los umbrales SARA se calculan siempre por el VALOR ESTIMADO del contrato (SIN IVA), no por el presupuesto base de licitación (con IVA).',
      'TRAMPA: En contratos de SERVICIOS, la clasificación empresarial NUNCA es obligatoria (ni siquiera por encima de 500.000 €); únicamente es obligatoria en contratos de OBRAS con valor estimado ≥ 500.000 € (art. 77.1 LCSP).',
      'El orden jurisdiccional contencioso-administrativo conoce de preparación y adjudicación incluso en contratos privados de Poderes Adjudicadores, mientras que efectos y extinción de los contratos privados corresponden al orden CIVIL (art. 27 LCSP).',
      'Los contratos de servicios que implican prestaciones directas a favor de la ciudadanía SIN transferencia del riesgo operacional son contratos de servicios (art. 312), NO concesiones de servicios (art. 15).',
      'El Decreto 39/2011 exige que en las Mesas de Contratación de la JA figuren necesariamente un representante del Gabinete Jurídico y otro de la Intervención General.'
    ],
    flashcards: [
      {
        front: '¿Cuándo es obligatoria la clasificación de empresas según el art. 77 LCSP?',
        back: 'Únicamente en los contratos de obras cuyo valor estimado sea igual o superior a 500.000 euros.'
      },
      {
        front: '¿Cuál es el umbral SARA de suministros y servicios para las Comunidades Autónomas (2024-2025)?',
        back: '221.000 euros de valor estimado (IVA excluido), frente a los 143.000 € de la AGE y los 5.538.000 € en obras y concesiones.'
      },
      {
        front: '¿Qué dos vocales técnicos son siempre obligatorios en una Mesa de Contratación de la Junta de Andalucía (Decreto 39/2011)?',
        back: 'Un Letrado/representante del Gabinete Jurídico de la Junta de Andalucía y un representante de la Intervención General de la Junta.'
      },
      {
        front: '¿Qué diferencia a una concesión de servicios (art. 15) de un contrato de servicios (art. 17)?',
        back: 'La transferencia del riesgo operacional al concesionario en la explotación del servicio.'
      }
    ]
  },
  {
    id: 'C18',
    code: 18,
    part: 'comun',
    block: 'Bloque III · Derecho Administrativo, Contratos y Actividad Administrativa',
    officialTitle:
      'Contratos del Sector Público (II): invalidez, preparación y procedimientos de adjudicación. Criterios de adjudicación. Ejecución, modificación, suspensión y extinción. El Recurso Especial en Materia de Contratación.',
    examWeight: 'MUY ALTA',
    estimatedStudyMinutes: 95,
    executiveSummary:
      'El ciclo contractual en la LCSP comprende las fases de preparación (expediente, pliegos de cláusulas administrativas particulares y prescripciones técnicas), selección y adjudicación mediante diversos procedimientos (abierto —ordinario, simplificado y supersimplificado—, restringido, con negociación, diálogo competitivo y asociación para la innovación) conforme a criterios vinculados a la mejor relación calidad-precio. Durante la ejecución, la Administración goza de prerrogativas (interpretación, modificación, suspensión y resolución) bajo el principio de riesgo y ventura del contratista. Frente a los principales actos contractuales cabe el Recurso Especial en Materia de Contratación (REMC, arts. 44-60), resuelto en Andalucía por el TARCJA.',
    normativeAndStandards: [
      'Ley 9/2017, de 8 de noviembre (LCSP): arts. 38-60 (invalidez y REMC), 115-213 (preparación, adjudicación, ejecución, modificación y extinción).',
      'Decreto 332/2011, de 2 de noviembre, por el que se crea el Tribunal Administrativo de Recursos Contractuales de la Junta de Andalucía (TARCJA).'
    ],
    sections: [
      {
        title: '1. Invalidez, preparación y contrato menor',
        content:
          'Los contratos son inválidos cuando concurran causas de Derecho Civil o de invalidez administrativa: nulidad de pleno derecho (art. 39 LCSP: causas del art. 47.1 LPAC, falta de capacidad/solvencia, carencia o insuficiencia de crédito salvo emergencia, falta de publicación en perfil/DOUE o adjudicación con incumplimiento grave del plazo suspensivo del REMC) y anulabilidad (art. 40 LCSP). La preparación exige expediente de contratación justificando necesidad e idoneidad (art. 116), aprobación del gasto y de los pliegos (PCAP y PPT).',
        keyPoints: [
          'Contrato menor (art. 118 LCSP): valor estimado inferior a 40.000 € en obras, o inferior a 15.000 € en suministros o servicios. No puede tener una duración superior a un año ni ser objeto de prórroga; requiere informe del órgano de contratación justificando la necesidad y que no se está alterando el objeto para evitar los umbrales (el límite acumulativo por contratista fue flexibilizado por el RDL 3/2020).'
        ]
      },
      {
        title: '2. Procedimientos y criterios de adjudicación',
        content:
          'La adjudicación ordinaria se realiza mediante procedimiento abierto o restringido (art. 131.2), garantizando el principio de mejor relación calidad-precio (art. 145) combinando criterios cualitativos (calidad, características sociales/ambientales, experiencia del personal) y económicos.',
        table: {
          headers: ['Procedimiento', 'Características y umbrales LCSP'],
          rows: [
            ['Abierto ordinario (arts. 156-158)', 'Todo empresario interesado puede presentar proposición, quedando excluida toda negociación'],
            ['Abierto simplificado (art. 159.1)', 'Obras ≤ 2.000.000 €; suministros/servicios ≤ umbral SARA (221k/143k). Criterios evaluables por juicio de valor ≤ 25% (≤ 45% en prestaciones intelectuales). Inscripción obligatoria en ROLECE/Registro JA.'],
            ['Abierto supersimplificado (art. 159.6)', 'Obras < 80.000 €; suministros/servicios < 60.000 € (salvo prestaciones intelectuales). Sin garantía definitiva ni mesa obligatoria; criterios 100% automáticos/fórmulas.'],
            ['Restringido (arts. 160-165)', 'Solo presentan proposición los empresarios previamente seleccionados por su solvencia (mínimo 5 candidatos)'],
            ['Con negociación / Negociado sin publicidad (arts. 166-171)', 'Licitación con negociación en supuestos tasados (diseño/soluciones innovadoras, ofertas irregulares previas); sin publicidad por imperiosa urgencia o exclusividad técnica/artística'],
            ['Diálogo competitivo y Asociación para la innovación', 'Para contratos complejos donde no es posible definir medios técnicos a priori, o para I+D de soluciones no existentes en el mercado']
          ]
        }
      },
      {
        title: '3. Ejecución, modificación, suspensión y extinción',
        content:
          'La ejecución del contrato se realiza a riesgo y ventura del contratista (art. 197), salvo fuerza mayor en contratos de obras (art. 239). La Administración conserva las prerrogativas de interpretar el contrato, resolver dudas, modificarlo por razones de interés público, suspenderlo y acordar su resolución (art. 190).',
        keyPoints: [
          'Modificaciones previstas en los pliegos (art. 204): hasta un máximo del 20% del precio inicial.',
          'Modificaciones no previstas en los pliegos (art. 205): solo por prestaciones adicionales indispensables o circunstancias imprevisibles, siempre que no alteren la naturaleza global del contrato y no excedan, aislada o conjuntamente, el 50% del precio inicial (IVA excluido).',
          'Suspensión (art. 208): obliga a indemnizar daños y perjuicios efectivamente sufridos; si la suspensión excede de determinados plazos (4 meses en iniciación o 8 meses en ejecución de obras/servicios según tipo), constituye causa de resolución.',
          'Extinción (arts. 209-213): por cumplimiento (recepción formal en 1 mes) o por resolución (muerte/incapacidad contratista, concurso con apertura fase liquidación, mutuo acuerdo, demora, incumplimiento obligación esencial).'
        ]
      },
      {
        title: '4. El Recurso Especial en Materia de Contratación (REMC, arts. 44-60)',
        content:
          'Es un recurso administrativo especial, potestativo y gratuito previo a la vía contencioso-administrativa, que garantiza una revisión rápida por un órgano independiente (en la Administración de la Junta de Andalucía, el TARCJA).',
        keyPoints: [
          'Contratos incluidos (art. 44.1): obras y concesiones con valor estimado > 3.000.000 €; suministros y servicios con valor estimado > 100.000 €; acuerdos marco/SDA de dichos importes; contratos subvencionados y encargos a medios propios que superen esos umbrales.',
          'Actos recurribles (art. 44.2): anuncios y pliegos, actos de trámite cualificados (admisión/exclusión), acuerdos de adjudicación, modificaciones contractuales que debieron ser nueva licitación, formalización de encargos a medios propios y acuerdos de rescate de concesiones.',
          'Plazo de interposición: 15 días hábiles. Si el acto recurrido es la ADJUDICACIÓN, la interposición produce automáticamente la SUSPENSIÓN de la tramitación del procedimiento hasta su resolución (art. 53).'
        ]
      }
    ],
    andalusiaSpecifics:
      'El Tribunal Administrativo de Recursos Contractuales de la Junta de Andalucía (TARCJA, Decreto 332/2011) es el órgano colegiado especializado adscrito a la Consejería competente en materia de Hacienda que conoce de los REMC en el ámbito de la JA, sus entidades instrumentales, universidades públicas andaluzas y corporaciones locales que no creen tribunal propio.',
    examTrapsAndHighYield: [
      'TRAMPA: El umbral para interponer el REMC en suministros y servicios es > 100.000 € (NO el umbral SARA de 143k/221k), y en obras/concesiones es > 3.000.000 € (NO el SARA de 5.538.000 €).',
      'TRAMPA: En el procedimiento abierto supersimplificado (art. 159.6), el umbral en obras es < 80.000 € (NO ≤ 80.000 €) y en suministros/servicios < 60.000 €, quedando excluidos los contratos de prestaciones de carácter intelectual.',
      'El límite máximo de modificaciones previstas en pliegos (art. 204) es del 20% del precio inicial; el de modificaciones no previstas (art. 205) es del 50% del precio inicial (IVA excluido).',
      'La interposición del REMC SOLO produce la suspensión automática del procedimiento cuando el acto impugnado es la ADJUDICACIÓN (art. 53 LCSP).',
      'En los contratos basados en prestaciones de carácter intelectual, los criterios relacionados con la calidad deben representar al menos el 51% de la puntuación asignable (art. 145.4 LCSP).'
    ],
    flashcards: [
      {
        front: '¿Qué umbrales de valor estimado dan acceso al Recurso Especial en Materia de Contratación (art. 44 LCSP)?',
        back: 'Obras y concesiones > 3.000.000 €; suministros y servicios > 100.000 €.'
      },
      {
        front: '¿Cuál es el plazo general para interponer el REMC y cuándo suspende automáticamente el procedimiento?',
        back: '15 días hábiles; solo produce suspensión automática cuando el acto recurrido es el acuerdo de adjudicación (art. 53 LCSP).'
      },
      {
        front: '¿Cuál es el porcentaje máximo de modificación del precio inicial para modificaciones previstas (art. 204) y no previstas (art. 205)?',
        back: '20% del precio inicial en modificaciones previstas en los pliegos; 50% del precio inicial (IVA excluido) en modificaciones no previstas.'
      },
      {
        front: '¿Cuáles son los importes máximos de un contrato menor (art. 118 LCSP) y su duración máxima?',
        back: 'Valor estimado inferior a 40.000 € en obras e inferior a 15.000 € en suministros y servicios; duración máxima 1 año sin posibilidad de prórroga.'
      }
    ]
  }
];
