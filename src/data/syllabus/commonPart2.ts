import type { SyllabusTopic } from '../../types/ope';

export const COMMON_TOPICS_2: SyllabusTopic[] = [
  {
    id: 'C19',
    code: 19,
    part: 'comun',
    block: 'Bloque III · Derecho Administrativo, Contratos y Actividad Administrativa',
    officialTitle:
      'La responsabilidad patrimonial de las Administraciones Públicas (Leyes 39 y 40/2015). La potestad sancionadora: principios y procedimiento sancionador.',
    examWeight: 'MUY ALTA',
    estimatedStudyMinutes: 85,
    executiveSummary:
      'La responsabilidad patrimonial garantiza la reparación integral de las lesiones que los particulares sufran en sus bienes o derechos como consecuencia del funcionamiento normal o anormal de los servicios públicos, salvo fuerza mayor (art. 106.2 CE y arts. 32-37 LRJSP), tramitándose conforme a las especialidades de la LPAC. Por su parte, la potestad sancionadora (art. 25 CE y arts. 25-31 LRJSP) somete la facultad punitiva administrativa a los principios de legalidad, irretroactividad favorable, tipicidad, culpabilidad, proporcionalidad, prescripción y non bis in idem, exigiendo un procedimiento garantista con separación orgánica entre fase instructora y sancionadora.',
    normativeAndStandards: [
      'CE 1978: arts. 25 y 106.2.',
      'Ley 40/2015 (LRJSP): arts. 25-31 (potestad sancionadora) y arts. 32-37 (responsabilidad patrimonial).',
      'Ley 39/2015 (LPAC): especialidades procedimentales en materia sancionadora y de responsabilidad patrimonial (arts. 61, 63, 64, 65, 67, 81, 85, 89, 90, 91).'
    ],
    sections: [
      {
        title: '1. Responsabilidad patrimonial de las Administraciones Públicas (LRJSP y LPAC)',
        content:
          'El sistema español configura una responsabilidad directa y objetiva de la Administración, al margen de culpa subjetiva del funcionario, siempre que concurra una lesión antijurídica (que el particular no tenga el deber jurídico de soportar), un daño efectivo, evaluable económicamente e individualizado en relación con una persona o grupo, y una relación de causalidad con el funcionamiento normal o anormal del servicio público. Quedan excluidos los daños derivados de fuerza mayor (causa externa imprevisible e irresistible), pero sí resultan indemnizables los derivados de caso fortuito (interno al servicio).',
        keyPoints: [
          'Plazo de prescripción del derecho a reclamar (art. 67.1 LPAC): 1 año desde producido el hecho o acto lesivo, o desde que se manifieste su efecto lesivo; en daños físicos o psíquicos, desde la curación o la determinación del alcance de las secuelas.',
          'Procedimiento (arts. 81 y 91 LPAC): plazo máximo de resolución de 6 meses; transcurrido sin resolución expresa, el silencio es desestimatorio. Es preceptivo el informe del servicio cuyo funcionamiento causó la lesión (en plazo de 10 días) y dictamen del Consejo de Estado u órgano consultivo autonómico cuando las indemnizaciones superen 50.000 € en el ámbito estatal o la cuantía fijada por la normativa autonómica (en Andalucía, Ley 4/2005 del Consejo Consultivo).',
          'Responsabilidad concurrente (art. 33 LRJSP): solidaria si deriva de fórmulas conjuntas de actuación.',
          'Acción de regreso (art. 36 LRJSP): una vez indemnizados los lesionados, la Administración exigirá de oficio a sus autoridades y personal la responsabilidad en que hubieran incurrido por dolo, o culpa o negligencia graves.'
        ]
      },
      {
        title: '2. Principios de la potestad sancionadora (arts. 25-31 LRJSP)',
        content:
          'La potestad sancionadora exige previa atribución expresa por norma con rango de ley y está proscrita respecto de sanciones que impliquen privación de libertad (art. 25.3 CE). Los principios sustantivos regulados en la LRJSP aseguran el paralelismo garantista con el Derecho Penal.',
        table: {
          headers: ['Principio (LRJSP)', 'Contenido esencial'],
          rows: [
            ['Legalidad (art. 25)', 'Reserva de ley para atribuir la potestad; su ejercicio corresponde a órganos expresamente competentes'],
            ['Irretroactividad (art. 26)', 'Aplican disposiciones vigentes al producirse los hechos, salvo que las posteriores favorezcan al presunto infractor (retroactividad favorable incluso en sanciones pendientes de cumplimiento)'],
            ['Tipicidad (art. 27)', 'Solo constituyen infracciones las vulneraciones previstas como tales en una Ley; prohibida la analogía; reglamentos solo pueden introducir especificaciones sin constituir nuevas infracciones'],
            ['Responsabilidad (art. 28)', 'Solo sancionables personas físicas, jurídicas y grupos/entidades cuando una ley les reconozca capacidad de obrar, a título de dolo o culpa'],
            ['Proporcionalidad (art. 29)', 'Idoneidad y adecuación entre gravedad del hecho y sanción; la multa nunca puede resultar más beneficiosa para el infractor que cumplir la norma'],
            ['Prescripción (art. 30)', 'Por defecto (si la ley sectorial no fija otros): infracciones muy graves 3 años, graves 2 años, leves 6 meses; sanciones muy graves 3 años, graves 2 años, leves 1 año'],
            ['Concurrencia / Non bis in idem (art. 31)', 'No pueden sancionarse hechos ya sancionados penal o administrativamente cuando exista identidad de sujeto, hecho y fundamento']
          ]
        }
      },
      {
        title: '3. Especialidades del procedimiento sancionador (LPAC)',
        content:
          'El procedimiento sancionador se inicia siempre de oficio (art. 63 LPAC) por acuerdo del órgano competente, garantizando la debida separación entre la fase instructora y la sancionadora, que se encomiendan a órganos distintos (art. 63.1). En ningún caso podrá imponerse una sanción sin haber tramitado el oportuno procedimiento.',
        keyPoints: [
          'Reducciones voluntarias en sanciones pecuniarias (art. 85 LPAC): si el infractor reconoce su responsabilidad, puede resolverse aplicando al menos un 20% de reducción; el pago voluntario anticipado implica otra reducción de al menos el 20% (acumulables hasta un mínimo del 40%, condicionado al desistimiento o renuncia de cualquier acción o recurso en vía administrativa).',
          'Ejecutividad de la resolución sancionadora (art. 90.3 LPAC): la resolución que ponga fin al procedimiento será ejecutiva cuando no quepa contra ella ningún recurso ordinario en vía administrativa (es decir, tras resolverse la alzada si procedía o al dictarse si agota vía).'
        ]
      }
    ],
    andalusiaSpecifics:
      'En Andalucía, la responsabilidad patrimonial exige dictamen del Consejo Consultivo de Andalucía conforme al art. 17.10 de la Ley 4/2005 (en cuantías que alcanzan el umbral legal fijado autonómica y estatalmente), y la resolución de estos expedientes corresponde a las Consejerías o Consejo de Gobierno según cuantía (art. 114 LPAC y LAJA).',
    examTrapsAndHighYield: [
      'TRAMPA: La Administración responde por caso fortuito (riesgo interno del servicio), pero NO por fuerza mayor (evento externo imprevisible e irresistible), ni por daños derivados de hechos que no se hubiesen podido prever o evitar según el estado de los conocimientos de la ciencia o técnica existentes en el momento (art. 34.1 LRJSP).',
      'TRAMPA: El plazo supletorio de prescripción de las infracciones LEVES es de 6 MESES, mientras que el de las sanciones LEVES es de 1 AÑO (art. 30 LRJSP).',
      'Las resoluciones sancionadoras NO son ejecutivas hasta que pongan fin a la vía administrativa (mientras quepa recurso de alzada ordinario, no pueden ejecutarse, art. 90.3 LPAC).',
      'La acción de regreso contra el funcionario (art. 36 LRJSP) es OBLIGATORIA cuando este actuó con dolo, culpa o negligencia graves, una vez indemnizado el particular.',
      'El silencio administrativo en procedimientos de responsabilidad patrimonial es siempre NEGATIVO transcurridos 6 meses (art. 24.1 y 91.3 LPAC).'
    ],
    flashcards: [
      {
        front: '¿Cuál es el plazo de prescripción por defecto de infracciones y sanciones leves según el art. 30 LRJSP?',
        back: 'Infracciones leves: 6 meses. Sanciones leves: 1 año (muy graves 3 años y graves 2 años en ambos casos).'
      },
      {
        front: '¿Qué porcentajes mínimos de reducción contempla el art. 85 LPAC por reconocimiento y pago voluntario?',
        back: 'Al menos un 20% por reconocimiento de responsabilidad y al menos un 20% por pago voluntario anticipado (acumulables, mínimo 40%), implicando renuncia a recursos en vía administrativa.'
      },
      {
        front: '¿Cuándo prescribe la acción para reclamar responsabilidad patrimonial y cuál es el sentido del silencio?',
        back: 'Prescribe al año de producido el hecho o manifestado su efecto lesivo (o curación/secuelas en daños físicos/psíquicos). El silencio a los 6 meses es desestimatorio.'
      },
      {
        front: '¿En qué casos puede la Administración exigir responsabilidad patrimonial a su propio personal?',
        back: 'Mediante acción de regreso obligatoria tras indemnizar al particular, cuando la autoridad o empleado público haya incurrido en dolo, o culpa o negligencia graves (art. 36 LRJSP).'
      }
    ]
  },
  {
    id: 'C20',
    code: 20,
    part: 'comun',
    block: 'Bloque III · Derecho Administrativo, Contratos y Actividad Administrativa',
    officialTitle:
      'El servicio público. Formas de gestión directa e indirecta de los servicios públicos. Régimen jurídico de las concesiones.',
    examWeight: 'ALTA',
    estimatedStudyMinutes: 70,
    executiveSummary:
      'La actividad prestacional o de servicio público comprende aquellas actividades de titularidad administrativa destinadas a satisfacer necesidades colectivas de forma regular y continua, pudiendo reservarse al sector público recursos o servicios esenciales mediante ley (art. 128.2 CE). La prestación admite modalidades de gestión directa (a través de la propia organización administrativa o entes instrumentales públicos) y de gestión indirecta (singularmente mediante el contrato de concesión de servicios regulado en la LCSP Ley 9/2017, caracterizado por la transferencia del riesgo operacional al concesionario). En el ámbito local, el art. 85 LBRL sistematiza estas formas bajo criterios de sostenibilidad y eficiencia.',
    normativeAndStandards: [
      'CE 1978: art. 128.2.',
      'Ley 9/2017 (LCSP): arts. 15, 284-297 (concesión de servicios) y 312 (servicios con prestaciones directas a la ciudadanía).',
      'Ley 7/1985 (LBRL): arts. 85-86 (gestión de servicios públicos locales).',
      'Ley 9/2007 (LAJA): arts. 50-81 (entidades instrumentales en Andalucía).'
    ],
    sections: [
      {
        title: '1. Concepto, caracteres del servicio público y reserva (art. 128.2 CE)',
        content:
          'El servicio público en sentido estricto supone la asunción de una actividad por la Administración (publicatio) para garantizar su prestación universal bajo los principios de continuidad, regularidad, igualdad de acceso, adaptabilidad (mutabilidad) y equilibrio económico. El art. 128.2 CE reconoce la iniciativa pública en la actividad económica y permite reservar al sector público recursos o servicios esenciales mediante Ley, especialmente en caso de monopolio.',
        keyPoints: [
          'Distinción frente a los Servicios de Interés Económico General (SIEG) del Derecho de la UE (art. 106.2 TFUE): actividades económicas sometidas a obligaciones de servicio público en mercados liberalizados (energía, telecomunicaciones, transporte).',
          'En la esfera local, el art. 86.2 LBRL declara la reserva a favor de las Entidades Locales de actividades esenciales como el abastecimiento domiciliario y depuración de aguas, recogida/tratamiento de residuos y transporte público de viajeros.'
        ]
      },
      {
        title: '2. Formas de gestión directa e indirecta',
        content:
          'Una vez asumida la titularidad del servicio, la Administración decide su forma de gestión conforme a criterios de eficiencia y sostenibilidad financiera. En el ámbito local (art. 85.2 LBRL), debe justificarse que la fórmula elegida resulta más sostenible y eficiente que las restantes.',
        table: {
          headers: ['Modalidad', 'Fórmulas concretas', 'Notas jurídicas clave'],
          rows: [
            ['Gestión directa', 'Por la propia entidad (centralizada o desconcentrada); Organismo Autónomo / Agencia Administrativa; Entidad Pública Empresarial / Agencia Pública Empresarial; Sociedad mercantil de capital íntegramente público', 'No implica contrato público externo. Si se emplean sociedades mercantiles o entidades empresariales debe acreditarse mayor sostenibilidad y eficiencia (art. 85.2 LBRL).'],
            ['Gestión indirecta', 'Contrato de concesión de servicios (art. 15 LCSP); Contrato de servicios que conlleve prestaciones directas a la ciudadanía (art. 312 LCSP)', 'La antigua figura del concierto/gestión interesada desapareció como tipo autónomo en la LCSP 2017, integrándose según exista o no transferencia de riesgo operacional.']
          ]
        }
      },
      {
        title: '3. La concesión de servicios en la LCSP (arts. 284-297)',
        content:
          'El contrato de concesión de servicios encomienda a título oneroso a uno o varios empresarios la gestión de un servicio cuya prestación sea competencia de la Administración, consistiendo la contrapartida en el derecho a explotar el servicio (o ese derecho acompañado de un precio), transfiriendo al concesionario el riesgo operacional (riesgo de demanda, de suministro o ambos, art. 14.4 y 15 LCSP). La duración debe ser limitada, calculándose en función de la recuperación razonable de las inversiones (regla general máx. 25 años en servicios no sanitarios o 40 años si comprende ejecución de obras y explotación; 10 años en sanitarios si no hay obras).',
        keyPoints: [
          'Potestades administrativas en la concesión: dirigir e inspeccionar el servicio, imponer penalidades, modificar por interés público las características del servicio (ius variandi, con compensación para restablecer el equilibrio económico-financiero si rompe la economía del contrato), decretar el secuestro o intervención temporal por incumplimiento grave o fuerza mayor, y acordar el rescate por razones de interés público.',
          'Reversión (art. 291 LCSP): finalizado el plazo concesional, el servicio y las obras e instalaciones afectas que deban pasar a la Administración revertirán a esta en buen estado de conservación y libres de cargas.'
        ]
      }
    ],
    andalusiaSpecifics:
      'En la Administración de la Junta de Andalucía, la gestión directa descentralizada de servicios públicos se canaliza a través de las Agencias previstas en la LAJA (administrativas, públicas empresariales y de régimen especial) y las sociedades mercantiles participadas íntegramente o mayoritariamente por el sector público andaluz, además de los encargos a medios propios personificados (art. 32 LCSP).',
    examTrapsAndHighYield: [
      'TRAMPA: La LCSP de 2017 SUPRIMIÓ el antiguo "contrato de gestión de servicios públicos" (que incluía concesión, gestión interesada, concierto y sociedad de economía mixta) y lo sustituyó por la CONCESIÓN DE SERVICIOS (si hay transferencia de riesgo operacional) o el CONTRATO DE SERVICIOS del art. 312 (si no hay riesgo operacional).',
      'TRAMPA: No pueden ser objeto de concesión de servicios aquellos que impliquen ejercicio de la AUTORIDAD INHERENTE a los poderes públicos (art. 284.1 LCSP).',
      'El restablecimiento del equilibrio económico del contrato de concesión (art. 290.4 LCSP) procede cuando la Administración modifique el servicio por interés público, o por actuaciones de la Administración determinantes de ruptura sustancial de la economía del contrato, o por fuerza mayor.',
      'El secuestro o intervención de la concesión es una medida TEMPORAL para asegurar la continuidad del servicio ante incumplimiento grave o incapacidad transitoria del concesionario, mientras que el rescate supone la EXTINCIÓN anticipada de la concesión asumiendo la Administración la gestión directa.',
      'En el ámbito local (art. 85.2 LBRL), las formas de gestión directa por entidad pública empresarial o sociedad mercantil solo pueden adoptarse si queda acreditado en memoria justificativa que son más sostenibles y eficientes que la gestión por la propia entidad o por organismo autónomo.'
    ],
    flashcards: [
      {
        front: '¿Qué elemento define al contrato de concesión de servicios frente a un contrato de servicios ordinario en la LCSP?',
        back: 'La transferencia del riesgo operacional al concesionario (riesgo de demanda y/o suministro), de modo que no esté garantizada la recuperación de las inversiones.'
      },
      {
        front: '¿Qué servicios no pueden prestarse mediante concesión de servicios según el art. 284.1 LCSP?',
        back: 'Los que impliquen el ejercicio de la autoridad inherente a los poderes públicos.'
      },
      {
        front: '¿Cuál es la diferencia entre secuestro y rescate de una concesión?',
        back: 'El secuestro (o intervención) es temporal y mantiene vigente la concesión sustituyendo provisionalmente la gestión; el rescate extingue anticipadamente la concesión por razones de interés público indemnizando al concesionario.'
      },
      {
        front: '¿Qué establece el art. 128.2 CE respecto al servicio público?',
        back: 'Reconoce la iniciativa pública en la actividad económica y permite reservar al sector público recursos o servicios esenciales mediante Ley, especialmente en caso de monopolio.'
      }
    ]
  },
  {
    id: 'C21',
    code: 21,
    part: 'comun',
    block: 'Bloque III · Derecho Administrativo, Contratos y Actividad Administrativa',
    officialTitle:
      'La expropiación forzosa: concepto, sujetos y causa expropiandi. Procedimiento general, procedimiento de urgencia y derecho de reversión.',
    examWeight: 'ALTA',
    estimatedStudyMinutes: 85,
    executiveSummary:
      'El art. 33.3 CE garantiza que nadie puede ser privado de sus bienes y derechos sino por causa justificada de utilidad pública o interés social, mediante la correspondiente indemnización y de conformidad con lo dispuesto por las leyes. La Ley de Expropiación Forzosa de 16 de diciembre de 1954 (LEF) y su Reglamento (1957) configuran una potestad pública ejercitable por las Administraciones territoriales, articulada en un requisito previo (declaración de utilidad pública o interés social), un procedimiento ordinario en tres piezas (necesidad de ocupación, determinación del justo precio y pago/toma de posesión), un procedimiento excepcional de urgencia (art. 52 LEF) donde la ocupación precede al justiprecio, y la garantía restitutoria del derecho de reversión (arts. 54-55 LEF).',
    normativeAndStandards: [
      'CE 1978: art. 33.3 y art. 149.1.18ª (legislación sobre expropiación forzosa es competencia exclusiva del Estado).',
      'Ley de Expropiación Forzosa de 16 de diciembre de 1954 (LEF) y Reglamento de Expropiación Forzosa (Decreto de 26 de abril de 1957).',
      'En Andalucía: Decreto 85/2004, de 2 de marzo, regulador de las Comisiones Provinciales de Valoraciones.'
    ],
    sections: [
      {
        title: '1. Sujetos, objeto y causa expropiandi',
        content:
          'La expropiación comprende cualquier forma de privación singular de la propiedad privada o de derechos o intereses patrimoniales legítimos (art. 1 LEF). Requiere siempre como presupuesto previo la declaración de utilidad pública o interés social (causa expropiandi, arts. 9-14 LEF), que en obras públicas ordinarias se entiende implícita en la aprobación de los planes de obras y servicios.',
        keyPoints: [
          'Expropiante: titular de la potestad expropiatoria. Únicamente las Administraciones territoriales (Estado, CCAA, Provincia y Municipio, art. 2.1 LEF).',
          'Beneficiario: sujeto que representa el interés público o social que insta la expropiación y adquiere el bien pagando el justiprecio (puede coincidir con el expropiante o ser otra entidad pública, concesionario o particular por interés social).',
          'Expropiado: propietario de la cosa o titular del derecho objeto de expropiación (con quien se entienden las actuaciones, y en su defecto el Ministerio Fiscal si es desconocido/incapaz).'
        ]
      },
      {
        title: '2. Procedimiento general de expropiación',
        content:
          'Declarada la causa expropiandi, el procedimiento general se desarrolla en tres fases sucesivas. El acuerdo de necesidad de ocupación inicia propiamente el expediente expropiatorio (art. 21 LEF).',
        table: {
          headers: ['Fase', 'Trámites y plazos clave (LEF)', 'Órganos y garantías'],
          rows: [
            ['1. Necesidad de ocupación (arts. 15-23)', 'Relación de bienes, información pública 15 días, resolución en 20 días', 'Concretar bienes estrictamente indispensables; cabe recurso de alzada (10 días) con efecto suspensivo en vía administrativa según art. 22 LEF (y revisión contenciosa)'],
            ['2. Determinación del justo precio (arts. 24-47)', 'Pieza separada individual; intento mutuo acuerdo en 15 días; Hoja de aprecio del expropiado (20 días) y de la Administración (20 días); si no hay acuerdo, resuelve el Jurado Provincial de Expropiación (o Comisión Provincial de Valoraciones en Andalucía)', 'Se añade un 5% como premio de afección (art. 47 LEF). Los criterios de valoración del suelo se rigen por el TRLSRU (RDL 7/2015).'],
            ['3. Pago y toma de posesión (arts. 48-53)', 'Plazo máximo de pago: 6 meses (exento de impuestos y gravámenes); consignación en Caja General de Depósitos si rehúsa cobro o hay litigio', 'Efectuado el pago o consignación, puede ocuparse la finca e inscribirse en el Registro de la Propiedad.']
          ]
        }
      },
      {
        title: '3. Procedimiento de urgencia (art. 52 LEF), demora y retasación',
        content:
          'Excepcionalmente, mediante acuerdo del Consejo de Ministros o del Consejo de Gobierno de la Comunidad Autónoma, podrá declararse urgente la ocupación de los bienes afectados para la realización de una obra o finalidad determinada. Esto invierte el orden ordinario: se ocupa primero y se fija el justiprecio definitivo después.',
        keyPoints: [
          'Fases art. 52 LEF: 1) Declaración de urgente ocupación (lleva implícita la necesidad de ocupación); 2) Levantamiento del Acta Previa a la Ocupación (notificada con 8 días de antelación); 3) Formulación de hojas de depósito previo a la ocupación e indemnización por perjuicios de rápida ocupación; 4) Consignación/pago de depósito previo e indemnizaciones y ocupación inmediata (en 15 días máx.); 5) Tramitación posterior de la pieza de justiprecio.',
          'Garantías frente al retraso: intereses de demora por retraso en fijación del justiprecio (art. 56, pasados 6 meses desde iniciación del expediente expropiatorio) y por retraso en el pago (art. 57, pasados 6 meses desde la fijación definitiva del justiprecio); retasación (art. 58, si transcurren 4 años sin hacerse efectivo o consignarse el justiprecio, exigiendo nueva valoración).'
        ]
      },
      {
        title: '4. El derecho de reversión (arts. 54-55 LEF)',
        content:
          'Si no se ejecutare la obra o no se estableciere el servicio que motivó la expropiación, si hubiera alguna parte sobrante de los bienes expropiados, o si desapareciese la afectación, el expropiado o sus causahabientes podrán recobrar la totalidad o parte sobrante mediante el abono de su justa indemnización (actualización del justiprecio o nueva valoración si sufrió alteración cualitativa).',
        keyPoints: [
          'Exclusiones de reversión (art. 54.2 LEF): cuando simultáneamente a la desafectación del fin se acuerde justificadamente una nueva afectación a otro fin declarado de utilidad pública o interés social; o cuando la afectación al fin expropiatorio se hubiere prolongado efectivamente durante 10 años.',
          'Plazos para ejercerla (art. 54.3 LEF): 3 meses desde que la Administración notifique el exceso, desafectación o propósito de no ejecutar. En defecto de notificación: cuando hayan transcurrido 5 años desde la toma de posesión sin iniciarse la obra/servicio; cuando hayan pasado 2 años desde la suspensión de actuaciones sin reanudarse; o sin límite de 5 años si excede sobrante, con un límite máximo absoluto de 20 años desde la toma de posesión.'
        ]
      }
    ],
    andalusiaSpecifics:
      'La competencia legislativa sobre expropiación forzosa es exclusiva del Estado (art. 149.1.18ª CE), pero la Junta de Andalucía ejerce la potestad expropiatoria ejecutiva en sus materias competenciales: el Consejo de Gobierno declara la urgente ocupación (art. 52 LEF) y las Comisiones Provinciales de Valoraciones (Decreto 85/2004) sustituyen en Andalucía a los Jurados Provinciales de Expropiación en las expropiaciones autonómicas y locales.',
    examTrapsAndHighYield: [
      'TRAMPA: El art. 33.3 CE dice "mediante la correspondiente indemnización", NO exige necesariamente que sea "previa" (como demostró la constitucionalidad del procedimiento de urgencia del art. 52 LEF donde el pago definitivo es posterior a la ocupación).',
      'TRAMPA: La reversión NO procede si la afectación al fin que motivó la expropiación se prolongó efectivamente durante 10 AÑOS o más (art. 54.2.b LEF).',
      'El premio de afección es siempre el 5% del importe del justiprecio (art. 47 LEF).',
      'La retasación procede cuando transcurren 4 AÑOS (no 2) desde la fijación del justiprecio sin haberse hecho efectivo el pago o consignación (art. 58 LEF).',
      'En Andalucía, el órgano valorador equivalente al Jurado Provincial de Expropiación para expropiaciones de la Junta y Entidades Locales es la Comisión Provincial de Valoraciones (Decreto 85/2004).'
    ],
    flashcards: [
      {
        front: '¿Cuándo caduca o se excluye el derecho de reversión por mantenimiento del fin expropiatorio (art. 54.2 LEF)?',
        back: 'Cuando la afectación al fin que justificó la expropiación o a otro declarado de utilidad pública se prolongue efectivamente durante 10 años desde la terminación de la obra o implantación del servicio.'
      },
      {
        front: '¿Qué es la retasación y tras qué plazo procede según el art. 58 LEF?',
        back: 'El derecho del expropiado a exigir una nueva valoración del bien cuando transcurren 4 años desde la fijación del justiprecio sin que se haya pagado o consignado.'
      },
      {
        front: '¿Quién declara la urgente ocupación del art. 52 LEF en las expropiaciones de la Junta de Andalucía?',
        back: 'El Consejo de Gobierno de la Junta de Andalucía, llevando implícita la declaración de necesidad de ocupación.'
      },
      {
        front: '¿Qué porcentaje supone el premio de afección del art. 47 LEF?',
        back: 'El 5% sobre el importe definitivo del justiprecio (en compensación por el valor afectivo).'
      }
    ]
  },
  {
    id: 'C22',
    code: 22,
    part: 'comun',
    block: 'Bloque III · Derecho Administrativo, Contratos y Actividad Administrativa',
    officialTitle:
      'Los bienes de la Administración: Ley 33/2003 (LPAP) y Ley 4/1986 del Patrimonio de la Comunidad Autónoma de Andalucía. Dominio público y bienes patrimoniales. El Inventario General.',
    examWeight: 'ALTA',
    estimatedStudyMinutes: 80,
    executiveSummary:
      'El patrimonio de las Administraciones Públicas se integra por el conjunto de sus bienes y derechos, clasificados constitucionalmente (art. 132 CE) y legalmente (Ley 33/2003 LPAP y Ley 4/1986 del Patrimonio de Andalucía) en bienes de dominio público o demaniales y bienes de dominio privado o patrimoniales. Los bienes demaniales, vinculados al uso general o al servicio público, gozan de un régimen exorbitante de inalienabilidad, imprescriptibilidad e inembargabilidad. El tráfico patrimonial comprende las operaciones de afectación, desafectación, mutación demanial y adscripción, así como el régimen de autorizaciones y concesiones demaniales, potestades de defensa y el control mediante el Inventario General.',
    normativeAndStandards: [
      'CE 1978: art. 132.',
      'Ley 33/2003, de 3 de noviembre, del Patrimonio de las Administraciones Públicas (LPAP, carácter básico en parte).',
      'Ley 4/1986, de 5 de mayo, del Patrimonio de la Comunidad Autónoma de Andalucía, y su Reglamento (Decreto 276/1987).'
    ],
    sections: [
      {
        title: '1. Clasificación y régimen constitucional (art. 132 CE, LPAP y Ley 4/1986)',
        content:
          'Los bienes de las Administraciones Públicas se dividen en bienes demaniales (dominio público) y bienes patrimoniales (dominio privado), excluyéndose de la LPAP y de la Ley 4/1986 el dinero, los valores, los créditos y los demás recursos financieros de la Hacienda Pública. Son de dominio público los bienes afectos al uso general o al servicio público y los que así declare expresamente una ley (ej. dominio público marítimo-terrestre, hidráulico). Los bienes patrimoniales son los que, siendo de titularidad pública, no tienen carácter demanial.',
        table: {
          headers: ['Característica', 'Bienes de Dominio Público (Demaniales)', 'Bienes Patrimoniales'],
          rows: [
            ['Principios del art. 132 CE', 'Inalienables, imprescriptibles e inembargables', 'Enajenables (previo procedimiento), prescriptibles por terceros, inembargables si están materialmente afectados a un servicio público o función pública (art. 30.3 LPAP)'],
            ['Afectación / Desafectación', 'Adquieren demanialidad por afectación (expresa, implícita o presunta); pierden demanialidad por desafectación (siempre expresa salvo excepciones legales)', 'Régimen de explotación y enajenación sometido a concurrencia pública como regla general'],
            ['Recuperación de oficio (art. 55 LPAP)', 'En cualquier tiempo (sin límite temporal)', 'Solo dentro del plazo de 1 año desde el día siguiente al de la usurpación (pasado el año, vía judicial civil)']
          ]
        }
      },
      {
        title: '2. Dinámica patrimonial y utilización de los bienes demaniales',
        content:
          'La dinámica demanial gira en torno a la afectación (vinculación de un bien patrimonial al uso general o servicio público), desafectación (desvinculación convirtiéndose en patrimonial), mutación demanial (cambio de afectación de un fin público o sujeto público a otro sin perder carácter demanial) y adscripción (asignación de bienes a organismos públicos o agencias para su gestión sin pérdida de titularidad por la Administración matriz).',
        keyPoints: [
          'Uso común general (art. 85 LPAP): corresponde por igual y de forma indistinta a todos los ciudadanos sin título habilitante (ej. circular por calles o playas).',
          'Uso común especial: concurren circunstancias de peligrosidad, intensidad de uso o preferencia, requiriendo autorización administrativa (o licencia).',
          'Uso privativo (art. 86 LPAP): ocupa una porción del dominio público de modo que limita o excluye la utilización por los demás interesados. Requiere AUTORIZACIÓN si se realiza con instalaciones desmontables o bienes muebles por duración no superior a 4 años; requiere CONCESIÓN DEMANIAL si dura más de 4 años o exige obras o instalaciones fijas (duración máxima 75 años incluidas prórrogas, art. 93.3 LPAP).'
        ]
      },
      {
        title: '3. Prerrogativas de defensa y Patrimonio de Andalucía (Ley 4/1986)',
        content:
          'La LPAP y la Ley 4/1986 dotan a la Administración de cuatro potestades de autotutela sobre su patrimonio: investigación de bienes cuya titularidad no conste de modo cierto, deslinde en vía administrativa de límites imprecisos (inscribible en el Registro de la Propiedad), recuperación de oficio de la posesión indebidamente perdida, y desahucio administrativo para recuperar bienes demaniales cuando decaiga el título de ocupación.',
        keyPoints: [
          'Ley 4/1986 del Patrimonio de Andalucía: atribuye la gestión y administración superior del patrimonio a la Consejería competente en materia de Hacienda (a través de la Dirección General de Patrimonio), sin perjuicio de competencias específicas de Consejo de Gobierno y Parlamento (ej. enajenación de inmuebles de cuantía elevada requiere autorización del Consejo de Gobierno o Ley del Parlamento si excede el umbral fijado en la Ley del Presupuesto —en Ley 4/1986 el umbral histórico es 20 millones € para autorización parlamentaria y 6 millones € Consejo de Gobierno según actualizaciones presupuestarias—).',
          'Inventario General de Bienes y Derechos de la Comunidad Autónoma de Andalucía (art. 14 Ley 4/1986): instrumento único y permanente llevado por la Dirección General de Patrimonio donde constan todos los bienes y derechos de dominio público y privado de la JA y sus agencias.'
        ]
      }
    ],
    andalusiaSpecifics:
      'En la Junta de Andalucía, la gestión del patrimonio se rige por la Ley 4/1986 y su Reglamento (Decreto 276/1987), residenciando el control en el Inventario General de Bienes y Derechos de la CAA (integrado hoy en la plataforma corporativa patrimonial) bajo la Dirección General de Patrimonio de la Consejería de Hacienda.',
    examTrapsAndHighYield: [
      'TRAMPA: La recuperación de oficio de bienes DEMANIALES puede ejercerse en CUALQUIER TIEMPO; la de bienes PATRIMONIALES solo dentro del plazo de 1 AÑO desde la usurpación (art. 55.2 y 55.3 LPAP).',
      'TRAMPA: La inembargabilidad alcanza NO solo a los bienes de dominio público, sino también a los bienes PATRIMONIALES que se encuentren materialmente afectados a un servicio público o a una función pública (art. 30.3 LPAP y STC 166/1998).',
      'El uso privativo de bienes demaniales con instalaciones desmontables por ≤ 4 años requiere AUTORIZACIÓN; si supera los 4 años o requiere obras fijas exige CONCESIÓN DEMANIAL (máximo 75 años incluidas prórrogas, art. 93.3 LPAP).',
      'La mutación demanial cambia el fin público o el órgano/entidad pública titular de la afectación SIN que el bien pierda su naturaleza demanial (no requiere desafectación previa).',
      'La Ley 4/1986 excluye de su ámbito el dinero, valores, créditos y recursos financieros de la Hacienda de la Junta (regulados por el TRLGHP).'
    ],
    flashcards: [
      {
        front: '¿Qué tres notas constitucionales definen a los bienes de dominio público según el art. 132.1 CE?',
        back: 'Inalienabilidad, imprescriptibilidad e inembargabilidad.'
      },
      {
        front: '¿Cuál es el plazo para ejercer la potestad de recuperación de oficio sobre bienes demaniales vs patrimoniales?',
        back: 'Sobre demaniales: en cualquier tiempo. Sobre patrimoniales: en el plazo de 1 año contado desde el día siguiente al de producirse la usurpación (art. 55 LPAP).'
      },
      {
        front: '¿Cuándo exige el uso privativo del dominio público concesión demanial en lugar de autorización (art. 86 LPAP)?',
        back: 'Cuando la ocupación se realice con obras o instalaciones fijas, o cuando siendo con instalaciones desmontables su duración exceda de 4 años.'
      },
      {
        front: '¿Qué órgano gestiona el Inventario General de Bienes y Derechos de la Comunidad Autónoma de Andalucía?',
        back: 'La Consejería competente en materia de Hacienda, a través de la Dirección General de Patrimonio (Ley 4/1986).'
      }
    ]
  },
  {
    id: 'C23',
    code: 23,
    part: 'comun',
    block: 'Bloque III · Derecho Administrativo, Contratos y Actividad Administrativa',
    officialTitle:
      'La actividad subvencionadora de la Junta de Andalucía y sus Agencias: Ley 38/2003 (LGS), Título VII del TRLGHP y Decreto 282/2010. BDNS y BDSJA.',
    examWeight: 'MUY ALTA',
    estimatedStudyMinutes: 85,
    executiveSummary:
      'La subvención es toda disposición dineraria realizada por una Administración Pública a favor de personas públicas o privadas, sin contraprestación directa, sujeta al cumplimiento de un determinado objetivo, proyecto o actividad de utilidad pública o interés social (art. 2 LGS). Se rige por la normativa básica estatal (Ley 38/2003, General de Subvenciones, LGS) y en Andalucía por el Título VII del TRLGHP (Decreto Legislativo 1/2010) y el Decreto 282/2010, de 4 de mayo (Reglamento de los Procedimientos de Concesión de Subvenciones de la AJA). La transparencia se canaliza mediante la Base de Datos Nacional de Subvenciones (BDNS) y la Base de Datos de Subvenciones de la Junta de Andalucía (BDSJA).',
    normativeAndStandards: [
      'Ley 38/2003, de 17 de noviembre, General de Subvenciones (LGS) y su Reglamento (RD 887/2006).',
      'Decreto Legislativo 1/2010, de 2 de marzo (TRLGHP): Título VII (arts. 113-129, De las subvenciones).',
      'Decreto 282/2010, de 4 de mayo, por el que se aprueba el Reglamento de los Procedimientos de Concesión de Subvenciones de la Administración de la Junta de Andalucía.'
    ],
    sections: [
      {
        title: '1. Concepto, principios y régimen competencial en Andalucía',
        content:
          'Los principios rectores de la gestión subvencional son publicidad, transparencia, concurrencia, objetividad, igualdad y no discriminación, eficacia en el cumplimiento de objetivos y eficiencia en la asignación de recursos públicos (art. 8.3 LGS). Quedan excluidas del concepto de subvención las prestaciones de la Seguridad Social, las pensiones asistenciales, las bonificaciones fiscales y las aportaciones dinerarias entre Administraciones para financiar globalmente su actividad.',
        keyPoints: [
          'Órganos competentes para aprobar bases reguladoras y conceder en la JA (arts. 115 y 118 TRLGHP): las personas titulares de las Consejerías aprueban las bases reguladoras mediante Orden (previos informes preceptivos de la IGJA, Gabinete Jurídico y Secretaría General Técnica); la concesión corresponde a los titulares de Consejerías y a la Presidencia/Dirección de las Agencias (y al Consejo de Gobierno cuando la subvención de concesión directa supere determinados umbrales o sea excepcional).',
          'Regla de pago anticipado en Andalucía (art. 124 TRLGHP): con carácter general no se podrá abonar al beneficiario un importe superior al 50% de la subvención antes de justificar previamente los pagos anteriores, salvo excepciones establecidas en la Ley del Presupuesto o bases reguladoras (ej. entidades sin ánimo de lucro, corporaciones locales o cuantías ≤ 6.000 €).'
        ]
      },
      {
        title: '2. Procedimientos de concesión: concurrencia competitiva y concesión directa',
        content:
          'El procedimiento ordinario de concesión es el de concurrencia competitiva (art. 22.1 LGS), mediante comparación de las solicitudes presentadas para establecer una prelación según criterios objetivos de valoración fijados en las bases reguladoras. Como novedad autonómica muy consolidada, el Decreto 282/2010 contempla las convocatorias en concurrencia NO competitiva (cuando se conceden en atención a la mera concurrencia de una determinada situación en el perceptor, sin necesidad de establecer comparación entre solicitudes, hasta agotar el crédito).',
        table: {
          headers: ['Procedimiento', 'Normativa', 'Supuestos y características'],
          rows: [
            ['Ordinario de concurrencia competitiva', 'Art. 22.1 LGS / Cap. II Decreto 282/2010', 'Iniciación siempre de oficio mediante convocatoria publicada en BOJA (extracto vía BDNS). Comparación y prelación de solicitudes.'],
            ['Reglado en concurrencia no competitiva', 'Art. 120.1 TRLGHP / Cap. III Decreto 282/2010', 'Concesión sin comparación entre solicitudes si cumplen requisitos, por orden de entrada hasta agotamiento presupuestario.'],
            ['Concesión directa (excepcional)', 'Art. 22.2 LGS / Cap. IV Decreto 282/2010', '1) Nominativas en el Presupuesto; 2) Imposición legal; 3) Carácter excepcional por razones acreditadas de interés público, social, económico o humanitario.']
          ]
        }
      },
      {
        title: '3. Justificación, reintegro, control y BDNS / BDSJA',
        content:
          'El beneficiario debe cumplir el objetivo y justificar los gastos en el plazo establecido (cuenta justificativa con aportación de justificantes de gasto, módulos o estados contables). El incumplimiento total o parcial de obligaciones, la obtención falseando condiciones o el exceso de financiación respecto al coste real determinan el reintegro de las cantidades percibidas más el interés de demora.',
        keyPoints: [
          'Prescripción del derecho de la Administración a reconocer o liquidar el reintegro (art. 39 LGS): 4 años desde el vencimiento del plazo de presentación de la justificación.',
          'Plazo máximo para resolver el procedimiento de reintegro (art. 42.4 LGS): 12 meses desde la fecha del acuerdo de iniciación (si transcurre sin resolver, se produce la caducidad del procedimiento).',
          'BDNS (Base de Datos Nacional de Subvenciones, gestionada por la IGAE) y BDSJA (Base de Datos de Subvenciones de la Junta de Andalucía, gestionada por la IGJA/Consejería Hacienda): operan como sistema nacional/autonómico de publicidad y transparencia; las convocatorias deben remitirse primero a la BDNS que traslada el extracto al BOJA para su publicación (art. 20.8 LGS).'
        ]
      }
    ],
    andalusiaSpecifics:
      'En Andalucía destacan: 1) la distinción del art. 120.1 TRLGHP y Decreto 282/2010 entre concurrencia competitiva y concurrencia no competitiva; 2) el límite general del 50% de pago anticipado previo a justificación (art. 124 TRLGHP); 3) las bases reguladoras tipo aprobadas por Orden de Presidencia/Hacienda; y 4) la integración de la BDSJA con la BDNS y el sistema GIRO.',
    examTrapsAndHighYield: [
      'TRAMPA: El procedimiento de reintegro de subvenciones caduca a los 12 MESES desde su iniciación (art. 42.4 LGS), mientras que el derecho a exigir el reintegro prescribe a los 4 AÑOS (art. 39 LGS).',
      'TRAMPA: En las convocatorias de subvenciones de la JA, el extracto de la convocatoria NO se envía directamente al BOJA por el órgano gestor, sino que se remite a través de la BDNS para su posterior publicación en el BOJA (art. 20.8 LGS).',
      'Las bases reguladoras de subvenciones en Andalucía son aprobadas por Orden de la persona titular de la Consejería correspondiente, previo informe preceptivo de la IGJA, Gabinete Jurídico y SGT (art. 118 TRLGHP).',
      'El silencio administrativo en los procedimientos de concesión de subvenciones es siempre DESESTIMATORIO (art. 25.5 LGS y art. 120.4 TRLGHP).',
      'La subcontratación de la actividad subvencionada por el beneficiario requiere autorización si supera el 20% del importe de la subvención y excede de 60.000 euros (art. 29.3 LGS).'
    ],
    flashcards: [
      {
        front: '¿Cuál es el plazo de prescripción del reintegro de subvenciones y el plazo máximo de resolución del expediente?',
        back: 'Prescripción: 4 años desde el vencimiento del plazo de justificación (art. 39 LGS). Resolución del procedimiento de reintegro: 12 meses (su vencimiento produce caducidad, art. 42.4 LGS).'
      },
      {
        front: '¿Qué límite general de pago previo a la justificación establece el art. 124 TRLGHP en Andalucía?',
        back: 'No podrá abonarse al beneficiario un importe superior al 50% de la subvención sin que se hayan justificado previamente los pagos anteriores (salvo excepciones como ≤ 6.000 € o previstas en Ley del Presupuesto).'
      },
      {
        front: '¿Cuál es el sentido del silencio en los procedimientos de concesión de subvenciones?',
        back: 'Desestimatorio (negativo) una vez transcurrido el plazo máximo sin haberse notificado resolución expresa.'
      },
      {
        front: '¿Qué son la BDNS y la BDSJA?',
        back: 'La Base de Datos Nacional de Subvenciones (estatal, gestionada por la IGAE) y la Base de Datos de Subvenciones de la Junta de Andalucía, que garantizan la publicidad y remiten extractos de convocatorias al BOJA.'
      }
    ]
  },
  {
    id: 'C24',
    code: 24,
    part: 'comun',
    block: 'Bloque IV · Función Pública y Hacienda Pública',
    officialTitle:
      'La Función Pública de la Junta de Andalucía: CE, TREBEP (RDL 5/2015) y Ley 5/2023, de 7 de junio, de la Función Pública de Andalucía. Clases de personal, grupos, provisión, carrera, evaluación del desempeño, situaciones, incompatibilidades y VI Convenio Colectivo del personal laboral.',
    examWeight: 'MUY ALTA',
    estimatedStudyMinutes: 110,
    executiveSummary:
      'La regulación del empleo público en la Junta de Andalucía se asienta en los arts. 23.2, 103.3 y 149.1.18ª CE, la normativa básica estatal del Texto Refundido del Estatuto Básico del Empleado Público (TREBEP, RDL 5/2015) y la nueva Ley 5/2023, de 7 de junio, de la Función Pública de Andalucía (que derogó la histórica Ley 6/1985). La Ley 5/2023 moderniza la gestión de recursos humanos mediante el personal directivo público profesional, la planificación estratégica, la evaluación obligatoria del desempeño, la carrera profesional horizontal y vertical, los sistemas de provisión y las situaciones administrativas. Completan el régimen las normas de incompatibilidades (Ley 53/1984 y Decreto 524/2008) y el VI Convenio Colectivo del Personal Laboral de la Administración de la Junta de Andalucía.',
    normativeAndStandards: [
      'CE 1978: arts. 23.2, 103.3 y 149.1.18ª.',
      'Real Decreto Legislativo 5/2015, de 30 de octubre (TREBEP).',
      'Ley 5/2023, de 7 de junio, de la Función Pública de Andalucía (LFPA).',
      'Ley 53/1984, de 26 de diciembre, de Incompatibilidades del personal al servicio de las Administraciones Públicas, y Decreto 524/2008, de 16 de diciembre.',
      'VI Convenio Colectivo del Personal Laboral de la Administración de la Junta de Andalucía.'
    ],
    sections: [
      {
        title: '1. Estructura de la Ley 5/2023 y clases de personal (art. 12 LFPA)',
        content:
          'La Ley 5/2023, de 7 de junio, de la Función Pública de Andalucía, se estructura en un Título Preliminar y nueve Títulos (178 artículos). Aplica al personal al servicio de la Administración de la Junta de Andalucía y de sus agencias administrativas y de régimen especial (así como en lo previsto a las agencias públicas empresariales y consorcios adscritos, respetando su normativa específica). El art. 12 clasifica a los empleados públicos en cuatro categorías tradicionales más la regulación diferenciada del personal directivo público profesional.',
        keyPoints: [
          'Personal funcionario de carrera: vinculado por relación estatutaria regulada por Derecho Administrativo para el desempeño de servicios profesionales retribuidos de carácter permanente.',
          'Personal funcionario interino (art. 10 TREBEP y art. 14 LFPA): nombrado por razones expresamente justificadas de necesidad y urgencia (plazas vacantes cuando no sea posible su cobertura por funcionarios de carrera —máx. 3 años—, sustitución transitoria de titulares, ejecución de programas temporales —máx. 3 años ampliable 12 meses—, o exceso/acumulación de tareas —máx. 9 meses dentro de un período de 18 meses—).',
          'Personal laboral (art. 15 LFPA): presta servicios retribuidos mediante contrato de trabajo en cualquiera de sus modalidades (fijo, por tiempo indefinido o temporal), rigiéndose en la JA por el VI Convenio Colectivo.',
          'Personal eventual (art. 16 LFPA): nombramiento y cese libres para funciones expresamente calificadas como de confianza o asesoramiento especial (su cese es automático al cesar la autoridad que lo nombró y no constituye mérito para acceso o promoción).',
          'Personal directivo público profesional (arts. 18-24 LFPA): gran novedad de la Ley 5/2023, desempeña funciones directivas profesionales previa acreditación de competencias y evaluación por resultados.'
        ]
      },
      {
        title: '2. Grupos de clasificación profesional, cuerpos y provisión de puestos',
        content:
          'El art. 76 TREBEP y la Ley 5/2023 ordenan los cuerpos y escalas de personal funcionario en grupos y subgrupos de clasificación profesional según la titulación académica exigida para el acceso.',
        table: {
          headers: ['Grupo / Subgrupo', 'Titulación exigida (art. 76 TREBEP / LFPA)', 'Cuerpos destacados en la Junta de Andalucía'],
          rows: [
            ['Grupo A · Subgrupo A1', 'Título universitario de Grado (o equivalente Licenciado/Ingeniero/Arquitecto; la ley puede exigir otro título universitario concreto)', 'Cuerpo Superior de Administradores (A1.1), Cuerpo Superior Facultativo (A1.2, incluye A1.2019 Informática), Cuerpo de Letrados, Cuerpo Superior de Inspección'],
            ['Grupo A · Subgrupo A2', 'Título universitario de Grado (o Diplomado/Ingeniero Técnico)', 'Cuerpo de Gestión Administrativa (A2.1), Cuerpo de Técnicos de Grado Medio (A2.2)'],
            ['Grupo B', 'Título de Técnico Superior (Formación Profesional)', 'Cuerpos de Técnicos Superiores especialistas'],
            ['Grupo C · Subgrupo C1', 'Título de Bachiller o Técnico', 'Cuerpo General de Administrativos (C1.1), Cuerpo de Ayudantes Técnicos'],
            ['Grupo C · Subgrupo C2', 'Título de Graduado en Educación Secundaria Obligatoria (ESO)', 'Cuerpo de Auxiliares Administrativos (C2.1)']
          ]
        },
        keyPoints: [
          'Reserva de funciones (art. 9.2 TREBEP y art. 13.2 LFPA): el ejercicio de las funciones que impliquen participación directa o indirecta en el ejercicio de potestades públicas o en la salvaguardia de los intereses generales corresponde exclusivamente a personal funcionario.',
          'Provisión de puestos de trabajo (Título VI LFPA): concurso (procedimiento normal de provisión, valorando méritos, competencias y resultados de evaluación del desempeño) y libre designación con convocatoria pública (puestos de especial responsabilidad y confianza). También contempla la movilidad voluntaria, redistribución, comisión de servicios (máx. 1 año prorrogable por otro año) y adscripción provisional.'
        ]
      },
      {
        title: '3. Carrera profesional, evaluación del desempeño y situaciones administrativas',
        content:
          'La Ley 5/2023 implanta plenamente en Andalucía la carrera profesional horizontal (progresión de tramos/grados sin necesidad de cambiar de puesto de trabajo), junto a la carrera vertical (ascenso en la estructura de puestos mediante provisión), la promoción interna vertical (acceso a subgrupo superior) y horizontal (a cuerpos del mismo subgrupo). Todas ellas se vinculan a la evaluación obligatoria y periódica del desempeño (Título V LFPA), que mide la conducta profesional y el rendimiento/logro de objetivos.',
        keyPoints: [
          'Situaciones administrativas del personal funcionario (art. 85 TREBEP y Título VII LFPA): 1) Servicio activo; 2) Servicios especiales (cargos públicos, diputados, altos cargos, reserva de puesto y cómputo a efectos de trienios/carrera); 3) Servicio en otras Administraciones Públicas; 4) Excedencia (voluntaria por interés particular —exige 5 años previos de servicios efectivos en el TREBEP o lo dispuesto en la LFPA—, voluntaria por agrupación familiar, por cuidado de familiares hasta 3 años, por razón de violencia de género o violencia sexual —6 primeros meses reserva puesto y 2 primeros meses retribuciones íntegras—, por razón de violencia terrorista, y excedencia voluntaria incentivada/prestación servicios sector público); 5) Suspensión de funciones (firme o provisional).'
        ]
      },
      {
        title: '4. Incompatibilidades (Ley 53/1984 y Decreto 524/2008) y VI Convenio Colectivo',
        content:
          'La Ley 53/1984 prohíbe desempeñar un segundo puesto de trabajo o actividad en el sector público (salvo excepciones tasadas como docencia universitaria asociada a tiempo parcial o investigación/consejos de administración con límites retributivos) y exige previa declaración o reconocimiento de compatibilidad para actividades privadas. En Andalucía, el Decreto 524/2008 atribuye la competencia para resolver los expedientes de compatibilidad a la Consejería competente en materia de Función Pública (Dirección General de Recursos Humanos y Función Pública / Secretaría General competente) y regula el procedimiento telemático.',
        keyPoints: [
          'VI Convenio Colectivo del Personal Laboral de la Administración de la Junta de Andalucía: clasifica al personal laboral en cinco grupos profesionales (Grupos I a V, equivalentes desde titulación universitaria superior/Grado en Grupo I hasta certificado de escolaridad/ESO en Grupo V) y regula categorías profesionales, movilidad, traslados, jornada, permisos y régimen disciplinario.'
        ]
      }
    ],
    andalusiaSpecifics:
      'La Ley 5/2023, de 7 de junio, de la Función Pública de Andalucía es una norma troncal nueva en el temario de 2024: sustituyó a la Ley 6/1985 e introdujo en Andalucía la figura del personal directivo público profesional, la carrera horizontal en tramos ligada a la evaluación obligatoria del desempeño y la modernización de los procesos selectivos.',
    examTrapsAndHighYield: [
      'TRAMPA: La Ley 5/2023 derogó la antigua Ley 6/1985 de Ordenación de la Función Pública de la Junta de Andalucía; no confundir referencias derogadas con los títulos y artículos vigentes de la Ley 5/2023.',
      'TRAMPA: El nombramiento de funcionario interino por exceso o acumulación de tareas tiene una duración máxima de 9 MESES dentro de un período de 18 MESES (art. 10.1.d TREBEP tras reforma de la Ley 20/2021), mientras que por vacante es máximo 3 años.',
      'La excedencia voluntaria por interés particular requiere haber prestado servicios efectivos en cualquiera de las Administraciones Públicas durante un mínimo de 5 AÑOS inmediatamente anteriores (art. 89.2 TREBEP; la LFPA concreta su régimen en Andalucía) y no conlleva reserva de puesto.',
      'En el VI Convenio Colectivo del Personal Laboral de la JA, el personal se estructura en 5 grupos profesionales (I a V), a diferencia de los subgrupos funcionariales A1, A2, B, C1 y C2.',
      'El desempeño de actividades privadas por un empleado público requiere en todo caso RECONOCIMIENTO PREVIO DE COMPATIBILIDAD (Decreto 524/2008 y Ley 53/1984).'
    ],
    flashcards: [
      {
        front: '¿Qué ley sustituyó a la Ley 6/1985 en la regulación de la Función Pública de Andalucía?',
        back: 'La Ley 5/2023, de 7 de junio, de la Función Pública de Andalucía.'
      },
      {
        front: '¿Cuáles son las duraciones máximas de los interinos por plaza vacante y por exceso/acumulación de tareas?',
        back: 'Plaza vacante: máximo 3 años. Exceso o acumulación de tareas: máximo 9 meses dentro de un período de 18 meses.'
      },
      {
        front: '¿Qué diferencia la carrera profesional horizontal de la carrera vertical en la Ley 5/2023?',
        back: 'La carrera horizontal consiste en la progresión de grados/tramos retributivos sin cambiar de puesto de trabajo (ligada a evaluación del desempeño y formación); la vertical es el ascenso en la estructura de puestos mediante concurso o libre designación.'
      },
      {
        front: '¿Qué norma regula en Andalucía las competencias y el procedimiento en materia de incompatibilidades?',
        back: 'El Decreto 524/2008, de 16 de diciembre (en desarrollo de la Ley estatal 53/1984).'
      }
    ]
  },
  {
    id: 'C25',
    code: 25,
    part: 'comun',
    block: 'Bloque IV · Función Pública y Hacienda Pública',
    officialTitle:
      'La Hacienda Pública en la Constitución. El Presupuesto de la Comunidad Autónoma de Andalucía (TRLGHP D.Leg 1/2010): contenido, estructura, clasificaciones, ciclo presupuestario, modificaciones presupuestarias, ejecución del gasto (A-D-O-P) y sistema GIRO.',
    examWeight: 'MUY ALTA',
    estimatedStudyMinutes: 105,
    executiveSummary:
      'La Constitución consagra los principios financieros de justicia tributaria y eficiencia del gasto (art. 31), reserva de ley presupuestaria y anualidad (art. 134) y estabilidad presupuestaria (art. 135). En Andalucía, el Texto Refundido de la Ley General de la Hacienda Pública de la Junta de Andalucía (TRLGHP, Decreto Legislativo 1/2010) regula el Presupuesto de la Comunidad Autónoma: su contenido (estados de gastos, estados de ingresos y presupuestos de entidades instrumentales), las tres clasificaciones del gasto (orgánica, económica y por programas), el ciclo anual, el régimen de modificaciones presupuestarias, las fases de ejecución del gasto (A-D-O-P) y su gestión en el sistema contable corporativo GIRO.',
    normativeAndStandards: [
      'CE 1978: arts. 31, 133, 134 y 135.',
      'Estatuto de Autonomía para Andalucía (LO 2/2007): Título VI (arts. 175-194).',
      'Decreto Legislativo 1/2010, de 2 de marzo, por el que se aprueba el Texto Refundido de la Ley General de la Hacienda Pública de la Junta de Andalucía (TRLGHP).',
      'Ley Orgánica 2/2012, de 27 de abril, de Estabilidad Presupuestaria y Sostenibilidad Financiera.'
    ],
    sections: [
      {
        title: '1. Principios constitucionales y concepto del Presupuesto en el TRLGHP',
        content:
          'El art. 31.2 CE exige una asignación equitativa de los recursos públicos bajo criterios de eficiencia y economía. El art. 135 CE impone el principio de estabilidad presupuestaria y la prioridad absoluta del pago de intereses y capital de la deuda pública. Según los arts. 31-34 TRLGHP, el Presupuesto de la Junta de Andalucía constituye la expresión cifrada, conjunta y sistemática de las obligaciones que como máximo pueden reconocer la Junta y sus entidades, y de los derechos que prevean liquidar durante el correspondiente ejercicio (año natural: 1 de enero a 31 de diciembre).',
        keyPoints: [
          'Principio de presupuesto bruto y no afectación: los derechos liquidados y las obligaciones reconocidas se aplicarán al presupuesto por su importe íntegro (art. 19 TRLGHP) y los recursos se destinan a satisfacer el conjunto de obligaciones salvo afectación legal.',
          'Prórroga automática (art. 190.4 EAA y art. 37 TRLGHP): si la Ley del Presupuesto no se aprueba antes del primer día del ejercicio económico correspondiente, se considerará automáticamente prorrogado el presupuesto del ejercicio inmediato anterior hasta la aprobación y publicación del nuevo en el BOJA.'
        ]
      },
      {
        title: '2. Estructura y clasificaciones presupuestarias (art. 34 TRLGHP)',
        content:
          'El estado de gastos del Presupuesto de la Junta se clasifica bajo un triple criterio —orgánico, económico y por programas— (además de la territorialización provincial de inversiones), mientras que el estado de ingresos se clasifica de forma orgánica y económica.',
        table: {
          headers: ['Capítulo', 'Clasificación Económica de GASTOS', 'Clasificación Económica de INGRESOS'],
          rows: [
            ['Cap. 1', 'Gastos de personal', 'Impuestos directos'],
            ['Cap. 2', 'Gastos corrientes en bienes y servicios', 'Impuestos indirectos'],
            ['Cap. 3', 'Gastos financieros', 'Tasas, precios públicos y otros ingresos'],
            ['Cap. 4', 'Transferencias corrientes', 'Transferencias corrientes'],
            ['Cap. 5', 'Fondo de contingencia y otros imprevistos', 'Ingresos patrimoniales'],
            ['Cap. 6', 'Inversiones reales', 'Enajenación de inversiones reales'],
            ['Cap. 7', 'Transferencias de capital', 'Transferencias de capital'],
            ['Cap. 8', 'Activos financieros', 'Activos financieros'],
            ['Cap. 9', 'Pasivos financieros', 'Pasivos financieros']
          ]
        },
        keyPoints: [
          'Clasificación orgánica: agrupa los créditos por Secciones (Consejerías, Parlamento, Deuda, etc.) y Servicios presupuestarios.',
          'Clasificación por programas: agrupa los créditos en función de los objetivos a conseguir (grupos de programas, funciones y programas presupuestarios).'
        ]
      },
      {
        title: '3. Ciclo presupuestario y modificaciones de crédito (arts. 35-51 TRLGHP)',
        content:
          'La Consejería competente en materia de Hacienda elabora el Anteproyecto de Ley del Presupuesto con los anteproyectos remitidos por las Consejerías y lo somete al Consejo de Gobierno. Este aprueba el Proyecto de Ley y debe remitirlo al Parlamento de Andalucía antes del 1 de noviembre de cada año (art. 190.2 EAA y art. 36 TRLGHP). Durante la ejecución (anual), los créditos tienen carácter limitativo y vinculante, pudiendo alterarse mediante las modificaciones presupuestarias legalmente tasadas.',
        keyPoints: [
          'Transferencias de crédito (art. 45 TRLGHP): traspasos entre distintos créditos del estado de gastos (limitaciones: no pueden minorar créditos ampliables ni extraordinarios, ni pasar de operaciones de capital a corrientes salvo excepciones).',
          'Créditos ampliables (art. 41): aquellos cuya cuantía puede incrementarse en función de la recaudación o necesidades legalmente previstas (ej. deuda pública, clases pasivas/pensiones).',
          'Generaciones de crédito (art. 46): incrementos motivados por ingresos no previstos o superiores a los contemplados (ej. transferencias finalistas del Estado o UE, reintegros).',
          'Incorporaciones de remanentes (art. 44): por regla general los créditos no comprometidos se anulan al cierre del ejercicio, salvo excepciones tasadas (créditos financiados con ingresos finalistas, créditos extraordinarios del último trimestre, etc.).',
          'Créditos extraordinarios y suplementos de crédito (art. 43): cuando haya de realizarse un gasto que no pueda demorarse y no exista crédito (extraordinario) o sea insuficiente y no ampliable (suplemento); requiere Ley del Parlamento (o autorización Consejo de Gobierno si se financia con Fondo de Contingencia o en agencias según norma).'
        ]
      },
      {
        title: '4. Fases de ejecución del gasto (A-D-O-P) y sistema GIRO',
        content:
          'La gestión del presupuesto de gastos se realiza en las fases sucesivas reguladas en el art. 52 TRLGHP, soportadas íntegramente en el sistema económico-financiero corporativo de la Junta de Andalucía denominado GIRO (Gestión Integral de Recursos Organizativos).',
        keyPoints: [
          'Fase A (Autorización del gasto): acto mediante el cual se acuerda la realización de un gasto determinado por una cuantía cierta o aproximada, reservando crédito presupuestario.',
          'Fase D (Disposición o compromiso del gasto): acto mediante el cual se acuerda, tras cumplir los trámites legales, la realización de gastos previamente autorizados por un importe exactamente determinado, vinculando a la Junta frente a terceros (ej. adjudicación de un contrato o resolución de concesión de subvención).',
          'Fase O (Reconocimiento de la obligación): acto por el que se declara la existencia de un crédito exigible contra la Hacienda de la Junta derivado de un gasto autorizado y comprometido, previa acreditación documental de la realización de la prestación o del derecho del acreedor (regla del servicio hecho).',
          'Fase P (Propuesta y Ordenación del pago y Pago material): la ordenación de pagos corresponde a la Tesorería General de la Junta de Andalucía (Consejería de Hacienda) mediante documentos contables en GIRO (documentos contables A, D, O, AD, ADO, ADOP).'
        ]
      }
    ],
    andalusiaSpecifics:
      'En la Junta de Andalucía el Proyecto de Ley del Presupuesto debe presentarse ante el Parlamento antes del 1 de noviembre (frente al 1 de octubre estatal del art. 134.3 CE), la liquidación se cierra a 31 de diciembre y la Cuenta General debe rendirse ante la Cámara de Cuentas antes del 31 de julio/septiembre según plazo estatutario/TRLGHP. Todo el ciclo se gestiona electrónicamente en el ERP corporativo GIRO.',
    examTrapsAndHighYield: [
      'TRAMPA: El Proyecto de Ley del Presupuesto de Andalucía debe remitirse al Parlamento ANTES DEL 1 DE NOVIEMBRE (art. 190.2 EAA), a diferencia de los PGE que deben presentarse ante el Congreso al menos tres meses antes de expirar los anteriores (antes del 1 de octubre, art. 134.3 CE).',
      'TRAMPA: El Capítulo 5 de gastos corresponde al FONDO DE CONTINGENCIA (desde la reforma para estabilidad presupuestaria), mientras que el Capítulo 5 de ingresos son los INGRESOS PATRIMONIALES.',
      'La fase "D" (Disposición o compromiso) es la que crea una relación jurídica vinculante frente a un tercero; la fase "A" (Autorización) es puramente interna de reserva de crédito.',
      'En GIRO existen documentos mixtos acumulados como "AD" (en contratos menores o concesión directa), "ADO" o "ADOP" (pagos simultáneos como nóminas o anticipos de caja fija).',
      'Las operaciones corrientes en gastos comprenden los Capítulos 1 a 4; el Fondo de Contingencia es el Capítulo 5; las operaciones de capital son los Capítulos 6 y 7; y las operaciones financieras los Capítulos 8 y 9.'
    ],
    flashcards: [
      {
        front: '¿Antes de qué fecha debe remitir el Consejo de Gobierno el Proyecto de Ley del Presupuesto al Parlamento de Andalucía?',
        back: 'Antes del 1 de noviembre de cada año (art. 190.2 EAA y art. 36 TRLGHP).'
      },
      {
        front: '¿Cuáles son las cuatro fases de ejecución del presupuesto de gastos según el art. 52 TRLGHP?',
        back: 'A (Autorización), D (Disposición o compromiso), O (Reconocimiento de la obligación) y P (Propuesta/Ordenación del pago y pago material).'
      },
      {
        front: '¿A qué corresponde el Capítulo 6 y el Capítulo 7 en el estado de gastos presupuestario?',
        back: 'Capítulo 6: Inversiones reales. Capítulo 7: Transferencias de capital (ambos conforman las operaciones de capital).'
      },
      {
        front: '¿Qué es GIRO en la Administración de la Junta de Andalucía?',
        back: 'El sistema de Gestión Integral de Recursos Organizativos que soporta la gestión presupuestaria, contable, patrimonial y de tesorería de la Junta de Andalucía.'
      }
    ]
  },
  {
    id: 'C26',
    code: 26,
    part: 'comun',
    block: 'Bloque IV · Función Pública y Hacienda Pública',
    officialTitle:
      'El control de la actividad financiera de la Comunidad Autónoma de Andalucía. El control interno: la Intervención General de la Junta de Andalucía (función interventora y control financiero permanente). El control externo: la Cámara de Cuentas de Andalucía y el Parlamento.',
    examWeight: 'ALTA',
    estimatedStudyMinutes: 75,
    executiveSummary:
      'El Título V del TRLGHP (arts. 85-96) articula el control interno de la actividad económico-financiera del sector público andaluz a través de la Intervención General de la Junta de Andalucía (IGJA), con plena autonomía funcional y orgánica en su ejercicio, desplegado mediante la función interventora (fiscalización previa de legalidad) y el control financiero permanente y auditoría pública. En el ámbito externo, el control corresponde a la Cámara de Cuentas de Andalucía (art. 130 EAA y Ley 1/1988), como órgano dependiente del Parlamento de Andalucía, así como al propio control político parlamentario sobre la ejecución presupuestaria y la Cuenta General.',
    normativeAndStandards: [
      'Decreto Legislativo 1/2010 (TRLGHP): Título V (arts. 85-96, Del control interno y de la contabilidad pública).',
      'Decreto 92/2022, de 31 de mayo, por el que se aprueba el Reglamento de Organización y Funcionamiento de la Intervención General de la Junta de Andalucía.',
      'Estatuto de Autonomía para Andalucía: art. 130.',
      'Ley 1/1988, de 17 de marzo, de la Cámara de Cuentas de Andalucía.'
    ],
    sections: [
      {
        title: '1. Control interno: la Intervención General de la Junta de Andalucía (IGJA)',
        content:
          'La IGJA es el centro directivo de la contabilidad pública de la Junta de Andalucía y el superior órgano de control interno de su gestión económico-financiera (adscrita a la Consejería de Hacienda, con rango de Viceconsejería o Dirección General según estructura, actuando con plena independencia respecto de los órganos cuya gestión fiscaliza). El control interno comprende dos grandes modalidades: la función interventora y el control financiero.',
        table: {
          headers: ['Modalidad de control IGJA', 'Momento y alcance', 'Ámbito de aplicación'],
          rows: [
            ['Función interventora (arts. 88-92 TRLGHP)', 'Control PREVIO de legalidad de todo acto, documento o expediente susceptible de producir derechos u obligaciones de contenido económico antes de su aprobación', 'Administración de la Junta y Agencias Administrativas (y supuestos previstos en Agencias de régimen especial)'],
            ['Control financiero permanente (art. 93 TRLGHP)', 'Control POSTERIOR (o concomitante continuo) de legalidad, eficacia, eficiencia y economía sobre la situación económico-financiera', 'Agencias públicas empresariales, sociedades mercantiles, fundaciones, consorcios, universidades y agencias/órganos donde sustituye a la función interventora'],
            ['Auditoría pública y control financiero de subvenciones', 'Verificación mediante técnicas de auditoría financiera, de cumplimiento y operativa', 'Entidades instrumentales, beneficiarios de subvenciones (art. 95 TRLGHP) y fondos europeos']
          ]
        }
      },
      {
        title: '2. Fases de la función interventora, reparos y discrepancias',
        content:
          'La función interventora se ejerce en cuatro momentos: fiscalización previa de actos de reconocimiento de gastos (fase A y D), intervención del reconocimiento de obligaciones (fase O) y comprobación material de la inversión, intervención formal de la ordenación del pago e intervención material del pago. Puede aplicarse en régimen ordinario o mediante fiscalización previa limitada de requisitos básicos (acordada por el Consejo de Gobierno).',
        keyPoints: [
          'Reparo fiscal (art. 90 TRLGHP): si la Intervención disiente del fondo o forma de los actos sometidos a fiscalización previa, formula reparo por escrito y motivado. Tiene efecto SUSPENSIVO en cuatro supuestos graves: insuficiencia de crédito o inadecuación del mismo; falta de competencia del órgano (cuando corresponda a otro de distinto nivel o Consejo de Gobierno); omisión de requisitos o trámites esenciales en el expediente; o cuando el reparo derive de comprobaciones materiales de obras/suministros/servicios.',
          'Resolución de discrepancias (art. 91 TRLGHP): cuando el órgano gestor no esté conforme con el reparo suspensivo, eleva el expediente a la IGJA (si el reparo es de una Intervención Delegada/Provincial); si la IGJA mantiene el reparo, resuelve definitivamente el Consejo de Gobierno (o la persona titular de la Consejería en determinados supuestos según cuantía/naturaleza conforme al TRLGHP).'
        ]
      },
      {
        title: '3. Control externo: Cámara de Cuentas y Parlamento de Andalucía',
        content:
          'El control externo es ejercido por la Cámara de Cuentas de Andalucía (Ley 1/1988), dependiente orgánicamente del Parlamento de Andalucía y sin perjuicio de las competencias del Tribunal de Cuentas estatal. Fiscaliza la ejecución de los presupuestos de la Junta, sus agencias y empresas, las Corporaciones Locales andaluzas, las universidades públicas andaluzas y los perceptores de subvenciones públicas.',
        keyPoints: [
          'Cuenta General de la Comunidad Autónoma: formada por la IGJA, se remite al Parlamento y a la Cámara de Cuentas para su examen y comprobación (emitiendo declaración definitiva) y ulterior aprobación por el Pleno del Parlamento.',
          'La Cámara de Cuentas emite un Informe Anual sobre la Cuenta General y el sector público andaluz, además de informes especiales de fiscalización, remitiéndolos al Parlamento de Andalucía (donde los analiza la Comisión correspondiente). Carece de jurisdicción contable propia (el enjuiciamiento de alcance y responsabilidad contable corresponde en exclusiva al Tribunal de Cuentas estatal, art. 136 CE, pudiendo la Cámara instruir diligencias preliminares por delegación).'
        ]
      }
    ],
    andalusiaSpecifics:
      'El Reglamento de Organización y Funcionamiento de la IGJA aprobado por Decreto 92/2022 actualizó la estructura de Intervenciones Centrales, Delegadas y Provinciales y potenció el control financiero permanente y la supervisión continua sobre entidades instrumentales.',
    examTrapsAndHighYield: [
      'TRAMPA: La Cámara de Cuentas de Andalucía tiene función FISCALIZADORA, pero NO tiene función JURISDICCIONAL CONTABLE (el enjuiciamiento contable y exigencia de responsabilidad por alcance corresponde exclusivamente al Tribunal de Cuentas del Estado, art. 136 CE).',
      'TRAMPA: No todo reparo de la Intervención suspende la tramitación del expediente; solo suspende el reparo en los supuestos legales tasados del art. 90.2 TRLGHP (insuficiencia/inadecuación de crédito, incompetencia orgánica relevante, omisión de trámites esenciales o disconformidad en comprobación material).',
      'En las sociedades mercantiles públicas y fundaciones del sector público andaluz NO se aplica la función interventora previa, sino el control financiero permanente y auditoría pública.',
      'La omisión de la fiscalización previa preceptiva impide reconocer la obligación o tramitar el pago hasta que se someta a convalidación por el Consejo de Gobierno (omisión de fiscalización).',
      'El control financiero de subvenciones permite a la IGJA inspeccionar directamente a los beneficiarios y entidades colaboradoras (art. 95 TRLGHP).'
    ],
    flashcards: [
      {
        front: '¿Qué órgano ejerce el control interno y cuál el control externo económico-financiero en Andalucía?',
        back: 'Control interno: Intervención General de la Junta de Andalucía (IGJA). Control externo: Cámara de Cuentas de Andalucía y Parlamento de Andalucía (sin perjuicio del Tribunal de Cuentas).'
      },
      {
        front: '¿Qué diferencia la función interventora del control financiero permanente?',
        back: 'La función interventora es un control previo de legalidad antes de dictar el acto económico (en AJA y agencias administrativas); el control financiero permanente es un control posterior/continuo de legalidad y eficacia-eficiencia.'
      },
      {
        front: '¿Tiene jurisdicción contable propia la Cámara de Cuentas de Andalucía?',
        back: 'No. La función jurisdiccional contable corresponde en exclusiva al Tribunal de Cuentas del Estado (la Cámara de Cuentas ejerce solo función fiscalizadora).'
      },
      {
        front: '¿Qué ocurre si un órgano gestor disiente de un reparo suspensivo emitido por la IGJA?',
        back: 'Se plantea discrepancia motivada que, si es mantenida por la Intervención General, resuelve definitivamente el Consejo de Gobierno (art. 91 TRLGHP).'
      }
    ]
  },
  {
    id: 'C27',
    code: 27,
    part: 'comun',
    block: 'Bloque V · Administración Electrónica, Transparencia, Calidad, PRL e Igualdad',
    officialTitle:
      'La Administración Electrónica: gestión por procesos y simplificación administrativa. El Decreto 622/2019, el Decreto-ley 3/2024 y el Real Decreto 203/2021.',
    examWeight: 'MUY ALTA',
    estimatedStudyMinutes: 95,
    executiveSummary:
      'La tramitación electrónica constituye la actuación ordinaria de las Administraciones Públicas conforme a las Leyes 39 y 40/2015, desarrolladas reglamentariamente en el ámbito estatal por el Real Decreto 203/2021, de 30 de marzo (Reglamento de actuación y funcionamiento del sector público por medios electrónicos). En la Junta de Andalucía, el Decreto 622/2019, de 27 de diciembre, articula la administración electrónica, la simplificación de procedimientos y la racionalización organizativa (Sede Electrónica General, Registro Electrónico Único, Carpeta Ciudadana y actuación administrativa automatizada). Este marco ha sido profundamente reforzado por el Decreto-ley 3/2024, de 6 de febrero, de medidas de simplificación y racionalización administrativa para agilizar procedimientos, potenciar la declaración responsable, el dato único y la automatización.',
    normativeAndStandards: [
      'Real Decreto 203/2021, de 30 de marzo, por el que se aprueba el Reglamento de actuación y funcionamiento del sector público por medios electrónicos.',
      'Decreto 622/2019, de 27 de diciembre, de administración electrónica, simplificación de procedimientos y racionalización organizativa de la Junta de Andalucía.',
      'Decreto-ley 3/2024, de 6 de febrero, por el que se adoptan medidas de simplificación y racionalización administrativa para la mejora de las relaciones de los ciudadanos con la Administración de la Junta de Andalucía y el impulso de la actividad económica en Andalucía.'
    ],
    sections: [
      {
        title: '1. El Real Decreto 203/2021: arquitectura estatal del sector público electrónico',
        content:
          'El RD 203/2021 desarrolla las previsiones electrónicas de las Leyes 39 y 40/2015 bajo principios de neutralidad tecnológica, interoperabilidad, accesibilidad, facilidad de uso, proporcionalidad y personalización. Regula los portales de internet, la Sede Electrónica y la Sede Electrónica Asociada, el Punto de Acceso General electrónico (PAGe) con su Carpeta Ciudadana, el Registro Electrónico General, el sistema de notificaciones (Dirección Electrónica Habilitada única —DEHú— y comparecencia en sede), el expediente administrativo electrónico (índice electrónico autenticado), la copia electrónica auténtica y el Archivo Electrónico Único.',
        keyPoints: [
          'Art. 14 RD 203/2021: si una persona física no obligada elige relacionarse electrónicamente, puede cambiar de canal en cualquier momento comunicándolo previamente.',
          'Subsanación de solicitud presentada en papel por sujeto obligado electrónicamente (art. 14.1 RD 203/2021 y art. 68.4 LPAC): la Administración le requerirá para que la subsane electrónicamente, considerándose como fecha de presentación aquella en que haya sido realizada la subsanación.'
        ]
      },
      {
        title: '2. El Decreto 622/2019 de la Junta de Andalucía: instrumentos y simplificación',
        content:
          'El Decreto 622/2019 integra en una única norma el impulso de la administración electrónica con la mejora de la calidad normativa y la reducción de cargas administrativas en la Junta de Andalucía. Su Título I regula la simplificación procedimental, la normalización de formularios y el Catálogo de Procedimientos y Servicios.',
        table: {
          headers: ['Instrumento (Decreto 622/2019)', 'Definición y función en la Junta de Andalucía'],
          rows: [
            ['Sede Electrónica General (art. 15)', 'Dirección electrónica única de referencia de la Administración de la Junta de Andalucía (juntadeandalucia.es), pudiendo existir sedes electrónicas derivadas/asociadas'],
            ['Registro Electrónico Único (art. 26)', 'Registra entrada y salida de documentos de toda la AJA y sus entidades instrumentales vinculadas, operativo 24x365 (días inhábiles del calendario oficial de Andalucía)'],
            ['Carpeta Ciudadana (art. 19)', 'Espacio personalizado donde la ciudadanía consulta sus expedientes, notificaciones, apoderamientos y documentos aportados'],
            ['Actuación Administrativa Automatizada (art. 40)', 'Acto o actuación realizada íntegramente a través de medios electrónicos sin intervención directa de empleado público, firmada con sello electrónico o código seguro de verificación (CSV)'],
            ['Sistema de Notificaciones Electrónicas (Notific@)', 'Canal de puesta a disposición de notificaciones en la Junta, sincronizado con la DEHú estatal']
          ]
        }
      },
      {
        title: '3. El Decreto-ley 3/2024 de simplificación y racionalización en Andalucía',
        content:
          'El Decreto-ley 3/2024, de 6 de febrero, introduce una reforma transversal de más de un centenar de disposiciones legales y reglamentarias andaluzas con el objetivo de agilizar la relación de ciudadanos y empresas con la Administración autonómica, implantar la gestión orientada a procesos y reducir tiempos de respuesta.',
        keyPoints: [
          'Principio de "una sola vez" (dato único) e interoperabilidad automática: refuerza la obligación de recabar datos de otras Administraciones mediante plataformas de intermediación y prohibición de solicitar documentación ya obrante.',
          'Sustitución generalizada de autorizaciones previas por declaraciones responsables y comunicaciones previas en actividades económicas, urbanismo, turismo, industria y medio ambiente.',
          'Impulso a la automatización procedimental mediante robotización (RPA), inteligencia artificial supervisada y reducción de cargas burocráticas, creando órganos y mecanismos de seguimiento de la simplificación.'
        ]
      }
    ],
    andalusiaSpecifics:
      'En Andalucía debe conocerse al detalle el trinomio normativo RD 203/2021 + Decreto 622/2019 + Decreto-ley 3/2024: el Registro Electrónico Único (art. 26 Decreto 622/2019), el uso obligatorio de formularios normalizados publicados en el BOJA, el Portal de la Junta de Andalucía y la plataforma Notific@.',
    examTrapsAndHighYield: [
      'TRAMPA: Cuando un sujeto obligado a relacionarse electrónicamente (art. 14.2 LPAC) presenta una solicitud en PAPEL, la fecha de presentación válida tras el requerimiento de subsanación es la de la SUBSANACIÓN electrónica, NO la fecha inicial de presentación en papel (art. 68.4 LPAC y art. 14.1 RD 203/2021).',
      'TRAMPA: El Decreto 622/2019 creó el Registro Electrónico ÚNICO de la Administración de la Junta de Andalucía (no registros independientes por Consejería) y la Sede Electrónica General.',
      'La actuación administrativa automatizada exige que previamente se establezca por resolución/disposición el órgano competente para la definición de especificaciones, programación, mantenimiento, supervisión y control de calidad, así como el órgano responsable a efectos de impugnación (art. 41 LRJSP y art. 40 Decreto 622/2019).',
      'La creación de nuevos procedimientos o modificación de formularios en la JA requiere informe de evaluación del impacto administrativo y de reducción de cargas (Decreto 622/2019 y DL 3/2024).',
      'En el registro electrónico, los documentos presentados en día inhábil se entienden presentados a primera hora del primer día hábil siguiente (art. 31.2 LPAC).'
    ],
    flashcards: [
      {
        front: '¿Qué efecto tiene presentar una solicitud en papel cuando el interesado estaba obligado a hacerlo electrónicamente (art. 68.4 LPAC)?',
        back: 'Se requiere subsanación electrónica en 10 días y se considerará como fecha de presentación de la solicitud aquella en que haya sido realizada la subsanación electrónica.'
      },
      {
        front: '¿Qué norma andaluza aprueba el reglamento integral de administración electrónica y simplificación de procedimientos?',
        back: 'El Decreto 622/2019, de 27 de diciembre (complementado y reforzado por el Decreto-ley 3/2024, de 6 de febrero).'
      },
      {
        front: '¿Qué sistemas de firma utiliza la Administración en una actuación administrativa automatizada (art. 42 LRJSP)?',
        back: 'Sello electrónico de Administración Pública (basado en certificado cualificado) o Código Seguro de Verificación (CSV) vinculado a la Administración actuante.'
      },
      {
        front: '¿Qué es la DEHú en el Real Decreto 203/2021?',
        back: 'La Dirección Electrónica Habilitada única, punto común gestionado por el Estado para la recepción de notificaciones electrónicas de todas las Administraciones Públicas.'
      }
    ]
  },
  {
    id: 'C28',
    code: 28,
    part: 'comun',
    block: 'Bloque V · Administración Electrónica, Transparencia, Calidad, PRL e Igualdad',
    officialTitle:
      'El ciudadano ante la administración electrónica: seguridad, privacidad, ciudadanía digital, identificación, firma electrónica y asistencia en el uso de medios electrónicos.',
    examWeight: 'ALTA',
    estimatedStudyMinutes: 75,
    executiveSummary:
      'La transformación digital sitúa a la ciudadanía en el centro mediante el reconocimiento de derechos digitales (Título X LOPDGDD, art. 13 y 14 LPAC), la accesibilidad universal de sitios web y aplicaciones móviles (RD 1112/2018) y la seguridad desde el diseño conforme al Esquema Nacional de Seguridad (ENS, RD 311/2022) y el Esquema Nacional de Interoperabilidad (ENI, RD 4/2010). Para evitar la brecha digital, la LPAC y el Decreto 622/2019 articulan las Oficinas de Asistencia en Materia de Registros (OAMR) y la figura del funcionario habilitado, junto a mecanismos flexibles de identificación y firma electrónica bajo el Reglamento europeo eIDAS.',
    normativeAndStandards: [
      'Ley 39/2015 (LPAC): arts. 9-14 (identificación, firma, asistencia y derecho/obligación de relación electrónica).',
      'Reglamento (UE) 910/2014 (eIDAS), modificado por el Reglamento (UE) 2024/1183 (Cartera Europea de Identidad Digital / eIDAS 2).',
      'Real Decreto 311/2022 (Esquema Nacional de Seguridad - ENS) y Real Decreto 1112/2018 (accesibilidad sitios web y apps sector público).',
      'Ley Orgánica 3/2018 (LOPDGDD): Título X (Garantía de los derechos digitales).'
    ],
    sections: [
      {
        title: '1. Derecho vs obligación de relación electrónica (art. 14 LPAC)',
        content:
          'El art. 14.1 LPAC reconoce a las personas físicas el derecho a elegir en todo momento si se comunican con las AAPP por medios electrónicos o no, salvo que estén obligadas por el art. 14.2 o por vía reglamentaria (art. 14.3, por razón de capacidad económica, técnica, dedicación profesional u otros motivos acreditados).',
        keyPoints: [
          'Sujetos obligados por el art. 14.2 LPAC: a) Personas jurídicas; b) Entidades sin personalidad jurídica; c) Quienes ejerzan actividad profesional con colegiación obligatoria para trámites de dicha actividad (incluye notarios y registradores); d) Quienes representen a un interesado obligado a relacionarse electrónicamente; e) Empleados de las AAPP para los trámites realizados por razón de su condición de empleado público.',
          'Representación electrónica (art. 5-6 LPAC): mediante Apoderamiento apud acta en sede electrónica o presencialmente en OAMR, inscribiéndose en el Registro Electrónico de Apoderamientos (REA / Apoder@).'
        ]
      },
      {
        title: '2. Identificación y firma electrónica (arts. 9-11 LPAC y eIDAS)',
        content:
          'La LPAC distingue claramente entre acreditar la identidad (identificación, art. 9) y manifestar la voluntad y consentimiento (firma, art. 10). Con carácter general basta la identificación, reservándose la firma obligatoria (art. 11.2) únicamente para formular solicitudes, presentar declaraciones responsables o comunicaciones, interponer recursos, desistir de acciones o renunciar a derechos.',
        table: {
          headers: ['Concepto (LPAC)', 'Medios admitidos (arts. 9-10)', 'Observaciones'],
          rows: [
            ['Identificación electrónica (art. 9)', 'Certificados electrónicos cualificados de firma o sello; Sistemas de clave concertada (Cl@ve Permanente, Cl@ve PIN / Cl@ve Móvil)', 'Solo exige comprobar quién actúa ante la sede o servicio'],
            ['Firma electrónica (art. 10)', 'Firma electrónica cualificada/avanzada basada en certificados cualificados (DNIe, FNMT); Sistemas de sello electrónico; Otros sistemas considerados válidos por la AP (ej. Cl@ve Firma)', 'Acredita autenticidad de la identidad e integridad y no repudio del contenido']
          ]
        }
      },
      {
        title: '3. Asistencia a la ciudadanía: OAMR y funcionarios habilitados (art. 12 LPAC)',
        content:
          'Las Administraciones Públicas deben garantizar que las personas físicas no obligadas puedan ejercer sus derechos electrónicos mediante las Oficinas de Asistencia en Materia de Registros (OAMR) y el Registro de Funcionarios Habilitados.',
        keyPoints: [
          'Digitalización auténtica en OAMR (art. 16.5 LPAC): los documentos en papel presentados presencialmente por personas no obligadas son digitalizados por la OAMR para incorporarse al expediente electrónico, devolviéndose los originales al interesado (salvo obligación legal de custodia).',
          'Identificación o firma por funcionario habilitado (art. 12.2 LPAC): si una persona no obligada carece de medios electrónicos necesarios, un funcionario habilitado puede realizar el trámite identificándose y firmando en su nombre, previo consentimiento expreso del interesado del que queda constancia.',
          'Ciudadanía digital y accesibilidad: el RD 1112/2018 obliga a cumplir la norma UNE-EN 301 549 (criterios WCAG 2.1 nivel AA) en portales y apps móviles del sector público, garantizando la inclusión de personas mayores y con discapacidad.'
        ]
      }
    ],
    andalusiaSpecifics:
      'La Junta de Andalucía cuenta con la Red de Oficinas de Asistencia en Materia de Registros (OAMR) y el Registro de Funcionarios Habilitados (Regulado por Orden de la Consejería de Presidencia), el servicio Cl@ve en la Sede Electrónica General, y los Puntos Vuela / Guadalinfo para capacitación digital ciudadana en municipios andaluces.',
    examTrapsAndHighYield: [
      'TRAMPA: Los empleados públicos NO están obligados a relacionarse electrónicamente para cualquier trámite personal suyo (ej. una licencia de obras privada), sino únicamente para los trámites y actuaciones que realicen por razón de su CONDICIÓN DE EMPLEADO PÚBLICO (art. 14.2.e LPAC).',
      'TRAMPA: La firma electrónica NO es obligatoria para todos los actos del ciudadano; el art. 11.2 LPAC la limita a cinco supuestos concretos (solicitudes, declaraciones responsables/comunicaciones, recursos, desistimientos y renuncias), bastando la identificación en el resto.',
      'El Registro de Funcionarios Habilitados permite que un empleado público firme en nombre del ciudadano NO obligado, siempre con su CONSENTIMIENTO EXPRESO previo.',
      'El Esquema Nacional de Seguridad vigente es el Real Decreto 311/2022, de 3 de mayo (que derogó al RD 3/2010), aplicando a todas las AAPP y sus proveedores tecnológicos.',
      'El acceso a las notificaciones electrónicas puede hacerse voluntariamente por personas físicas aunque no estén obligadas si así lo deciden, manteniéndose también el aviso informativo previo por correo electrónico/SMS (cuya falta de práctica no invalida la notificación, art. 41.6 LPAC).'
    ],
    flashcards: [
      {
        front: '¿Para qué cinco actos exige obligatoriamente firma (y no basta identificación) el art. 11.2 LPAC?',
        back: 'Formular solicitudes, presentar declaraciones responsables o comunicaciones, interponer recursos, desistir de acciones y renunciar a derechos.'
      },
      {
        front: '¿Qué requisito exige el art. 12.2 LPAC para que un funcionario habilitado firme en nombre de un ciudadano?',
        back: 'Que el interesado carezca de medios electrónicos, no esté obligado a relacionarse electrónicamente y preste su consentimiento expreso (del que deberá quedar constancia).'
      },
      {
        front: '¿Qué norma regula el Esquema Nacional de Seguridad vigente y qué norma regula la accesibilidad web del sector público?',
        back: 'ENS: Real Decreto 311/2022, de 3 de mayo. Accesibilidad web y apps móviles: Real Decreto 1112/2018.'
      },
      {
        front: '¿La falta de envío del aviso previo de puesta a disposición de una notificación electrónica invalida la notificación?',
        back: 'No. El art. 41.6 LPAC establece que la falta de práctica del aviso al dispositivo o correo electrónico no impedirá que la notificación sea considerada plenamente válida.'
      }
    ]
  },
  {
    id: 'C29',
    code: 29,
    part: 'comun',
    block: 'Bloque V · Administración Electrónica, Transparencia, Calidad, PRL e Igualdad',
    officialTitle:
      'La protección de datos personales: Reglamento (UE) 2016/679 (RGPD) y Ley Orgánica 3/2018 (LOPDGDD). Principios, legitimación, derechos, responsables y Delegado de Protección de Datos.',
    examWeight: 'MUY ALTA',
    estimatedStudyMinutes: 90,
    executiveSummary:
      'La protección de las personas físicas en lo que respecta al tratamiento de datos personales es un derecho fundamental (art. 18.4 CE y art. 8 CDFUE), regulado por el Reglamento (UE) 2016/679 (RGPD, directamente aplicable desde el 25 de mayo de 2018) y adaptado en España por la Ley Orgánica 3/2018, de 5 de diciembre (LOPDGDD). El modelo pivota sobre la responsabilidad proactiva (accountability), nueve principios esenciales, seis bases de legitimación (destacando el interés público y la obligación legal en las AAPP), la protección reforzada de categorías especiales de datos, los derechos ARSULIPO y figuras obligatorias en el sector público como el Registro de Actividades de Tratamiento (RAT), las Evaluaciones de Impacto (EIPD) y el Delegado de Protección de Datos (DPD).',
    normativeAndStandards: [
      'Reglamento (UE) 2016/679 del Parlamento Europeo y del Consejo, de 27 de abril de 2016 (RGPD).',
      'Ley Orgánica 3/2018, de 5 de diciembre, de Protección de Datos Personales y garantía de los derechos digitales (LOPDGDD).',
      'CE 1978: art. 18.4.'
    ],
    sections: [
      {
        title: '1. Principios del tratamiento y bases de legitimación (arts. 5-9 RGPD)',
        content:
          'Todo tratamiento debe respetar los principios del art. 5 RGPD: licitud, lealtad y transparencia; limitación de la finalidad; minimización de datos; exactitud; limitación del plazo de conservación; integridad y confidencialidad; y responsabilidad proactiva (deber del responsable de ser capaz de demostrar el cumplimiento). Para que sea lícito, debe concurrir al menos una de las seis bases jurídicas del art. 6.1 RGPD.',
        keyPoints: [
          'Bases jurídicas en AAPP: el art. 6.1.f ("interés legítimo") NO es aplicable al tratamiento realizado por las autoridades públicas en el ejercicio de sus funciones. En las AAPP las bases habituales son el cumplimiento de una obligación legal (6.1.c) o el cumplimiento de una misión realizada en interés público o en el ejercicio de poderes públicos (6.1.e), requiriendo norma con rango de ley en España (art. 8 LOPDGDD).',
          'Consentimiento (art. 4.11 y 7 RGPD): manifestación de voluntad libre, específica, informada e inequívoca (nunca tácito ni por casillas premarcadas). Edad mínima en España para consentir en servicios de la sociedad de la información: 14 años (art. 7 LOPDGDD).',
          'Categorías especiales de datos (art. 9 RGPD): origen étnico o racial, opiniones políticas, convicciones religiosas/filosóficas, afiliación sindical, datos genéticos, biométricos dirigidos a identificar unívocamente, salud y vida/orientación sexual. Su tratamiento está prohibido por regla general salvo excepciones del art. 9.2.'
        ]
      },
      {
        title: '2. Derechos de los interesados (ARSULIPO) y deber de información',
        content:
          'Los arts. 12-22 RGPD y 12-18 LOPDGDD garantizan la transparencia y el control del ciudadano sobre sus datos. El responsable debe responder las solicitudes de ejercicio de derechos en el plazo de 1 mes (prorrogable otros 2 meses en casos complejos). La información al interesado (art. 13 RGPD / art. 11 LOPDGDD) suele ofrecerse por capas.',
        table: {
          headers: ['Derecho (ARSULIPO)', 'Contenido principal y particularidad en AAPP'],
          rows: [
            ['Acceso (art. 15)', 'Confirmar si se tratan datos, obtener copia y conocer fines, destinatarios y plazos'],
            ['Rectificación (art. 16)', 'Corregir datos inexactos o completar los incompletos sin dilación indebida'],
            ['Supresión / "Olvido" (art. 17)', 'Eliminar datos cuando ya no sean necesarios o se retire consentimiento (NO aplica si es necesario por obligación legal o interés público)'],
            ['Limitación del tratamiento (art. 18)', 'Bloquear el uso (solo conservación) mientras se impugna exactitud o licitud'],
            ['Portabilidad (art. 20)', 'Recibir datos en formato estructurado de uso común. NO se aplica cuando el tratamiento sea necesario para misión en interés público o poderes públicos (art. 20.3)'],
            ['Oposición (art. 21)', 'Oponerse por motivos particulares cuando la base sea interés público o interés legítimo (salvo motivos legítimos imperiosos)'],
            ['Decisiones individuales automatizadas (art. 22)', 'Derecho a no ser objeto de decisiones basadas únicamente en tratamiento automatizado (incluida elaboración de perfiles) que produzcan efectos jurídicos, salvo excepciones']
          ]
        }
      },
      {
        title: '3. Obligaciones organizativas, brechas de seguridad y DPD',
        content:
          'El Responsable del tratamiento determina fines y medios; el Encargado del tratamiento trata datos por cuenta del responsable (mediante contrato o acto jurídico del art. 28 RGPD). Las AAPP tienen obligaciones reforzadas.',
        keyPoints: [
          'Registro de Actividades de Tratamiento (RAT, art. 30 RGPD y art. 31 LOPDGDD): obligatorio para todas las Administraciones Públicas (sin importar número de empleados) y debe hacerse público por medios electrónicos (en Andalucía, publicado en el Portal de Transparencia).',
          'Evaluación de Impacto relativa a la Protección de Datos (EIPD, art. 35 RGPD): obligatoria antes de iniciar tratamientos que entrañen un alto riesgo (nuevas tecnologías, evaluación sistemática a gran escala, datos sensibles a gran escala).',
          'Brechas de seguridad (arts. 33-34 RGPD): notificación a la autoridad de control competente sin dilación indebida y, de ser posible, a más tardar en 72 horas desde que se tenga constancia (y comunicación al interesado si entraña alto riesgo).',
          'Delegado de Protección de Datos (DPD/DPO, art. 37 RGPD y art. 34 LOPDGDD): obligatoria su designación en todas las autoridades u organismos públicos. Actúa con independencia, no recibe instrucciones sobre el desempeño de sus funciones y no puede ser sancionado ni destituido por ello.'
        ]
      }
    ],
    andalusiaSpecifics:
      'En Andalucía, el Consejo de Transparencia y Protección de Datos de Andalucía (CTPDA) asume las competencias de autoridad autonómica de control en materia de protección de datos respecto a la Junta de Andalucía, entidades locales andaluzas, universidades públicas y sector público andaluz (D.A. 4ª Ley 1/2014 y arts. 57-62 LOPDGDD). Cada Consejería y agencia cuenta con un Delegado de Protección de Datos.',
    examTrapsAndHighYield: [
      'TRAMPA: La base jurídica de "interés legítimo" (art. 6.1.f RGPD) NO puede ser invocada por las Administraciones Públicas en el ejercicio de sus funciones.',
      'TRAMPA: La edad mínima en España para prestar consentimiento válido en servicios digitales es de 14 AÑOS (art. 7 LOPDGDD), aunque el RGPD fija por defecto 16 años permitiendo a los Estados rebajarla hasta los 13.',
      'El derecho de PORTABILIDAD (art. 20.3 RGPD) NO se aplica al tratamiento necesario para el cumplimiento de una misión realizada en interés público o en el ejercicio de poderes públicos.',
      'Las Administraciones Públicas NO son sancionadas con multas económicas bajo la LOPDGDD (art. 77 LOPDGDD: reciben resoluciones declarativas de infracción con medidas correctoras y posible exigencia disciplinaria al personal responsable).',
      'El plazo para notificar una brecha de seguridad a la autoridad de control es de 72 HORAS (art. 33 RGPD).'
    ],
    flashcards: [
      {
        front: '¿Cuál es el plazo máximo de notificación de una brecha de seguridad a la autoridad de control (art. 33 RGPD)?',
        back: 'Sin dilación indebida y, de ser posible, a más tardar en 72 horas después de que el responsable haya tenido constancia de ella.'
      },
      {
        front: '¿Qué base de legitimación del art. 6 RGPD está excluida para las Administraciones Públicas en el ejercicio de sus funciones?',
        back: 'El interés legítimo del responsable o de un tercero (art. 6.1.f RGPD).'
      },
      {
        front: '¿A partir de qué edad pueden consentir los menores en España según el art. 7 LOPDGDD?',
        back: 'A partir de los 14 años (por debajo requiere consentimiento del titular de la patria potestad o tutela).'
      },
      {
        front: '¿Qué organismo ejerce en Andalucía el control autonómico de protección de datos sobre el sector público andaluz?',
        back: 'El Consejo de Transparencia y Protección de Datos de Andalucía (CTPDA).'
      }
    ]
  },
  {
    id: 'C30',
    code: 30,
    part: 'comun',
    block: 'Bloque V · Administración Electrónica, Transparencia, Calidad, PRL e Igualdad',
    officialTitle:
      'Transparencia y Gobierno Abierto: Ley 1/2014 de Transparencia Pública de Andalucía y Ley 7/2017 de Participación Ciudadana de Andalucía. El Consejo de Transparencia y Protección de Datos de Andalucía.',
    examWeight: 'MUY ALTA',
    estimatedStudyMinutes: 85,
    executiveSummary:
      'El Gobierno Abierto descansa sobre tres pilares: transparencia, participación y colaboración. En Andalucía, la Ley 1/2014, de 24 de junio, de Transparencia Pública de Andalucía (desarrollando la Ley básica estatal 19/2013) impone amplias obligaciones de publicidad activa en el Portal de la Transparencia y garantiza el derecho de acceso a la información pública con una singularidad clave frente al Estado: el silencio administrativo positivo. Su cumplimiento se tutela por el Consejo de Transparencia y Protección de Datos de Andalucía. La vertiente participativa se regula en la Ley 7/2017, de 27 de diciembre, de Participación Ciudadana de Andalucía.',
    normativeAndStandards: [
      'Ley 19/2013, de 9 de diciembre, de transparencia, acceso a la información pública y buen gobierno (norma básica estatal).',
      'Ley 1/2014, de 24 de junio, de Transparencia Pública de Andalucía.',
      'Ley 7/2017, de 27 de diciembre, de Participación Ciudadana de Andalucía.'
    ],
    sections: [
      {
        title: '1. Ley 1/2014 de Transparencia Pública de Andalucía: publicidad activa',
        content:
          'La Ley 1/2014 se aplica a la Administración de la Junta, agencias, sociedades mercantiles, fundaciones, Parlamento (actividad administrativa), instituciones estatutarias, universidades públicas, entidades locales andaluzas y, con obligaciones específicas, a partidos políticos, sindicatos, organizaciones empresariales y entidades privadas que perciban subvenciones públicas superiores a determinados umbrales (> 100.000 € anuales o > 40% ingresos totales si al menos 5.000 € proceden de ayudas públicas, art. 5). La publicidad activa obliga a publicar de forma periódica y actualizada en el Portal de la Transparencia información institucional, normativa, económica, presupuestaria, de contratos, convenios y subvenciones.',
        keyPoints: [
          'Principios: veracidad, accesibilidad, reutilización (datos abiertos), gratuidad e interoperabilidad.',
          'En Andalucía, la publicidad activa incluye además retribuciones de altos cargos, declaraciones de bienes/actividades, agendas institucionales, publicidad institucional, planes y programas anuales y contratos menores.'
        ]
      },
      {
        title: '2. Derecho de acceso a la información pública: diferencias Andalucía vs Estado',
        content:
          'Todas las personas tienen derecho a acceder a la información pública sin necesidad de motivar la solicitud (art. 24 Ley 1/2014). El acceso solo puede limitarse por los límites tasados del art. 14 Ley 19/2013 (seguridad nacional, defensa, relaciones exteriores, seguridad pública, prevención infracciones, secreto profesional/propiedad intelectual, confidencialidad, política económica) y por la protección de datos personales (art. 15 Ley 19/2013: acceso prohibido sin consentimiento si son datos especialmente protegidos, ponderación del interés público en el resto).',
        table: {
          headers: ['Aspecto procedimental', 'Ley estatal 19/2013', 'Ley 1/2014 de Andalucía'],
          rows: [
            ['Plazo máximo para resolver', '1 mes (ampliable 1 mes más por volumen o complejidad)', '20 días hábiles (ampliable otros 20 días hábiles por volumen o complejidad, art. 32.1)'],
            ['Sentido del silencio administrativo', 'NEGATIVO (desestimatorio, art. 20.4)', 'POSITIVO (estimatorio, art. 32.2, salvo información sujeta a límites o protección de datos prohibida)'],
            ['Órgano de reclamación potestativa (plazo 1 mes)', 'Consejo de Transparencia y Buen Gobierno (CTBG)', 'Consejo de Transparencia y Protección de Datos de Andalucía (CTPDA)']
          ]
        }
      },
      {
        title: '3. El Consejo de Transparencia y Protección de Datos de Andalucía (CTPDA)',
        content:
          'Creado por el art. 43 de la Ley 1/2014, es una autoridad independiente de control adscrita formalmente a la Consejería competente en presidencia/transparencia (con autonomía orgánica y funcional plena), con personalidad jurídica propia. Su Dirección es elegida por mayoría absoluta del Parlamento de Andalucía (o mayoría simple/3/5 según procedimiento estatutario de designación: en Ley 1/2014 art. 45, nombrado por el Consejo de Gobierno previa aceptación del Parlamento por mayoría absoluta —o mayoría simple en segunda votación— para un mandato de 5 años renovable una vez). Resuelve las reclamaciones frente a denegaciones o silencios en acceso a la información en el plazo de 3 meses (silencio desestimatorio).',
        keyPoints: [
          'La reclamación ante el CTPDA tiene carácter potestativo y sustitutivo de los recursos administrativos ordinarios (alzada/reposición) antes de acudir a la vía contencioso-administrativa.'
        ]
      },
      {
        title: '4. Ley 7/2017 de Participación Ciudadana de Andalucía',
        content:
          'Regula el derecho de participación ciudadana en la dirección de los asuntos públicos autonómicos y locales mediante procesos participativos sin carácter vinculante jurídico (orientadores para las instituciones), garantizando la igualdad y la inclusión digital y presencial.',
        keyPoints: [
          'Instrumentos principales: 1) Procesos de deliberación participativa (en elaboración de planes, políticas o normas); 2) Presupuestos participativos; 3) Consultas populares (autonómicas y locales, en el marco del art. 78 EAA y la autorización estatal del art. 149.1.32ª CE para referéndum); 4) Consultas participativas sectoriales; 5) Encuestas ciudadanas y seguimiento a través del Portal de Participación Ciudadana.'
        ]
      }
    ],
    andalusiaSpecifics:
      'La gran especialidad andaluza que cae sistemáticamente en exámenes A1 es el artículo 32.2 de la Ley 1/2014: mientras la Ley 19/2013 estatal establece 1 mes y silencio NEGATIVO, la Ley andaluza fija 20 días hábiles y silencio POSITIVO (estimatorio) para las solicitudes de acceso a la información pública.',
    examTrapsAndHighYield: [
      'TRAMPAESTRELLA: En Andalucía (art. 32.2 Ley 1/2014), el silencio en el derecho de acceso a la información pública es ESTIMATORIO (positivo) transcurridos 20 días hábiles; en la Ley estatal 19/2013 (art. 20.4) es DESESTIMATORIO (negativo).',
      'TRAMPA: El solicitante de información pública NO está obligado a motivar su solicitud, aunque puede exponer los motivos para ayudar a ponderar el interés público si concurren límites (art. 17.3 Ley 19/2013 y art. 24 Ley 1/2014).',
      'La reclamación ante el Consejo de Transparencia y Protección de Datos de Andalucía debe interponerse en el plazo de 1 MES y sustituye a los recursos administrativos de alzada y reposición (es potestativa previa al contencioso).',
      'Si la solicitud se refiere a información que afecte a derechos o intereses de terceros identificados, se les concede un trámite de alegaciones de 15 días hábiles (suspendiéndose el plazo de resolución).',
      'La Ley 7/2017 de Participación Ciudadana de Andalucía excluye las cuestiones tributarias, presupuestarias de gasto obligatorio y derechos fundamentales de las consultas participativas.'
    ],
    flashcards: [
      {
        front: '¿Cuál es el plazo de resolución y el sentido del silencio en el derecho de acceso bajo la Ley 1/2014 de Andalucía?',
        back: 'Plazo: 20 días hábiles (ampliables otros 20). Silencio: ESTIMATORIO (positivo), salvo materias afectadas por límites legales o protección de datos (art. 32.2 Ley 1/2014).'
      },
      {
        front: '¿Cuál es el plazo para reclamar ante el Consejo de Transparencia y Protección de Datos de Andalucía?',
        back: '1 mes desde el día siguiente a la notificación de la resolución o desde el día siguiente al cumplimiento del plazo sin resolver (la reclamación tarda 3 meses en resolverse, silencio negativo).'
      },
      {
        front: '¿Qué instrumentos regula la Ley 7/2017 de Participación Ciudadana de Andalucía?',
        back: 'Procesos de deliberación participativa, presupuestos participativos, consultas populares, consultas participativas y encuestas ciudadanas.'
      },
      {
        front: '¿Es obligatorio motivar una solicitud de acceso a la información pública?',
        back: 'No. No es necesario motivar la solicitud, aunque la exposición de motivos puede facilitar la ponderación si existieran límites o datos personales.'
      }
    ]
  },
  {
    id: 'C31',
    code: 31,
    part: 'comun',
    block: 'Bloque V · Administración Electrónica, Transparencia, Calidad, PRL e Igualdad',
    officialTitle:
      'Innovación y Administración Pública. La innovación pública en Andalucía. Estrategia de Especialización Inteligente (RIS3 / S4Andalucía) y el Sistema Andaluz del Conocimiento.',
    examWeight: 'MEDIA',
    estimatedStudyMinutes: 65,
    executiveSummary:
      'La innovación en la Administración Pública busca transformar los servicios, procesos y políticas públicas incorporando metodologías ágiles, laboratorios de innovación, datos abiertos, inteligencia artificial y Compra Pública de Innovación (CPI). En Andalucía, esta transformación se alinea con la Estrategia de Especialización Inteligente para la Sostenibilidad (S4Andalucía / RIS3 2021-2027), condición habilitante para acceder a los fondos FEDER, y se articula institucionalmente con el Sistema Andaluz del Conocimiento regulado por la Ley 16/2007, de 3 de diciembre, Andaluza de la Ciencia y el Conocimiento, y el PAIDI.',
    normativeAndStandards: [
      'Ley 16/2007, de 3 de diciembre, Andaluza de la Ciencia y el Conocimiento.',
      'Estrategia de Especialización Inteligente para la Sostenibilidad de Andalucía (S4Andalucía / RIS3 2021-2027).',
      'Ley 9/2017 (LCSP): Asociación para la innovación y Compra Pública de Innovación (CPI).',
      'Plan Andaluz de Investigación, Desarrollo e Innovación (PAIDI).'
    ],
    sections: [
      {
        title: '1. La innovación pública y la Compra Pública de Innovación (CPI)',
        content:
          'La innovación pública supera la mera digitalización para rediseñar servicios públicos centrados en las personas, mediante co-creación, experimentación controlada (sandboxes regulatorios), analítica avanzada de datos y cultura de aprendizaje organizativo. En la Junta de Andalucía, el Instituto Andaluz de Administración Pública (IAAP) impulsa la gestión del conocimiento, redes de innovación interna (comunidades de práctica, bancos de innovación) y laboratorios de innovación pública.',
        keyPoints: [
          'Compra Pública de Innovación (CPI): actuación administrativa de fomento de la innovación orientada a potenciar el desarrollo de soluciones innovadoras desde el lado de la demanda pública a través de dos modalidades: Compra Pública Precomercial (CPP, contratación de I+D compartiendo riesgos y beneficios sin adquirir producción comercial masiva) y Compra Pública de Tecnología Innovadora (CPTI, adquisición de bienes/servicios aún no disponibles comercialmente mediante procedimientos como la asociación para la innovación o el diálogo competitivo de la LCSP).'
        ]
      },
      {
        title: '2. Estrategia de Especialización Inteligente: RIS3 y S4Andalucía 2021-2027',
        content:
          'Las Estrategias de Investigación e Innovación para la Especialización Inteligente (RIS3) son el requisito exigido por la Comisión Europea (condición favorecedora) para programar las inversiones de FEDER en I+D+i. Tras la RIS3 Andalucía 2014-2020, la Junta aprobó la S4Andalucía (Estrategia de Especialización Inteligente para la Sostenibilidad de Andalucía 2021-2027), integrando la doble transición verde y digital.',
        table: {
          headers: ['Eje / Ámbito S4Andalucía 2021-2027', 'Prioridades de especialización inteligente'],
          rows: [
            ['Sociedad Inteligente, Saludable y Justa', 'Salud personalizada, envejecimiento activo, inclusión digital y turismo sostenible'],
            ['Transición Ecológica', 'Energías renovables, hidrógeno verde, economía circular, gestión hídrica y biodiversidad'],
            ['Transición Digital', 'Inteligencia artificial, ciberseguridad, gemelos digitales, conectividad avanzada y e-Administración'],
            ['Agroindustria y Cadena Alimentaria Sostenible', 'Agrotech, bioeconomía, riego de precisión y trazabilidad'],
            ['Industria Avanza y Movilidad Sostenible', 'Sector aeroespacial, naval avanzado, fabricación aditiva y logística verde']
          ]
        }
      },
      {
        title: '3. El Sistema Andaluz del Conocimiento (Ley 16/2007)',
        content:
          'La Ley 16/2007, Andaluza de la Ciencia y el Conocimiento, ordena el Sistema Andaluz del Conocimiento (SAC) como el conjunto de agentes, instrumentos y relaciones dedicados a la generación, transferencia y valorización de conocimiento científico y tecnológico en Andalucía.',
        keyPoints: [
          'Agentes del SAC (art. 4 Ley 16/2007): las Universidades públicas andaluzas, los Organismos Públicos de Investigación (como el CSIC en Andalucía o el IFAPA), centros tecnológicos, parques científicos y tecnológicos (ej. Cartuja en Sevilla, Málaga TechPark PTA, PTS en Granada), fundaciones gestoras de investigación (como progreso y salud), empresas innovadoras y clústeres de innovación.',
          'Instrumento principal de planificación: el Plan Andaluz de Investigación, Desarrollo e Innovación (PAIDI), junto al Registro de Agentes del Sistema Andaluz del Conocimiento.'
        ]
      }
    ],
    andalusiaSpecifics:
      'Andalucía evolucionó desde la RIS3 Andalucía 2014-2020 hacia la S4Andalucía 2021-2027 (añadiendo la "S" de Sostenibilidad en línea con el Pacto Verde Europeo) y cuenta con la Agencia TRADE (Agencia Empresarial para la Transformación y el Desarrollo Económico) e IAAP como motores de innovación empresarial y pública.',
    examTrapsAndHighYield: [
      'TRAMPA: La Estrategia RIS3 (y S4Andalucía 2021-2027) es una condición habilitante obligatoria exigida por la UE para recibir financiación del fondo FEDER (no del FSE+ ni del FEADER de forma directa).',
      'TRAMPA: En la Compra Pública de Innovación (CPI), la Compra Pública Precomercial (CPP) queda EXCLUIDA del ámbito general de la LCSP (art. 8 LCSP, contratación de servicios de I+D cuando los beneficios no pertenecen en exclusiva al poder adjudicador), mientras que la CPTI y la asociación para la innovación SÍ se rigen por la LCSP.',
      'La Ley que regula el Sistema Andaluz del Conocimiento es la Ley 16/2007, de 3 de diciembre, Andaluza de la Ciencia y el Conocimiento.',
      'El órgano encargado de promover la innovación pública interna, formación y comunidades de práctica entre el personal empleado público de la Junta es el IAAP.'
    ],
    flashcards: [
      {
        front: '¿Qué significa la "S4" en la S4Andalucía 2021-2027 respecto a la anterior RIS3?',
        back: 'Estrategia de Especialización Inteligente para la Sostenibilidad de Andalucía (incorpora la sostenibilidad y la doble transición verde y digital como condición habilitante FEDER).'
      },
      {
        front: '¿Qué ley regula el Sistema Andaluz del Conocimiento y qué instrumento planificador prevé?',
        back: 'La Ley 16/2007, Andaluza de la Ciencia y el Conocimiento, cuyo instrumento planificador es el PAIDI (Plan Andaluz de Investigación, Desarrollo e Innovación).'
      },
      {
        front: '¿Qué diferencia existe entre Compra Pública Precomercial (CPP) y Compra Pública de Tecnología Innovadora (CPTI)?',
        back: 'La CPP contrata servicios de I+D compartiendo riesgos antes del desarrollo comercial (excluida de la LCSP si cumple art. 8); la CPTI adquiere un producto o servicio innovador aún no comercializado mediante procedimientos LCSP.'
      },
      {
        front: '¿Qué agentes integran principalmente el Sistema Andaluz del Conocimiento?',
        back: 'Universidades públicas andaluzas, organismos/centros de I+D (IFAPA, CSIC), centros tecnológicos, parques científicos y tecnológicos, empresas y clústeres innovadores.'
      }
    ]
  },
  {
    id: 'C32',
    code: 32,
    part: 'comun',
    block: 'Bloque V · Administración Electrónica, Transparencia, Calidad, PRL e Igualdad',
    officialTitle:
      'Las Administraciones Públicas y las políticas públicas. Evaluación de políticas públicas en Andalucía (competencias del IAAP). Calidad de los servicios y atención ciudadana: Cartas de Servicios (Decreto 317/2003).',
    examWeight: 'ALTA',
    estimatedStudyMinutes: 70,
    executiveSummary:
      'El análisis de las políticas públicas estudia el ciclo completo desde la identificación del problema y entrada en la agenda, el diseño y formulación de alternativas, la adopción de la decisión, la implantación y la evaluación ex ante, intermedia y ex post de su impacto y eficacia. En Andalucía, el Instituto Andaluz de Administración Pública (IAAP) ejerce la competencia en evaluación de políticas públicas y gestión del conocimiento. En la vertiente de calidad de los servicios y atención ciudadana, el Decreto 317/2003, de 18 de noviembre, regula las Cartas de Servicios, el sistema de evaluación de la calidad (autoevaluación EFQM/CAF) y los Premios a la Calidad de los servicios públicos de la Junta de Andalucía.',
    normativeAndStandards: [
      'Decreto 317/2003, de 18 de noviembre, por el que se regulan las Cartas de Servicios, el sistema de evaluación de la calidad de los servicios y se establecen los Premios a la Calidad de los servicios públicos.',
      'Decreto 204/1995, de 29 de agosto, por el que se establecen medidas organizativas para los servicios administrativos de atención directa a los ciudadanos (y Decreto 262/1988, libro de sugerencias y reclamaciones).',
      'Estatutos del IAAP (Decreto 277/2009) y Ley 27/2022, de 20 de diciembre, de institucionalización de la evaluación de políticas públicas en la AGE (referencia comparada).'
    ],
    sections: [
      {
        title: '1. Ciclo de las políticas públicas y evaluación por el IAAP',
        content:
          'Las políticas públicas se conciben como un proceso dinámico de resolución de problemas colectivos que atraviesa cinco fases clásicas: 1) Identificación del problema y formación de la agenda pública; 2) Formulación de alternativas y diseño; 3) Toma de decisiones; 4) Implantación o ejecución; y 5) Evaluación. La evaluación examina la pertinencia, coherencia, eficacia, eficiencia, impacto y sostenibilidad de la intervención pública.',
        keyPoints: [
          'Tipos de evaluación según momento: ex ante (antes de aprobar la política/plan), intermedia o de seguimiento (durante la ejecución para corregir desviaciones) y ex post o de resultados e impacto (al finalizar).',
          'En la Junta de Andalucía, el Instituto Andaluz de Administración Pública (IAAP, agencia administrativa adscrita a la Consejería competente en Administración Pública) tiene atribuida la competencia de evaluación de políticas públicas, impulsando guías metodológicas, informes de evaluabilidad previa de planes estratégicos y el seguimiento de impacto.'
        ]
      },
      {
        title: '2. Calidad de los servicios y atención ciudadana en Andalucía',
        content:
          'La atención ciudadana en la Junta de Andalucía se articula en red multicanal (presencial en oficinas de atención, telefónica a través del 012 / Teléfono de Información de la Junta, y telemática en el Portal de la Junta y redes sociales), regulada inicialmente por el Decreto 204/1995 y complementada con el Libro de Sugerencias y Reclamaciones (Decreto 262/1988, hoy con formato electrónico) que obliga a responder a la ciudadanía en un plazo determinado (15 días hábiles en Decreto 262/1988) sin que la queja tenga naturaleza de recurso administrativo.',
        keyPoints: [
          'Modelos de gestión de calidad total en el sector público: EFQM (Modelo Europeo de Excelencia Empresarial) y CAF (Marco Común de Evaluación diseñado específicamente para las AAPP europeas).'
        ]
      },
      {
        title: '3. Cartas de Servicios en la Junta de Andalucía (Decreto 317/2003)',
        content:
          'Las Cartas de Servicios son documentos públicos a través de los cuales los órganos, organismos y entidades de la Administración de la Junta de Andalucía informan a la ciudadanía sobre los servicios que tienen encomendados, sobre los derechos que asisten a las personas usuarias y sobre los compromisos de calidad en su prestación.',
        table: {
          headers: ['Elemento (Decreto 317/2003)', 'Contenido y procedimiento'],
          rows: [
            ['Aprobación y publicación', 'Aprobadas por Resolución de la persona titular de la Viceconsejería correspondiente (o máximo órgano de la entidad), previo informe favorable de la Dirección General competente en Inspección/Calidad de los Servicios, y publicadas en el BOJA'],
            ['Contenido obligatorio', 'Datos identificativos y fines; servicios prestados; derechos de las personas usuarias; compromisos de calidad cuantificables; indicadores de seguimiento; formas de colaboración/participación y medidas de subsanación o compensación por incumplimiento'],
            ['Seguimiento y revisión', 'Seguimiento anual del grado de cumplimiento de los compromisos e indicadores y revisión/actualización periódica (al menos cada 4 años o cuando cambien sustancialmente los servicios)']
          ]
        }
      }
    ],
    andalusiaSpecifics:
      'En Andalucía destacan: el papel del IAAP como órgano de evaluación de políticas públicas (evaluabilidad de planes estratégicos), el Decreto 317/2003 de Cartas de Servicios (informe favorable previo de la Consejería competente en calidad de servicios y publicación en BOJA) y el Libro de Sugerencias y Reclamaciones (que no interrumpe plazos de recursos administrativos).',
    examTrapsAndHighYield: [
      'TRAMPA: La presentación de una queja o reclamación en el Libro de Sugerencias y Reclamaciones NO tiene en ningún caso la calificación de recurso administrativo ni suspende o interrumpe los plazos legales para interponer recursos.',
      'TRAMPA: El incumplimiento de un compromiso de calidad recogido en una Carta de Servicios da lugar a las medidas de subsanación o compensación previstas en la propia Carta, pero NO genera por sí solo derecho a indemnización por responsabilidad patrimonial automática (art. 4.f Decreto 317/2003).',
      'Las Cartas de Servicios se aprueban previo informe preceptivo y favorable del órgano competente en organización y calidad de los servicios (Inspección General de Servicios / Dirección General competente) y se publican en el BOJA.',
      'El CAF (Common Assessment Framework) es la herramienta europea de autoevaluación de calidad diseñada específicamente para las Administraciones Públicas, inspirada en el modelo EFQM.',
      'La evaluabilidad ex ante en la Junta de Andalucía verifica antes de aprobar un plan si sus objetivos son medibles y cuentan con indicadores adecuados.'
    ],
    flashcards: [
      {
        front: '¿Qué es una Carta de Servicios según el Decreto 317/2003?',
        back: 'Documento público mediante el cual un órgano o entidad informa a la ciudadanía sobre los servicios que presta, los derechos de los usuarios y los compromisos de calidad asumidos con indicadores de seguimiento.'
      },
      {
        front: '¿Qué organismo de la Junta de Andalucía ostenta competencias en evaluación de políticas públicas?',
        back: 'El Instituto Andaluz de Administración Pública (IAAP).'
      },
      {
        front: '¿Interrumpe el plazo para interponer un recurso la presentación de una queja en el Libro de Sugerencias y Reclamaciones?',
        back: 'No. No tiene naturaleza de recurso administrativo ni suspende o interrumpe los plazos establecidos en la normativa vigente.'
      },
      {
        front: '¿Qué dos modelos de gestión de la calidad total son referencia en las AAPP europeas y andaluza?',
        back: 'El modelo EFQM y el Marco Común de Evaluación (CAF).'
      }
    ]
  },
  {
    id: 'C33',
    code: 33,
    part: 'comun',
    block: 'Bloque V · Administración Electrónica, Transparencia, Calidad, PRL e Igualdad',
    officialTitle:
      'La Prevención de Riesgos Laborales: Ley 31/1995 (LPRL). Organización de la prevención de riesgos laborales en la Administración de la Junta de Andalucía: Decreto 304/2011.',
    examWeight: 'ALTA',
    estimatedStudyMinutes: 75,
    executiveSummary:
      'La Ley 31/1995, de 8 de noviembre, de Prevención de Riesgos Laborales (LPRL), traspone la Directiva Marco 89/391/CEE y resulta plenamente aplicable tanto al personal laboral como al personal funcionario y estatutario de las Administraciones Públicas (art. 3.1 LPRL), imponiendo un deber general de protección eficaz frente a los riesgos laborales y los nueve principios de la acción preventiva (art. 15 LPRL). En el ámbito de la Administración de la Junta de Andalucía (excluyendo aquí la normativa específica sanitaria), el Decreto 304/2011, de 11 de octubre, regula la estructura organizativa preventiva a través de las Unidades de Prevención, los Centros de Prevención de Riesgos Laborales y los órganos de coordinación y participación.',
    normativeAndStandards: [
      'Ley 31/1995, de 8 de noviembre, de Prevención de Riesgos Laborales (LPRL).',
      'Real Decreto 39/1997, de 17 de enero, por el que se aprueba el Reglamento de los Servicios de Prevención.',
      'Decreto 304/2011, de 11 de octubre, por el que se regula la estructura organizativa de prevención de riesgos laborales para el personal al servicio de la Administración de la Junta de Andalucía.'
    ],
    sections: [
      {
        title: '1. Principios, derechos y obligaciones en la LPRL (Ley 31/1995)',
        content:
          'Todo trabajador tiene derecho a una protección eficaz en materia de seguridad y salud en el trabajo, lo que correlativamente impone a la Administración o empresario el deber de protección (art. 14 LPRL). La actividad preventiva debe integrarse en el sistema general de gestión a través del Plan de Prevención de Riesgos Laborales, la evaluación inicial de riesgos y la planificación de la actividad preventiva (art. 16).',
        keyPoints: [
          'Principios de la acción preventiva (art. 15 LPRL): evitar los riesgos; evaluar los que no se puedan evitar; combatir los riesgos en su origen; adaptar el trabajo a la persona; tener en cuenta la evolución de la técnica; sustituir lo peligroso por lo que entrañe poco o ningún peligro; planificar la prevención; adoptar medidas que antepongan la protección colectiva a la individual; y dar las debidas instrucciones a los trabajadores.',
          'Riesgo grave e inminente (art. 21 LPRL): el trabajador tiene derecho a interrumpir su actividad y abandonar el lugar de trabajo si considera que entraña riesgo grave e inminente para su vida o salud; los representantes de los trabajadores pueden acordar por mayoría la paralización de la actividad.',
          'Vigilancia de la salud (art. 22 LPRL): periódica y voluntaria para el trabajador, salvo supuestos excepcionales (imprescindible para evaluar condiciones o verificar peligro para sí o terceros), siempre respetando la intimidad y confidencialidad médica.'
        ]
      },
      {
        title: '2. Órganos de representación y participación: Delegados de Prevención y Comités',
        content:
          'La LPRL garantiza la consulta y participación de los empleados públicos mediante los Delegados de Prevención (representantes con funciones específicas en materia preventiva, designados por y entre los representantes del personal según escala de plantilla) y el Comité de Seguridad y Salud.',
        table: {
          headers: ['Órgano participativo (LPRL)', 'Umbral y composición', 'Función principal'],
          rows: [
            ['Delegados de Prevención (art. 35)', 'De 1 (en plantillas de hasta 30 o 31-49) hasta 8 delegados (≥ 4.001 trabajadores)', 'Colaborar en la mejora preventiva, promover cooperación, acompañar a técnicos e Inspección de Trabajo y vigilar cumplimiento normativo'],
            ['Comité de Seguridad y Salud (art. 38)', 'Obligatorio en empresas o centros de trabajo con 50 o más trabajadores. Composición PARITARIA (Delegados de Prevención y representantes de la Administración/empresa en igual número)', 'Órgano paritario y colegiado de participación destinado a la consulta regular y periódica de las actuaciones en PRL']
          ]
        }
      },
      {
        title: '3. Organización de la PRL en la Administración de la Junta de Andalucía (Decreto 304/2011)',
        content:
          'El Decreto 304/2011 regula la estructura organizativa preventiva para el personal al servicio de la Administración General de la Junta de Andalucía (administración general y sus agencias administrativas y de régimen especial en los términos del decreto). Combina la coordinación estratégica con la ejecución especializada a través de servicios de prevención propios.',
        keyPoints: [
          'Dirección General competente en Función Pública / PRL: coordina el Sistema de Prevención de Riesgos Laborales de la Administración de la Junta.',
          'Unidades de Prevención de Riesgos Laborales: existen Unidades de Prevención en cada Consejería (servicios centrales y delegaciones territoriales/provinciales) y en las agencias incluidas, constituyendo servicios de prevención propios con las especialidades técnicas (Seguridad en el Trabajo, Higiene Industrial, Ergonomía y Psicosociología Aplicada) y coordinación con Vigilancia de la Salud.',
          'Comisión Interdepartamental de Prevención de Riesgos Laborales y Comités Sectoriales de Seguridad y Salud (incluyendo la Mesa Sectorial de Administración General y Comités Provinciales de Seguridad y Salud).'
        ]
      }
    ],
    andalusiaSpecifics:
      'El Decreto 304/2011 estructura el modelo preventivo de la Administración General de la Junta de Andalucía mediante Unidades de Prevención en Consejerías y Delegaciones, coordinadas con los Centros de Prevención de Riesgos Laborales provinciales (adscritos a la Consejería competente en Empleo) y los Comités de Seguridad y Salud propios de la Junta.',
    examTrapsAndHighYield: [
      'TRAMPA: Entre los principios de la acción preventiva del art. 15 LPRL se exige anteponer la protección COLECTIVA a la protección INDIVIDUAL (no al revés).',
      'TRAMPA: El Comité de Seguridad y Salud es obligatorio a partir de 50 o más trabajadores (art. 38 LPRL) y tiene siempre composición PARITARIA entre Delegados de Prevención y representantes de la Administración/empresa.',
      'La LPRL EXCLUYE de su ámbito a determinadas actividades cuyas particularidades lo impidan (policía, seguridad y resguardo aduanero, servicios operativos de protección civil y peritaje forense en grave riesgo y fuerzas armadas), pero SÍ se aplica plenamente al personal civil de las AAPP.',
      'El coste de las medidas relativas a la seguridad y salud en el trabajo NO podrá recaer en modo alguno sobre los trabajadores (art. 14.5 LPRL).',
      'En Andalucía, la estructura organizativa preventiva general de la Administración de la Junta se rige por el Decreto 304/2011, de 11 de octubre.'
    ],
    flashcards: [
      {
        front: '¿A partir de qué número de trabajadores es obligatorio constituir un Comité de Seguridad y Salud y cómo se compone?',
        back: 'A partir de 50 o más trabajadores; su composición es paritaria entre los Delegados de Prevención y los representantes de la Administración o empresa (art. 38 LPRL).'
      },
      {
        front: '¿Qué principio establece el art. 15.1.h LPRL entre protección colectiva e individual?',
        back: 'Adoptar medidas que antepongan la protección colectiva a la individual.'
      },
      {
        front: '¿Qué norma regula la estructura organizativa de PRL en la Administración de la Junta de Andalucía?',
        back: 'El Decreto 304/2011, de 11 de octubre.'
      },
      {
        front: '¿En qué casos es obligatoria la vigilancia de la salud según el art. 22 LPRL?',
        back: 'Por regla general es voluntaria; solo es obligatoria (previo informe de los representantes) cuando sea imprescindible para evaluar efectos de condiciones de trabajo, verificar si el estado de salud es un peligro para sí o terceros, o por disposición legal en riesgos especiales.'
      }
    ]
  },
  {
    id: 'C34',
    code: 34,
    part: 'comun',
    block: 'Bloque V · Administración Electrónica, Transparencia, Calidad, PRL e Igualdad',
    officialTitle:
      'Igualdad de género: conceptos generales. Género, discriminación directa, indirecta y salarial. Acción positiva. Roles, estereotipos y segregación. Acoso sexual y por razón de sexo. Lenguaje no sexista y transversalidad.',
    examWeight: 'ALTA',
    estimatedStudyMinutes: 65,
    executiveSummary:
      'La igualdad efectiva entre mujeres y hombres exige superar la igualdad meramente formal ante la ley (art. 14 CE) para alcanzar la igualdad real y material (art. 9.2 CE). Esto requiere dominar los conceptos estructurales de género: la distinción sexo/género, los tipos de discriminación (directa, indirecta y brecha o discriminación salarial), las medidas de acción positiva para corregir desventajas históricas, el análisis de roles y estereotipos (que generan segregación horizontal y vertical como el techo de cristal), la prevención del acoso sexual y por razón de sexo, el uso no sexista del lenguaje administrativo y el principio de transversalidad de género (gender mainstreaming).',
    normativeAndStandards: [
      'CE 1978: arts. 9.2 y 14.',
      'Ley Orgánica 3/2007, de 22 de marzo, para la igualdad efectiva de mujeres y hombres (arts. 3-15).',
      'Ley 12/2007, de 26 de noviembre, para la promoción de la igualdad de género en Andalucía (arts. 3-5).'
    ],
    sections: [
      {
        title: '1. Sexo vs género, discriminación y acción positiva',
        content:
          'El sexo hace referencia a las diferencias biológicas y fisiológicas entre hombres y mujeres, mientras que el género es la construcción social, cultural e histórica que asigna roles, comportamientos, identidades y valores diferenciados a unas y otros. De esta asimetría nacen las distintas formas de discriminación jurídica.',
        table: {
          headers: ['Concepto', 'Definición jurídica y ejemplos'],
          rows: [
            ['Discriminación directa', 'Situación en que se encuentra una persona que sea, haya sido o pudiera ser tratada, en atención a su sexo, de manera menos favorable que otra en situación comparable (ej. exigir menor salario o impedir ascenso por embarazo)'],
            ['Discriminación indirecta', 'Disposición, criterio o práctica aparentemente neutros que pone a personas de un sexo en desventaja particular con respecto a personas del otro, salvo justificación objetiva por finalidad legítima y medios adecuados y necesarios (ej. penalizar el tiempo parcial cuando mayoritariamente lo ejercen mujeres)'],
            ['Discriminación salarial', 'Vulneración del principio de igual retribución por trabajo de igual valor (art. 28 ET y Directiva UE 2023/970); se refleja en la brecha salarial de género'],
            ['Acción positiva', 'Medidas específicas de carácter temporal adoptadas por los poderes públicos (y negociación colectiva) a favor de las mujeres para corregir situaciones patentes de desigualdad de hecho respecto de los hombres; deben ser razonables y proporcionadas']
          ]
        }
      },
      {
        title: '2. Roles, estereotipos, segregación laboral y acoso',
        content:
          'Los roles de género (funciones asignadas tradicionalmente: productiva al hombre, reproductiva y de cuidados a la mujer) y los estereotipos perpetúan la desigualdad en el ámbito público y laboral, manifestándose en una doble segregación ocupacional y en situaciones de violencia en el trabajo.',
        keyPoints: [
          'Segregación horizontal: concentración de mujeres y hombres en sectores o profesiones distintos (ej. feminización de cuidados/educación frente a masculinización de ingenierías/TIC).',
          'Segregación vertical ("techo de cristal" y "suelo pegajoso"): dificultad invisible para que las mujeres accedan a los puestos de máxima dirección y toma de decisiones ("techo de cristal") o queden retenidas en los niveles salariales y categorías inferiores ("suelo pegajoso").',
          'Acoso sexual: cualquier comportamiento, verbal o físico, de naturaleza sexual que tenga el propósito o produzca el efecto de atentar contra la dignidad de una persona, en particular cuando se crea un entorno intimidatorio, degradante u ofensivo.',
          'Acoso por razón de sexo: cualquier comportamiento realizado en función del sexo de una persona, con el propósito o efecto de atentar contra su dignidad y de crear un entorno intimidatorio, degradante u ofensivo (no requiere connotación sexual).'
        ]
      },
      {
        title: '3. Lenguaje no sexista, representación equilibrada y transversalidad',
        content:
          'Las Administraciones Públicas deben erradicar el uso androcéntrico o sexista del lenguaje en todas las normas, resoluciones, formularios y comunicaciones institucionales (empleando genéricos reales, abstractos, desdoblamientos cuando proceda o fórmulas neutras como "la persona titular", "la ciudadanía"). Igualmente, rigen la presencia equilibrada y el enfoque transversal.',
        keyPoints: [
          'Representación equilibrada (LO 3/2007 D.A. 1ª y art. 3.10 Ley 12/2007): presencia de mujeres y hombres de forma que, en el conjunto al que se refiera, las personas de cada sexo no superen el 60% ni sean menos del 40%.',
          'Transversalidad de género (gender mainstreaming): integración activa de la perspectiva de género en la formulación, ejecución y evaluación de todas las políticas públicas, normas y presupuestos, en lugar de limitarse a políticas aisladas de mujer.'
        ]
      }
    ],
    andalusiaSpecifics:
      'La Ley 12/2007 (art. 3) incorpora definiciones legales precisas de transversalidad, lenguaje no sexista, empoderamiento y representación equilibrada (40/60), obligando a la Administración de la Junta a emplear lenguaje inclusivo en toda su producción documental y administrativa (Instrucciones y Guías del IAM y del IAAP).',
    examTrapsAndHighYield: [
      'TRAMPA: En el acoso SEXUAL el comportamiento es de naturaleza sexual; en el acoso POR RAZÓN DE SEXO el comportamiento NO es de naturaleza sexual, sino motivado por el sexo de la persona (por ejemplo, hostigamiento por embarazo o conciliación). Ambos se consideran en todo caso discriminatorios.',
      'TRAMPA: La representación equilibrada exige una horquilla del 40% al 60% para cada sexo (nunca puede ser inferior al 40% ni superior al 60%, por lo que 35%-65% incumple la regla).',
      'Las medidas de acción positiva (art. 11 LO 3/2007) tienen carácter TEMPORAL y deben cesar cuando desaparezca la situación patente de desigualdad de hecho que las motivó.',
      'La discriminación INDIRECTA parte de una norma o práctica APARENTEMENTE NEUTRA que en su aplicación práctica perjudica desproporcionadamente a un sexo sin justificación objetiva.',
      'El "techo de cristal" alude a la segregación VERTICAL (barreras invisibles de acceso a puestos directivos), mientras que la concentración de mujeres en determinados sectores profesionales es segregación HORIZONTAL.'
    ],
    flashcards: [
      {
        front: '¿Qué porcentajes definen la representación equilibrada entre mujeres y hombres?',
        back: 'Que en el conjunto de que se trate las personas de cada sexo no superen el 60% ni sean menos del 40%.'
      },
      {
        front: '¿Qué diferencia al acoso sexual del acoso por razón de sexo (art. 7 LO 3/2007)?',
        back: 'El acoso sexual implica un comportamiento de naturaleza sexual; el acoso por razón de sexo se realiza en función del sexo de la persona sin connotación sexual, atentando ambos contra la dignidad.'
      },
      {
        front: '¿Qué es la discriminación indirecta por razón de sexo?',
        back: 'Aquella en que una disposición, criterio o práctica aparentemente neutros pone a personas de un sexo en desventaja particular respecto a las del otro, salvo justificación objetiva y proporcionada.'
      },
      {
        front: '¿Qué significa la transversalidad de género (gender mainstreaming)?',
        back: 'Integrar la perspectiva de igualdad de género de forma sistemática en la elaboración, ejecución y evaluación de todas las políticas públicas, normas y presupuestos.'
      }
    ]
  },
  {
    id: 'C35',
    code: 35,
    part: 'comun',
    block: 'Bloque V · Administración Electrónica, Transparencia, Calidad, PRL e Igualdad',
    officialTitle:
      'Normativa de igualdad y contra la violencia de género: CE, Estatuto de Autonomía, Ley 12/2007 (modif. Ley 9/2018) y Ley 13/2007 (modif. Ley 7/2018). Unidades de Igualdad, pertinencia e impacto de género y Comisión de Impacto de Género en los Presupuestos.',
    examWeight: 'MUY ALTA',
    estimatedStudyMinutes: 90,
    executiveSummary:
      'El bloque normativo de igualdad y lucha contra la violencia de género en Andalucía se asienta en la CE (arts. 9.2, 14, 35) y el Estatuto de Autonomía (arts. 10.2, 14, 38, 73, 114), y se desarrolla en dos leyes andaluzas fundamentales profundamente reforzadas en 2018: la Ley 12/2007, de 26 de noviembre, para la promoción de la igualdad de género en Andalucía (modificada por la Ley 9/2018), y la Ley 13/2007, de 26 de noviembre, de medidas de prevención y protección integral contra la violencia de género (modificada por la Ley 7/2018). Destacan los instrumentos institucionales andaluces: las Unidades de Igualdad de Género en cada Consejería, el informe obligatorio de evaluación de impacto de género (pertinencia e impacto, Decreto 17/2012) y la Comisión de Impacto de Género en los Presupuestos.',
    normativeAndStandards: [
      'CE 1978: arts. 9.2, 14 y 35.1; Estatuto de Autonomía para Andalucía: arts. 10.2, 14, 16, 38, 73 y 114.',
      'Ley Orgánica 3/2007 (Igualdad efectiva) y Ley Orgánica 1/2004 (Medidas de Protección Integral contra la Violencia de Género).',
      'Ley 12/2007, de 26 de noviembre, para la promoción de la igualdad de género en Andalucía (modificada por la Ley 9/2018, de 8 de octubre) y Decreto 17/2012.',
      'Ley 13/2007, de 26 de noviembre, de medidas de prevención y protección integral contra la violencia de género (modificada por la Ley 7/2018, de 30 de julio).'
    ],
    sections: [
      {
        title: '1. Marco constitucional, estatutario y Ley 12/2007 (modificada por Ley 9/2018)',
        content:
          'El Estatuto de Autonomía atribuye a Andalucía competencia exclusiva sobre promoción de la igualdad de hombres y mujeres (art. 73) e impone la evaluación de impacto de género en las leyes y presupuestos (art. 114). La Ley 12/2007, reformada sustancialmente por la Ley 9/2018, ordena la transversalidad mediante el Plan Estratégico para la Igualdad de Mujeres y Hombres, el Observatorio Andaluz de la Igualdad de Género, la Comisión Interdepartamental para la Igualdad y la prohibición de contratar o subvencionar a entidades sancionadas por discriminación o sin plan de igualdad cuando sea exigible.',
        keyPoints: [
          'Novedades de la Ley 9/2018 en la Ley 12/2007: refuerza las Unidades de Igualdad de Género en todas las Consejerías, introduce la auditoría salarial y la vigilancia de la brecha salarial, prohíbe ayudas/contratos a empresas sancionadas por alentar desigualdad o violencia y amplía los permisos de corresponsabilidad y conciliación.',
          'Unidades de Igualdad de Género (art. 60 Ley 12/2007, modificada por Ley 9/2018, y Decreto 275/2010): existen en todas las Consejerías (adscritas a la Viceconsejería o Secretaría General Técnica) encargadas de impulsar la transversalidad, emitir los informes de evaluación de impacto de género de las disposiciones de su Consejería y recopilar estadísticas desagregadas por sexo.',
          'El Instituto Andaluz de la Mujer (IAM) es el organismo autónomo (agencia administrativa) competente para coordinar e impulsar las políticas de igualdad y prevención de la violencia de género en la Junta.'
        ]
      },
      {
        title: '2. Pertinencia e impacto de género y Comisión de Impacto de Género en los Presupuestos',
        content:
          'Todo proyecto de ley, disposición reglamentaria y plan que apruebe el Consejo de Gobierno de Andalucía debe incorporar de forma preceptiva un informe sobre su impacto por razón de género (art. 6.2 Ley 12/2007 y Decreto 17/2012, de 7 de febrero). Asimismo, el Anteproyecto de Ley del Presupuesto de la Comunidad Autónoma se somete a evaluación presupuestaria con enfoque de género.',
        table: {
          headers: ['Instrumento', 'Normativa', 'Funcionamiento práctico en la Junta de Andalucía'],
          rows: [
            ['Informe de Pertinencia de Género', 'Decreto 17/2012 / Ley 12/2007', 'Análisis previo que determina si la norma/plan es "pertinente al género" (afecta a mujeres y hombres de forma directa o indirecta) o "no pertinente"'],
            ['Informe de Evaluación de Impacto de Género', 'Art. 6.2 Ley 12/2007 y Decreto 17/2012', 'Obligatorio cuando la norma sea pertinente al género; redactado por el centro directivo con asesoramiento de la Unidad de Igualdad de Género de la Consejería, analizando situación de partida, objetivos y medidas correctoras'],
            ['Comisión de Impacto de Género en los Presupuestos', 'Art. 8 Ley 12/2007 y Decreto 20/2010', 'Adscrita a la Consejería competente en materia de Hacienda (integrada paritariamente por representantes de Consejerías e IAM). Emite el Informe de Evaluación de Impacto de Género del Anteproyecto de Ley del Presupuesto (metodología G+)']
          ]
        }
      },
      {
        title: '3. Ley 13/2007 contra la Violencia de Género (modificada por Ley 7/2018)',
        content:
          'La Ley 13/2007, de 26 de noviembre, modificada ampliamente por la Ley 7/2018, de 30 de julio, amplía de forma decisiva el concepto de violencia de género respecto a la Ley Orgánica 1/2004 estatal (que inicialmente se circunscribía al ámbito de pareja o expareja), reconociendo todas las manifestaciones de violencia ejercida sobre las mujeres por el hecho de serlo, exista o no relación afectiva previa.',
        keyPoints: [
          'Manifestaciones reconocidas (art. 3 Ley 13/2007 tras Ley 7/2018): violencia física, psicológica, económica y sexual (agresiones/abusos/acoso), así como violencia vicaria (daño ejercido sobre hijas e hijos o personas allegadas para dañar a la mujer), trata con fines de explotación sexual, mutilación genital femenina, matrimonio forzado y ciberviolencia/violencia digital.',
          'Ampliación del concepto de víctima: incluye a la mujer y a sus hijas e hijos menores (y personas bajo su tutela o acogimiento) que sufran el entorno violento.',
          'Acreditación de la situación de violencia de género (art. 30 bis Ley 13/2007): además de sentencia o orden de protección judicial, permite acreditación administrativa mediante informe del Ministerio Fiscal, o informes de los servicios sociales públicos, servicios especializados de atención a la mujer (IAM) o servicios de acogida, sin exigir denuncia judicial previa para acceder a recursos y ayudas autonómicas.'
        ]
      }
    ],
    andalusiaSpecifics:
      'La Comisión de Impacto de Género en los Presupuestos de la Junta de Andalucía (adscrita a Hacienda, aplicando la clasificación G+ a los programas presupuestarios) y la acreditación administrativa sin denuncia previa de la Ley 13/2007 tras la reforma de la Ley 7/2018 son rasgos pioneros y altamente preguntados en Andalucía.',
    examTrapsAndHighYield: [
      'TRAMPA: La Comisión de Impacto de Género en los Presupuestos (art. 8 Ley 12/2007) está adscrita a la Consejería competente en materia de HACIENDA (no a la Consejería de Igualdad ni al IAM, aunque el IAM participe en ella).',
      'TRAMPA: En Andalucía, tras la reforma de la Ley 7/2018 sobre la Ley 13/2007, NO es necesario que exista relación de pareja o expareja para que exista violencia de género (abarca agresiones sexuales fuera de la pareja, trata, mutilación, violencia vicaria y ciberviolencia), ni es imprescindible denuncia previa para la acreditación administrativa de recursos.',
      'El informe de evaluación de impacto de género en la elaboración de normas (Decreto 17/2012) debe ser remitido por el órgano competente al Instituto Andaluz de la Mujer (IAM) para conocimiento/observaciones en determinados casos o tramitado por la Unidad de Igualdad de la Consejería.',
      'Las Unidades de Igualdad de Género existen en TODAS las Consejerías de la Administración de la Junta de Andalucía (art. 60 Ley 12/2007 tras Ley 9/2018).',
      'El art. 114 del Estatuto de Autonomía de Andalucía eleva a rango estatutario la exigencia de que en el procedimiento de elaboración de las leyes y disposiciones reglamentarias de la Comunidad Autónoma se tenga en cuenta el impacto por razón de género.'
    ],
    flashcards: [
      {
        front: '¿A qué Consejería está adscrita la Comisión de Impacto de Género en los Presupuestos (art. 8 Ley 12/2007)?',
        back: 'A la Consejería competente en materia de Hacienda (con representación paritaria entre las Consejerías y el Instituto Andaluz de la Mujer).'
      },
      {
        front: '¿Qué ley modificó la Ley 12/2007 de Igualdad y qué ley modificó la Ley 13/2007 de Violencia de Género?',
        back: 'La Ley 12/2007 fue modificada por la Ley 9/2018, de 8 de octubre; la Ley 13/2007 fue modificada por la Ley 7/2018, de 30 de julio.'
      },
      {
        front: '¿Qué aporta la reforma de la Ley 7/2018 respecto a la acreditación de víctima de violencia de género en Andalucía?',
        back: 'Permite acreditar administrativamente la situación de violencia de género (mediante informes de servicios sociales o centros del IAM) sin necesidad de denuncia judicial previa para acceder a ayudas y recursos.'
      },
      {
        front: '¿Qué artículo del Estatuto de Autonomía impone la evaluación de impacto de género en la elaboración normativa?',
        back: 'El artículo 114 del Estatuto de Autonomía para Andalucía (desarrollado en el art. 6.2 de la Ley 12/2007 y el Decreto 17/2012).'
      }
    ]
  }
];
