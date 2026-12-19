import type { SyllabusTopic } from '../../types/ope';

export const SPECIFIC_TOPICS_21_45: SyllabusTopic[] = [
  {
    id: 'E21',
    code: 21,
    part: 'especifico',
    block: 'B3 · Datos, Inteligencia Artificial y Ciberseguridad',
    officialTitle:
      'Inteligencia Artificial: régimen jurídico (Reglamento UE 2024/1689, ENIA, Estrategia Andaluza de IA 2030), clasificación de sistemas y ética de la IA',
    examWeight: 'MUY ALTA',
    estimatedStudyMinutes: 110,
    executiveSummary:
      'La Inteligencia Artificial constituye uno de los pilares de transformación de la Administración Pública y un tema de máxima actualidad en la convocatoria A1.2019 tras la aprobación del Reglamento (UE) 2024/1689 (AI Act). El opositor debe dominar la taxonomía jurídica de riesgos del AI Act (inaceptable, alto riesgo, transparencia y mínimo), las obligaciones específicas de los modelos de IA de propósito general (GPAI), el régimen de gobernanza europeo y nacional (Oficina de IA y AESIA en A Coruña), la ENIA y la Estrategia Andaluza de IA 2030 impulsada por la ADA. En el plano técnico, es imprescindible diferenciar paradigmas de aprendizaje automático, redes neuronales profundas, arquitecturas Transformer/LLM, RAG, PLN, visión artificial, sistemas expertos, agentes autónomos y robótica, integrando los principios de IA fiable y explicable (XAI).',
    normativeAndStandards: [
      'Reglamento (UE) 2024/1689 (AI Act), publicado en el DOUE el 12/07/2024 (en vigor el 01/08/2024)',
      'Real Decreto 729/2023, de 22 de agosto, por el que se aprueba el Estatuto de la Agencia Española de Supervisión de la Inteligencia Artificial (AESIA)',
      'Estrategia Nacional de Inteligencia Artificial (ENIA) 2024',
      'Estrategia Andaluza de Inteligencia Artificial 2030 (Acuerdo del Consejo de Gobierno de 27/06/2023)',
      'Directrices éticas para una IA fiable (Grupo de Expertos de Alto Nivel de la Comisión Europea, HLEG-IA) y herramienta ALTAI',
      'ISO/IEC 42001 (Sistema de Gestión de IA) e ISO/IEC 23894 (Gestión de riesgos de IA)',
    ],
    sections: [
      {
        title: '1. Reglamento (UE) 2024/1689 (AI Act): enfoque basado en el riesgo y calendario',
        content:
          'El Reglamento (UE) 2024/1689 armoniza las reglas para la introducción en el mercado, puesta en servicio y uso de sistemas de IA en la Unión Europea bajo un enfoque proporcional al riesgo. Es especialmente relevante para las Administraciones Públicas, ya que muchos sistemas usados en selección de personal, acceso a prestaciones esenciales o evaluación de solvencia/riesgo se clasifican en el Anexo III como de alto riesgo.',
        keyPoints: [
          'Prácticas prohibidas (art. 5): manipulación subliminal, explotación de vulnerabilidades, puntuación ciudadana (social scoring), policía predictiva basada únicamente en perfilado, inferencia de emociones en trabajo/educación, categorización biométrica por datos sensibles y scraping no selectivo de rostros.',
          'Sistemas de Alto Riesgo (art. 6 y Anexos I y III): requieren sistema de gestión de riesgos, gobernanza de datos, documentación técnica, registro de logs, transparencia, supervisión humana (human-in-the-loop/on-the-loop), precisión/robustez/ciberseguridad y evaluación de impacto en derechos fundamentales (FRIA, art. 27) obligatoria para organismos públicos.',
          'Riesgo limitado / obligaciones de transparencia (art. 50): chatbots deben informar de que interactúan con IA; contenidos sintéticos (deepfakes) deben marcarse de forma legible por máquina.',
          'Modelos de IA de propósito general (GPAI, cap. V): documentación técnica, política de derechos de autor y resumen de datos de entrenamiento; obligaciones reforzadas si presentan riesgo sistémico (umbral de 10^25 FLOPs de cómputo en entrenamiento).',
        ],
        table: {
          headers: ['Nivel de riesgo / Categoría', 'Base jurídica AI Act', 'Obligaciones principales', 'Plazo de aplicación desde entrada en vigor (01/08/2024)'],
          rows: [
            ['Riesgo inaceptable (prohibido)', 'Art. 5', 'Prohibición absoluta de comercialización y uso en la UE', '6 meses (02/02/2025)'],
            ['Modelos GPAI y Gobernanza', 'Cap. V y VII', 'Documentación, transparencia de entrenamiento, evaluación riesgo sistémico (>10^25 FLOPs)', '12 meses (02/08/2025)'],
            ['Alto riesgo (Anexo III) y Transparencia', 'Art. 6, Anexo III, Art. 50', 'Marcado CE, gestión riesgos, logs, supervisión humana, registro UE, FRIA en sector público', '24 meses (02/08/2026)'],
            ['Alto riesgo integrado en producto (Anexo I)', 'Art. 6.1 y Anexo I', 'Evaluación de conformidad sectorial (productos sanitarios, maquinaria, aviación, etc.)', '36 meses (02/08/2027)'],
          ],
        },
      },
      {
        title: '2. Gobernanza en España y Andalucía: AESIA, ENIA y Estrategia Andaluza 2030',
        content:
          'A nivel institucional, el AI Act crea la Oficina Europea de IA y exige a cada Estado miembro designar autoridades notificantes y de vigilancia del mercado. España fue pionera en Europa al crear la AESIA con sede en A Coruña.',
        keyPoints: [
          'AESIA (RD 729/2023): adscrita al Ministerio para la Transformación Digital y de la Función Pública (Secretaría de Estado de Digitalización e IA). Supervisa, asesora, impulsa sandboxes regulatorios y coordina la inspección en España.',
          'ENIA (actualización 2024): gira en torno a 3 ejes — reforzar capacidades de supercomputación/nube/datos (BSC, modelos fundacionales en español y lenguas cooficiales como ALIA), facilitar el despliegue en sector público y privado, y garantizar una IA transparente, ética y humanística.',
          'Estrategia Andaluza de IA 2030: impulsada por la Agencia Digital de Andalucía (ADA), orientada a posicionar a Andalucía en el ecosistema europeo de IA mediante casos de uso en sanidad (SAS), educación, justicia, agricultura y administración inteligente, creando el Centro de Inteligencia Artificial de Andalucía.',
        ],
      },
      {
        title: '3. Taxonomía técnica de la Inteligencia Artificial',
        content:
          'Desde la perspectiva de la ingeniería informática, los sistemas de IA abarcan desde enfoques simbólicos clásicos hasta arquitecturas conexionistas modernas basadas en aprendizaje profundo y atención.',
        keyPoints: [
          'Machine Learning (ML): aprendizaje supervisado (clasificación y regresión: SVM, Random Forest, XGBoost), no supervisado (clustering K-means/DBSCAN, reducción dimensional PCA/UMAP), autosupervisado (preentrenamiento de LLMs) y por refuerzo (RL / RLHF mediante recompensa y política).',
          'Deep Learning y Transformers: redes neuronales profundas (CNN para visión, RNN/LSTM para secuencias) y arquitectura Transformer (mecanismo de autoatención multi-cabeza, Vaswani et al. 2017) que sustenta los Grandes Modelos de Lenguaje (LLM) y modelos multimodales.',
          'PLN, RAG y Agentes: Procesamiento del Lenguaje Natural (tokenización, embeddings, NER, resumen), Generación Aumentada por Recuperación (RAG: vector DB + recuperación semántica para reducir alucinaciones sin reentrenar) y Agentes autónomos (planificación, memoria y uso de herramientas/function calling).',
          'IA Simbólica y Híbrida: Sistemas Expertos (base de conocimiento, motor de inferencia encadenamiento hacia adelante/atrás, módulo de explicación), grafos de conocimiento y robótica cognitiva.',
        ],
        table: {
          headers: ['Paradigma', 'Mecanismo clave', 'Ejemplos de algoritmos / modelos', 'Uso típico en Administración Pública'],
          rows: [
            ['Supervisado', 'Pares entrada-etiqueta (X, y)', 'Regresión logística, XGBoost, MLP', 'Detección de fraude fiscal, clasificación de expedientes'],
            ['No supervisado', 'Patrones sin etiquetas previas', 'K-Means, DBSCAN, Isolation Forest', 'Detección de anomalías en ciberseguridad, segmentación'],
            ['Por refuerzo / RLHF', 'Agente, entorno, recompensa', 'Q-Learning, PPO, DPO', 'Alineamiento de asistentes conversacionales, optimización energética'],
            ['Transformers / LLM + RAG', 'Autoatención + contexto vectorial', 'GPT, Llama, Mistral, ALIA + FAISS/pgvector', 'Asistentes jurídicos, resumen de resoluciones BOJA, atención ciudadana'],
          ],
        },
      },
      {
        title: '4. Ética de la IA, sesgos algorítmicos y explicabilidad (XAI)',
        content:
          'En el sector público, toda decisión automatizada o asistida por IA está sujeta a los principios constitucionales de igualdad, seguridad jurídica, interdicción de la arbitrariedad (art. 9.3 CE) y motivación de los actos administrativos (art. 35 Ley 39/2015), además del art. 22 del RGPD sobre decisiones individuales automatizadas.',
        keyPoints: [
          '7 requisitos de la IA fiable (HLEG-IA): (1) acción y supervisión humanas, (2) solidez técnica y seguridad, (3) gestión de privacidad y datos, (4) transparencia, (5) diversidad, no discriminación y equidad, (6) bienestar social y ambiental, (7) rendición de cuentas (accountability).',
          'Mitigación de sesgos: sesgo histórico, de representación y de medición; auditoría de datasets, métricas de equidad (paridad demográfica, igualdad de oportunidades).',
          'Explicabilidad (XAI): modelos intrínsecamente interpretables (árboles de decisión, regresión lineal) frente a métodos post-hoc agnósticos (SHAP basado en valores de Shapley y LIME).',
        ],
      },
    ],
    andalusiaSpecifics:
      'La Junta de Andalucía aprobó la Estrategia Andaluza de Inteligencia Artificial 2030 (junio 2023), coordinada por la Agencia Digital de Andalucía (ADA), junto con el despliegue de soluciones de IA en el SAS (diagnóstico por imagen, cribado), Justicia, SAE (perfilado asistido) y automatización administrativa. Todo desarrollo de IA en la Junta debe cumplir el ENS (RD 311/2022), el RGPD, las pautas MADEJA y someterse a la evaluación de derechos fundamentales (FRIA) cuando opere como sistema de alto riesgo del Anexo III del AI Act.',
    examTrapsAndHighYield: [
      'TRAMPA: El Reglamento (UE) 2024/1689 (AI Act) NO prohíbe los sistemas biométricos en bloque, sino la identificación biométrica remota en tiempo real en espacios públicos con fines policiales salvo excepciones taxativas (víctimas secuestro/trata, amenaza terrorista inminente, delitos graves) y autorización judicial previa.',
      'PLAZO CLAVE: Las prácticas prohibidas (art. 5) aplican a los 6 meses de la entrada en vigor (febrero 2025), GPAI a los 12 meses (agosto 2025) y la regla general de alto riesgo Anexo III a los 24 meses (agosto 2026).',
      'SANCIÓN MÁXIMA AI Act: Hasta 35 millones € o el 7 % del volumen de negocio mundial anual por infracciones de prácticas prohibidas (art. 5); hasta 15 M€ o 3 % por obligaciones de alto riesgo/GPAI; hasta 7,5 M€ o 1 % por información inexacta.',
      'FRIA (art. 27 AI Act): La evaluación de impacto en derechos fundamentales antes de poner en uso un sistema de alto riesgo es OBLIGATORIA para organismos de Derecho público y entidades privadas que presten servicios públicos.',
      'RAG vs Fine-Tuning: RAG reduce alucinaciones y actualiza conocimiento corporativo sin reentrenar pesos, aportando trazabilidad documental; Fine-Tuning adapta estilo, formato o dominio específico pero no garantiza hechos actualizados.',
    ],
    flashcards: [
      {
        front: '¿Cuándo entró en vigor el Reglamento (UE) 2024/1689 (AI Act) y cuál es su régimen de aplicación escalonada?',
        back: 'Entró en vigor el 01/08/2024 (20 días tras publicación en DOUE el 12/07/2024). Aplicación: 6 meses prohibiciones (02/02/2025), 12 meses GPAI y gobernanza (02/08/2025), 24 meses regla general y Anexo III (02/08/2026), 36 meses productos Anexo I (02/08/2027).',
      },
      {
        front: '¿Qué umbral computacional presume riesgo sistémico en un modelo GPAI según el AI Act?',
        back: 'Una cantidad acumulada de cómputo utilizada para su entrenamiento superior a 10^25 operaciones en coma flotante (FLOPs).',
      },
      {
        front: '¿Qué es la FRIA del art. 27 del AI Act y quién debe realizarla?',
        back: 'Es la Evaluación de Impacto en los Derechos Fundamentales previa al despliegue de sistemas de alto riesgo del Anexo III. Es obligatoria para organismos de Derecho público, prestadores de servicios públicos y evaluadores de solvencia/seguros de vida o salud.',
      },
      {
        front: '¿Diferencia entre SHAP y LIME en Explicabilidad (XAI)?',
        back: 'SHAP explica predicciones calculando valores de Shapley de teoría de juegos (consistencia global y local); LIME aproxima localmente el modelo caja negra mediante un modelo lineal interpretable alrededor de una instancia concreta.',
      },
      {
        front: '¿Qué es la AESIA y qué norma aprobó su Estatuto?',
        back: 'La Agencia Española de Supervisión de la Inteligencia Artificial (sede en A Coruña), cuyo Estatuto se aprobó mediante el Real Decreto 729/2023, de 22 de agosto.',
      },
    ],
    essayOutline: {
      introduction:
        'Contextualizar la irrupción de la Inteligencia Artificial como vector estratégico de modernización administrativa, enlazando el marco normativo pionero de la UE (Reglamento 2024/1689) con el despliegue nacional (ENIA, AESIA) y autonómico (Estrategia Andaluza de IA 2030).',
      epigraphs: [
        {
          epigraph: '1. Marco jurídico de la IA: Reglamento (UE) 2024/1689 (AI Act)',
          suggestedMinutes: 25,
          maxPoints: 9,
          mustInclude: [
            'Ámbito de aplicación y enfoque basado en riesgo (4 niveles)',
            'Prácticas prohibidas (art. 5) y sistemas de alto riesgo (Anexos I y III)',
            'Obligaciones de sistemas de alto riesgo, FRIA (art. 27) y transparencia (art. 50)',
            'Modelos GPAI (riesgo sistémico > 10^25 FLOPs) y calendario escalonado (6/12/24/36 meses)',
          ],
        },
        {
          epigraph: '2. Estrategias y gobernanza: Oficina IA, AESIA, ENIA y Estrategia Andaluza 2030',
          suggestedMinutes: 15,
          maxPoints: 6,
          mustInclude: [
            'AESIA (RD 729/2023) y sandboxes regulatorios',
            'Ejes de la ENIA y modelos fundacionales en español',
            'Estrategia Andaluza de IA 2030 y papel de la ADA',
          ],
        },
        {
          epigraph: '3. Clasificación técnica de los sistemas de Inteligencia Artificial',
          suggestedMinutes: 25,
          maxPoints: 9,
          mustInclude: [
            'Aprendizaje automático: supervisado, no supervisado, autosupervisado y por refuerzo (RLHF)',
            'Deep Learning, arquitectura Transformer, LLM y RAG',
            'PLN, Visión Artificial, Sistemas Expertos, Agentes autónomos y Robótica',
          ],
        },
        {
          epigraph: '4. Ética, sesgos, explicabilidad (XAI) e impacto en el procedimiento administrativo',
          suggestedMinutes: 15,
          maxPoints: 6,
          mustInclude: [
            '7 requisitos de IA fiable (HLEG-IA) y herramienta ALTAI',
            'Sesgos algorítmicos y métricas de equidad',
            'XAI (SHAP, LIME), art. 22 RGPD y motivación del acto administrativo (Ley 39/2015)',
          ],
        },
      ],
      andalusiaHook:
        'Destacar la Estrategia Andaluza de Inteligencia Artificial 2030 aprobada en 2023 y ejecutada por la Agencia Digital de Andalucía (ADA), señalando la aplicación práctica en ámbitos como la salud pública (SAS), empleo y automatización inteligente respetando ENS, RGPD y FRIA.',
      conclusion:
        'Sintetizar el equilibrio entre innovación tecnológica (LLMs, agentes, analítica avanzada) y garantías jurídicas y éticas para consolidar una Administración Pública andaluza transparente, eficiente y centrada en la ciudadanía.',
      oralDeliveryTips: [
        'Dedica los primeros 5 minutos a estructurar el esquema y reservar 5 minutos finales de repaso.',
        'Cita con precisión el número y año del Reglamento: (UE) 2024/1689 y el RD 729/2023 de AESIA.',
        'Usa una tabla mental o esquema limpio para los 4 niveles de riesgo y sus plazos de aplicación.',
        'Conecta la explicabilidad (XAI) con el principio de motivación administrativa de la Ley 39/2015.',
      ],
    },
  },
  {
    id: 'E22',
    code: 22,
    part: 'especifico',
    block: 'B3 · Datos, Inteligencia Artificial y Ciberseguridad',
    officialTitle:
      'Ciencia de datos: ciclo de vida, fundamentos estadísticos, herramientas de análisis y visualización, y operación de modelos (MLOps)',
    examWeight: 'ALTA',
    estimatedStudyMinutes: 90,
    executiveSummary:
      'La ciencia de datos articula la extracción de conocimiento accionable a partir de datos estructurados y no estructurados mediante métodos estadísticos, algoritmos de aprendizaje automático e ingeniería de datos. En el temario A1.2019 es clave dominar la metodología CRISP-DM (6 fases), la distinción entre ETL y ELT, las técnicas de validación cruzada y selección de métricas (diferenciando clases desbalanceadas donde Accuracy engaña y priman Precision, Recall, F1 y PR-AUC frente a RMSE/MAE en regresión), los fundamentos de estadística inferencial y multivariante, el ecosistema tecnológico Python/Spark/PyTorch/Scikit-learn, las herramientas de visualización BI (Power BI, Superset, Tableau) y el ciclo MLOps para mitigar data drift y concept drift en producción.',
    normativeAndStandards: [
      'CRISP-DM (Cross-Industry Standard Process for Data Mining)',
      'SEMMA (SAS) y KDD (Knowledge Discovery in Databases)',
      'ISO/IEC 25012 (Calidad del dato) e ISO/IEC 22989 (Conceptos y terminología de IA)',
      'ISO/IEC 5338 (Procesos del ciclo de vida de sistemas de IA)',
      'Normativa ENS (RD 311/2022) y RGPD aplicables al tratamiento analítico y seudonimización de datasets',
    ],
    sections: [
      {
        title: '1. Ciclo de vida de la ciencia de datos: CRISP-DM, ETL/ELT y Feature Engineering',
        content:
          'CRISP-DM es el estándar de facto para estructurar proyectos analíticos como un proceso iterativo de seis fases. Paralelamente, la ingeniería de datos prepara la materia prima mediante flujos ETL (Extract-Transform-Load, transformación previa al volcado en Data Warehouse) o ELT (Extract-Load-Transform, carga directa en Data Lake/Lakehouse y transformación distribuida posterior).',
        keyPoints: [
          '6 fases de CRISP-DM: (1) Comprensión del negocio, (2) Comprensión de los datos (EDA), (3) Preparación de los datos (limpieza, imputación, encoding, escalado), (4) Modelado, (5) Evaluación, (6) Despliegue.',
          'Feature Engineering: creación y transformación de variables predictoras — One-Hot Encoding / Target Encoding para categóricas, normalización Min-Max vs estandarización Z-score, manejo de outliers (IQR, Winsorización) e imputación (mediana, KNN).',
          'Evitar Data Leakage (fuga de datos): toda transformación dependiente de estadísticos de muestra (media, desviación, escalado, SMOTE) debe ajustarse exclusivamente sobre el conjunto de entrenamiento (fit en train, transform en test).',
        ],
      },
      {
        title: '2. Modelado, validación cruzada y métricas de evaluación',
        content:
          'La capacidad de generalización de un modelo exige equilibrar el compromiso sesgo-varianza (Bias-Variance Tradeoff) para evitar tanto el subajuste (underfitting, alto sesgo) como el sobreajuste (overfitting, alta varianza).',
        keyPoints: [
          'Validación: división Train/Validation/Test; Validación Cruzada K-Fold y Stratified K-Fold (imprescindible en clasificación desbalanceada); TimeSeriesSplit en series temporales para respetar la causalidad cronológica.',
          'Regularización: L1 (Lasso, induce dispersión y selecciona variables), L2 (Ridge, penaliza pesos grandes) y Elastic Net; en redes neuronales Dropout, Early Stopping y Batch Normalization.',
          'Selección de hiperparámetros: Grid Search, Random Search y Optimización Bayesiana (Optuna).',
        ],
        table: {
          headers: ['Tipo de problema', 'Métrica', 'Fórmula / Concepto', 'Cuándo usarla / Trampa habitual'],
          rows: [
            ['Clasificación', 'Precision vs Recall', 'P = TP/(TP+FP); R = TP/(TP+FN)', 'Precision si cuesta el falso positivo (spam); Recall si cuesta el falso negativo (fraude/diagnóstico)'],
            ['Clasificación desbalanceada', 'F1-Score / PR-AUC', 'Media armónica 2·P·R/(P+R)', 'Usar en lugar de Accuracy cuando la clase positiva es minoritaria (<5 %)'],
            ['Clasificación binaria', 'ROC-AUC', 'Área bajo curva TPR frente a FPR', 'Independiente del umbral; puede ser optimista si hay desbalanceo extremo'],
            ['Regresión', 'RMSE vs MAE vs R²', 'Raíz error cuadrático vs error absoluto medio', 'RMSE penaliza severamente outliers; MAE es robusto a valores atípicos'],
            ['Clustering', 'Coeficiente Silhouette', '(b - a) / max(a, b) en [-1, 1]', 'Evalúa cohesión intra-cluster frente a separación inter-cluster sin etiquetas'],
          ],
        },
      },
      {
        title: '3. Fundamentos estadísticos y MLOps',
        content:
          'La ciencia de datos descansa en la estadística descriptiva, inferencial y multivariante. Una vez validado el modelo, MLOps extiende los principios DevOps al aprendizaje automático para automatizar el entrenamiento continuo (CT), el versionado de datos y modelos, y la observabilidad en producción.',
        keyPoints: [
          'Fundamentos estadísticos: teorema de Bayes, distribuciones (Normal, Binomial, Poisson), contraste de hipótesis (estadístico, p-valor, error Tipo I alfa y Tipo II beta, potencia estadística), correlación (Pearson lineal vs Spearman monótona) y reducción dimensional (PCA lineal vs t-SNE/UMAP no lineal).',
          'MLOps (Madurez 0, 1 y 2): Feature Store (consistencia entre entrenamiento e inferencia), Model Registry (MLflow, trazabilidad de artefactos/parámetros), pipelines CT/CI/CD.',
          'Monitorización de degradación: Data Drift (cambio en distribución P(X) de entrada, medido con PSI o test Kolmogorov-Smirnov) y Concept Drift (cambio en la relación P(Y|X) entre entradas y objetivo).',
        ],
      },
      {
        title: '4. Ecosistema tecnológico de análisis y visualización',
        content:
          'La arquitectura analítica combina lenguajes científicos, motores de procesamiento distribuido y herramientas de inteligencia de negocio (BI) para democratizar la toma de decisiones basada en datos.',
        keyPoints: [
          'Python y manipulación tabular: NumPy (arrays vectorizados), Pandas (DataFrames en memoria), Polars (motor Rust multihilo y lazy evaluation) y DuckDB (OLAP embebido).',
          'Big Data y ML/DL: Apache Spark (procesamiento distribuido en memoria, RDD/DataFrame/Spark MLlib), Scikit-learn (ML clásico y pipelines), PyTorch (grafos dinámicos, dominante en investigación/LLMs) y TensorFlow/Keras.',
          'Visualización y BI: Microsoft Power BI (DAX, Power Query), Apache Superset (open source web-native ideal para arquitecturas soberanas AAPP) y Tableau.',
        ],
      },
    ],
    andalusiaSpecifics:
      'En la Junta de Andalucía, los proyectos analíticos se canalizan principalmente a través de la Agencia Digital de Andalucía (ADA), el Instituto de Estadística y Cartografía de Andalucía (IECA) y los sistemas de Business Intelligence del SAS (Base Poblacional de Salud / Diraya) y la Agencia Tributaria de Andalucía (ATRIAN). En el marco corporativo se priorizan plataformas abiertas interoperables (como Apache Superset o stacks Python/Spark en nube híbrida corporativa) junto a suites de BI corporativo, garantizando siempre la seudonimización previa y el cumplimiento del ENS.',
    examTrapsAndHighYield: [
      'TRAMPA CLÁSICA: En un dataset con 99 % de negativos y 1 % de positivos, un clasificador trivial que siempre predice negativo obtiene 99 % de Accuracy pero 0 de Recall y 0 de F1. Nunca usar Accuracy en clases desbalanceadas.',
      'DATA LEAKAGE: Aplicar StandardScaler o SMOTE sobre todo el dataset antes de hacer train_test_split contamina el conjunto de test con información estadística del entrenamiento.',
      'L1 vs L2: La regularización L1 (Lasso) lleva coeficientes exactamente a cero (selección automática de características); L2 (Ridge) los reduce proporcionalmente pero no suele anularlos.',
      'DRIFT: Data Drift cambia P(X) (los datos de entrada cambian, ej. inflación cambia salarios); Concept Drift cambia P(Y|X) (la regla real cambia, ej. hábitos de consumo tras una pandemia).',
      'ETL vs ELT: En ETL se transforma en un servidor intermedio antes de cargar al DW; en ELT se carga en bruto al Data Lake/Lakehouse y se transforma dentro del motor destino.',
    ],
    flashcards: [
      {
        front: '¿Cuáles son las 6 fases del estándar CRISP-DM?',
        back: '1) Comprensión del negocio, 2) Comprensión de los datos, 3) Preparación de los datos, 4) Modelado, 5) Evaluación, 6) Despliegue.',
      },
      {
        front: '¿Qué diferencia hay entre Data Drift y Concept Drift en MLOps?',
        back: 'Data Drift es el cambio en la distribución de las variables de entrada P(X); Concept Drift es el cambio en la relación estadística entre las entradas y la variable objetivo P(Y|X).',
      },
      {
        front: '¿Por qué es preferible Stratified K-Fold o TimeSeriesSplit frente a K-Fold estándar?',
        back: 'Stratified K-Fold preserva la proporción de clases en cada fold (clave en datos desbalanceados); TimeSeriesSplit evita usar datos futuros para predecir el pasado en series temporales.',
      },
      {
        front: '¿Cuándo usar MAE frente a RMSE en problemas de regresión?',
        back: 'RMSE penaliza cuadráticamente los errores grandes (sensible a outliers); MAE mide el error absoluto medio con penalización lineal y es mucho más robusto frente a valores atípicos.',
      },
    ],
    essayOutline: {
      introduction:
        'Definir la Ciencia de Datos como disciplina interdisciplinar (estadística, informática y conocimiento de dominio) esencial para la Administración basada en datos, estructurando la exposición desde la metodología CRISP-DM hasta la operación continua MLOps.',
      epigraphs: [
        {
          epigraph: '1. Ciclo de vida CRISP-DM, ingeniería de datos (ETL/ELT) y Feature Engineering',
          suggestedMinutes: 20,
          maxPoints: 8,
          mustInclude: [
            'Las 6 fases iterativas de CRISP-DM',
            'Diferencias arquitectónicas entre ETL y ELT',
            'Feature Engineering, escalado, encoding y prevención de Data Leakage',
          ],
        },
        {
          epigraph: '2. Fundamentos estadísticos, modelado y métricas de evaluación',
          suggestedMinutes: 25,
          maxPoints: 9,
          mustInclude: [
            'Inferencia estadística, contraste de hipótesis, Bayes y reducción dimensional (PCA)',
            'Sesgo-varianza, regularización L1/L2 y validación cruzada (K-Fold, estratificada, temporal)',
            'Métricas: Precision, Recall, F1, ROC-AUC, PR-AUC, RMSE, MAE, Silhouette',
          ],
        },
        {
          epigraph: '3. MLOps y operación en producción',
          suggestedMinutes: 15,
          maxPoints: 6,
          mustInclude: [
            'Feature Store, Model Registry y entrenamiento continuo (CT)',
            'Detección de Data Drift y Concept Drift',
          ],
        },
        {
          epigraph: '4. Ecosistema tecnológico de análisis y visualización',
          suggestedMinutes: 20,
          maxPoints: 7,
          mustInclude: [
            'Python (Pandas, Polars, Scikit-learn, PyTorch, TensorFlow) y Apache Spark',
            'Visualización BI: Power BI, Apache Superset y Tableau',
          ],
        },
      ],
      andalusiaHook:
        'Mencionar los cuadros de mando corporativos y plataformas analíticas de la ADA, el IECA y el SAS (Base Poblacional de Salud), destacando el uso de herramientas open source como Apache Superset y el cumplimiento de RGPD/ENS.',
      conclusion:
        'Subrayar que el valor de un modelo analítico no reside solo en su métrica en laboratorio, sino en su calidad de dato de origen, su explicabilidad y su sostenibilidad operativa mediante prácticas MLOps.',
      oralDeliveryTips: [
        'Dibuja mentalmente la matriz de confusión antes de explicar Precision, Recall y F1.',
        'Menciona explícitamente el problema del Data Leakage como ejemplo de rigor técnico A1.',
        'Equilibra el tiempo: no dediques todo al modelado olvidando ETL/ELT, estadística y MLOps.',
      ],
    },
  },
  {
    id: 'E23',
    code: 23,
    part: 'especifico',
    block: 'B3 · Datos, Inteligencia Artificial y Ciberseguridad',
    officialTitle:
      'Estrategia del dato: gobierno, gestión y calidad del dato, semántica y ontologías, arquitecturas de explotación, PETs y espacios de datos',
    examWeight: 'MUY ALTA',
    estimatedStudyMinutes: 110,
    executiveSummary:
      'La estrategia del dato constituye la espina dorsal del sector público orientado al dato. Abarca el gobierno y gestión del dato según DAMA-DMBOK2 y la familia normativa española UNE 0077/0078/0079 (impulsada por la Dirección General del Dato), la calidad del dato conforme a ISO/IEC 25012 e ISO 8000, la interoperabilidad semántica y los datos enlazados (RDF, RDFS, OWL, SPARQL, DCAT-AP / NTI-RISP), la evolución de las arquitecturas analíticas (Data Warehouse, Data Lake, Lakehouse, Data Fabric y Data Mesh), las Tecnologías de Mejora de la Privacidad (PETs: k-anonimato, privacidad diferencial, datos sintéticos, cifrado homomórfico y aprendizaje federado) y el marco europeo de Espacios de Datos (Data Governance Act, Data Act y Gaia-X).',
    normativeAndStandards: [
      'DAMA-DMBOK2 (Data Management Body of Knowledge)',
      'Especificaciones UNE 0077 (Gobierno del dato), UNE 0078 (Gestión del dato), UNE 0079 (Gestión de la calidad del dato), UNE 0080 y UNE 0081',
      'ISO/IEC 25012 (Modelo de calidad de datos, 15 características) e ISO 8000 (Calidad de datos e intercambio maestro)',
      'Reglamento (UE) 2022/868 (Data Governance Act - DGA) y Reglamento (UE) 2023/2854 (Data Act)',
      'NTI de Reutilización de Recursos de la Información (NTI-RISP, Resolución 19/02/2013) y perfil DCAT-AP / DCAT-AP-ES',
      'Estándares W3C de Web Semántica: RDF, RDFS, OWL 2, SPARQL, SKOS, SHACL',
    ],
    sections: [
      {
        title: '1. Gobierno, gestión y calidad del dato: DAMA-DMBOK, UNE 0077-0079 e ISO 25012',
        content:
          'El gobierno del dato establece la autoridad, roles (Data Owner, Data Steward, CDO), políticas y control sobre los activos de datos, mientras que la gestión ejecuta los procesos operativos diarios. España ha publicado especificaciones UNE pioneras alineadas con DAMA e ISO.',
        keyPoints: [
          'DAMA-DMBOK2: 11 áreas de conocimiento con el Gobierno del Dato en el centro de la rueda (Arquitectura, Modelado y Diseño, Almacenamiento y Operaciones, Seguridad, Integración e Interoperabilidad, Documentos y Contenidos, Datos Maestros y de Referencia MDM/RDM, Data Warehousing y BI, Metadatos, Calidad del Dato).',
          'Familia UNE del Dato: UNE 0077 (Gobierno del dato), UNE 0078 (Gestión del dato), UNE 0079 (Gestión de la calidad del dato), UNE 0080 (Guía de evaluación madurez gobierno) y UNE 0081 (Guía evaluación calidad).',
          'ISO/IEC 25012: define 15 características de calidad del dato divididas en Inherentes (Exactitud, Completitud, Consistencia, Credibilidad, Actualidad), Inherentes y Dependientes del sistema (Accesibilidad, Conformidad, Confidencialidad, Eficiencia, Precisión, Trazabilidad, Comprensibilidad) y Dependientes del sistema (Disponibilidad, Portabilidad, Recuperabilidad).',
        ],
      },
      {
        title: '2. Catálogos de datos, Web Semántica y Ontologías',
        content:
          'Para hacer los datos localizables, accesibles, interoperables y reutilizables (principios FAIR), se emplean estándares semánticos del W3C y vocabularios de metadatos como DCAT-AP.',
        keyPoints: [
          'RDF (Resource Description Framework): modela conocimiento en tripletas (Sujeto - Predicado - Objeto) identificadas mediante URIs; serializable en Turtle, RDF/XML, JSON-LD.',
          'RDFS (RDF Schema) y OWL (Web Ontology Language): RDFS define jerarquías básicas de clases y propiedades; OWL añade expresividad lógica formal (cardinalidades, disjunción, transitividad, inferencia mediante razonadores).',
          'SPARQL: lenguaje de consulta estándar W3C sobre grafos RDF (SELECT, CONSTRUCT, ASK, DESCRIBE).',
          'Catálogos y Datos Abiertos: vocabulario DCAT-AP (Data Catalog Vocabulary - Application Profile) y su perfil español NTI-RISP / DCAT-AP-ES (Dataset, Distribution, Catalog), alineado con la Directiva (UE) 2019/1024 Open Data y Conjuntos de Datos de Alto Valor (HVD).',
        ],
      },
      {
        title: '3. Arquitecturas de explotación: del Data Warehouse al Data Mesh',
        content:
          'Las arquitecturas analíticas han evolucionado para superar el acoplamiento rígido de los almacenes tradicionales y los pantanos de datos (Data Swamps) de los primeros lagos de datos.',
        table: {
          headers: ['Arquitectura', 'Estructura / Almacenamiento', 'Gobernanza / Organización', 'Ventaja / Reto principal'],
          rows: [
            ['Data Warehouse (DW)', 'Datos estructurados, esquema al escribir (Schema-on-Write); Inmon (3FN) vs Kimball (estrella)', 'Centralizada en equipo de BI', 'Alta consistencia SQL; rigidez ante datos no estructurados'],
            ['Data Lake', 'Datos crudos estructurados/no estructurados; esquema al leer (Schema-on-Read)', 'Centralizada, riesgo de Data Swamp sin catálogo', 'Escala económica (S3/HDFS); falta de transacciones ACID nativas'],
            ['Data Lakehouse', 'Combina lago de objetos con capa transaccional ACID y catálogo (Delta Lake, Apache Iceberg, Hudi)', 'Centralizada o federada unificada', 'Unifica BI y ML sin duplicar almacenamiento'],
            ['Data Fabric', 'Capa lógica/virtual unificada impulsada por metadatos activos e IA (data virtualization + knowledge graph)', 'Automatizada sobre infraestructuras distribuidas', 'Conecta silos sin mover datos; alta complejidad de implantación'],
            ['Data Mesh', 'Paradigma socio-técnico (Zhamak Dehghani): dominios descentralizados con Datos como Producto', 'Gobernanza computacional federada + plataforma autoservicio', 'Evita cuello de botella central; exige alta madurez organizativa'],
          ],
        },
      },
      {
        title: '4. Tecnologías de Mejora de la Privacidad (PETs) y Espacios de Datos',
        content:
          'Las PETs (Privacy-Enhancing Technologies) permiten extraer valor estadístico o entrenar modelos preservando la privacidad conforme al RGPD, siendo piezas clave de los Espacios de Datos europeos.',
        keyPoints: [
          'Anonimización estadística: k-anonimato (cada registro es indistinguible de al menos k-1 respecto a cuasi-identificadores), l-diversidad (al menos l valores distintos del atributo sensible por clase de equivalencia) y t-cercanía (distancia de distribución).',
          'Privacidad diferencial: inyección matemática calibrada de ruido controlado (parámetro epsilon ε) que garantiza que la presencia de un individuo apenas altera la salida de la consulta.',
          'Datos sintéticos, cifrado homomórfico y aprendizaje federado: datos sintéticos generados estadísticamente/GANs; cifrado homomórfico (FHE) que permite operar sobre datos cifrados sin descifrarlos; aprendizaje federado (Federated Learning) donde el modelo viaja a los nodos locales sin centralizar los datos crudos.',
          'Espacios de Datos: ecosistemas federados de compartición soberana basados en conectores (EDC - Eclipse Dataspace Components, IDS-RAM), políticas de uso (ODRL), Data Governance Act (DGA, intermediarios de datos y altruismo de datos), Data Act (portabilidad IoT/cloud) e iniciativas como Gaia-X y el Espacio Europeo de Datos de Salud (EHDS).',
        ],
      },
    ],
    andalusiaSpecifics:
      'La Junta de Andalucía cuenta con el Portal de Datos Abiertos (juntadeandalucia.es/datosabiertos) conforme a la NTI-RISP/DCAT-AP-ES, el Instituto de Estadística y Cartografía de Andalucía (IECA) con infraestructuras como DERA y CDAU, y proyectos tractores impulsados por la ADA como la Estrategia del Dato de la Junta de Andalucía y la participación en Espacios de Datos sectoriales (turismo, agroalimentación y salud — Espacio de Datos de Salud).',
    examTrapsAndHighYield: [
      'TRAMPA ISO 25012: Las características son 15, repartidas en 3 grupos (5 solo inherentes, 7 inherentes y dependientes del sistema, y 3 solo dependientes del sistema: Disponibilidad, Portabilidad, Recuperabilidad).',
      'SEUDONIMIZACIÓN VS ANONIMIZACIÓN: La seudonimización sigue siendo dato personal sujeto al RGPD (reversible con información adicional); la anonimización irreversible queda fuera del ámbito del RGPD (Considerando 26).',
      'DATA MESH (4 PRINCIPIOS): (1) Propiedad orientada al dominio, (2) Datos como producto, (3) Plataforma de datos autoservicio, (4) Gobernanza computacional federada. No es una tecnología concreta sino un paradigma organizativo-arquitectónico.',
      'K-ANONIMATO NO BASTA: Es vulnerable a ataques de homogeneidad y de conocimiento previo; por ello surgieron l-diversidad y t-cercanía.',
      'DGA vs DATA ACT: Data Governance Act (2022/868) regula los mecanismos de compartición (intermediarios neutrales, reutilización de datos protegidos del sector público, altruismo); Data Act (2023/2854) regula quién tiene derecho a acceder y usar los datos generados por dispositivos conectados (IoT) y el cambio ágil de proveedor cloud.',
    ],
    flashcards: [
      {
        front: '¿Qué regulan las especificaciones españolas UNE 0077, UNE 0078 y UNE 0079?',
        back: 'UNE 0077: Gobierno del dato; UNE 0078: Gestión del dato; UNE 0079: Gestión de la calidad del dato.',
      },
      {
        front: '¿Cuáles son los 4 principios fundamentales del Data Mesh (Zhamak Dehghani)?',
        back: '1) Propiedad orientada al dominio, 2) Datos como producto, 3) Infraestructura de datos autoservicio como plataforma, 4) Gobernanza computacional federada.',
      },
      {
        front: '¿Qué diferencia a RDFS de OWL en la Web Semántica?',
        back: 'RDFS permite definir vocabularios simples (clases, subclases, propiedades, dominio/rango); OWL añade lógica descriptiva rica (restricciones de cardinalidad, disjunción, equivalencia, propiedades transitivas/simétricas) para razonamiento automático.',
      },
      {
        front: '¿Qué garantiza el aprendizaje federado (Federated Learning)?',
        back: 'Permite entrenar un modelo global compartiendo únicamente actualizaciones de pesos/gradientes entre participantes, sin que los datos originales salgan de la infraestructura local de cada entidad.',
      },
    ],
    essayOutline: {
      introduction:
        'Exponer cómo la transformación digital exige pasar de silos de bases de datos aislados a una verdadera estrategia integral del dato, combinando gobierno, calidad, interoperabilidad semántica, arquitecturas modernas, privacidad por diseño y compartición soberana.',
      epigraphs: [
        {
          epigraph: '1. Gobierno, gestión y calidad del dato (DAMA-DMBOK, UNE 0077-0079, ISO 25012)',
          suggestedMinutes: 20,
          maxPoints: 8,
          mustInclude: [
            'Diferencia gobierno vs gestión y roles (Data Owner, Data Steward, CDO)',
            'Rueda DAMA-DMBOK2 y especificaciones UNE 0077, 0078 y 0079',
            'Calidad del dato: ISO 8000 e ISO/IEC 25012 (15 características)',
          ],
        },
        {
          epigraph: '2. Catálogos, web semántica y ontologías',
          suggestedMinutes: 15,
          maxPoints: 6,
          mustInclude: [
            'Pila W3C: URIs, RDF (tripletas), RDFS, OWL y SPARQL',
            'Catálogos de metadatos: DCAT-AP / DCAT-AP-ES y NTI-RISP',
          ],
        },
        {
          epigraph: '3. Arquitecturas de explotación analítica',
          suggestedMinutes: 20,
          maxPoints: 8,
          mustInclude: [
            'Data Warehouse (Kimball vs Inmon) y Data Lake',
            'Data Lakehouse (Delta/Iceberg), Data Fabric y Data Mesh (4 principios)',
          ],
        },
        {
          epigraph: '4. PETs y Espacios de Datos europeos y nacionales',
          suggestedMinutes: 25,
          maxPoints: 8,
          mustInclude: [
            'PETs: k-anonimato/l-diversidad/t-cercanía, privacidad diferencial, datos sintéticos, FHE, Federated Learning',
            'Espacios de Datos: Data Governance Act, Data Act, Gaia-X, conectores IDS/EDC',
          ],
        },
      ],
      andalusiaHook:
        'Vincular con el Portal de Datos Abiertos de la Junta de Andalucía (NTI-RISP), la labor del IECA y la estrategia de Gobierno del Dato impulsada por la ADA en salud, turismo y administración general.',
      conclusion:
        'Remarcar que la convergencia entre calidad normalizada (UNE/ISO), semántica FAIR y PETs habilita la IA fiable y los Espacios de Datos europeos.',
      oralDeliveryTips: [
        'Estructura las 15 características de ISO 25012 por sus 3 bloques para no olvidarlas ni mezclarlas.',
        'Distingue claramente entre tecnologías de arquitectura (Lakehouse/Fabric) y paradigma organizativo (Data Mesh).',
        'Acentúa la diferencia legal entre anonimización (fuera de RGPD) y seudonimización (dentro de RGPD).',
      ],
    },
  },
  {
    id: 'E24',
    code: 24,
    part: 'especifico',
    block: 'B3 · Datos, Inteligencia Artificial y Ciberseguridad',
    officialTitle:
      'Gestión de la ciberseguridad: normativa, estrategias y organismos (CIAN), Esquema Nacional de Seguridad (RD 311/2022) y análisis de riesgos (MAGERIT / PILAR)',
    examWeight: 'MUY ALTA',
    estimatedStudyMinutes: 120,
    executiveSummary:
      'Tema nuclear del cuerpo A1.2019 en todas las convocatorias. El opositor debe dominar el ecosistema normativo europeo y nacional (Directiva NIS2 UE 2022/2555, Cyber Resilience Act Reg. 2024/2847, Ley 36/2015 de Seguridad Nacional), los organismos competentes (ENISA, INCIBE, CCN-CERT, MCCD) y de forma prioritaria el Centro de Ciberseguridad de Andalucía (CIAN). El núcleo del tema lo ocupa el Esquema Nacional de Seguridad vigente (Real Decreto 311/2022, de 3 de mayo): principios básicos, requisitos mínimos, determinación de la categoría del sistema (Básica/Media/Alta por el máximo de sus 5 dimensiones D-I-C-A-T), las 73 medidas del Anexo II (org/op/mp), los Perfiles de Cumplimiento Específicos (PCE), la Declaración vs Certificación de conformidad y el análisis de riesgos mediante MAGERIT v3 y PILAR.',
    normativeAndStandards: [
      'Real Decreto 311/2022, de 3 de mayo, por el que se regula el Esquema Nacional de Seguridad (deroga RD 3/2010)',
      'Directiva (UE) 2022/2555 (NIS2) relativa a medidas destinadas a garantizar un elevado nivel común de ciberseguridad (deroga NIS1 2016/1148)',
      'Reglamento (UE) 2024/2847 (Cyber Resilience Act - CRA) sobre requisitos de ciberseguridad para productos con elementos digitales',
      'Ley 36/2015, de 28 de septiembre, de Seguridad Nacional',
      'Metodología MAGERIT v3 (Análisis y Gestión de Riesgos) y herramienta PILAR del CCN',
      'Guías CCN-STIC serie 800 (en especial 803 categorización, 804 medidas, 808 verificación, 809 certificación/conformidad, 821/823 perfiles)',
      'Familia ISO/IEC 27000 (ISO 27001:2022, ISO 27002:2022, ISO 27005 gestión riesgos)',
    ],
    sections: [
      {
        title: '1. Normativa estratégica y organismos de ciberseguridad (ENISA, INCIBE, CCN-CERT, CIAN)',
        content:
          'El marco regulatorio de la ciberseguridad combina directivas europeas horizontales con un reparto competencial nacional por sectores y la gobernanza autonómica andaluza.',
        keyPoints: [
          'Directiva NIS2 (UE) 2022/2555: amplía el ámbito respecto a NIS1 clasificando sujetos en Entidades Esenciales y Entidades Importantes; incluye expresamente a las Administraciones Públicas centrales y regionales, exige gestión de riesgos en la cadena de suministro, responsabilidad directa de la alta dirección y notificación de incidentes en fases: alerta temprana en 24 h, notificación inicial en 72 h e informe final al mes.',
          'Cyber Resilience Act (Reg. UE 2024/2847): impone seguridad por diseño, gestión de vulnerabilidades durante el ciclo de vida (soporte mínimo 5 años), SBOM y marcado CE a productos con elementos digitales (hardware/software).',
          'Organismos clave: ENISA (Agencia UE de Ciberseguridad), CCN-CERT (Centro Criptológico Nacional - CNI, competencia sobre sector público y sistemas clasificados), INCIBE / INCIBE-CERT (ciudadanía, pymes, operadores estratégicos privados junto con CNPIC), MCCD (Mando Conjunto del Ciberespacio - Fuerzas Armadas).',
          'CIAN (Centro de Ciberseguridad de Andalucía): ubicado en Málaga (edificio El Cubo), integrado en la Agencia Digital de Andalucía (ADA), coordina la ciberresiliencia de la Junta de Andalucía, el SOC corporativo, la respuesta ante incidentes (CSIRT Andalucía) y la colaboración con entidades locales andaluzas.',
        ],
      },
      {
        title: '2. Esquema Nacional de Seguridad (RD 311/2022): principios, requisitos mínimos y dimensiones',
        content:
          'El RD 311/2022 actualiza el ENS (sustituyendo al RD 3/2010) y se aplica a todo el sector público (art. 2 Ley 40/2015) así como a proveedores privados que presten servicios o suministren soluciones a las Administraciones Públicas.',
        keyPoints: [
          '7 Principios Básicos (arts. 5-11): (1) Seguridad como proceso integral, (2) Gestión de la seguridad basada en riesgos, (3) Prevención, detección, respuesta y conservación, (4) Existencia de líneas de defensa, (5) Vigilancia continua, (6) Reevaluación periódica, (7) Función diferenciada (el responsable de seguridad será distinto del responsable del sistema/información/servicio).',
          '12 Requisitos Mínimos (art. 12-23): organización e implantación del proceso de seguridad, análisis y gestión de riesgos, gestión de personal, profesionalidad, autorización y control de accesos, protección de instalaciones, adquisición de productos y contratación de servicios, mínimo privilegio, integridad y actualización del sistema, protección de la información almacenada y en tránsito, prevención ante otros sistemas interconectados y registro de actividad y detección de código dañino.',
          '5 Dimensiones de seguridad (Anexo I): Disponibilidad (D), Autenticidad (A), Integridad (I), Confidencialidad (C) y Trazabilidad (T). Para cada dimensión se valora el impacto de un incidente en Bajo, Medio o Alto.',
        ],
      },
      {
        title: '3. Categoría del sistema, medidas del Anexo II, PCE y Conformidad',
        content:
          'La categorización determina la intensidad de las salvaguardas exigidas según el principio de proporcionalidad.',
        table: {
          headers: ['Categoría del Sistema (Anexo I)', 'Criterio de determinación', 'Instrumento de conformidad (art. 38 y Anexo III)', 'Periodicidad auditoría / revisión'],
          rows: [
            ['BÁSICA', 'Ninguna dimensión (D-I-C-A-T) alcanza nivel Medio o Alto (al menos una es Bajo)', 'Declaración de Conformidad (autoevaluación documentada)', 'Auditoría ordinaria cada 2 años (interna o externa)'],
            ['MEDIA', 'Al menos una dimensión tiene nivel Medio y ninguna tiene nivel Alto', 'Certificación de Conformidad (entidad acreditada ENAC o CCN)', 'Auditoría de certificación cada 2 años'],
            ['ALTA', 'Al menos una dimensión tiene nivel Alto', 'Certificación de Conformidad (entidad acreditada ENAC o CCN)', 'Auditoría de certificación cada 2 años'],
          ],
        },
        keyPoints: [
          'Medidas de seguridad (Anexo II): organizadas en 3 marcos — Marco Organizativo (`org`, 4 medidas), Marco Operacional (`op`, 33 medidas en planificación, control acceso, explotación, servicios externos, servicios en la nube, continuidad, monitorización) y Medidas de Protección (`mp`, 36 medidas sobre instalaciones, personal, equipos, comunicaciones, soportes, aplicaciones, información y servicios). Cada medida define exigencia por categoría y refuerzos R1..Rn.',
          'Perfiles de Cumplimiento Específicos (PCE, art. 29): conjuntos adaptados de medidas aprobados por el CCN para sectores o tecnologías concretas (ej. entidades locales, sanidad, universidades, servicios cloud SaaS/IaaS) que agilizan la adecuación y auditoría.',
          'Vigilancia continua e informe: el CCN publica el informe anual del estado de seguridad mediante la plataforma INES, y la supervisión continua de sistemas se apoya en herramientas como LUCIA, REYES, CLARA o ANA.',
        ],
      },
      {
        title: '4. Análisis y gestión de riesgos: metodología MAGERIT v3 y herramienta PILAR',
        content:
          'Todo sistema sujeto al ENS debe realizar un análisis formal de riesgos como núcleo de su política de seguridad (art. 13 RD 311/2022), empleando metodologías reconocidas como MAGERIT v3.',
        keyPoints: [
          'Elementos de MAGERIT v3: Activos (esenciales: información y servicios; de soporte: hardware, software, comunicaciones, instalaciones, personal), Amenazas (desastres naturales, origen industrial, errores no intencionados, ataques deliberados), Vulnerabilidades, Impacto (daño sobre un activo por una amenaza) y Riesgo (impacto ponderado por la probabilidad/frecuencia de ocurrencia).',
          'Riesgo Intrínseco (o potencial) frente a Riesgo Residual: el riesgo potencial asume ausencia de salvaguardas; tras aplicar salvaguardas preventivas (reducen probabilidad) o paliativas/reductivas (reducen impacto), se obtiene el riesgo residual, que debe ser asumido formalmente por el órgano competente.',
          'Fases de MAGERIT: (1) Determinación de activos relevantes y sus dependencias (árbol de dependencias donde el valor se propaga hacia arriba o el impacto hacia abajo), (2) Determinación de amenazas, (3) Determinación de salvaguardas existentes, (4) Estimación de impacto y riesgo, (5) Tratamiento del riesgo (mitigar, transferir, evitar o aceptar).',
          'PILAR (Procedimiento Informático-Lógico para el Análisis de Riesgos): herramienta oficial del CCN que implementa MAGERIT v3, incorpora los perfiles del ENS RD 311/2022 e ISO 27001 y calcula automáticamente el nivel de cumplimiento y riesgo residual.',
        ],
      },
    ],
    andalusiaSpecifics:
      'La Junta de Andalucía lidera a nivel autonómico con el Centro de Ciberseguridad de Andalucía (CIAN) en Málaga, integrado en la Estrategia Andaluza de Ciberseguridad 2022-2025 y adscrito a la ADA. Además, la normativa autonómica (Decreto 1/2011 de política de seguridad TIC en la Administración de la Junta de Andalucía, actualmente alineada con RD 311/2022) establece la estructura de Responsables de Seguridad TIC (CSIRT-Andalucía / Red de Responsables de Seguridad) y los requisitos de adecuación al ENS de los sistemas y contratos TIC de la Junta.',
    examTrapsAndHighYield: [
      'TRAMPA ENS CATEGORÍA: Para determinar la categoría del sistema NO se hace la media de las dimensiones; basta con que UNA sola dimensión sea Alta para que el sistema sea categoría ALTA (regla del máximo).',
      'DIFERENCIA CLAVE RD 311/2022 vs RD 3/2010: El RD 311/2022 elimina el antiguo plazo de adaptación transitoria inicial para sistemas existentes y fija 24 meses desde su entrada en vigor (05/05/2022 -> 05/05/2024) para la adecuación completa de sistemas preexistentes; además introduce los Perfiles de Cumplimiento Específicos (PCE) y refuerza medidas cloud y de cadena de suministro.',
      'FUNCIÓN DIFERENCIADA (art. 11 RD 311/2022): El Responsable de Seguridad debe estar diferenciado de los Responsables de la Información, del Servicio y del Sistema.',
      'NIS2 PLAZOS NOTIFICACIÓN: 24 horas alerta temprana, 72 horas notificación de incidente con evaluación inicial, 1 mes informe final.',
      'MAGERIT IMPACTO vs RIESGO: Impacto = Valor del activo × Degradación; Riesgo = Impacto × Probabilidad (frecuencia). El valor del activo esencial se propaga a los activos de soporte (valor acumulado vs repercutido).',
    ],
    flashcards: [
      {
        front: '¿Cuáles son las 5 dimensiones de seguridad del ENS (RD 311/2022) y cómo determinan la categoría?',
        back: 'Disponibilidad, Autenticidad, Integridad, Confidencialidad y Trazabilidad (D-A-I-C-T). La categoría (Básica, Media, Alta) corresponde al nivel más alto alcanzado en cualquiera de las cinco dimensiones.',
      },
      {
        front: '¿Qué diferencia existe entre Declaración de Conformidad y Certificación de Conformidad en el ENS?',
        back: 'La Declaración de Conformidad aplica a sistemas de categoría BÁSICA (autoevaluación documentada con distintivo); la Certificación de Conformidad es obligatoria para categorías MEDIA y ALTA tras auditoría por entidad acreditada o el CCN.',
      },
      {
        front: '¿Cuáles son los plazos de notificación de incidentes significativos en la Directiva NIS2 (UE) 2022/2555?',
        back: 'Alerta temprana en 24 horas, notificación inicial del incidente en 72 horas e informe final en el plazo de 1 mes.',
      },
      {
        front: '¿Qué es el Centro de Ciberseguridad de Andalucía (CIAN)?',
        back: 'Es el centro adscrito a la Agencia Digital de Andalucía (con sede en Málaga) encargado de proteger infraestructuras y servicios digitales de la Junta, operar el SOC/CSIRT autonómico y coordinar la ciberseguridad con diputaciones y ayuntamientos andaluces.',
      },
      {
        front: 'En MAGERIT v3, ¿qué diferencia hay entre riesgo potencial y riesgo residual?',
        back: 'El riesgo potencial (intrínseco) es el calculado sin tener en cuenta las salvaguardas; el riesgo residual es el que permanece tras aplicar las salvaguardas existentes y su eficacia.',
      },
    ],
    essayOutline: {
      introduction:
        'Presentar la ciberseguridad como requisito habilitante de la confianza digital en el sector público, articulada en torno a la normativa europea y nacional, el Esquema Nacional de Seguridad (RD 311/2022) y la gestión sistemática de riesgos.',
      epigraphs: [
        {
          epigraph: '1. Normativa estratégica y mapa de organismos (NIS2, CRA, CCN-CERT, INCIBE, CIAN)',
          suggestedMinutes: 20,
          maxPoints: 7,
          mustInclude: [
            'Directiva NIS2 (2022/2555): entidades esenciales/importantes y plazos 24h/72h/1 mes',
            'Cyber Resilience Act (2024/2847) y Ley 36/2015 de Seguridad Nacional',
            'ENISA, INCIBE, CCN-CERT, MCCD y CIAN (Centro de Ciberseguridad de Andalucía)',
          ],
        },
        {
          epigraph: '2. Esquema Nacional de Seguridad (RD 311/2022): principios y requisitos mínimos',
          suggestedMinutes: 20,
          maxPoints: 8,
          mustInclude: [
            'Ámbito de aplicación (sector público y cadena de suministro)',
            'Los 7 principios básicos (destacando función diferenciada)',
            'Los 12 requisitos mínimos y las 5 dimensiones (D-I-C-A-T)',
          ],
        },
        {
          epigraph: '3. Categorización, Anexo II, PCE y conformidad en el ENS',
          suggestedMinutes: 20,
          maxPoints: 8,
          mustInclude: [
            'Regla del máximo para categorías Básica, Media y Alta',
            'Estructura del Anexo II: org (4), op (33) y mp (36) + refuerzos',
            'Perfiles de Cumplimiento Específicos (PCE) y Declaración vs Certificación cada 2 años',
          ],
        },
        {
          epigraph: '4. Análisis y gestión de riesgos: MAGERIT v3 y PILAR',
          suggestedMinutes: 20,
          maxPoints: 7,
          mustInclude: [
            'Conceptos: activos, amenazas, vulnerabilidades, impacto, riesgo potencial y residual',
            'Fases de MAGERIT v3 y propagación en árboles de dependencias',
            'Opciones de tratamiento del riesgo y papel de la herramienta PILAR',
          ],
        },
      ],
      andalusiaHook:
        'Resaltar el papel del CIAN en Málaga dentro de la ADA, la Estrategia Andaluza de Ciberseguridad, el CSIRT-Andalucía y el Decreto 1/2011 de política de seguridad TIC en la Junta.',
      conclusion:
        'Recalcar que la seguridad no es un estado estático sino un proceso continuo e integral que une gobernanza, cumplimiento normativo (ENS/NIS2) y gestión dinámica del riesgo.',
      oralDeliveryTips: [
        'No confundas nunca los 7 principios básicos con los 12 requisitos mínimos del ENS.',
        'Recuerda mencionar explícitamente a los proveedores privados (art. 2.3 RD 311/2022): es pregunta fija.',
        'Explica con claridad el cálculo de categoría por el valor máximo de las 5 dimensiones D-I-C-A-T.',
      ],
    },
  },
  {
    id: 'E25',
    code: 25,
    part: 'especifico',
    block: 'B3 · Datos, Inteligencia Artificial y Ciberseguridad',
    officialTitle:
      'Ciberseguridad de sistemas y redes: protección perimetral, VPN, SIEM/SOAR, EDR/XDR, bastionado, vigilancia digital y gestión de ciberincidentes',
    examWeight: 'ALTA',
    estimatedStudyMinutes: 95,
    executiveSummary:
      'Este tema cubre la arquitectura técnica defensiva de redes y sistemas bajo el paradigma de defensa en profundidad y Zero Trust. Exige conocer con precisión el funcionamiento de cortafuegos de nueva generación (NGFW), cortafuegos de aplicación web (WAF), túneles VPN (IPsec IKEv2, WireGuard, TLS 1.3), sistemas de detección/prevención de intrusiones (IDS/IPS), plataformas SIEM y SOAR, seguridad en redes inalámbricas (WPA3, 802.1X), protección de endpoints (EPP/EDR/XDR), técnicas de bastionado conforme a las guías CCN-STIC, segmentación mediante DMZ, gestión de superficie de exposición (ASM) y vigilancia digital, y el ciclo de gestión de ciberincidentes conforme a la guía CCN-STIC 817 con la plataforma LUCIA.',
    normativeAndStandards: [
      'Guía CCN-STIC 817 (Esquema Nacional de Seguridad: Gestión de Ciberincidentes)',
      'Guías CCN-STIC de bastionado (series 400, 500, 600 y 800; ej. CCN-STIC 821, 885)',
      'NIST SP 800-207 (Zero Trust Architecture) y NIST SP 800-61 (Computer Security Incident Handling Guide)',
      'Estándar IEEE 802.1X (control de acceso basado en puertos) y IEEE 802.11i / WPA3',
      'RFC 8446 (TLS 1.3), RFC 7296 (IKEv2) y RFC 4301/4302/4303 (IPsec AH/ESP)',
    ],
    sections: [
      {
        title: '1. Defensa perimetral, segmentación DMZ, NGFW, WAF y Zero Trust',
        content:
          'La seguridad de red combina el aislamiento perimetral clásico mediante zonas desmilitarizadas (DMZ) con controles de capa de aplicación e inspección profunda, evolucionando hacia arquitecturas Zero Trust donde ningún usuario o red implícitamente es confiable.',
        keyPoints: [
          'NGFW (Next-Generation Firewall): además de filtrado de paquetes con estado (stateful inspection, capas 3-4), realiza inspección profunda de paquetes (DPI, capa 7), identificación de aplicaciones/usuarios, prevención de intrusiones (IPS integrado) e inspección TLS.',
          'WAF (Web Application Firewall): opera en capa 7 (HTTP/HTTPS) como proxy inverso frente a ataques web (OWASP Top 10: SQLi, XSS, CSRF), aplicando reglas como OWASP Core Rule Set (CRS) en modo detección o bloqueo.',
          'DMZ (Zona Desmilitarizada): subred intermedia entre la red externa no confiable y la red interna corporativa; aloja servicios expuestos (proxies inversos, DNS público, pasarelas de correo), a menudo con arquitectura de doble cortafuegos (dual-homed / screened subnet).',
          'Zero Trust (NIST SP 800-207): principio "never trust, always verify", microsegmentación, autenticación continua basada en identidad, estado del dispositivo y contexto (Policy Engine / Policy Enforcement Point).',
        ],
      },
      {
        title: '2. Redes privadas virtuales (VPN) y seguridad inalámbrica',
        content:
          'Las comunicaciones seguras sobre redes no confiables requieren confidencialidad, integridad y autenticación mutua en distintas capas de la pila TCP/IP.',
        table: {
          headers: ['Tecnología', 'Capa / Protocolos', 'Criptografía / Autenticación', 'Uso habitual / Característica clave'],
          rows: [
            ['IPsec', 'Capa 3 (Red): IKEv2 (UDP 500/4500) + ESP/AH', 'AES-GCM, SHA-2; certificados X.509 o PSK', 'VPN Site-to-Site y acceso remoto; modo Túnel (cifra cabecera IP original) vs Transporte'],
            ['WireGuard', 'Capa 3 (Red, kernel Linux / UDP)', 'Opinionated crypto fijo: ChaCha20-Poly1305, Curve25519, BLAKE2s', 'Muy ligero (~4000 LOC), alto rendimiento, roaming transparente, sin negociación de suites'],
            ['TLS 1.3 (SSL-VPN)', 'Capa 4/Aplicación (TCP 443)', 'Solo cifrados AEAD con Forward Secrecy (ECDHE); 1-RTT handshake', 'Acceso remoto cliente sin conflicto NAT; elimina RSA sin PFS, RC4, CBC, SHA-1'],
            ['WPA3 + 802.1X', 'Capa 2 (Enlace, Wi-Fi)', 'SAE (Dragonfly) en Personal; EAP-TLS + RADIUS + GCMP-256 en Enterprise', 'Mitiga ataques KRACK y diccionario offline; Forward Secrecy'],
          ],
        },
      },
      {
        title: '3. Detección, respuesta y operaciones: IDS/IPS, SIEM, SOAR y EPP/EDR/XDR',
        content:
          'Dado que ninguna barrera preventiva es impenetrable, los Centros de Operaciones de Seguridad (SOC) integran telemetría de red y de endpoint para detectar, correlacionar y responder automáticamente.',
        keyPoints: [
          'IDS vs IPS: IDS (pasivo, copia de tráfico SPAN/TAP, alerta sin bloquear); IPS (en línea, bloquea tráfico malicioso en tiempo real). Detección basada en firmas (rápida, baja tasa FP, ciega ante 0-days) vs anomalías/heurística.',
          'SIEM (Security Information and Event Management): ingesta, normalización, almacenamiento seguro y correlación en tiempo real de logs de múltiples fuentes (firewalls, AD, cloud, servidores).',
          'SOAR (Security Orchestration, Automation and Response): ejecuta playbooks automatizados (enriquecimiento de IoCs, aislamiento de host, bloqueo en firewall, apertura de ticket) reduciendo el MTTR.',
          'EPP vs EDR vs XDR: EPP es prevención tradicional en el puesto (AV, control dispositivos); EDR registra telemetría continua de procesos/memoria/red en el endpoint para caza de amenazas y contención; XDR extiende la correlación nativa a endpoints, red, identidades, correo y nube.',
        ],
      },
      {
        title: '4. Bastionado, vigilancia digital y gestión de ciberincidentes (CCN-STIC 817 y LUCIA)',
        content:
          'La reducción de la superficie de ataque empieza por el bastionado previo de los sistemas y culmina con una respuesta estructurada ante incidentes.',
        keyPoints: [
          'Bastionado (Hardening): eliminación de software/servicios innecesarios, cierre de puertos, deshabilitación de protocolos inseguros (SMBv1, Telnet, TLS <1.2), mínimo privilegio, gestión de parches. Referentes: guías CCN-STIC y CIS Benchmarks.',
          'Superficie de Exposición (ASM) y Vigilancia Digital: descubrimiento continuo de activos expuestos en Internet, certificados caducados, subdominios huérfanos, credenciales filtradas en dark web y suplantación de marca (herramientas del CCN como ANA, REYES, CLARA).',
          'Gestión de Ciberincidentes (CCN-STIC 817): establece el procedimiento común en las AAPP siguiendo el ciclo (1) Preparación, (2) Detección y análisis (clasificación por peligrosidad: Crítico, Muy Alto, Alto, Medio, Bajo), (3) Contención, erradicación y recuperación, (4) Post-incidente y lecciones aprendidas.',
          'LUCIA y Red Nacional de CSIRT: LUCIA (Listado Unificado de Coordinación de Incidentes y Amenazas) es la plataforma del CCN-CERT para notificar, gestionar y compartir información de incidentes en el sector público, interconectada con la Red Nacional de CSIRT (CCN-CERT, INCIBE-CERT, ESPDEF-CERT) y redes autonómicas como CSIRT-Andalucía (CIAN).',
        ],
      },
    ],
    andalusiaSpecifics:
      'La Red Corporativa de Telecomunicaciones de la Junta de Andalucía (RCJA) y los nodos de acceso centralizados operados bajo la supervisión de la ADA y el CIAN implementan defensa perimetral multicapa, WAF corporativos para portales públicos, bastionado basado en guías CCN-STIC en la infraestructura de nube privada corporativa y notificación unificada de incidentes a través del CSIRT-Andalucía integrado con la plataforma LUCIA del CCN-CERT.',
    examTrapsAndHighYield: [
      'TRAMPA IPsec AH vs ESP: AH (Authentication Header, protocolo IP 51) autentica e integra cabecera y carga pero NO cifra; ESP (Encapsulating Security Payload, protocolo IP 50) proporciona confidencialidad (cifrado), integridad y autenticación.',
      'IPsec MODO TÚNEL vs TRANSPORTE: El modo Transporte cifra solo la carga útil (mantiene la cabecera IP original, uso host-to-host); el modo Túnel cifra todo el paquete IP original añadiendo una nueva cabecera IP (uso gateway-to-gateway / VPN).',
      'TLS 1.3 (RFC 8446): Elimina el intercambio de claves RSA estático (exige Forward Secrecy mediante ECDHE/DHE), elimina cifrados CBC, RC4, MD5 y SHA-1, y reduce el handshake a 1-RTT (y 0-RTT opcional con cautelas anti-replay).',
      'WPA3-Personal: Sustituye el vulnerable intercambio PSK de 4 vías de WPA2 por SAE (Simultaneous Authentication of Equals / Dragonfly), resistiendo ataques de diccionario offline.',
      'CCN-STIC 817 Y LUCIA: La plataforma del CCN-CERT para gestionar ciberincidentes en el sector público es LUCIA; la Red Nacional de CSIRT engloba a CCN-CERT, INCIBE-CERT y ESPDEF-CERT.',
    ],
    flashcards: [
      {
        front: '¿Qué diferencia existe entre los protocolos IPsec AH y ESP, y sus modos Transporte y Túnel?',
        back: 'AH (proto 51) garantiza integridad y autenticación pero no cifra; ESP (proto 50) cifra y autentica. El modo Transporte conserva la cabecera IP original (host-to-host); el modo Túnel encapsula todo el paquete IP original bajo una nueva cabecera (VPN entre gateways).',
      },
      {
        front: '¿Qué protocolo de autenticación utiliza WPA3-Personal frente a WPA2-Personal y qué ventaja aporta?',
        back: 'Utiliza SAE (Simultaneous Authentication of Equals), resistente a ataques de diccionario offline y con Forward Secrecy, mitigando las debilidades del handshake de 4 vías de WPA2.',
      },
      {
        front: '¿Qué diferencia hay entre SIEM, SOAR y XDR?',
        back: 'SIEM recolecta y correlaciona logs para alertar; SOAR automatiza y orquesta playbooks de respuesta; XDR correlaciona telemetría nativa multivector (endpoint, red, identidad, nube) con detección y respuesta integrada.',
      },
      {
        front: '¿Qué es LUCIA y con qué guía CCN-STIC se relaciona?',
        back: 'Es la plataforma de notificación y gestión de ciberincidentes del CCN-CERT para el sector público, vinculada a la guía CCN-STIC 817 sobre gestión de ciberincidentes.',
      },
    ],
    essayOutline: {
      introduction:
        'Contextualizar la defensa técnica de redes y sistemas en el principio de defensa en profundidad y líneas de defensa del ENS (art. 8 RD 311/2022), avanzando desde el perímetro hacia la detección en endpoint y la respuesta coordinada.',
      epigraphs: [
        {
          epigraph: '1. Seguridad perimetral, segmentación y accesos remotos (NGFW, WAF, DMZ, VPN, Wi-Fi)',
          suggestedMinutes: 25,
          maxPoints: 9,
          mustInclude: [
            'NGFW, WAF (OWASP CRS), DMZ y transición a Zero Trust (NIST SP 800-207)',
            'VPN: IPsec (IKEv2, AH/ESP, modos), WireGuard y TLS 1.3',
            'Seguridad inalámbrica: WPA3 (SAE) y 802.1X / EAP-TLS',
          ],
        },
        {
          epigraph: '2. Detección y respuesta operativa (IDS/IPS, SIEM, SOAR, EPP/EDR/XDR)',
          suggestedMinutes: 20,
          maxPoints: 8,
          mustInclude: [
            'IDS vs IPS y análisis de firmas frente a anomalías',
            'Correlación SIEM y orquestación mediante playbooks SOAR',
            'Evolución del puesto: EPP -> EDR -> XDR',
          ],
        },
        {
          epigraph: '3. Bastionado, superficie de exposición y vigilancia digital',
          suggestedMinutes: 15,
          maxPoints: 6,
          mustInclude: [
            'Guías CCN-STIC y CIS Benchmarks',
            'ASM (Attack Surface Management) y herramientas CCN (ANA, REYES, CLARA)',
          ],
        },
        {
          epigraph: '4. Gestión de ciberincidentes (CCN-STIC 817, LUCIA y Red CSIRT)',
          suggestedMinutes: 20,
          maxPoints: 7,
          mustInclude: [
            'Ciclo de vida del incidente (NIST 800-61 / CCN-STIC 817)',
            'Plataforma LUCIA, clasificación de peligrosidad y Red Nacional de CSIRT',
          ],
        },
      ],
      andalusiaHook:
        'Destacar la defensa multicapa en la Red Corporativa de la Junta de Andalucía (RCJA), el SOC del CIAN en Málaga y la coordinación del CSIRT-Andalucía con LUCIA/CCN-CERT.',
      conclusion:
        'Enfatizar que la resiliencia técnica combina prevención rigurosa (bastionado, VPN, Zero Trust) con capacidad ágil de detección y respuesta automatizada (XDR, SOAR, LUCIA).',
      oralDeliveryTips: [
        'Describe las capas TCP/IP en las que operan IPsec (3), TLS (4/app), WAF (7) y 802.1X (2).',
        'Asegúrate de explicar la diferencia entre IDS (pasivo) e IPS (en línea).',
        'Cierra con CCN-STIC 817 y LUCIA para dar el enfoque de Administración Pública española.',
      ],
    },
  },
  {
    id: 'E26',
    code: 26,
    part: 'especifico',
    block: 'B3 · Datos, Inteligencia Artificial y Ciberseguridad',
    officialTitle:
      'Ciberseguridad de los sistemas de información: vulnerabilidades (OWASP, CVSS), desarrollo seguro (SSDLC), control de acceso y criptografía clásica y post-cuántica',
    examWeight: 'MUY ALTA',
    estimatedStudyMinutes: 115,
    executiveSummary:
      'Mientras el tema anterior se centra en redes e infraestructura, este tema aborda la seguridad en el corazón de las aplicaciones y los datos: el catálogo de amenazas y vulnerabilidades (OWASP Top 10, CVE, CVSS v3.1/v4.0, ransomware, APTs), el ciclo de desarrollo seguro (SSDLC, SAMM, ASVS, pruebas SAST/DAST/IAST/SCA y pentesting), los modelos formales de control de acceso (DAC, MAC, RBAC, ABAC) y la criptografía moderna en toda su extensión: simétrica autenticada (AES-GCM, ChaCha20), asimétrica (RSA, ECC/ECDH), funciones hash y HMAC, infraestructura PKI y la reciente estandarización de la criptografía post-cuántica por el NIST (ML-KEM, ML-DSA, SLH-DSA).',
    normativeAndStandards: [
      'OWASP Top 10 (2021), OWASP API Security Top 10 (2023), OWASP ASVS y OWASP SAMM',
      'MITRE CVE / CWE / ATT&CK y especificación FIRST CVSS v3.1 / v4.0',
      'NIST SSDF (SP 800-218 Secure Software Development Framework)',
      'Estándares NIST PQC (agosto 2024): FIPS 203 (ML-KEM), FIPS 204 (ML-DSA) y FIPS 205 (SLH-DSA)',
      'ENS RD 311/2022 (medidas mp.info, mp.s, mp.sw desarrollo seguro y guía CCN-STIC 807 criptología)',
      'Reglamento (UE) 910/2014 (eIDAS) y Reglamento (UE) 2024/1183 (eIDAS2)',
    ],
    sections: [
      {
        title: '1. Amenazas, vulnerabilidades y métricas de severidad (OWASP, CVE, CVSS)',
        content:
          'La gestión de vulnerabilidades se apoya en diccionarios estandarizados y marcos de clasificación de amenazas que priorizan la remediación según el riesgo explotable.',
        keyPoints: [
          'OWASP Top 10 (2021): (A01) Broken Access Control (escala al puesto #1), (A02) Cryptographic Failures, (A03) Injection (SQLi, XSS), (A04) Insecure Design, (A05) Security Misconfiguration, (A06) Vulnerable and Outdated Components, (A07) Identification and Authentication Failures, (A08) Software and Data Integrity Failures, (A09) Security Logging and Monitoring Failures, (A10) Server-Side Request Forgery (SSRF).',
          'CVE, CWE y CVSS: CVE identifica vulnerabilidades concretas (CVE-AAAA-NNNNN); CWE clasifica tipos de debilidades de software; CVSS v3.1 (métricas Base, Temporales, Ambientales; escala 0.0-10.0: Crítica 9.0-10.0) y CVSS v4.0 (sustituye métricas temporales por Threat, añade Supplemental y refina granularidad Base/Automatable).',
          'Amenazas avanzadas: Ransomware (cifrado + doble/triple extorsión), APT (Amenazas Persistentes Avanzadas orientadas a espionaje/sabotaje con tácticas modeladas en MITRE ATT&CK).',
        ],
      },
      {
        title: '2. Ciclo de Desarrollo Seguro (SSDLC), pruebas de seguridad y control de acceso',
        content:
          'Integrar la seguridad desde la fase de requisitos y diseño reduce exponencialmente el coste de corrección respecto al parcheo en producción.',
        keyPoints: [
          'SSDLC y marcos: OWASP SAMM (modelo de madurez de aseguramiento software), OWASP ASVS (niveles 1 básico, 2 estándar/AAPP, 3 crítico) y NIST SSDF (SP 800-218). Incluye Modelado de Amenazas (STRIDE: Spoofing, Tampering, Repudiation, Information Disclosure, DoS, Elevation of Privilege).',
          'Tipos de análisis: SAST (caja blanca sobre código fuente en IDE/CI), DAST (caja negra sobre app ejecutándose), IAST (instrumentación híbrida en runtime), SCA (Software Composition Analysis: detecta CVEs y licencias en dependencias y genera SBOM).',
          'Pentesting: pruebas de intrusión autorizadas (caja negra sin info, gris con credenciales/arquitectura parcial, blanca con código); fases: reconocimiento, escaneo, explotación, post-explotación/movimiento lateral e informe.',
          'Modelos de Control de Acceso: DAC (Discrecional, decide el propietario del recurso), MAC (Obligatorio, etiquetas de clasificación/jerarquía, modelos Bell-LaPadula para confidencialidad "no read up, no write down" y Biba para integridad), RBAC (Basado en Roles, simplifica administración y SoD) y ABAC (Basado en Atributos de sujeto, recurso, acción y entorno mediante políticas XACML/OPA).',
        ],
      },
      {
        title: '3. Criptografía simétrica, asimétrica, funciones hash y PKI',
        content:
          'La criptografía sustenta la confidencialidad, integridad, autenticidad y no repudio de la información y las transacciones electrónicas.',
        table: {
          headers: ['Familia', 'Algoritmos recomendados (CCN-STIC 807)', 'Propiedades / Tamaños clave', 'Uso típico'],
          rows: [
            ['Simétrica AEAD', 'AES-GCM (128/256 bits), ChaCha20-Poly1305', 'Confidencialidad + integridad autenticada (AEAD); rápido por hardware (AES-NI)', 'Cifrado masivo de datos, discos, tráfico TLS 1.3'],
            ['Asimétrica', 'RSA (>= 2048/3072 bits), ECC (P-256/P-384, Ed25519), ECDH', 'Clave pública/privada; ECC ofrece igual seguridad con claves mucho menores (ECC 256 ≈ RSA 3072)', 'Firma digital, intercambio de claves de sesión, certificados'],
            ['Hash criptográfico', 'SHA-2 (SHA-256/384/512), SHA-3 (Keccak)', 'Unidireccionalidad, resistencia a preimagen y a colisiones (>= 256 bits)', 'Huellas digitales, integridad, derivación PBKDF2/Argon2'],
            ['MAC / HMAC', 'HMAC-SHA256, AES-CMAC', 'Código de autenticación de mensajes con clave secreta compartida', 'Integridad y autenticidad entre dos partes (tokens JWT HS256, APIs)'],
          ],
        },
        keyPoints: [
          'PKI (Infraestructura de Clave Pública): Autoridad de Certificación (CA), Autoridad de Registro (RA), certificados X.509 v3, listas de revocación CRL y protocolo en tiempo real OCSP / OCSP Stapling.',
          'Almacenamiento de contraseñas: nunca con hash rápido (ni MD5 ni SHA-256 simple); usar funciones adaptativas lentas con sal (salt) y factor de coste como Argon2id (ganador PHC), bcrypt o scrypt.',
        ],
      },
      {
        title: '4. Amenaza cuántica y Criptografía Post-Cuántica (PQC)',
        content:
          'Los ordenadores cuánticos de gran escala amenazan de forma asimétrica a los algoritmos actuales, exigiendo una transición planificada hacia la criptografía resistente a computación cuántica (ataques "Harvest Now, Decrypt Later").',
        keyPoints: [
          'Impacto cuántico: el algoritmo de Shor rompe en tiempo polinómico RSA, Diffie-Hellman y ECC (factorización y logaritmo discreto). El algoritmo de Grover solo ofrece una aceleración cuadrática sobre búsqueda exhaustiva, por lo que duplicar la longitud de clave simétrica (AES-256) y hash (SHA-256/SHA-3) mantiene la resistencia.',
          'Estándares NIST PQC (publicados en agosto 2024): FIPS 203 ML-KEM (basado en CRYSTALS-Kyber, encapsulación de claves sobre retículos/lattices), FIPS 204 ML-DSA (basado en CRYSTALS-Dilithium, firma digital sobre retículos) y FIPS 205 SLH-DSA (basado en SPHINCS+, firma sin estado basada en funciones hash).',
          'Agilidad criptográfica (Crypto-agility): diseño de sistemas y protocolos (ej. intercambio híbrido X25519+ML-KEM768) capaces de sustituir primitivas criptográficas sin reescribir las aplicaciones.',
        ],
      },
    ],
    andalusiaSpecifics:
      'En el entorno de la Junta de Andalucía, el marco MADEJA integra el SSDLC exigiendo análisis estático (SonarQube/SAST) y gestión de dependencias (SCA) en los pipelines corporativos antes de pasar a producción. Asimismo, el sistema de autenticación y firma corporativo (@firma, Port@firmas, Cl@ve) aplica las directrices de la guía CCN-STIC 807 sobre algoritmos admitidos, vigencia de certificados cualificados eIDAS y control de acceso basado en roles/atributos.',
    examTrapsAndHighYield: [
      'TRAMPA SHOR vs GROVER: El algoritmo de Shor DESTRUYE RSA, DSA, DH y ECC (asimétrica); el algoritmo de Grover solo REDUCE A LA MITAD los bits efectivos de seguridad de AES y Hash (AES-128 pasa a 64 bits efectivos -> usar AES-256).',
      'ESTÁNDARES NIST PQC 2024: FIPS 203 = ML-KEM (Kyber, intercambio/encapsulación de claves); FIPS 204 = ML-DSA (Dilithium, firma); FIPS 205 = SLH-DSA (SPHINCS+, firma basada en hash).',
      'OWASP TOP 10 (2021): El puesto #1 es A01 Broken Access Control (superó a Injection, que bajó al #3).',
      'MAC BELL-LAPADULA vs BIBA: Bell-LaPadula protege la CONFIDENCIALIDAD ("no read up, no write down"); Biba protege la INTEGRIDAD ("no read down, no write up").',
      'SAST vs DAST vs SCA: SAST analiza código fuente propio (caja blanca); DAST prueba la app en ejecución (caja negra); SCA audita librerías de terceros y licencias open source (SBOM).',
    ],
    flashcards: [
      {
        front: '¿Cuáles son los tres primeros estándares definitivos de criptografía post-cuántica publicados por el NIST en 2024?',
        back: 'FIPS 203 ML-KEM (basado en Kyber, encapsulación de claves), FIPS 204 ML-DSA (basado en Dilithium, firma digital) y FIPS 205 SLH-DSA (basado en SPHINCS+, firma basada en hash).',
      },
      {
        front: '¿Cómo afecta un ordenador cuántico a AES-256 y SHA-256 frente a RSA-2048 y ECC?',
        back: 'El algoritmo de Shor rompe completamente RSA y ECC; el algoritmo de Grover solo reduce cuadráticamente la seguridad simétrica/hash, por lo que AES-256 y SHA-256 siguen considerándose seguros.',
      },
      {
        front: '¿En qué se diferencian RBAC y ABAC en el control de acceso?',
        back: 'RBAC asigna permisos a roles y roles a usuarios; ABAC evalúa dinámicamente atributos del sujeto, recurso, acción y contexto ambiental (hora, IP, dispositivo) mediante políticas.',
      },
      {
        front: '¿Qué diferencia existe entre SAST, DAST, IAST y SCA en un SSDLC?',
        back: 'SAST analiza código fuente en reposo (caja blanca); DAST ataca la aplicación desplegada (caja negra); IAST instrumenta la app en runtime combinando ambos; SCA detecta vulnerabilidades conocidas en dependencias de terceros.',
      },
    ],
    essayOutline: {
      introduction:
        'Abordar la seguridad desde dentro del software y de los datos, vinculando la gestión de vulnerabilidades y el desarrollo seguro con los modelos de control de acceso y la transición histórica hacia la criptografía post-cuántica.',
      epigraphs: [
        {
          epigraph: '1. Amenazas, vulnerabilidades y métricas (OWASP, CVE, CVSS)',
          suggestedMinutes: 15,
          maxPoints: 6,
          mustInclude: [
            'OWASP Top 10 (2021, destacando A01 Broken Access Control) y OWASP API Top 10',
            'CVE, CWE, CVSS v3.1/v4.0 y amenazas APT / ransomware / MITRE ATT&CK',
          ],
        },
        {
          epigraph: '2. Desarrollo seguro (SSDLC), pruebas y control de acceso',
          suggestedMinutes: 25,
          maxPoints: 9,
          mustInclude: [
            'SSDLC: modelado de amenazas (STRIDE), OWASP SAMM y ASVS',
            'SAST, DAST, IAST, SCA (SBOM) y niveles de pentesting',
            'DAC, MAC (Bell-LaPadula/Biba), RBAC y ABAC',
          ],
        },
        {
          epigraph: '3. Criptografía clásica e Infraestructura de Clave Pública (PKI)',
          suggestedMinutes: 25,
          maxPoints: 9,
          mustInclude: [
            'Simétrica AEAD (AES-GCM, ChaCha20-Poly1305)',
            'Asimétrica (RSA, ECC, ECDH) y tamaño equivalente de claves',
            'Hash (SHA-2, SHA-3), HMAC, almacenamiento de contraseñas (Argon2id) y PKI (X.509, CRL, OCSP)',
          ],
        },
        {
          epigraph: '4. Amenaza cuántica y Criptografía Post-Cuántica (PQC)',
          suggestedMinutes: 15,
          maxPoints: 6,
          mustInclude: [
            'Algoritmos de Shor vs Grover y ataque Harvest Now, Decrypt Later',
            'Estándares NIST FIPS 203 (ML-KEM), 204 (ML-DSA) y 205 (SLH-DSA) y crypto-agility',
          ],
        },
      ],
      andalusiaHook:
        'Conectar con los controles SSDLC exigidos en MADEJA (SonarQube, análisis de dependencias) y el cumplimiento de la guía CCN-STIC 807 en plataformas corporativas como @firma y Port@firmas.',
      conclusion:
        'Subrayar que la seguridad aplicativa requiere desplazamiento a la izquierda (shift-left) en desarrollo junto con agilidad criptográfica para afrontar el horizonte post-cuántico.',
      oralDeliveryTips: [
        'Menciona los números FIPS 203, 204 y 205: demuestran dominio actualizado del temario.',
        'Distingue bien entre CVE (vulnerabilidad concreta), CWE (debilidad genérica) y CVSS (puntuación de gravedad).',
        'Usa la tabla comparativa de criptografía simétrica vs asimétrica para estructurar la exposición.',
      ],
    },
  },
  {
    id: 'E27',
    code: 27,
    part: 'especifico',
    block: 'B3 · Datos, Inteligencia Artificial y Ciberseguridad',
    officialTitle:
      'Protección de servicios esenciales e infraestructuras críticas, planes de continuidad de negocio y recuperación ante desastres, y conservación a largo plazo',
    examWeight: 'ALTA',
    estimatedStudyMinutes: 85,
    executiveSummary:
      'Este tema integra la dimensión legal de protección de servicios esenciales e infraestructuras críticas con la disciplina operativa de continuidad de negocio (BCP), recuperación ante desastres (DRP) y preservación digital a largo plazo. Es esencial dominar la Ley 8/2011 (LPIC) y su reglamento RD 704/2011, la nueva Directiva europea CER (UE) 2022/2557 sobre resiliencia de entidades críticas, los planes PSO y PPE coordinados por el CNPIC, el sistema de gestión de continuidad ISO 22301, el Análisis de Impacto en el Negocio (BIA) con sus parámetros temporales (RTO, RPO, MTD, WRT), las arquitecturas de sitios alternativos (frío, templado, caliente, activo-activo) y la preservación digital a largo plazo (modelo OAIS, ENI y refirmado eIDAS).',
    normativeAndStandards: [
      'Ley 8/2011, de 28 de abril, por la que se establecen medidas para la protección de las infraestructuras críticas (LPIC) y RD 704/2011',
      'Directiva (UE) 2022/2557 (Directiva CER) relativa a la resiliencia de las entidades críticas (deroga Directiva 2008/114/CE)',
      'ISO 22301 (Sistemas de Gestión de Continuidad de Negocio) e ISO 22313 / ISO/IEC 27031 (Guía TIC para continuidad)',
      'ENS RD 311/2022 (medida op.cont Continuidad del servicio y mp.info.8 Conservación)',
      'ISO 14721 (Modelo de referencia OAIS - Open Archival Information System) y NTI de Documento y Expediente Electrónico (ENI RD 4/2010)',
    ],
    sections: [
      {
        title: '1. Servicios esenciales e infraestructuras críticas: Ley 8/2011 y Directiva CER',
        content:
          'Las infraestructuras críticas son las instalaciones, redes, sistemas y equipos físicos y de tecnología de la información sobre los que descansa el funcionamiento de los servicios esenciales para la sociedad.',
        keyPoints: [
          'Ley 8/2011 (LPIC) y RD 704/2011: establecen 12 sectores estratégicos (Administración, Agua, Alimentación, Energía, Espacio, Industria Nuclear, Industria Química, Instalaciones de Investigación, Salud, Sistema Financiero y Tributario, TIC, Transporte).',
          'Órganos y actores: Secretaría de Estado de Seguridad (Ministerio del Interior), CNPIC (Centro Nacional de Protección de Infraestructuras Críticas), Comisión Nacional para la Protección de las Infraestructuras Críticas y operadores críticos (públicos o privados) designados.',
          'Instrumentos de planificación (LPIC): Plan Nacional de Protección de las Infraestructuras Críticas, Planes Estratégicos Sectoriales (PES), Plan de Seguridad del Operador (PSO, en 6 meses desde designación) y Plan de Protección Específico (PPE, para cada infraestructura crítica en 4 meses desde aprobación PSO), además del Plan de Apoyo Operativo (PAO) policial.',
          'Figuras obligatorias en el operador crítico: Responsable de Seguridad y Enlace (comunicación con la Administración, 3 meses) y Delegado de Seguridad de la infraestructura.',
          'Directiva CER (UE) 2022/2557: amplía el enfoque desde la protección física puntual hacia la resiliencia integral (riesgos naturales, híbridos, cibernéticos, cadena de suministro) en 11 sectores, exigiendo evaluación de riesgos nacionales cada 4 años y planes de resiliencia en coordinación estrecha con la Directiva NIS2.',
        ],
      },
      {
        title: '2. Continuidad de negocio (BCP) y recuperación ante desastres (DRP): ISO 22301 y BIA',
        content:
          'Mientras el BCP (Business Continuity Plan) asegura el mantenimiento de los procesos críticos de negocio a un nivel predefinido ante una disrupción grave, el DRP (Disaster Recovery Plan) es el subconjunto técnico orientado a restaurar los sistemas TIC, datos y comunicaciones.',
        keyPoints: [
          'ISO 22301 (SGCN): ciclo PDCA (Plan-Do-Check-Act), política de continuidad, análisis de riesgos de interrupción, BIA, estrategias de continuidad, planes y pruebas periódicas (ejercicios de mesa, simulación técnica, conmutación real).',
          'BIA (Business Impact Analysis): determina procesos críticos, dependencias de recursos TIC y cuantifica el impacto operativo, financiero, legal o reputacional de su parada en función del tiempo.',
        ],
        table: {
          headers: ['Parámetro / Concepto', 'Definición exacta', 'Relación obligatoria en diseño', 'Ejemplo práctico'],
          rows: [
            ['RPO (Recovery Point Objective)', 'Antigüedad máxima tolerable de los datos perdidos tras un incidente', 'Determina la frecuencia de copias o replicación (síncrona -> RPO≈0)', 'RPO = 15 min => replicación de BD cada <= 15 min'],
            ['RTO (Recovery Time Objective)', 'Tiempo máximo objetivo para restaurar el servicio tras declararse el desastre', 'Determina arquitectura de alta disponibilidad o sitio de respaldo', 'RTO = 2 horas => automatización IaC / warm-hot standby'],
            ['WRT (Work Recovery Time)', 'Tiempo tras restaurar TI necesario para verificar datos, reconciliar y operar', 'RTO + WRT <= MTD', '1h de validación de asientos contables tras levantar el ERP'],
            ['MTD / MTPD (Max Tolerable Period of Disruption)', 'Tiempo límite tras el cual la organización sufre daño irreversible o inasumible', 'Siempre debe cumplirse: RTO + WRT <= MTD', 'MTD = 4 horas en urgencias hospitalarias'],
          ],
        },
      },
      {
        title: '3. Sitios de respaldo, copias de seguridad y recuperación',
        content:
          'La estrategia de recuperación ante desastres equilibra coste e inmediatez mediante la selección del emplazamiento alternativo y la política de copias.',
        table: {
          headers: ['Tipo de sitio / estrategia', 'Equipamiento y datos disponibles', 'RTO típico', 'Coste relativo'],
          rows: [
            ['Sitio Frío (Cold Site)', 'Espacio físico, energía y climatización; sin hardware ni datos preinstalados', 'Días a semanas', 'Bajo'],
            ['Sitio Templado (Warm Site)', 'Hardware y red instalados; datos restaurados desde backup periódico', 'Horas a 1-2 días', 'Medio'],
            ['Sitio Caliente (Hot Site)', 'Infraestructura espejo idéntica con replicación casi en tiempo real', 'Minutos a pocas horas', 'Alto'],
            ['Activo-Activo (Mirror / Multi-región)', 'Ambos CPD procesan tráfico simultáneamente con replicación síncrona', 'Segundos / casi nulo', 'Muy alto'],
          ],
        },
        keyPoints: [
          'Estrategia de backup 3-2-1-1-0: al menos 3 copias, en 2 medios/tecnologías distintas, 1 copia fuera de la ubicación (off-site), 1 copia offline/air-gapped o inmutable (WORM/Object Lock frente a ransomware) y 0 errores verificados mediante pruebas periódicas de restauración.',
        ],
      },
      {
        title: '4. Recuperación y conservación de la información a largo plazo',
        content:
          'Las Administraciones Públicas están obligadas a garantizar que los documentos y expedientes electrónicos sigan siendo íntegros, auténticos, accesibles y legibles durante décadas o de forma permanente, superando la obsolescencia de formatos y la caducidad de los certificados criptográficos.',
        keyPoints: [
          'Modelo OAIS (ISO 14721): estructura el archivo en 3 paquetes de información — SIP (Submission Information Package), AIP (Archival Information Package) y DIP (Dissemination Information Package).',
          'Conservación frente a obsolescencia tecnológica: uso de formatos abiertos normalizados de preservación (PDF/A ISO 19005, TIFF, XML, ODF, CSV UTF-8) regulados en el Catálogo de Estándares de la NTI.',
          'Longevidad de la firma electrónica: las firmas digitales caducan cuando expira o se revoca el certificado o se debilitan los algoritmos hash. Solución: formatos longevos (PAdES-LTA, XAdES-LTA, CAdES-LTA conforme a ETSI EN 319 1x2) que encapsulan evidencias de validación (OCSP/CRL) y aplican sellos de tiempo de archivo (Archive TimeStamp) renovados periódicamente antes de la expiración criptográfica.',
        ],
      },
    ],
    andalusiaSpecifics:
      'En la Junta de Andalucía, los servicios esenciales TIC (sanidad Diraya en el SAS, tributos, emergencias 112, red corporativa RCJA y centros de proceso de datos corporativos) cuentan con planes de continuidad y recuperación ante desastres alineados con ISO 22301 y la medida `op.cont` del ENS (obligatoria en categoría Alta/Media). La conservación a largo plazo de los expedientes administrativos electrónicos de la Junta se ejecuta a través del archivo electrónico único corporativo @rchivA conforme a la Política de Gestión de Documentos Electrónicos de la Junta de Andalucía.',
    examTrapsAndHighYield: [
      'TRAMPA RPO vs RTO: El RPO mira hacia el PASADO (cuántos datos puedes permitirte perder desde la última copia); el RTO mira hacia el FUTURO (cuánto tiempo tardas en volver a dar servicio).',
      'DESIGUALDAD CLAVE DEL BIA: Siempre debe cumplirse RTO + WRT <= MTD (MTPD). Si RTO = MTD sin WRT, no queda margen para validar datos antes de alcanzar el límite catastrófico.',
      'PLAZOS LPIC (RD 704/2011): Responsable de Seguridad y Enlace en 3 meses desde designación como operador crítico; PSO en 6 meses desde designación; PPE en 4 meses desde aprobación del PSO.',
      'REGLA 3-2-1-1-0: El segundo "1" (copia offline o inmutable) es la defensa crítica contra el ransomware moderno que intenta borrar o cifrar los repositorios de backup conectados en red.',
      'PRESERVACIÓN DE FIRMAS: Para conservar validez décadas no basta guardar la firma básica (BES/B); hay que evolucionar a niveles LTA (Long-Term Archival) con sellos de tiempo de archivo antes de que el algoritmo/certificado caduque.',
    ],
    flashcards: [
      {
        front: '¿Qué relación matemática debe cumplirse entre RTO, WRT y MTD en un BIA?',
        back: 'RTO + WRT <= MTD (MTPD): la suma del tiempo de recuperación técnica de los sistemas (RTO) y el tiempo de verificación/recuperación del negocio (WRT) no puede superar el período máximo tolerable de interrupción (MTD).',
      },
      {
        front: '¿Cuáles son los plazos de PSO, PPE y Responsable de Seguridad y Enlace tras designar a un operador crítico según el RD 704/2011?',
        back: '3 meses para designar al Responsable de Seguridad y Enlace; 6 meses para presentar el Plan de Seguridad del Operador (PSO); 4 meses tras aprobarse el PSO para el Plan de Protección Específico (PPE).',
      },
      {
        front: '¿Qué son SIP, AIP y DIP en el modelo de preservación OAIS (ISO 14721)?',
        back: 'SIP es el Paquete de Información de Transferencia (ingreso al archivo), AIP es el Paquete de Información de Archivo (conservación a largo plazo con metadatos) y DIP es el Paquete de Información de Difusión (entrega al usuario).',
      },
      {
        front: '¿Qué diferencia a un sitio templado (warm site) de un sitio caliente (hot site)?',
        back: 'El sitio templado tiene infraestructura/hardware preinstalado pero sin datos actualizados en vivo (requiere restauración de copias, RTO de horas/días); el sitio caliente tiene datos replicados en tiempo casi real y permite conmutación en minutos.',
      },
    ],
    essayOutline: {
      introduction:
        'Vincular la resiliencia de las infraestructuras que soportan servicios esenciales para la ciudadanía con las disciplinas técnicas de continuidad de negocio (ISO 22301), recuperación ante desastres (BCP/DRP) y preservación digital a largo plazo.',
      epigraphs: [
        {
          epigraph: '1. Servicios esenciales e infraestructuras críticas (Ley 8/2011 y Directiva CER)',
          suggestedMinutes: 20,
          maxPoints: 8,
          mustInclude: [
            'LPIC 8/2011 y RD 704/2011: 12 sectores estratégicos y CNPIC',
            'Planes PSO, PPE y PAO; figuras de Responsable de Seguridad y Enlace y Delegado',
            'Directiva CER (UE) 2022/2557 y sinergia con NIS2',
          ],
        },
        {
          epigraph: '2. Continuidad de negocio (BCP/DRP), ISO 22301 y BIA',
          suggestedMinutes: 25,
          maxPoints: 9,
          mustInclude: [
            'Diferencia BCP vs DRP y ciclo PDCA de ISO 22301',
            'BIA y métricas RPO, RTO, WRT y MTD (RTO + WRT <= MTD)',
          ],
        },
        {
          epigraph: '3. Sitios de respaldo y estrategias de copia de seguridad',
          suggestedMinutes: 15,
          maxPoints: 6,
          mustInclude: [
            'Sitios frío, templado, caliente y activo-activo',
            'Estrategia 3-2-1-1-0 (inmutabilidad y air-gap) y pruebas de recuperación',
          ],
        },
        {
          epigraph: '4. Conservación y preservación de información a largo plazo',
          suggestedMinutes: 20,
          maxPoints: 7,
          mustInclude: [
            'Modelo OAIS (ISO 14721): paquetes SIP, AIP, DIP',
            'Formatos de preservación (PDF/A, XML) y refirmado/sellado de tiempo LTA (eIDAS)',
          ],
        },
      ],
      andalusiaHook:
        'Mencionar los planes de continuidad de infraestructuras críticas y centros de datos de la Junta (SAS, Emergencias 112, RCJA) y el archivo electrónico único @rchivA para preservación documental.',
      conclusion:
        'Recalcar que la continuidad y preservación exigen pruebas periódicas reales: un plan o una copia de seguridad no restaurada ni verificada no garantiza resiliencia.',
      oralDeliveryTips: [
        'Escribe o recita claramente la ecuación RTO + WRT <= MTD al explicar el BIA.',
        'Distingue los 12 sectores de la LPIC española y la ampliación hacia resiliencia integral de la Directiva CER 2022/2557.',
        'No olvides el refirmado (LTA) al hablar de conservación a largo plazo: es un clásico diferenciador de nivel A1.',
      ],
    },
  },
  {
    id: 'E28',
    code: 28,
    part: 'especifico',
    block: 'B4 · Ingeniería del Software, Web, Calidad y DevOps',
    officialTitle:
      'Ciclo de vida de los sistemas de información: modelos tradicionales, Métrica v3 y metodologías ágiles (Scrum, Kanban, XP, SAFe)',
    examWeight: 'MUY ALTA',
    estimatedStudyMinutes: 100,
    executiveSummary:
      'La comprensión del ciclo de vida del software constituye la base metodológica de todo el bloque de ingeniería del software. El aspirante debe dominar los modelos clásicos (cascada, modelo en V, prototipos, iterativo e incremental, espiral de Boehm), la metodología oficial de las Administraciones Públicas españolas Métrica v3 (sus 7 procesos principales y 4 interfaces transversales) y el universo ágil actual: el Manifiesto Ágil, Scrum (con las actualizaciones de la Guía Scrum 2020: 3 responsabilidades, 3 artefactos y sus compromisos, 5 eventos), Kanban y sus métricas de flujo, Scrumban, Extreme Programming (XP) y los marcos de escalado como SAFe.',
    normativeAndStandards: [
      'Metodología MÉTRICA versión 3 (Ministerio de Administraciones Públicas / SGAD)',
      'ISO/IEC/IEEE 12207 (Procesos del ciclo de vida del software)',
      'Manifiesto por el Desarrollo Ágil de Software (2001, 4 valores y 12 principios)',
      'Scrum Guide (Ken Schwaber & Jeff Sutherland, versión vigente 2020)',
      'Scaled Agile Framework (SAFe) y Kanban Method (David J. Anderson)',
    ],
    sections: [
      {
        title: '1. Modelos tradicionales de ciclo de vida',
        content:
          'Los modelos tradicionales o predictivos definen de forma secuencial o guiada por riesgos las fases desde la concepción hasta la retirada del sistema.',
        keyPoints: [
          'Cascada (Waterfall, Royce): fases secuenciales rígidas (requisitos, diseño, implementación, verificación, mantenimiento); útil solo cuando los requisitos son completamente estables y conocidos de partida.',
          'Modelo en V: vincula cada fase de especificación/diseño del brazo descendente con su nivel de pruebas correspondiente en el brazo ascendente (Requisitos <-> Pruebas de Aceptación; Diseño Arquitectónico <-> Pruebas de Sistema; Diseño Detallado <-> Pruebas de Integración; Codificación <-> Pruebas Unitarias).',
          'Prototipos e Iterativo/Incremental: el prototipado exploratorio o evolutivo reduce la incertidumbre de requisitos; el modelo incremental entrega funcionalidad utilizable en incrementos sucesivos.',
          'Espiral (Barry Boehm): combina desarrollo iterativo con análisis sistemático de riesgos en cada vuelta a través de 4 cuadrantes: (1) Determinar objetivos, alternativas y restricciones, (2) Evaluar alternativas e identificar/resolver riesgos, (3) Desarrollar y verificar el producto del nivel siguiente, (4) Planificar la siguiente fase.',
        ],
      },
      {
        title: '2. MÉTRICA v3: estructura de procesos e interfaces',
        content:
          'Métrica v3 es la metodología de planificación, desarrollo y mantenimiento de sistemas de información promovida para las Administraciones Públicas españolas, compatible tanto con enfoque estructurado como orientado a objetos.',
        keyPoints: [
          '3 procesos principales (agrupando 7 procesos reales): Planificación de Sistemas de Información (PSI), Desarrollo de Sistemas de Información — que engloba 5 procesos: Estudio de Viabilidad del Sistema (EVS), Análisis del Sistema de Información (ASI), Diseño del Sistema de Información (DSI), Construcción del Sistema de Información (CSI) e Implantación y Aceptación del Sistema (IAS) — y Mantenimiento de Sistemas de Información (MSI).',
          '4 interfaces transversales aplicables a lo largo de los procesos: Gestión de Proyectos (GP), Seguridad (SEG), Aseguramiento de la Calidad (CAL) y Gestión de la Configuración (GC).',
          'Roles en Métrica v3: Comité de Dirección, Jefe de Proyecto, Consultor, Analista, Diseñador, Programador, Técnico de Sistemas, Administrador de BD, Responsable de Calidad/Seguridad/Configuración.',
        ],
      },
      {
        title: '3. Metodologías ágiles: Manifiesto Ágil, Scrum, Kanban y XP',
        content:
          'Frente a los modelos predictivos orientados al cumplimiento de un plan cerrado, las metodologías ágiles abrazan el empirismo (transparencia, inspección y adaptación) y la entrega temprana y continua de valor.',
        keyPoints: [
          'Manifiesto Ágil (4 valores): (1) Individuos e interacciones sobre procesos y herramientas; (2) Software funcionando sobre documentación extensiva; (3) Colaboración con el cliente sobre negociación contractual; (4) Respuesta ante el cambio sobre seguir un plan.',
          'Scrum (Guía 2020): Scrum Team sin jerarquías internas compuesto por Product Owner (maximiza el valor, gestiona Product Backlog), Scrum Master (asegura la eficacia del equipo y adopción de Scrum) y Developers. 5 Eventos: Sprint (<= 1 mes, contenedor de los demás), Sprint Planning, Daily Scrum (15 min, para los Developers), Sprint Review (inspección del Incremento con stakeholders) y Sprint Retrospective (mejora del equipo). 3 Artefactos con su Compromiso asociado: Product Backlog -> Product Goal; Sprint Backlog -> Sprint Goal; Increment -> Definition of Done (DoD).',
          'Kanban y Scrumban: Kanban no impone roles ni iteraciones fijas; se basa en visualizar el flujo de trabajo, limitar el trabajo en curso (WIP limits), gestionar el flujo (Lead Time, Cycle Time, Throughput) y mejora evolutiva. Scrumban combina cadencia/eventos de Scrum con límites WIP de Kanban.',
          'XP (Extreme Programming): enfatiza prácticas de ingeniería — TDD (Test-Driven Development), Pair Programming, Integración Continua, Refactorización continua, Propiedad Colectiva del Código, Diseño Simple y Releases frecuentes.',
        ],
        table: {
          headers: ['Aspecto', 'Métrica v3 (Predictivo)', 'Scrum (Ágil iterativo)', 'Kanban (Ágil continuo)'],
          rows: [
            ['Unidad de entrega', 'Fases secuenciales (EVS..IAS)', 'Sprints fijos (1-4 semanas)', 'Flujo continuo Pull por capacidad'],
            ['Alcance y cambios', 'Alcance cerrado en ASI; cambios formales', 'Product Backlog vivo; sin cambios en Sprint Goal', 'Cambia dinámicamente en la cola de entrada'],
            ['Roles principales', 'Jefe Proyecto, Analista, Diseñador, Programador', 'Product Owner, Scrum Master, Developers', 'Sin roles prescritos'],
            ['Métrica principal', 'Hitos, desviación coste/plazo, Puntos Función', 'Velocidad (Story Points/Sprint), Burndown', 'Lead Time, Cycle Time, WIP, Throughput'],
          ],
        },
      },
      {
        title: '4. Escalado ágil en grandes organizaciones (SAFe)',
        content:
          'Cuando múltiples equipos ágiles deben coordinarse para construir grandes plataformas corporativas o sistemas públicos complejos, se recurre a marcos de escalado.',
        keyPoints: [
          'SAFe (Scaled Agile Framework): organiza múltiples equipos ágiles en un Agile Release Train (ART) de 50-125 personas que trabajan en incrementos de programa (PI - Program Increment, típicamente 8-12 semanas) alineados mediante un PI Planning presencial/síncrono. Niveles: Essential, Large Solution, Portfolio y Full SAFe.',
          'Alternativas ligeras: LeSS (Large-Scale Scrum: un único Product Owner y Product Backlog para hasta 8 equipos) y Nexus (un Equipo de Integración Nexus sobre 3-9 equipos Scrum).',
        ],
      },
    ],
    andalusiaSpecifics:
      'El marco MADEJA de la Junta de Andalucía adopta históricamente los artefactos y procesos de Métrica v3 como referencia en la contratación administrativa (LCSP, pliegos de desarrollo de SI), adaptándolos en la actualidad para convivir con ciclos ágiles (Scrum/Kanban) en la construcción evolutiva de productos digitales de la Agencia Digital de Andalucía (ADA) mediante entregas incrementales verificadas y pipelines CI/CD.',
    examTrapsAndHighYield: [
      'TRAMPA MÉTRICA v3: Métrica v3 NO tiene un proceso llamado "Pruebas"; las pruebas unitarias e integración están en CSI, las pruebas del sistema en CSI/IAS y las de aceptación en IAS. Tampoco tiene interfaz de "Gestión de Riesgos" separada (los riesgos se gestionan en GP). Sus 4 interfaces son: GP, SEG, CAL y GC.',
      'SCRUM GUIDE 2020 vs 2017: En 2020 desaparece el "Development Team" pasando a llamarse "Developers" dentro de un único "Scrum Team"; la Daily Scrum ya no obliga a las 3 preguntas clásicas; se añaden los 3 Compromisos (Product Goal, Sprint Goal, Definition of Done).',
      'KANBAN LEAD TIME vs CYCLE TIME: Lead Time mide desde que entra la petición al tablero hasta que se entrega al cliente; Cycle Time mide desde que el equipo empieza a trabajar en ella ("In Progress") hasta que finaliza.',
      'ESPIRAL DE BOEHM: Su rasgo diferenciador frente a cualquier otro modelo iterativo es el análisis explícito de riesgos en el segundo cuadrante de cada iteración.',
      'MODELO EN V: Pruebas de Aceptación validan Requisitos; Pruebas de Sistema validan Análisis/Diseño Arquitectónico; Integración valida Diseño Detallado; Unitarias validan Codificación.',
    ],
    flashcards: [
      {
        front: '¿Cuáles son los 7 procesos principales y las 4 interfaces de Métrica v3?',
        back: 'Procesos: PSI, EVS, ASI, DSI, CSI, IAS, MSI. Interfaces: Gestión de Proyectos (GP), Seguridad (SEG), Aseguramiento de la Calidad (CAL) y Gestión de la Configuración (GC).',
      },
      {
        front: '¿Cuáles son los 3 artefactos de Scrum y sus 3 compromisos asociados según la Guía 2020?',
        back: 'Product Backlog -> Product Goal; Sprint Backlog -> Sprint Goal; Increment -> Definition of Done (DoD).',
      },
      {
        front: '¿Qué diferencia existe entre Lead Time y Cycle Time en Kanban?',
        back: 'Lead Time es el tiempo total desde la solicitud del cliente hasta la entrega final; Cycle Time es el tiempo efectivo de trabajo desde que un ítem entra en ejecución hasta que se completa.',
      },
      {
        front: '¿Qué prácticas técnicas caracterizan a Extreme Programming (XP)?',
        back: 'TDD (desarrollo guiado por pruebas), Pair Programming, Integración Continua, Refactorización continua, Diseño Simple, Estándares de codificación y Propiedad Colectiva del código.',
      },
    ],
    essayOutline: {
      introduction:
        'Presentar la evolución desde los modelos predictivos clásicos hacia la metodología pública Métrica v3 y los enfoques empíricos ágiles y de escalado, explicando cómo elegir el ciclo de vida según la incertidumbre y criticidad del proyecto.',
      epigraphs: [
        {
          epigraph: '1. Modelos tradicionales de ciclo de vida',
          suggestedMinutes: 15,
          maxPoints: 6,
          mustInclude: [
            'Cascada y Modelo en V (correspondencia especificación-verificación)',
            'Prototipos, iterativo/incremental y Espiral de Boehm (4 cuadrantes y riesgo)',
          ],
        },
        {
          epigraph: '2. Métrica v3 en las Administraciones Públicas',
          suggestedMinutes: 20,
          maxPoints: 8,
          mustInclude: [
            'Estructura: PSI, Desarrollo (EVS, ASI, DSI, CSI, IAS) y MSI',
            'Las 4 interfaces (GP, SEG, CAL, GC) y convivencia estructurado/OO',
          ],
        },
        {
          epigraph: '3. Metodologías ágiles: Manifiesto, Scrum, Kanban y XP',
          suggestedMinutes: 30,
          maxPoints: 10,
          mustInclude: [
            '4 valores del Manifiesto Ágil y empirismo',
            'Scrum 2020: 3 roles, 5 eventos, 3 artefactos + 3 compromisos',
            'Kanban (WIP limits, Lead/Cycle Time), Scrumban y prácticas de ingeniería XP',
          ],
        },
        {
          epigraph: '4. Escalado ágil (SAFe, LeSS, Nexus) y criterios de selección',
          suggestedMinutes: 15,
          maxPoints: 6,
          mustInclude: [
            'SAFe: ART, Program Increment y PI Planning',
            'Comparativa y enfoque híbrido en contratación pública (LCSP)',
          ],
        },
      ],
      andalusiaHook:
        'Destacar cómo MADEJA en la Junta de Andalucía integra las bases documentales de Métrica v3 exigibles en contratación pública (LCSP) con metodologías ágiles Scrum/Kanban en los desarrollos de la ADA.',
      conclusion:
        'Recalcar que no existe un ciclo de vida universalmente óptimo: la excelencia en gestión TIC consiste en combinar rigor contractual/documental (Métrica v3) con agilidad en la entrega de valor y calidad técnica (Scrum/XP).',
      oralDeliveryTips: [
        'Enumera de memoria las 4 interfaces de Métrica v3 (GP, SEG, CAL, GC) sin confundirlas con procesos.',
        'En Scrum, cita los compromisos añadidos en 2020 (Product Goal, Sprint Goal, DoD).',
        'Haz una comparativa rápida entre modelos predictivos y ágiles al final para mostrar criterio directivo A1.',
      ],
    },
  },
  {
    id: 'E29',
    code: 29,
    part: 'especifico',
    block: 'B4 · Ingeniería del Software, Web, Calidad y DevOps',
    officialTitle:
      'Planificación estratégica de sistemas de información: Plan de Sistemas de Información (PSI), alineamiento negocio-TI, arquitecturas y gobierno de TI',
    examWeight: 'MEDIA',
    estimatedStudyMinutes: 80,
    executiveSummary:
      'La planificación estratégica garantiza que las inversiones en tecnología sirvan a los objetivos institucionales y de negocio. El tema gira en torno al proceso PSI (Plan de Sistemas de Información) de Métrica v3 — sus 9 actividades y productos clave — junto con los modelos de alineamiento estratégico negocio-TI (Henderson y Venkatraman), el análisis estratégico (cadena de valor de Porter, matriz DAFO/CAME, cartera de aplicaciones de McFarlan), el diseño del modelo de información, de sistemas y de la arquitectura tecnológica, la construcción de la hoja de ruta priorizada y los marcos internacionales de Gobierno de TI (ISO/IEC 38500 y COBIT 2019).',
    normativeAndStandards: [
      'Métrica v3 — Proceso PSI (Planificación de Sistemas de Información, actividades PSI 1 a PSI 9)',
      'ISO/IEC 38500 (Gobierno corporativo de las tecnologías de la información: Evaluar, Dirigir y Monitorizar)',
      'COBIT 2019 (ISACA — Gobierno y Gestión de Información y Tecnología Empresarial)',
      'TOGAF (The Open Group Architecture Framework — ADM) como referencia de arquitectura empresarial',
      'Estrategia Digital de Andalucía / Plan Estratégico de la Agencia Digital de Andalucía (ADA)',
    ],
    sections: [
      {
        title: '1. Alineamiento estratégico negocio-TI y Gobierno de TI (ISO 38500, COBIT)',
        content:
          'Alinear TI con la organización implica pasar de una informática meramente reactiva a un socio estratégico que habilita nuevos servicios públicos digitales bajo un marco de gobierno claro.',
        keyPoints: [
          'Modelo de Alineamiento Estratégico (SAM - Henderson y Venkatraman): relaciona 4 dominios (Estrategia de Negocio, Estrategia de TI, Infraestructura y Procesos Organizativos, Infraestructura y Procesos de SI) mediante ajuste estratégico (vertical) e integración funcional (horizontal).',
          'Cadena de Valor de Michael Porter: actividades primarias (logística interna, operaciones, logística externa, marketing/servicios, servicio ciudadano) y actividades de apoyo (infraestructura, RRHH, desarrollo tecnológico, compras); las TI impactan transformando enlaces y creando ventaja/eficiencia.',
          'Gobierno de TI (ISO/IEC 38500): distingue entre Gobierno y Gestión, estableciendo 6 principios (Responsabilidad, Estrategia, Adquisición, Rendimiento, Conformidad y Comportamiento Humano) y 3 tareas del órgano de gobierno: Evaluar, Dirigir y Monitorizar (EDM).',
          'COBIT 2019: diferencia Gobierno (dominio EDM, 5 objetivos) de Gestión (4 dominios: APO Alinear/Planificar/Organizar, BAI Construir/Adquirir/Implementar, DSS Entregar/Dar Servicio/Soporte y MEA Monitorizar/Evaluar/Valorar — 35 objetivos).',
        ],
      },
      {
        title: '2. El Plan de Sistemas de Información (PSI) en Métrica v3',
        content:
          'El objetivo del PSI es obtener un marco de referencia para el desarrollo de sistemas de información que responda a los objetivos estratégicos de la organización a medio/largo plazo (típicamente 3-5 años), sin entrar en el detalle constructivo.',
        table: {
          headers: ['Actividad PSI (Métrica v3)', 'Denominación oficial', 'Resultado / Producto principal'],
          rows: [
            ['PSI 1', 'Inicio del Plan de Sistemas de Información', 'Definición de alcance, objetivos, organización del equipo y plan de trabajo'],
            ['PSI 2', 'Definición y Organización del PSI', 'Especificación del ámbito, catálogo de requisitos y selección de procesos afectados'],
            ['PSI 3', 'Estudio de la Información Relevante', 'Inventario de procesos de negocio y necesidades de información de la organización'],
            ['PSI 4', 'Identificación de Requisitos', 'Catálogo de requisitos de información, funcionales, no funcionales y prioridades'],
            ['PSI 5', 'Estudio de los Sistemas de Información Actuales', 'Diagnóstico de sistemas vigentes (valoración técnica/funcional, obsolescencia, interfaces)'],
            ['PSI 6', 'Diseño del Modelo de Sistemas de Información', 'Arquitectura lógica de información (entidades maestras) y mapa futuro de SI'],
            ['PSI 7', 'Definición de la Arquitectura Tecnológica', 'Propuesta de plataforma hardware, red, nube, software base y estándares corporativos'],
            ['PSI 8', 'Definición del Plan de Acción', 'Cartera de proyectos prioritarios, cronograma, presupuesto, recursos y análisis coste/beneficio'],
            ['PSI 9', 'Revisión y Aprobación del Plan de Sistemas de Información', 'Presentación ejecutiva y aprobación formal por el Comité de Dirección'],
          ],
        },
      },
      {
        title: '3. Diagnóstico actual, cartera de aplicaciones y hoja de ruta',
        content:
          'Antes de proyectar la arquitectura objetivo ("To-Be"), es necesario diagnosticar objetivamente la situación de partida ("As-Is") y priorizar las inversiones.',
        keyPoints: [
          'Matriz de Cartera de Aplicaciones de McFarlan: clasifica los sistemas en 4 cuadrantes según su impacto estratégico actual y futuro — Soporte (bajo/bajo), Fábrica/Operacional (alto actual/bajo futuro), Cambio de Turno/Alto Potencial (bajo actual/alto futuro) y Estratégicos (alto/alto).',
          'Análisis DAFO y matriz CAME: Debilidades/Amenazas/Fortalezas/Oportunidades traducidas en acciones para Corregir, Afrontar, Mantener y Explotar.',
          'Arquitectura Empresarial (TOGAF ADM): cuatro dominios interconectados — Negocio, Datos, Aplicaciones y Tecnología — que guían la transición desde la línea base hacia la arquitectura objetivo.',
          'Hoja de ruta (Roadmap): secuenciación de proyectos mediante matriz impacto/esfuerzo, análisis de dependencias técnicas/normativas, hitos presupuestarios anuales y KPIs de seguimiento (cuadro de mando del PSI).',
        ],
      },
    ],
    andalusiaSpecifics:
      'En la Junta de Andalucía, la planificación estratégica de los sistemas de información dejó de estar fragmentada por consejerías tras la creación de la Agencia Digital de Andalucía (ADA, Decreto 128/2021), que centraliza la estrategia TIC, el Catálogo de Sistemas y Servicios Corporativos, la racionalización del mapa de aplicaciones, la nube privada corporativa y los distintos planes sectoriales (Salud Digital, Justicia Digital, Transformación Digital Educativa, Ciberseguridad), alineados con la Estrategia Andalucía Digital 2030.',
    examTrapsAndHighYield: [
      'TRAMPA PSI MÉTRICA v3: El PSI consta exactamente de 9 actividades (PSI 1 a PSI 9). No desarrolla software ni realiza estudios de viabilidad individuales de cada proyecto (eso corresponde ya al proceso EVS).',
      'ISO 38500 vs COBIT: ISO 38500 define las 3 tareas del Gobierno TI como EDM (Evaluar, Dirigir, Monitorizar) y 6 principios; COBIT 2019 separa explícitamente el dominio de Gobierno (EDM) de los 4 dominios de Gestión (APO, BAI, DSS, MEA).',
      'MATRIZ MCFARLAN: No confundir "Fábrica" (vital hoy pero no diferenciador futuro, ej. nómina) con "Estratégico" (vital hoy y diferenciador futuro).',
      'PARTICIPANTES PSI: En PSI participa activamente la Alta Dirección / Comité de Dirección junto con el Jefe de Proyecto y Consultores; es el proceso de mayor nivel directivo en Métrica v3.',
    ],
    flashcards: [
      {
        front: '¿Cuáles son las 3 tareas de Gobierno de TI y los 6 principios según ISO/IEC 38500?',
        back: 'Tareas: Evaluar, Dirigir y Monitorizar (EDM). Principios: Responsabilidad, Estrategia, Adquisición, Rendimiento, Conformidad y Comportamiento Humano.',
      },
      {
        front: '¿Qué 4 dominios integran el Modelo de Alineamiento Estratégico (SAM) de Henderson y Venkatraman?',
        back: 'Estrategia de Negocio, Estrategia de TI, Infraestructura y Procesos Organizativos, e Infraestructura y Procesos de SI.',
      },
      {
        front: '¿Qué diferencia el dominio de Gobierno de los dominios de Gestión en COBIT 2019?',
        back: 'Gobierno es el dominio EDM (Evaluar, Dirigir, Monitorizar); Gestión comprende APO (Alinear, Planificar, Organizar), BAI (Construir, Adquirir, Implementar), DSS (Entregar, Dar Servicio, Soporte) y MEA (Monitorizar, Evaluar, Valorar).',
      },
      {
        front: '¿Qué produce la actividad PSI 8 de Métrica v3?',
        back: 'El Plan de Acción (hoja de ruta), que prioriza proyectos, estima costes/beneficios, establece calendario de ejecución y define los mecanismos de seguimiento del PSI.',
      },
    ],
    essayOutline: {
      introduction:
        'Explicar por qué las organizaciones públicas necesitan planificación estratégica TIC para evitar islas tecnológicas, optimizar el presupuesto público y alinear la transformación digital con las políticas públicas.',
      epigraphs: [
        {
          epigraph: '1. Alineamiento negocio-TI y Gobierno de TI (SAM, Porter, ISO 38500, COBIT)',
          suggestedMinutes: 20,
          maxPoints: 8,
          mustInclude: [
            'Modelo SAM de Henderson y Venkatraman y Cadena de Valor de Porter',
            'ISO/IEC 38500 (6 principios y tareas EDM)',
            'COBIT 2019 (EDM vs APO, BAI, DSS, MEA)',
          ],
        },
        {
          epigraph: '2. El Plan de Sistemas de Información (PSI) de Métrica v3',
          suggestedMinutes: 25,
          maxPoints: 9,
          mustInclude: [
            'Finalidad, alcance y horizonte temporal (3-5 años)',
            'Las 9 actividades PSI 1 a PSI 9 agrupadas por diagnóstico, diseño y plan de acción',
            'Papel del Comité de Dirección y Consultores',
          ],
        },
        {
          epigraph: '3. Análisis de situación actual, arquitecturas y hoja de ruta',
          suggestedMinutes: 20,
          maxPoints: 7,
          mustInclude: [
            'Matriz de McFarlan y análisis DAFO/CAME',
            'Modelo de información/sistemas, arquitectura tecnológica y TOGAF (4 dominios)',
            'Priorización de proyectos, hoja de ruta y cuadro de mando',
          ],
        },
        {
          epigraph: '4. Planificación TIC en la Junta de Andalucía',
          suggestedMinutes: 15,
          maxPoints: 6,
          mustInclude: [
            'Consolidación estratégica en la Agencia Digital de Andalucía (ADA)',
            'Racionalización del mapa de sistemas y alineación con Estrategia Digital',
          ],
        },
      ],
      andalusiaHook:
        'Describir la creación de la ADA (Decreto 128/2021) como hito de gobernanza y planificación estratégica única de TI en la Junta de Andalucía.',
      conclusion:
        'Destacar que un PSI vivo y gobernado bajo ISO 38500/COBIT evita la deuda técnica corporativa y garantiza el retorno de valor público.',
      oralDeliveryTips: [
        'Agrupa lógicamente las 9 actividades del PSI (Inicio 1-2, Diagnóstico 3-5, Arquitectura futura 6-7, Plan acción y aprobación 8-9) para recitarlas con fluidez.',
        'Marca la diferencia entre Gobernar (decidir rumbo/supervisar) y Gestionar (planificar/construir/operar).',
      ],
    },
  },
  {
    id: 'E30',
    code: 30,
    part: 'especifico',
    block: 'B4 · Ingeniería del Software, Web, Calidad y DevOps',
    officialTitle:
      'Análisis funcional: ingeniería de requisitos, casos de uso UML, historias de usuario (INVEST, BDD/Gherkin) y requisitos no funcionales',
    examWeight: 'ALTA',
    estimatedStudyMinutes: 80,
    executiveSummary:
      'Una parte crítica del fracaso de los proyectos informáticos tiene su origen en requisitos ambiguos, incompletos o mal validados. Este tema abarca la ingeniería de requisitos (elicitación, análisis, especificación ERS conforme a ISO/IEC/IEEE 29148, validación y gestión/trazabilidad), el modelado funcional clásico mediante Casos de Uso UML (especificando con rigor la semántica de `<<include>>`, `<<extend>>` y generalización), el enfoque ágil mediante Historias de Usuario (criterios INVEST, 3 Cs y desarrollo guiado por comportamiento BDD con sintaxis Gherkin) y el tratamiento riguroso de los Requisitos No Funcionales (rendimiento, escalabilidad, seguridad y privacidad desde el diseño).',
    normativeAndStandards: [
      'ISO/IEC/IEEE 29148:2018 (Ingeniería de requisitos — sustituye a IEEE 830)',
      'OMG UML 2.5.1 (Diagramas de Casos de Uso)',
      'Métrica v3 — Proceso ASI (Análisis del Sistema de Información: ASI 2, ASI 4, ASI 5)',
      'BDD / Gherkin (Given - When - Then)',
      'RGPD art. 25 (Protección de datos desde el diseño y por defecto)',
    ],
    sections: [
      {
        title: '1. Ingeniería de requisitos: ciclo de vida y especificación (ISO/IEC/IEEE 29148)',
        content:
          'La ingeniería de requisitos establece el puente entre las necesidades de los usuarios/negocio y el diseño técnico verificable del sistema.',
        keyPoints: [
          'Actividades: (1) Elicitación/Obtención (entrevistas, JAD/talleres, observación, análisis documental, cuestionarios, prototipos), (2) Análisis y negociación (resolución de conflictos, priorización MoSCoW: Must, Should, Could, Won’t), (3) Especificación (ERS / SRS según ISO/IEC/IEEE 29148), (4) Validación (revisiones, prototipos, criterios de aceptación), (5) Gestión y Trazabilidad (matriz de trazabilidad bidireccional requisito <-> diseño <-> código <-> prueba).',
          'Atributos de un buen requisito: necesario, no ambiguo, completo, consistente, verificable (testable), factible, trazable e independiente de la implementación.',
        ],
      },
      {
        title: '2. Casos de Uso UML: actores y relaciones',
        content:
          'Los diagramas de casos de uso capturan los requisitos funcionales desde la perspectiva externa de los actores que interactúan con el sistema para alcanzar un objetivo observable.',
        keyPoints: [
          'Elementos: Actor (rol humano o sistema externo, primario que inicia o secundario que da soporte), Caso de Uso (elipse), Límite del Sistema (rectángulo) y Asociación (línea continua).',
          'Relación `<<include>>`: inclusión obligatoria y sistemática de un caso de uso base hacia un subcaso reutilizado. La flecha discontinua apunta DESDE el caso base HACIA el caso incluido.',
          'Relación `<<extend>>`: extensión condicional/opcional que añade comportamiento en un punto de extensión específico. ¡OJO a la dirección! La flecha discontinua apunta DESDE el caso extensor HACIA el caso base.',
          'Generalización: entre actores o entre casos de uso (herencia de comportamiento), con triángulo hueco apuntando al padre.',
          'Especificación textual: precondiciones, flujo principal (camino feliz), flujos alternativos y de excepción, y postcondiciones.',
        ],
      },
      {
        title: '3. Historias de usuario, criterios INVEST y BDD / Gherkin',
        content:
          'En entornos ágiles, en lugar de cerrar especificaciones extensas al inicio, se capturan necesidades centradas en el valor mediante historias de usuario ligeras refinadas progresivamente.',
        keyPoints: [
          'Estructura Connextra y 3 Cs: "Como [rol], quiero [funcionalidad], para [beneficio/valor]"; sustentada en las 3 Cs de Ron Jeffries: Card (tarjeta breve), Conversation (diálogo continuo) y Confirmation (criterios de aceptación).',
          'Criterios INVEST (Bill Wake): Independent (independiente), Negotiable (negociable), Valuable (valiosa para el usuario), Estimable (estimable), Small (pequeña para caber en un Sprint) y Testable (comprobable).',
          'BDD (Behavior-Driven Development) y Gherkin: transforma los criterios de aceptación en especificaciones ejecutables de negocio usando el patrón `Feature / Scenario / Given (contexto inicial) / When (acción/evento) / Then (resultado esperado)` con `And/But`.',
        ],
      },
      {
        title: '4. Requisitos No Funcionales (RNF) y Privacy by Design',
        content:
          'Los RNF (atributos de calidad o restricciones) condicionan decisivamente la arquitectura del sistema más allá de las funciones concretas.',
        keyPoints: [
          'Rendimiento y Escalabilidad: latencia (p95/p99), throughput (peticiones/s), escalado vertical (scale-up) vs horizontal (scale-out, stateless).',
          'Disponibilidad y Fiabilidad: porcentaje de uptime (ej. 99,9 % = ~8,76 h/año parada; 99,99 % = ~52,6 min/año), MTBF y MTTR.',
          'Seguridad y Cumplimiento: requisitos derivados del ENS (RD 311/2022), accesibilidad (RD 1112/2018 / WCAG 2.2 AA) e interoperabilidad (ENI).',
          'Privacy by Design (art. 25 RGPD): integrar desde la especificación funcional la minimización de datos, limitación de conservación, consentimiento granular y seudonimización por defecto.',
        ],
      },
    ],
    andalusiaSpecifics:
      'En los desarrollos bajo MADEJA (Junta de Andalucía), la especificación de requisitos combina los catálogos de requisitos del proceso ASI de Métrica v3 en las licitaciones públicas con historias de usuario y criterios de aceptación BDD durante la ejecución iterativa, siendo obligatorio incorporar requisitos no funcionales corporativos de accesibilidad (WCAG 2.1/2.2 AA), seguridad (ENS) e integración con servicios horizontales (@firma, Notific@).',
    examTrapsAndHighYield: [
      'TRAMPA FLECHAS UML CASOS DE USO: En `<<include>>` la flecha apunta Base ---> Incluido. En `<<extend>>` la flecha apunta Extensor ---> Base (al revés de lo que suele intuirse).',
      'INVEST: La "I" es Independent (no Incremental), la "N" Negotiable, la "V" Valuable, la "E" Estimable, la "S" Small (no Simple/Scalable) y la "T" Testable.',
      'IEEE 830 -> ISO/IEC/IEEE 29148: El clásico estándar IEEE 830-1998 fue sustituido y unificado por la norma ISO/IEC/IEEE 29148.',
      'RNF CUANTIFICABLES: Un RNF como "el sistema debe ser rápido" es inválido por no ser verificable; debe expresarse mediblemente ("tiempo de respuesta p95 < 500 ms con 1.000 usuarios concurrentes").',
      'MOSCOW: Must have (obligatorio), Should have (importante pero no vital), Could have (deseable), Won’t have (descartado en esta entrega).',
    ],
    flashcards: [
      {
        front: '¿En qué dirección apuntan las flechas de <<include>> y <<extend>> en un diagrama de casos de uso UML?',
        back: 'En <<include>>, la flecha discontinua apunta del caso base al caso incluido. En <<extend>>, apunta del caso extensor hacia el caso base.',
      },
      {
        front: '¿Qué significa el acrónimo INVEST para evaluar la calidad de una historia de usuario?',
        back: 'Independent, Negotiable, Valuable, Estimable, Small, Testable.',
      },
      {
        front: '¿Cuáles son las 3 Cs de una historia de usuario y las palabras clave principales de Gherkin (BDD)?',
        back: '3 Cs: Card, Conversation, Confirmation. Gherkin: Given (precondición), When (evento/acción), Then (resultado verificable).',
      },
      {
        front: '¿Qué tiempo máximo de indisponibilidad anual equivale a un SLA del 99,9 % frente al 99,99 %?',
        back: '99,9 % ("tres nueves") permite hasta 8,76 horas al año; 99,99 % ("cuatro nueves") permite unos 52,6 minutos al año.',
      },
    ],
    essayOutline: {
      introduction:
        'Destacar que la ingeniería de requisitos determina el éxito funcional y arquitectónico de un sistema, contrastando la especificación formal tradicional con la agilidad conversacional y los requisitos transversales de calidad.',
      epigraphs: [
        {
          epigraph: '1. Ingeniería de requisitos y estándar ISO/IEC/IEEE 29148',
          suggestedMinutes: 20,
          maxPoints: 7,
          mustInclude: [
            'Fases: elicitación (técnicas), análisis (MoSCoW), especificación (ERS), validación y trazabilidad',
            'Criterios de calidad de los requisitos (verificabilidad, no ambigüedad)',
          ],
        },
        {
          epigraph: '2. Casos de uso UML',
          suggestedMinutes: 20,
          maxPoints: 8,
          mustInclude: [
            'Actores primarios/secundarios, límite del sistema y plantilla tabular',
            'Semántica y dirección exacta de <<include>>, <<extend>> (puntos de extensión) y generalización',
          ],
        },
        {
          epigraph: '3. Historias de usuario, INVEST y BDD/Gherkin',
          suggestedMinutes: 20,
          maxPoints: 8,
          mustInclude: [
            'Formato Connextra y las 3 Cs (Card, Conversation, Confirmation)',
            'Acrónimo INVEST y especificación ejecutable BDD con Gherkin (Given-When-Then)',
          ],
        },
        {
          epigraph: '4. Requisitos no funcionales (RNF) y Privacy by Design',
          suggestedMinutes: 20,
          maxPoints: 7,
          mustInclude: [
            'Rendimiento (p95, throughput), escalabilidad, disponibilidad (nueves) y seguridad',
            'Privacy by Design (art. 25 RGPD) y accesibilidad como RNF obligatorios',
          ],
        },
      ],
      andalusiaHook:
        'Referenciar la convivencia en MADEJA (Junta de Andalucía) entre el catálogo de requisitos de ASI (Métrica v3) y las historias de usuario/criterios Gherkin, incluyendo RNF obligatorios de ENS y RD 1112/2018.',
      conclusion:
        'Resumir que combinar la trazabilidad formal de la ingeniería de requisitos con la validación temprana de BDD elimina la brecha entre negocio y desarrollo.',
      oralDeliveryTips: [
        'Recalca la dirección opuesta de las flechas en <<include>> vs <<extend>>: es una de las preguntas más frecuentes en test y exposición.',
        'Da un ejemplo breve en Gherkin (Given-When-Then) aplicado a un trámite electrónico para demostrar soltura práctica.',
      ],
    },
  },
  {
    id: 'E31',
    code: 31,
    part: 'especifico',
    block: 'B4 · Ingeniería del Software, Web, Calidad y DevOps',
    officialTitle:
      'Análisis del dominio: modelado del dominio (DDD), Modelo Entidad-Relación (E-R / EER) y Diagramas de Clases UML',
    examWeight: 'ALTA',
    estimatedStudyMinutes: 90,
    executiveSummary:
      'El modelado estático del dominio traduce la realidad del negocio en estructuras conceptuales y lógicas precisas. Este tema conecta tres pilares complementarios esenciales en la prueba práctica y el desarrollo A1: el Diseño Guiado por el Dominio (DDD de Eric Evans: lenguaje ubicuo, Bounded Contexts, entidades, value objects y agregados), el Modelo Entidad-Relación clásico y extendido (E-R de Chen / EER: cardinalidades, entidades débiles, generalización/especialización con restricciones de disjunción y completitud) y los Diagramas de Clases UML (visibilidad, asociación, diferenciación crítica entre agregación y composición, dependencia, herencia e interfaces).',
    normativeAndStandards: [
      'Domain-Driven Design (Eric Evans, 2003 — patrones estratégicos y tácticos)',
      'Modelo Entidad-Relación (Peter Chen, 1976) y Modelo EER (Entidad-Relación Extendido)',
      'OMG UML 2.5.1 (Diagramas de Clases)',
      'Métrica v3 — ASI 6 (Elaboración del Modelo de Datos) y ASI 7 (Elaboración del Modelo de Clases)',
    ],
    sections: [
      {
        title: '1. Modelado del dominio con Domain-Driven Design (DDD)',
        content:
          'DDD sitúa la complejidad esencial del negocio en el centro del software, dividiendo sistemas grandes en contextos autónomos con fronteras semánticas claras.',
        keyPoints: [
          'DDD Estratégico: Lenguaje Ubicuo (vocabulario compartido negocio-TI en código y docs), Bounded Context (límite explícito donde un término y modelo tienen significado único), Subdominios (Core, Supporting, Generic) y Context Map (patrones de relación: Partnership, Shared Kernel, Customer-Supplier, Conformist, Anticorruption Layer ACL, Open Host Service, Published Language).',
          'DDD Táctico: Entidad (identidad continua e inmutable a lo largo del tiempo aunque cambien sus atributos), Value Object (sin identidad propia, definido por sus valores e inmutable, ej. Dinero o NIF), Agregado (clúster de entidades/value objects tratados como unidad de consistencia transaccional y accedidos solo a través de su Aggregate Root; referencias entre agregados por ID), Servicios de Dominio, Repositorios y Eventos de Dominio.',
        ],
      },
      {
        title: '2. Modelo Entidad-Relación (E-R) y Entidad-Relación Extendido (EER)',
        content:
          'El modelo E-R representa la estructura conceptual de los datos de forma independiente del SGBD físico, siendo paso previo a la transformación al modelo relacional.',
        keyPoints: [
          'Elementos básicos: Entidad fuerte (existencia propia) vs Entidad débil (doble rectángulo, depende existencial e identificativamente de una entidad fuerte mediante relación identificadora), Atributos (clave primaria, simples/compuestos, monovaluados/multivaluados, almacenados/derivados), Relaciones (grado: unaria/reflexiva, binaria, ternaria).',
          'Cardinalidades y Participación: razón de cardinalidad máxima (1:1, 1:N, N:M) y restricción de participación mínima (total/obligatoria vs parcial/opcional).',
          'Extensiones EER (Generalización/Especialización): jerarquías supertipo-subtipo con dos restricciones ortogonales: (1) Disjunción vs Solapamiento (`d` disjunta: una instancia pertenece como máximo a un subtipo; `o` overlapping: puede pertenecer a varios), (2) Completitud Total vs Parcial (doble línea total: toda instancia del supertipo debe pertenecer al menos a un subtipo; línea simple parcial).',
        ],
      },
      {
        title: '3. Diagramas de Clases UML y relaciones estáticas',
        content:
          'El Diagrama de Clases UML modela la estructura orientada a objetos del sistema, definiendo atributos, operaciones, visibilidad (`+` público, `-` privado, `#` protegido, `~` paquete), multiplicidades y relaciones.',
        table: {
          headers: ['Relación UML', 'Notación gráfica', 'Semántica y ciclo de vida', 'Ejemplo típico'],
          rows: [
            ['Asociación', 'Línea continua (flecha abierta si navegable)', 'Vínculo estructural entre instancias independientes', 'Ciudadano --- Solicitud (1 a 0..*)'],
            ['Agregación ("tiene un" débil)', 'Línea con rombo HUECO en el todo', 'El todo agrupa partes que pueden existir independientemente y compartirse', 'Departamento ◇--- Empleado'],
            ['Composición ("parte de" fuerte)', 'Línea con rombo RELLENO en el todo', 'Propiedad exclusiva y dependencia de ciclo de vida: si muere el todo, mueren las partes', 'Expediente ◆--- DocumentoInterno'],
            ['Dependencia ("usa un")', 'Línea discontinua con flecha abierta', 'Relación débil y puntual (parámetro, variable local o llamada estática)', 'Controlador ---> ServicioDTO'],
            ['Generalización / Herencia', 'Línea continua con triángulo hueco al padre', 'Relación taxonómica "es un" (subclase hereda de superclase)', 'Funcionario △--- EmpleadoPublico'],
            ['Realización', 'Línea discontinua con triángulo hueco', 'Una clase implementa el contrato definido por una Interfaz', 'RepositorioJPA - -▷ IRepositorio'],
          ],
        },
      },
    ],
    andalusiaSpecifics:
      'En los proyectos corporativos de la Junta de Andalucía (MADEJA) y en la prueba práctica de la oposición, el análisis del dominio exige saber transformar un enunciado administrativo (ej. expediente, interesado, tasa, órgano gestor) en un modelo conceptual EER normalizado hasta 3FN/BCNF y en un diagrama de clases UML o diseño orientado a dominio DDD (muy empleado en los nuevos microservicios Spring Boot de la ADA usando Anticorruption Layers frente a sistemas legacy).',
    examTrapsAndHighYield: [
      'TRAMPA COMPOSICIÓN VS AGREGACIÓN: En UML, el rombo SIEMPRE va en el lado del "Todo" (contenedor). Rombo relleno = Composición (muerte en cascada, parte pertenece a un único todo); Rombo hueco = Agregación (vida independiente).',
      'DDD AGREGADOS: Un agregado es la frontera de consistencia transaccional. Regla de oro de Vaughn Vernon: un agregado solo referencia a otros agregados por su identificador (ID), nunca manteniendo referencias directas en memoria a entidades internas ajenas.',
      'DDD ENTIDAD vs VALUE OBJECT: Dos Entidades con iguales atributos pero distinto ID son distintas; dos Value Objects con los mismos valores son intercambiables e iguales (ej. dos billetes de 10 € frente a dos personas homónimas).',
      'EER DISJUNCIÓN Y COMPLETITUD: Son independientes. Existen 4 combinaciones válidas: (Total, Disjunta), (Total, Solapada), (Parcial, Disjunta), (Parcial, Solapada).',
      'TRANSFORMACIÓN N:M E-R A RELACIONAL: Toda relación N:M genera obligatoriamente una nueva tabla asociativa cuya clave primaria suele ser la concatenación de las claves foráneas de ambas entidades.',
    ],
    flashcards: [
      {
        front: '¿Qué diferencia a una Entidad de un Value Object y qué papel cumple el Aggregate Root en DDD?',
        back: 'La Entidad tiene identidad única continua y es mutable; el Value Object carece de identidad y es inmutable. El Aggregate Root es la única puerta de entrada externa al agregado y garantiza sus invariantes transaccionales.',
      },
      {
        front: '¿Qué es una Anticorruption Layer (ACL) en DDD estratégico?',
        back: 'Una capa traductora aislante entre nuestro Bounded Context y un sistema externo/legacy que impide que el modelo ajeno contamine el lenguaje ubicuo y modelo de dominio propio.',
      },
      {
        front: '¿Qué diferencia existe entre agregación y composición en UML y dónde se dibuja el rombo?',
        back: 'El rombo va siempre en el lado del Todo. Agregación (rombo hueco): las partes sobreviven al todo; Composición (rombo relleno): propiedad exclusiva, al destruir el todo se destruyen las partes.',
      },
      {
        front: '¿Qué cuatro combinaciones de restricciones existen en una jerarquía de generalización EER?',
        back: 'Total-Disjunta, Total-Solapada, Parcial-Disjunta y Parcial-Solapada.',
      },
    ],
    essayOutline: {
      introduction:
        'Explicar que el análisis del dominio constituye la representación rigurosa de conceptos, reglas e invariantes del negocio mediante tres enfoques complementarios: DDD, E-R/EER para datos y UML para objetos.',
      epigraphs: [
        {
          epigraph: '1. Diseño Guiado por el Dominio (DDD estratégico y táctico)',
          suggestedMinutes: 25,
          maxPoints: 9,
          mustInclude: [
            'Lenguaje ubicuo, Bounded Contexts y Context Map (ACL, Shared Kernel, OHS)',
            'Bloques tácticos: Entidad, Value Object, Agregado y Aggregate Root, Eventos de Dominio',
          ],
        },
        {
          epigraph: '2. Modelo Entidad-Relación (E-R) y Extendido (EER)',
          suggestedMinutes: 25,
          maxPoints: 9,
          mustInclude: [
            'Entidades fuertes y débiles, atributos y grados de relación',
            'Cardinalidades (1:1, 1:N, N:M) y participación total/parcial',
            'Generalización EER: restricciones de disjunción/solapamiento y completitud total/parcial',
          ],
        },
        {
          epigraph: '3. Diagramas de Clases UML y relaciones estáticas',
          suggestedMinutes: 20,
          maxPoints: 8,
          mustInclude: [
            'Visibilidad (+, -, #, ~) y multiplicidades',
            'Diferencia precisa entre asociación, agregación, composición, dependencia, herencia y realización',
          ],
        },
        {
          epigraph: '4. Integración en el desarrollo (Métrica v3 ASI 6 / ASI 7 y ORM)',
          suggestedMinutes: 10,
          maxPoints: 4,
          mustInclude: [
            'Correspondencia entre modelo conceptual, lógico relacional y clases OOP',
            'Prevención del desajuste de impedancia objeto-relacional',
          ],
        },
      ],
      andalusiaHook:
        'Ejemplificar con la modelización de un procedimiento administrativo de la Junta de Andalucía (Expediente como Aggregate Root / composición de Documentos) y la aplicación de DDD con ACL al integrar servicios corporativos legacy.',
      conclusion:
        'Recalcar que un modelo de dominio sólido reduce la complejidad accidental y sirve de contrato vivo entre arquitectos, analistas y desarrolladores.',
      oralDeliveryTips: [
        'Usa un ejemplo único transversal (p. ej. Expediente-Documento-Ciudadano) para ilustrar DDD, EER y UML.',
        'Recuerda especificar en el EER que las restricciones de disjunción y completitud son ortogonales.',
      ],
    },
  },
  {
    id: 'E32',
    code: 32,
    part: 'especifico',
    block: 'B4 · Ingeniería del Software, Web, Calidad y DevOps',
    officialTitle:
      'Análisis dinámico: diagramas dinámicos UML, Diagramas de Flujo de Datos (DFD en Métrica v3) y notación de procesos BPMN 2.0',
    examWeight: 'ALTA',
    estimatedStudyMinutes: 85,
    executiveSummary:
      'Frente a las vistas estáticas de datos y clases, el análisis dinámico describe cómo colaboran los objetos en el tiempo, cómo cambian de estado, cómo fluyen y se transforman los datos y cómo se orquestan los procesos de negocio. El tema exige dominar los cinco diagramas dinámicos de UML 2.5 (secuencia con fragmentos combinados, comunicación, máquina de estados, actividad y tiempos), los Diagramas de Flujo de Datos (DFD) de Métrica v3 con su descomposición por niveles y reglas de balanceo, y la especificación OMG BPMN 2.0 (pools, lanes, tareas, eventos de inicio/intermedios/fin y pasarelas XOR/AND/OR/basadas en eventos).',
    normativeAndStandards: [
      'OMG UML 2.5.1 (Diagramas de Interacción y Comportamiento)',
      'Métrica v3 — Técnica Diagrama de Flujo de Datos (DFD) y ASI 3 / ASI 4',
      'OMG BPMN 2.0.2 (Business Process Model and Notation) e ISO/IEC 19510',
    ],
    sections: [
      {
        title: '1. Diagramas dinámicos de UML 2.5',
        content:
          'UML agrupa los diagramas dinámicos en diagramas de comportamiento (actividad, máquina de estados, casos de uso) y diagramas de interacción (secuencia, comunicación, tiempos, vista general de interacción).',
        keyPoints: [
          'Diagrama de Secuencia: enfatiza el orden temporal de mensajes entre líneas de vida (lifelines). Distingue mensaje síncrono (punta rellena, bloquea emisor), asíncrono (punta abierta), retorno (flecha discontinua) y creación (`<<create>>`). Fragmentos combinados clave: `alt` (alternativa if/else), `opt` (opcional if), `loop` (bucle), `par` (ejecución paralela), `break` y `ref`.',
          'Diagrama de Comunicación (antes Colaboración): equivalente semántico al de secuencia pero enfatizando la topología estructural de enlaces entre objetos mediante numeración jerárquica de mensajes (1, 1.1, 1.2, 2).',
          'Diagrama de Máquina de Estados: modela el ciclo de vida de un objeto ante eventos. Elementos: pseudoestado inicial (círculo relleno), estados (acciones `entry/`, `do/`, `exit/`), transiciones (`evento [guarda] / acción`), estado compuesto (submáquinas/ortogonalidad) y estado final (diana).',
          'Diagrama de Actividad: modela flujos de trabajo y algoritmos con nodos de acción, decisiones/fusiones (rombos), bifurcación/unión paralela (`fork` / `join` mediante barras gruesas) y carriles de responsabilidad (`swimlanes`).',
          'Diagrama de Tiempos: muestra restricciones temporales exactas y cambios de estado a lo largo de una línea de tiempo continua.',
        ],
      },
      {
        title: '2. Diagramas de Flujo de Datos (DFD) en Métrica v3',
        content:
          'Técnica del análisis estructurado que representa el flujo y transformación de la información dentro del sistema mediante descomposición jerárquica descendente (top-down).',
        keyPoints: [
          '4 elementos básicos: Entidad Externa (origen/destino fuera del sistema), Proceso (transforma flujos de entrada en salidas), Almacén de Datos (reposo temporal o permanente de información) y Flujo de Datos (movimiento de paquetes de datos, nunca flujo de control).',
          'Niveles: Nivel 0 o Diagrama de Contexto (un único proceso que representa todo el sistema conectado a las entidades externas; nunca muestra almacenes internos), Nivel 1 (subsistemas principales), Nivel 2..n (procesos elementales o primitivas funcionales especificadas en miniespecificaciones).',
          'Reglas de integridad y balanceo: todo proceso debe tener al menos una entrada y una salida (evitar "agujeros negros" solo entrada o "milagros" solo salida); no puede haber flujos directos entre dos almacenes ni entre dos entidades externas ni de entidad externa directa a almacén sin pasar por un proceso; conservación de flujos (balanceo) entre padre e hijo.',
        ],
      },
      {
        title: '3. Modelado de procesos de negocio con BPMN 2.0',
        content:
          'BPMN 2.0 (ISO/IEC 19510) es el estándar internacional legible tanto por analistas de negocio como por motores de ejecución BPMS.',
        table: {
          headers: ['Categoría BPMN 2.0', 'Elementos principales', 'Comportamiento / Regla clave'],
          rows: [
            ['Carriles (Swimlanes)', 'Pool (participante/organización) y Lane (rol interno)', 'Los flujos de secuencia NO cruzan límites de Pool; entre Pools se usa flujo de mensaje (discontinuo)'],
            ['Eventos', 'Inicio (borde fino), Intermedio (borde doble), Fin (borde grueso)', 'Tipos: Ninguno, Mensaje, Temporizador, Error, Señal, Escalado, Compensación, Cancelación, Terminación'],
            ['Actividades', 'Tarea (humana, servicio, script, regla negocio) y Subproceso', 'Puede ser estándar, bucle, multi-instancia (paralela/secuencial) o ad-hoc'],
            ['Pasarela Exclusiva (XOR)', 'Rombo con X (o vacío)', 'Solo toma UN camino saliente según condición (flujo por defecto marcado con /)'],
            ['Pasarela Paralela (AND)', 'Rombo con +', 'Divergencia: activa TODOS los caminos; Convergencia: sincroniza esperando a TODOS los entrantes'],
            ['Pasarela Inclusiva (OR)', 'Rombo con O', 'Activa UNO o VARIOS caminos cuyas condiciones se cumplan; sincroniza solo los activos'],
            ['Basada en Eventos', 'Rombo con pentágono doble', 'La bifurcación la decide el primer evento externo que ocurra (ej. recibir respuesta vs timeout)'],
          ],
        },
      },
    ],
    andalusiaSpecifics:
      'En la Junta de Andalucía, BPMN 2.0 es la notación estándar para modelar los procedimientos administrativos tramitados en motores corporativos como Trewa, Wanda o plataformas BPM/BPMS integradas con el Servicio Corporativo RPA de la ADA. Los DFD siguen evaluándose con frecuencia en ejercicios teóricos de Métrica v3, mientras que los diagramas de secuencia y máquina de estados (p. ej. estados de un expediente administrativo) son recurrentes en supuestos prácticos.',
    examTrapsAndHighYield: [
      'TRAMPA DFD (MÉTRICA v3): Está PROHIBIDO conectar directamente Entidad Externa <-> Almacén, Almacén <-> Almacén o Entidad Externa <-> Entidad Externa; siempre debe mediar un Proceso.',
      'TRAMPA DFD NIVEL 0: En el Diagrama de Contexto (nivel 0) NO aparecen almacenes de datos internos, solo el proceso único del sistema, entidades externas y sus flujos.',
      'TRAMPA BPMN POOLS: Entre Lanes de un mismo Pool se usa flujo de secuencia (línea continua); entre distintos Pools está prohibido el flujo de secuencia y debe usarse flujo de mensaje (línea discontinua con círculo origen y punta hueca).',
      'PASARELA INCLUSIVA (OR) CONVERGENTE: A diferencia de AND (que espera a todas las ramas entrantes y puede producir deadlock si alguna no se activó), la pasarela OR convergente espera únicamente a las ramas que fueron activadas previamente.',
      'UML SECUENCIA SÍNCRONO VS ASÍNCRONO: Punta de flecha rellena = llamada síncrona (bloqueante); punta de flecha abierta = mensaje asíncrono.',
    ],
    flashcards: [
      {
        front: '¿Qué conexiones están prohibidas en un Diagrama de Flujo de Datos (DFD)?',
        back: 'Flujos directos entre Entidad Externa y Almacén, entre dos Almacenes, o entre dos Entidades Externas sin un Proceso intermedio.',
      },
      {
        front: '¿Qué diferencia a una pasarela BPMN XOR, AND, OR y Basada en Eventos?',
        back: 'XOR (X) elige exactamente 1 camino por condición; AND (+) bifurca/sincroniza todos los caminos en paralelo; OR (O) activa 1 o más caminos según condición; Basada en Eventos espera el primer evento externo que ocurra.',
      },
      {
        front: '¿Qué significa la restricción de flujo entre Pools frente a Lanes en BPMN 2.0?',
        back: 'Los flujos de secuencia continuos solo conectan elementos dentro de un mismo Pool (pudiendo cruzar Lanes); entre Pools distintos solo puede haber flujos de mensaje discontinuos.',
      },
      {
        front: '¿Qué operadores de fragmentos combinados se usan habitualmente en un Diagrama de Secuencia UML?',
        back: 'alt (alternativas excluyentes), opt (opcional), loop (iteración), par (paralelismo), break (interrupción) y ref (referencia a otra interacción).',
      },
    ],
    essayOutline: {
      introduction:
        'Explicar la complementariedad entre los modelos de vista dinámica orientados a objetos (UML), la vista funcional centrada en flujo de información (DFD) y la orquestación de procesos de negocio (BPMN 2.0).',
      epigraphs: [
        {
          epigraph: '1. Diagramas dinámicos en UML 2.5',
          suggestedMinutes: 25,
          maxPoints: 9,
          mustInclude: [
            'Secuencia (mensajes síncronos/asíncronos, fragmentos alt/opt/loop/par) y Comunicación',
            'Máquina de estados (entry/do/exit, guardas, acciones)',
            'Actividad (fork/join, swimlanes) y Tiempos',
          ],
        },
        {
          epigraph: '2. Diagramas de Flujo de Datos (DFD) en Métrica v3',
          suggestedMinutes: 20,
          maxPoints: 8,
          mustInclude: [
            'Componentes: proceso, flujo, almacén, entidad externa',
            'Descomposición (Nivel 0 contexto sin almacenes, Nivel 1..n)',
            'Reglas sintácticas, prohibiciones de conexión y balanceo entre niveles',
          ],
        },
        {
          epigraph: '3. Notación de procesos de negocio BPMN 2.0',
          suggestedMinutes: 25,
          maxPoints: 9,
          mustInclude: [
            'Pools vs Lanes y flujo de secuencia vs flujo de mensaje',
            'Eventos (inicio, intermedio, fin) y tipos principales (mensaje, timer, error)',
            'Pasarelas XOR, AND, OR y basada en eventos',
          ],
        },
        {
          epigraph: '4. Criterios de aplicación en proyectos TIC públicos',
          suggestedMinutes: 10,
          maxPoints: 4,
          mustInclude: [
            'Cuándo elegir BPMN (procesos administrativos) vs Secuencia/Estados (lógica técnica)',
          ],
        },
      ],
      andalusiaHook:
        'Destacar el uso de BPMN 2.0 en la tramitación electrónica de procedimientos administrativos de la Junta de Andalucía (Trewa/Wanda/BPMS) y los diagramas de estados de expedientes en MADEJA.',
      conclusion:
        'Subrayar cómo la claridad semántica de BPMN y UML reduce errores de interpretación entre gestores públicos y equipos de desarrollo.',
      oralDeliveryTips: [
        'Distingue con precisión gráfica flechas síncronas/asíncronas en UML y secuencia/mensaje en BPMN.',
        'Recuerda las reglas de prohibición en DFD: siempre es pregunta clásica.',
      ],
    },
  },
  {
    id: 'E33',
    code: 33,
    part: 'especifico',
    block: 'B4 · Ingeniería del Software, Web, Calidad y DevOps',
    officialTitle:
      'Diseño arquitectónico: diagramas de despliegue y componentes UML, cohesión y acoplamiento, SOLID, estilos arquitectónicos, patrones GoF y cloud',
    examWeight: 'MUY ALTA',
    estimatedStudyMinutes: 115,
    executiveSummary:
      'Tema fundamental tanto para el desarrollo oral como para los supuestos prácticos de diseño. Comprende las vistas arquitectónicas físicas y lógicas en UML (componentes y despliegue), los criterios clásicos de calidad modular (alta cohesión y bajo acoplamiento), los cinco principios SOLID y principios GRASP, la evolución de los estilos arquitectónicos (capas, MVC/MVVM, Clean Architecture, Hexagonal/Puertos y Adaptadores, Event-Driven y Microservicios), los 23 patrones de diseño del Gang of Four (creacionales, estructurales y de comportamiento) y los patrones distribuidos imprescindibles en cloud y microservicios (Circuit Breaker, Saga, CQRS, Outbox, API Gateway).',
    normativeAndStandards: [
      'OMG UML 2.5.1 (Diagramas de Componentes y Diagramas de Despliegue)',
      'Principios SOLID (Robert C. Martin) y patrones GRASP (Craig Larman)',
      'Patrones de Diseño GoF (Gamma, Helm, Johnson, Vlissides — 23 patrones)',
      'Patrones de Microservicios y Cloud Native (Chris Richardson / Martin Fowler)',
      'ISO/IEC/IEEE 42010 (Descripción de arquitecturas de sistemas y software)',
    ],
    sections: [
      {
        title: '1. Diagramas de arquitectura UML, cohesión, acoplamiento y principios SOLID',
        content:
          'El diseño arquitectónico busca descomponer el sistema en módulos mantenibles, intercambiables y desplegables de forma segura.',
        keyPoints: [
          'UML Componentes y Despliegue: el Diagrama de Componentes muestra piezas modulares reemplazables conectadas mediante interfaces provistas ("piruleta") y requeridas ("enchufe"); el Diagrama de Despliegue muestra nodos físicos/virtuales (dispositivos o entornos de ejecución), artefactos desplegados en ellos y rutas de comunicación.',
          'Cohesión (maximizar) y Acoplamiento (minimizar): escala de cohesión de mejor a peor: Funcional > Secuencial > Comunicacional > Procedimental > Temporal > Lógica > Coincidental. Escala de acoplamiento de mejor a peor: De Datos < De Estampado < De Control < Externo < Común < De Contenido.',
          'Principios SOLID: (S) Single Responsibility Principle (una sola razón para cambiar), (O) Open/Closed (abierto a extensión, cerrado a modificación), (L) Liskov Substitution (subtipos sustituibles sin romper invariantes), (I) Interface Segregation (interfaces específicas pequeñas mejor que una general monolítica), (D) Dependency Inversion (módulos de alto nivel no dependen de bajo nivel, ambos dependen de abstracciones).',
        ],
      },
      {
        title: '2. Estilos arquitectónicos: Capas, Hexagonal, Clean Architecture y Event-Driven',
        content:
          'La elección del estilo arquitectónico determina cómo se aíslan las reglas de negocio frente a cambios tecnológicos de bases de datos, frameworks o interfaces.',
        keyPoints: [
          'Arquitectura en Capas (n-tier) y MVC/MVVM: separación clásica Presentación - Negocio/Servicio - Persistencia; en capas estrictas cada capa solo invoca a la inmediatamente inferior, con riesgo de acoplar el negocio al modelo de BD.',
          'Arquitectura Hexagonal (Puertos y Adaptadores, Alistair Cockburn) y Clean Architecture (Robert C. Martin): invierten las dependencias mediante DIP (SOLID) situando el Dominio en el centro sin dependencias de frameworks ni BD. El dominio define Puertos (interfaces) implementados externamente por Adaptadores primarios/driving (REST controller, CLI) y secundarios/driven (JPA repository, cliente Kafka).',
          'Event-Driven Architecture (EDA) y Microservicios: servicios autónomos con base de datos propia ("database per service") que colaboran síncronamente (REST/gRPC) o asíncronamente mediante eventos de dominio en un bróker (Kafka, RabbitMQ), logrando desacoplamiento temporal y escalado independiente a costa de consistencia eventual.',
        ],
      },
      {
        title: '3. Patrones de diseño GoF (23 patrones)',
        content:
          'Soluciones reutilizables a problemas recurrentes en el diseño orientado a objetos a nivel de clases y objetos.',
        table: {
          headers: ['Categoría GoF', 'Patrones incluidos (total 23)', 'Esencia / Diferencias clave más preguntadas'],
          rows: [
            ['Creacionales (5)', 'Singleton, Factory Method, Abstract Factory, Builder, Prototype', 'Factory Method delega creación de un producto a subclases; Abstract Factory crea familias de productos relacionados; Builder construye objetos complejos paso a paso'],
            ['Estructurales (7)', 'Adapter, Bridge, Composite, Decorator, Facade, Flyweight, Proxy', 'Adapter hace compatibles interfaces incompatibles; Decorator añade responsabilidades dinámicamente sin herencia; Proxy controla acceso; Facade simplifica subsistema'],
            ['Comportamiento (11)', 'Chain of Responsibility, Command, Interpreter, Iterator, Mediator, Memento, Observer, State, Strategy, Template Method, Visitor', 'Strategy encapsula algoritmos intercambiables; State cambia comportamiento según estado interno; Observer notifica 1-N; Template Method define esqueleto en superclase'],
          ],
        },
      },
      {
        title: '4. Patrones Cloud y Microservicios',
        content:
          'Los sistemas distribuidos introducen fallos parciales de red y ausencia de transacciones ACID globales (2PC no escala), exigiendo patrones específicos de resiliencia y consistencia.',
        keyPoints: [
          'Circuit Breaker: máquina de estados (Closed -> Open -> Half-Open) que corta peticiones a un servicio degradado evitando fallos en cascada y permitiendo su recuperación.',
          'Saga (Coreografía vs Orquestación): secuencia de transacciones locales por microservicio; si una falla, ejecuta transacciones compensatorias inversas para deshacer pasos previos sin bloqueos distribuidos 2PC.',
          'CQRS (Command Query Responsibility Segregation): separa el modelo de escritura/comandos del modelo optimizado de lectura/consultas; suele combinarse con Event Sourcing (persistir secuencia inmutable de eventos en vez del estado actual).',
          'Transactional Outbox: resuelve el problema de escritura dual (guardar en BD y publicar evento en Kafka atómicamente) guardando el evento en una tabla Outbox en la misma transacción ACID y publicándolo asíncronamente (polling o Debezium CDC).',
          'API Gateway y BFF (Backend for Frontend): punto único de entrada que gestiona enrutamiento, autenticación/OIDC, rate limiting, SSL offloading y agregación.',
        ],
      },
    ],
    andalusiaSpecifics:
      'El marco de arquitectura de MADEJA en la Junta de Andalucía ha evolucionado desde aplicaciones monolíticas en capas JEE (Struts/JSF/Spring MVC) hacia microservicios Spring Boot y Angular siguiendo principios de Arquitectura Hexagonal/Clean Architecture, apoyados en API Gateways corporativos, colas de mensajería y patrones de resiliencia como Circuit Breaker (Resilience4j) para garantizar el aislamiento frente a caídas de sistemas externos.',
    examTrapsAndHighYield: [
      'TRAMPA COHESIÓN/ACOPLAMIENTO: El objetivo es ALTA cohesión (mejor: Funcional) y BAJO acoplamiento (mejor: de Datos). Nunca confundir: Cohesión Coincidental es la PEOR y Acoplamiento de Contenido es el PEOR.',
      'TRAMPA GOF PROXY vs DECORATOR vs ADAPTER: Tienen estructuras UML muy parecidas, pero distinto propósito: Adapter CAMBIA la interfaz; Decorator MANTIENE la interfaz y AÑADE funcionalidad; Proxy MANTIENE la interfaz y CONTROLA el acceso (lazy loading, seguridad, remoto).',
      'BRIDGE vs STRATEGY: Ambos separan abstracción/contexto de implementación; Bridge es ESTRUCTURAL (separa jerarquía de abstracción de su implementación para que varíen independientemente); Strategy es de COMPORTAMIENTO (intercambia algoritmos en tiempo de ejecución).',
      'SAGA vs 2PC: Saga NO ofrece aislamiento (A-C-I-D sin la "I" de Isolation), por lo que requiere contramedidas semánticas o idempotencia; evita el bloqueo de Two-Phase Commit (2PC).',
      'TRANSACTIONAL OUTBOX: Imprescindible cuando te pregunten cómo garantizar consistencia entre actualizar una tabla PostgreSQL y emitir un evento a Apache Kafka sin usar transacciones distribuidas XA.',
    ],
    flashcards: [
      {
        front: '¿Qué significan las 5 letras de SOLID?',
        back: 'S: Single Responsibility; O: Open/Closed; L: Liskov Substitution; I: Interface Segregation; D: Dependency Inversion.',
      },
      {
        front: '¿Qué diferencia existe entre los patrones GoF Adapter, Decorator y Proxy?',
        back: 'Adapter convierte una interfaz en otra incompatible; Decorator envuelve un objeto para añadirle comportamiento manteniendo su interfaz; Proxy actúa como sustituto para controlar el acceso al objeto real.',
      },
      {
        front: '¿Cuáles son los 3 estados de un patrón Circuit Breaker?',
        back: 'Closed (funcionamiento normal), Open (corta llamadas devolviendo fallback/error inmediato tras superar umbral de fallos) y Half-Open (deja pasar peticiones de prueba para verificar si el destino se ha recuperado).',
      },
      {
        front: '¿Qué problema resuelve el patrón Transactional Outbox en microservicios?',
        back: 'Garantiza la atomicidad entre actualizar la base de datos local y publicar un evento en un bróker de mensajería sin recurrir a transacciones distribuidas 2PC.',
      },
      {
        front: '¿Qué representa la Arquitectura Hexagonal (Puertos y Adaptadores)?',
        back: 'Aísla la lógica de dominio en el centro definiendo interfaces (puertos) independientes de la tecnología; la infraestructura externa (API REST, BD, mensajería) se conecta mediante adaptadores que implementan o invocan dichos puertos.',
      },
    ],
    essayOutline: {
      introduction:
        'Presentar el diseño arquitectónico como el conjunto de decisiones estructurales de alto impacto que determinan la mantenibilidad, escalabilidad y resiliencia de un sistema de información.',
      epigraphs: [
        {
          epigraph: '1. Vistas UML, cohesión, acoplamiento y principios SOLID',
          suggestedMinutes: 20,
          maxPoints: 7,
          mustInclude: [
            'Diagramas UML de Componentes (interfaces provistas/requeridas) y Despliegue (nodos/artefactos)',
            'Niveles de cohesión (Funcional mejor -> Coincidental peor) y acoplamiento (Datos mejor -> Contenido peor)',
            'Los 5 principios SOLID con ejemplo breve',
          ],
        },
        {
          epigraph: '2. Estilos arquitectónicos: Capas, Hexagonal/Clean y Event-Driven',
          suggestedMinutes: 20,
          maxPoints: 8,
          mustInclude: [
            'Capas y MVC/MVVM frente a Arquitectura Hexagonal y Clean Architecture (DIP)',
            'Event-Driven Architecture y Microservicios (database per service)',
          ],
        },
        {
          epigraph: '3. Patrones de diseño GoF (creacionales, estructurales y comportamiento)',
          suggestedMinutes: 20,
          maxPoints: 8,
          mustInclude: [
            'Clasificación y listado de los 23 patrones en las 3 familias',
            'Distinción precisa de los más relevantes (Factory/Abstract Factory/Builder; Adapter/Decorator/Proxy/Facade; Strategy/State/Observer/Command)',
          ],
        },
        {
          epigraph: '4. Patrones de resiliencia y consistencia en Cloud/Microservicios',
          suggestedMinutes: 20,
          maxPoints: 7,
          mustInclude: [
            'API Gateway/BFF y Circuit Breaker (Closed/Open/Half-Open)',
            'Consistencia eventual: Saga (orquestada/coreografiada), CQRS, Event Sourcing y Transactional Outbox',
          ],
        },
      ],
      andalusiaHook:
        'Contextualizar con la evolución de MADEJA en la Junta de Andalucía hacia microservicios Spring Boot con Arquitectura Hexagonal, API Gateway corporativo y patrones de tolerancia a fallos al integrar sistemas transversales.',
      conclusion:
        'Recalcar que una buena arquitectura no adopta microservicios por moda, sino que aplica el nivel justo de modularidad y desacoplamiento (monolito modular o microservicios) acorde a la organización y criticidad.',
      oralDeliveryTips: [
        'Al hablar de GoF, nombra los 3 grupos con sus conteos (5 + 7 + 11 = 23) antes de explicar ejemplos clave.',
        'En Hexagonal, recalca que el flujo de dependencias apunta SIEMPRE hacia el dominio (Inversión de Dependencias).',
      ],
    },
  },
  {
    id: 'E34',
    code: 34,
    part: 'especifico',
    block: 'B4 · Ingeniería del Software, Web, Calidad y DevOps',
    officialTitle:
      'Arquitectura y tecnologías para el desarrollo web: front-end, back-end, APIs (REST, GraphQL, gRPC, WebSockets), acceso a datos e interconexión',
    examWeight: 'ALTA',
    estimatedStudyMinutes: 90,
    executiveSummary:
      'El desarrollo web moderno se articula mediante arquitecturas desacopladas donde clientes ricos en navegador o dispositivos móviles consumen APIs y flujos en tiempo real servidos por backends escalables. El tema exige dominar el stack Front-end (HTML5 semántico, CSS3 Grid/Flexbox, JS/TypeScript, frameworks React/Angular/Vue, estrategias CSR/SSR/SSG y Progressive Web Apps), el Back-end y diseño de contratos de APIs (REST según el modelo de madurez de Richardson, OpenAPI 3.1, GraphQL, gRPC con Protobuf sobre HTTP/2 y WebSockets/SSE), las capas de acceso a datos (JDBC, pools de conexiones, ORM JPA/Hibernate y sus trampas de rendimiento como N+1) y los mecanismos de interconexión asíncrona.',
    normativeAndStandards: [
      'W3C HTML5, CSS3, ECMAScript (ES6+), Web Components y Service Workers (PWA)',
      'RFC 9110 / 9113 (HTTP semántica y HTTP/2) y RFC 9114 (HTTP/3 QUIC)',
      'OpenAPI Specification 3.1 (OAS) y JSON Schema',
      'Especificación GraphQL, gRPC / Protocol Buffers y RFC 6455 (WebSockets)',
      'Jakarta Persistence (JPA 3.1) / JDBC',
    ],
    sections: [
      {
        title: '1. Desarrollo Front-end: estándares web, frameworks y PWA',
        content:
          'El front-end ha evolucionado de páginas HTML renderizadas íntegramente en servidor hacia aplicaciones interactivas tipadas con TypeScript y estrategias híbridas de renderizado.',
        keyPoints: [
          'Base estándar: HTML5 (etiquetas semánticas `<main>`, `<nav>`, `<article>`, almacenamiento Web Storage/IndexedDB), CSS3 (Flexbox unidimensional, CSS Grid bidimensional, Custom Properties), JavaScript ES6+ (asincronía Promises/async-await, módulos ESM, Fetch API) y TypeScript (superset tipado estáticamente).',
          'Frameworks y librerías: React (librería basada en componentes y Virtual DOM declarativo; meta-framework Next.js), Angular (framework completo opinado de Google basado en TypeScript, RxJS, inyección de dependencias y Signals), Vue (progresivo, composición).',
          'Modelos de renderizado: CSR (Client-Side Rendering, SPA pura, peor SEO/FCP inicial), SSR (Server-Side Rendering con hidratación, mejor SEO y TTFB/FCP) y SSG (Static Site Generation).',
          'PWA (Progressive Web Apps): Web App Manifest (instalabilidad) + Service Workers (proxy programable en hilo separado que habilita caché offline y notificaciones push bajo HTTPS obligatorio).',
        ],
      },
      {
        title: '2. Back-end y diseño de APIs: REST, GraphQL, gRPC y tiempo real',
        content:
          'La elección del estilo de API responde al tipo de consumidor (navegador externo vs comunicación interna de alta frecuencia entre microservicios) y a los requisitos de latencia.',
        table: {
          headers: ['Estilo API', 'Transporte / Formato', 'Modelo de contrato', 'Fortaleza / Caso de uso ideal'],
          rows: [
            ['REST (OpenAPI)', 'HTTP/1.1-2-3 / JSON (stateless)', 'OpenAPI 3.x (YAML/JSON) + verbos HTTP y códigos estado', 'APIs públicas y corporativas; cacheabilidad HTTP nativa, estándar universal'],
            ['GraphQL', 'HTTP POST / JSON', 'Schema SDL tipado (Queries, Mutations, Subscriptions)', 'Clientes móviles/SPA heterogéneos: evita over-fetching y under-fetching en 1 petición'],
            ['gRPC', 'HTTP/2 / Protocol Buffers (binario)', 'Archivos .proto (tipado estricto, streaming bidireccional)', 'Comunicación interna entre microservicios: latencia mínima, multiplexación'],
            ['WebSockets / SSE', 'TCP (WS) o HTTP (SSE)', 'Bidireccional full-duplex (WS) vs unidireccional server->client (SSE)', 'Chats, paneles en vivo, progreso de tareas, streaming de tokens LLM (SSE)'],
          ],
        },
        keyPoints: [
          'Modelo de Madurez de Richardson (REST): Nivel 0 (POX/RPC único endpoint POST), Nivel 1 (Recursos diferenciados por URI), Nivel 2 (Verbos HTTP semánticos GET/POST/PUT/PATCH/DELETE + códigos 2xx/4xx/5xx), Nivel 3 (HATEOAS — hipermedios que guían transiciones de estado).',
          'Idempotencia HTTP: GET, HEAD, PUT y DELETE son idempotentes (repetir N veces produce el mismo estado); POST NO es idempotente; PATCH no es necesariamente idempotente.',
        ],
      },
      {
        title: '3. Acceso a datos (JDBC, ORM/JPA, pooling) e interconexión de sistemas',
        content:
          'La capa de persistencia suele ser el principal cuello de botella de las aplicaciones empresariales si no se gestionan adecuadamente las conexiones y las consultas.',
        keyPoints: [
          'JDBC y Connection Pooling: abrir conexiones TCP/TLS a la BD por petición es costoso; se emplean pools precalentados (HikariCP, Agroal) con tamaño acotado.',
          'ORM (JPA / Hibernate): mapea entidades OOP a tablas relacionales. Riesgos críticos: problema de consultas N+1 (solucionado con `JOIN FETCH`, `@EntityGraph` o proyección DTO), carga Lazy fuera de transacción (`LazyInitializationException`), abuso de caché L1/L2 sin control de concurrencia.',
          'Interconexión síncrona vs asíncrona: frente a llamadas REST acopladas temporalmente (riesgo de cascada), los brókers de mensajería (RabbitMQ/AMQP para colas de trabajo y enrutamiento complejo; Apache Kafka como log distribuido de eventos particionado de altísimo rendimiento) desacoplan productores y consumidores y absorben picos de carga.',
        ],
      },
    ],
    andalusiaSpecifics:
      'El estándar corporativo MADEJA de la Junta de Andalucía define Angular (TypeScript) para el desarrollo de interfaces web modernas de usuario y Spring Boot (Java) con JPA/Hibernate y especificación OpenAPI para el back-end y APIs RESTful, promoviendo la interconexión a través del Bus de Servicios Corporativos / API Gateway de la ADA y sistemas de mensajería corporativa para procesos desacoplados.',
    examTrapsAndHighYield: [
      'TRAMPA IDEMPOTENCIA HTTP: PUT es idempotente (reemplaza recurso completo); POST NO es idempotente (crea un recurso nuevo en cada llamada); GET, HEAD, OPTIONS, PUT y DELETE son idempotentes. OJO: "Seguro" (Safe: no modifica estado, como GET/HEAD) != "Idempotente" (PUT/DELETE modifican estado pero repetirlo deja el mismo resultado).',
      'GRAPHQL CÓDIGOS HTTP: A diferencia de REST (que usa 404, 400, 401), GraphQL suele responder siempre `200 OK` devolviendo un objeto JSON con claves `data` y/o `errors`. Además pierde la caché HTTP estándar basada en URL.',
      'PROBLEMA N+1 EN ORM: Cargar una lista de 100 expedientes (1 consulta) y acceder en un bucle a su colección lazy de documentos (100 consultas adicionales). Se resuelve con `JOIN FETCH` o `@EntityGraph`.',
      'WEBSOCKETS vs SSE (Server-Sent Events): WebSockets es bidireccional (full-duplex) sobre TCP tras handshake Upgrade; SSE funciona sobre HTTP estándar y es solo unidireccional del servidor al cliente (con reconexión automática nativa).',
      'HATEOAS (Nivel 3 Richardson): Es el nivel máximo de REST donde la respuesta incluye enlaces (`links`) de acciones válidas siguientes según el estado del recurso.',
    ],
    flashcards: [
      {
        front: '¿Cuáles son los 4 niveles del Modelo de Madurez de Richardson para APIs REST?',
        back: 'Nivel 0: Pantano POX (un URI, un verbo POST); Nivel 1: Recursos (múltiples URIs); Nivel 2: Verbos HTTP y códigos de estado; Nivel 3: HATEOAS (controles hipermedia).',
      },
      {
        front: '¿Qué verbos HTTP son seguros y cuáles son idempotentes?',
        back: 'Seguros e idempotentes: GET, HEAD, OPTIONS. No seguros pero idempotentes: PUT, DELETE. Ni seguro ni idempotente: POST (y PATCH en general).',
      },
      {
        front: '¿Qué es el problema N+1 en JPA/Hibernate y cómo se corrige?',
        back: 'Ejecutar 1 consulta para obtener N entidades padre y N consultas extra al iterar sobre una relación Lazy. Se corrige con JOIN FETCH, @EntityGraph, batch fetching o proyecciones DTO.',
      },
      {
        front: '¿Cuándo elegir gRPC frente a REST o GraphQL?',
        back: 'gRPC es óptimo para comunicación interna de baja latencia entre microservicios gracias a HTTP/2 y serialización binaria Protobuf; REST es ideal para APIs públicas/cacheables y GraphQL cuando clientes diversos necesitan consultar grafos variables en una sola llamada.',
      },
    ],
    essayOutline: {
      introduction:
        'Contextualizar la arquitectura web contemporánea como un ecosistema desacoplado de interfaces ricas, contratos API estandarizados y capas de persistencia/mensajería optimizadas.',
      epigraphs: [
        {
          epigraph: '1. Front-end moderno (HTML5, CSS3, TypeScript, frameworks y PWA)',
          suggestedMinutes: 20,
          maxPoints: 7,
          mustInclude: [
            'HTML5 semántico, CSS3 Grid/Flexbox, JS/TypeScript',
            'React, Angular, Vue y estrategias CSR vs SSR vs SSG',
            'PWA: Web App Manifest y Service Workers',
          ],
        },
        {
          epigraph: '2. Back-end y diseño de APIs (REST, GraphQL, gRPC, WebSockets/SSE)',
          suggestedMinutes: 25,
          maxPoints: 9,
          mustInclude: [
            'REST: Modelo de Richardson (0-3), idempotencia y OpenAPI 3.x',
            'GraphQL (over/under-fetching) y gRPC (HTTP/2 + Protobuf)',
            'Comunicación en tiempo real: WebSockets vs Server-Sent Events (SSE)',
          ],
        },
        {
          epigraph: '3. Acceso a datos y rendimiento (JDBC, pools, ORM/JPA)',
          suggestedMinutes: 20,
          maxPoints: 8,
          mustInclude: [
            'JDBC y pools de conexiones (HikariCP)',
            'ORM (JPA/Hibernate): Fetch Lazy/Eager, problema N+1 y caché',
          ],
        },
        {
          epigraph: '4. Interconexión asíncrona de sistemas',
          suggestedMinutes: 15,
          maxPoints: 6,
          mustInclude: [
            'Mensajería AMQP (RabbitMQ) vs streaming de eventos (Apache Kafka)',
            'Beneficios frente al acoplamiento síncrono',
          ],
        },
      ],
      andalusiaHook:
        'Señalar la estandarización en MADEJA de Angular + Spring Boot/JPA + OpenAPI y la publicación de APIs a través del API Gateway corporativo de la Junta de Andalucía.',
      conclusion:
        'Subrayar que la elección tecnológica web debe guiarse por el contrato, la accesibilidad, el rendimiento en acceso a datos y la observabilidad extremo a extremo.',
      oralDeliveryTips: [
        'Al hablar de REST, cita siempre los 4 niveles de Richardson y la distinción entre método seguro e idempotente.',
        'Menciona el problema N+1 en JPA: demuestra experiencia real en desarrollo y ajuste de rendimiento.',
      ],
    },
  },
  {
    id: 'E35',
    code: 35,
    part: 'especifico',
    block: 'B4 · Ingeniería del Software, Web, Calidad y DevOps',
    officialTitle:
      'Accesibilidad y usabilidad: Directiva 2016/2102, RD 1112/2018, UNE-EN 301549, WCAG 2.1/2.2, diseño universal y heurísticas de Nielsen',
    examWeight: 'MUY ALTA',
    estimatedStudyMinutes: 95,
    executiveSummary:
      'La accesibilidad digital en el sector público no es una recomendación estética sino una obligación legal de estricto cumplimiento cuya responsabilidad recae directamente sobre las Unidades TIC. El opositor debe dominar el marco normativo europeo y español: Directiva (UE) 2016/2102, Directiva (UE) 2019/882 (European Accessibility Act, transpuesta por Ley 11/2023), Real Decreto 1112/2018 (declaración de accesibilidad, revisiones periódicas, URA, reclamaciones) y norma técnica UNE-EN 301549; las pautas WCAG 2.1 y 2.2 (sus 4 principios POUR, niveles A/AA/AAA y los 9 nuevos criterios de WCAG 2.2); el diseño universal y responsive (mobile-first); y las 10 heurísticas de usabilidad de Jakob Nielsen junto con técnicas de evaluación con usuarios.',
    normativeAndStandards: [
      'Directiva (UE) 2016/2102 sobre accesibilidad de sitios web y apps móviles de organismos del sector público',
      'Real Decreto 1112/2018, de 7 de septiembre, sobre accesibilidad de los sitios web y aplicaciones para dispositivos móviles del sector público',
      'Directiva (UE) 2019/882 (European Accessibility Act) y Ley 11/2023 de transposición en España',
      'Norma UNE-EN 301549 (Requisitos de accesibilidad para productos y servicios TIC)',
      'W3C WCAG 2.1 y WCAG 2.2 (Web Content Accessibility Guidelines) y WAI-ARIA 1.2',
      'Decreto 622/2019 de administración electrónica y simplificación de procedimientos en Andalucía (accesibilidad)',
    ],
    sections: [
      {
        title: '1. Marco jurídico: Directiva 2016/2102, RD 1112/2018, EAA y UNE-EN 301549',
        content:
          'El RD 1112/2018 transpone la Directiva 2016/2102 imponiendo a todas las Administraciones Públicas el cumplimiento de requisitos de accesibilidad basados en la norma armonizada UNE-EN 301549 (que incorpora WCAG nivel AA para web y extiende criterios a apps móviles, documentos ofimáticos y biometría/vídeo).',
        keyPoints: [
          'Obligaciones del RD 1112/2018: (1) Cumplir requisitos técnicos de accesibilidad (presunción de conformidad mediante UNE-EN 301549 / WCAG AA), (2) Publicar y actualizar anualmente una Declaración de Accesibilidad detallada y conforme al modelo UE, (3) Realizar revisiones de accesibilidad previas a la puesta en producción y revisiones periódicas (cada 3 años en el seguimiento / actualización anual de declaración), (4) Designar una Unidad Responsable de Accesibilidad (URA) en cada Ministerio/Comunidad Autónoma, (5) Habilitar mecanismo de comunicación/solicitud de información accesible (respuesta en 20 días hábiles) y procedimiento de reclamación.',
          'Carga desproporcionada (art. 7 RD 1112/2018): excepción motivada documentada en la Declaración tras evaluar tamaño, recursos y costes frente al beneficio estimado; nunca exime de ofrecer alternativas accesibles.',
          'European Accessibility Act (Dir. 2019/882 / Ley 11/2023): extiende requisitos obligatorios de accesibilidad al sector privado en productos y servicios clave (cajeros, terminales pago, e-commerce, banca, transporte, e-books, emergencias 112), aplicable desde el 28 de junio de 2025.',
        ],
      },
      {
        title: '2. Pautas WCAG 2.1 y novedades de WCAG 2.2',
        content:
          'Las Web Content Accessibility Guidelines (W3C) se organizan en 4 principios (POUR), 13 pautas y criterios de conformidad en niveles A (básico), AA (estándar legal exigido en la UE/AAPP) y AAA (máximo).',
        table: {
          headers: ['Principio WCAG (POUR)', 'Pautas clave y ejemplos de criterios', 'Novedades incorporadas en WCAG 2.2 (octubre 2023)'],
          rows: [
            ['1. Perceptible', 'Alternativas textuales (1.1), contenido multimedia/subtítulos (1.2), adaptable/semántica (1.3), contraste >= 4.5:1 texto normal / 3:1 grande (1.4)', 'Elimina criterio obsoleto 4.1.1 Parsing (de Robusto)'],
            ['2. Operable', 'Accesible por teclado sin trampas (2.1), tiempo suficiente (2.2), sin convulsiones (2.3), navegable/foco visible (2.4), modalidades de entrada (2.5)', '2.4.11 Focus Not Obscured (AA), 2.4.12 Enhanced (AAA), 2.4.13 Focus Appearance (AAA), 2.5.7 Dragging Movements (AA), 2.5.8 Target Size Minimum 24x24 CSS px (AA)'],
            ['3. Comprensible', 'Legible / atributo lang (3.1), predecible sin cambios inesperados (3.2), ayuda en errores y etiquetas (3.3)', '3.2.6 Consistent Help (A), 3.3.7 Redundant Entry (A), 3.3.8 Accessible Authentication Minimum (AA, sin CAPTCHA cognitivo salvo alternativa), 3.3.9 Enhanced (AAA)'],
            ['4. Robusto', 'Compatibilidad con lectores de pantalla / tecnologías asistivas mediante WAI-ARIA y roles/estados (4.1.2)', 'Mantiene 4.1.2 Nombre, Función, Valor y 4.1.3 Mensajes de estado (de 2.1)'],
          ],
        },
      },
      {
        title: '3. Diseño universal, diseño adaptativo y usabilidad (Nielsen)',
        content:
          'Mientras la accesibilidad garantiza que personas con diversidad funcional (visual, auditiva, motriz, cognitiva) puedan percibir y operar el sistema, la usabilidad mide la eficacia, eficiencia y satisfacción con la que cualquier usuario alcanza sus objetivos (ISO 9241-11).',
        keyPoints: [
          'Diseño Universal (7 principios de Ronald Mace): uso equitativo, flexibilidad de uso, uso simple e intuitivo, información perceptible, tolerancia al error, bajo esfuerzo físico y dimensiones apropiadas de aproximación/uso.',
          'Diseño Web Adaptativo (Responsive Web Design) y Mobile-First: rejillas fluidas, imágenes flexibles y CSS media queries (`@media`) diseñando primero para pantallas pequeñas y escalando progresivamente (progressive enhancement).',
          '10 Heurísticas de Usabilidad de Jakob Nielsen: (1) Visibilidad del estado del sistema, (2) Correspondencia entre sistema y mundo real, (3) Control y libertad del usuario (deshacer/salir), (4) Consistencia y estándares, (5) Prevención de errores, (6) Reconocer antes que recordar, (7) Flexibilidad y eficiencia de uso (atajos), (8) Diseño estético y minimalista, (9) Ayudar a reconocer, diagnosticar y recuperarse de errores, (10) Ayuda y documentación.',
          'Evaluación de usabilidad y accesibilidad: tests con usuarios reales (think-aloud, métricas de tasa de éxito/tiempo), cuestionario SUS (System Usability Scale), card sorting (arquitectura de información), evaluación automática (WAVE, axe-core, Lighthouse, Observatorio de Accesibilidad Web PAe) + revisión manual obligatoria.',
        ],
      },
    ],
    andalusiaSpecifics:
      'La Junta de Andalucía regula la accesibilidad en sus portales y sedes electrónicas a través del Decreto 622/2019 y las guías de estilo corporativas de MADEJA. La Agencia Digital de Andalucía (ADA) alberga la Unidad Responsable de Accesibilidad (URA) autonómica encargada de supervisar las declaraciones de accesibilidad, auditar la Sede Electrónica General y los portales del SAS/Educación, y atender las solicitudes de información accesible y reclamaciones ciudadanas dentro del plazo de 20 días hábiles.',
    examTrapsAndHighYield: [
      'TRAMPA NIVEL LEGAL RD 1112/2018: El nivel exigido legalmente a las Administraciones Públicas es WCAG nivel AA (no AAA, aunque se recomiende en lo posible), a través de la norma UNE-EN 301549.',
      'TRAMPA PLAZO RESPUESTA RD 1112/2018: Ante una solicitud de información accesible o queja, la Administración debe responder en el plazo de 20 DÍAS HÁBILES (art. 10.2 RD 1112/2018).',
      'CONTRASTE WCAG AA vs AAA: Texto normal AA >= 4,5:1 (texto grande >= 3:1); Texto normal AAA >= 7:1 (texto grande >= 4,5:1). Componentes de interfaz gráfica/foco >= 3:1.',
      'NOVEDADES WCAG 2.2: Se añaden 9 criterios y se ELIMINA el criterio 4.1.1 (Parsing) que existía en WCAG 2.0/2.1. Destacan en nivel AA: Target Size Minimum (24×24 px), Focus Not Obscured, Dragging Movements y Accessible Authentication (no obligar a recordar contraseñas/puzzles cognitivos sin alternativa como copiar-pegar o gestor de contraseñas/passkeys).',
      'HERRAMIENTAS AUTOMÁTICAS: Ninguna herramienta automática (Lighthouse, axe, WAVE) detecta el 100 % de barreras (aprox. 30-40 %); la validación conforme al RD 1112/2018 exige revisión manual experta y con lectores de pantalla.',
    ],
    flashcards: [
      {
        front: '¿Cuáles son los 4 principios de WCAG (POUR) y qué nivel exige el RD 1112/2018?',
        back: 'Perceptible, Operable, Comprensible y Robusto (POUR). El RD 1112/2018 exige el cumplimiento del nivel AA (referenciado mediante UNE-EN 301549).',
      },
      {
        front: '¿Qué nuevos criterios de nivel A o AA introduce WCAG 2.2 y qué criterio anterior elimina?',
        back: 'Elimina el 4.1.1 Parsing. En A/AA introduce: 2.4.11 Focus Not Obscured (AA), 2.5.7 Dragging Movements (AA), 2.5.8 Target Size Minimum 24x24px (AA), 3.2.6 Consistent Help (A), 3.3.7 Redundant Entry (A) y 3.3.8 Accessible Authentication (AA).',
      },
      {
        front: '¿Qué plazo tiene la Administración para responder a una solicitud de información accesible o queja según el RD 1112/2018?',
        back: '20 días hábiles desde la recepción de la solicitud o queja.',
      },
      {
        front: '¿Qué ratios de contraste exige WCAG AA y AAA para texto normal y texto grande?',
        back: 'Nivel AA: 4,5:1 texto normal y 3:1 texto grande. Nivel AAA: 7:1 texto normal y 4,5:1 texto grande.',
      },
    ],
    essayOutline: {
      introduction:
        'Presentar la accesibilidad como un derecho ciudadano y requisito legal imperativo para la igualdad de acceso a los servicios públicos digitales, complementado por la usabilidad como garantía de eficiencia y satisfacción.',
      epigraphs: [
        {
          epigraph: '1. Marco normativo: Directiva 2016/2102, EAA, RD 1112/2018 y UNE-EN 301549',
          suggestedMinutes: 25,
          maxPoints: 9,
          mustInclude: [
            'RD 1112/2018: ámbito, presunción UNE-EN 301549, Declaración de Accesibilidad anual, URA',
            'Carga desproporcionada (art. 7) y procedimiento de comunicación/reclamación (20 días hábiles)',
            'European Accessibility Act (Dir. 2019/882 / Ley 11/2023)',
          ],
        },
        {
          epigraph: '2. Pautas WCAG 2.1 y 2.2: principios, niveles y novedades',
          suggestedMinutes: 25,
          maxPoints: 9,
          mustInclude: [
            '4 principios POUR, 13 pautas y niveles A / AA / AAA (ratios contraste 4,5:1 y 3:1)',
            'WAI-ARIA y lectores de pantalla',
            'Novedades WCAG 2.2 (eliminación 4.1.1 y nuevos criterios A/AA como Target Size 24x24, Focus Not Obscured, Accessible Authentication)',
          ],
        },
        {
          epigraph: '3. Diseño universal y diseño web adaptativo (Responsive)',
          suggestedMinutes: 15,
          maxPoints: 6,
          mustInclude: [
            '7 principios del Diseño Universal',
            'Responsive Web Design, mobile-first, media queries y progressive enhancement',
          ],
        },
        {
          epigraph: '4. Usabilidad: 10 heurísticas de Nielsen y métodos de evaluación',
          suggestedMinutes: 15,
          maxPoints: 6,
          mustInclude: [
            'Definición ISO 9241-11 (eficacia, eficiencia, satisfacción)',
            'Las 10 heurísticas de Jakob Nielsen y tests de usabilidad (SUS, card sorting, revisión manual+automática)',
          ],
        },
      ],
      andalusiaHook:
        'Citar el Decreto 622/2019, las pautas de accesibilidad en MADEJA y el papel de la URA en la Agencia Digital de Andalucía (ADA) para la Sede Electrónica y portales corporativos.',
      conclusion:
        'Enfatizar que diseñar accesible y usable desde el primer boceto ("accessibility by design") es más económico, ético y eficiente que corregir barreras en producción.',
      oralDeliveryTips: [
        'Enumera con soltura las 10 heurísticas de Nielsen y los 4 principios POUR sin dudar.',
        'Recalca que la evaluación automática nunca sustituye a la auditoría manual exigida por la metodología del Observatorio de Accesibilidad.',
      ],
    },
  },
  {
    id: 'E36',
    code: 36,
    part: 'especifico',
    block: 'B4 · Ingeniería del Software, Web, Calidad y DevOps',
    officialTitle:
      'Adaptación de aplicaciones y entornos a la normativa de protección de datos (RGPD, LOPDGDD DA 1ª, ENS): privacidad desde el diseño, EIPD, RAT y auditoría',
    examWeight: 'MUY ALTA',
    estimatedStudyMinutes: 95,
    executiveSummary:
      'La protección de datos en el desarrollo y operación de sistemas de la Administración Pública exige traducir los preceptos jurídicos del RGPD y la LOPDGDD en salvaguardas técnicas y organizativas concretas. Clave absoluta en este tema es la Disposición Adicional Primera de la LOPDGDD, que conecta directamente las medidas de seguridad exigibles en el sector público con el Esquema Nacional de Seguridad (RD 311/2022). Además, el opositor debe dominar los principios de privacidad desde el diseño y por defecto (art. 25 RGPD), el Registro de Actividades de Tratamiento (RAT, art. 30), la Evaluación de Impacto en la Protección de Datos (EIPD, art. 35), las medidas técnicas aplicables a aplicaciones (minimización, seudonimización, control de acceso, cifrado, logs `op.exp.8`), la gestión de brechas en 72 horas y el rol del Delegado de Protección de Datos (DPD).',
    normativeAndStandards: [
      'Reglamento (UE) 2016/679 (RGPD): arts. 5, 6, 9, 25, 30, 32, 33, 34, 35, 37-39',
      'Ley Orgánica 3/2018 (LOPDGDD), con especial atención al art. 28 y la Disposición Adicional 1ª (Medidas de seguridad en el ámbito del sector público)',
      'Real Decreto 311/2022 (ENS): medida `op.exp.8` (Registro de actividad) y `mp.info` (Protección de la información)',
      'Guías de la AEPD y del Comité Europeo de Protección de Datos (CEPD / EDPB): Guía de Privacidad desde el Diseño y Guía práctica de EIPD',
      'ISO/IEC 27701 (Extensión de privacidad a ISO 27001) e ISO/IEC 29134 (EIPD)',
    ],
    sections: [
      {
        title: '1. Marco jurídico-técnico: RGPD, LOPDGDD (DA 1ª) y vínculo con el ENS',
        content:
          'A diferencia del antiguo RLOPD (RD 1720/2007) que fijaba medidas cerradas según niveles Básico/Medio/Alto, el RGPD establece un enfoque basado en el riesgo (art. 32). En el sector público español, la LOPDGDD aporta certidumbre jurídica vinculando dicho cumplimiento al ENS.',
        keyPoints: [
          'Disposición Adicional 1ª de la LOPDGDD: obliga a los sujetos del art. 77.1 (todo el sector público) a aplicar las medidas de seguridad correspondientes al Esquema Nacional de Seguridad (actual RD 311/2022), extendiendo también esta obligación a los encargados de tratamiento privados que presten servicios a dichos organismos.',
          'Principios relativos al tratamiento (art. 5 RGPD): licitud, lealtad y transparencia; limitación de la finalidad; minimización de datos; exactitud; limitación del plazo de conservación; integridad y confidencialidad; y responsabilidad proactiva (accountability).',
          'Categorías especiales de datos (art. 9 RGPD): origen étnico, opiniones políticas, convicciones, afiliación sindical, datos genéticos, biométricos dirigidos a identificar unívocamente, datos de salud u orientación sexual — prohibidos salvo excepciones tasadas.',
        ],
      },
      {
        title: '2. Privacidad desde el diseño y por defecto (art. 25) y técnicas aplicativas',
        content:
          'Las aplicaciones no pueden adaptarse a posteriori mediante parches; la arquitectura debe impedir el tratamiento excesivo desde su concepción.',
        keyPoints: [
          'Privacidad desde el Diseño (Privacy by Design): medidas técnicas y organizativas integradas antes y durante el tratamiento (ej. seudonimización temprana, cifrado en tránsito TLS 1.3 y en reposo AES-256, separación de entornos — NUNCA usar datos reales de producción sin anonimizar en entornos DEV/PRE).',
          'Privacidad por Defecto (Privacy by Default): configuración predeterminada más restrictiva posible sin intervención del usuario (solo se recogen los campos estrictamente necesarios, no se publican perfiles abiertos por defecto, plazos mínimos de retención y purgado automatizado).',
          'Trazabilidad y registro de actividad (logs): la medida `op.exp.8` del ENS exige registrar accesos, modificaciones y consultas a datos personales especialmente protegidos o críticos (quién, cuándo, qué registro y resultado), protegiendo los logs contra alteración y fijando su retención (ej. 2 años mínimos para evidencias o según categoría).',
          'Derechos ARSOPOL (arts. 15-22 RGPD): Acceso, Rectificación, Supresión ("al olvido"), Oposición, Limitación, Portabilidad y no ser objeto de decisiones automatizadas (art. 22) — las aplicaciones deben soportar exportación estructurada, borrado/bloqueo lógico de datos según art. 32 LOPDGDD (bloqueo antes de supresión definitiva) y trazabilidad de consentimiento.',
        ],
      },
      {
        title: '3. RAT (art. 30), EIPD (art. 35), brechas de seguridad (arts. 33-34) y auditoría',
        content:
          'La responsabilidad proactiva (accountability) exige documentar los tratamientos, evaluar riesgos graves previamente y reaccionar con diligencia ante incidentes.',
        table: {
          headers: ['Instrumento RGPD', 'Artículo', 'Contenido y obligación técnica clave', 'Cuándo aplica / Plazo'],
          rows: [
            ['RAT (Registro Actividades Tratamiento)', 'Art. 30 RGPD / Art. 31 LOPDGDD', 'Sustituye la antigua inscripción de ficheros en la AEPD. En AAPP debe ser PÚBLICO por medios electrónicos', 'Obligatorio siempre en AAPP; inventario actualizado con base jurídica, fines, categorías y medidas'],
            ['EIPD (Evaluación de Impacto)', 'Art. 35 RGPD', 'Descripción sistemática, necesidad/proporcionalidad, evaluación de riesgos y medidas mitigadoras; consulta previa a AEPD (art. 36) si persiste alto riesgo', 'Obligatoria ante alto riesgo (perfilado, datos art. 9 a gran escala, observación sistemática, nuevas tecnologías, listas AEPD)'],
            ['Notificación de Brechas', 'Arts. 33 y 34 RGPD', 'A la Autoridad de Control (AEPD / CTPD en Andalucía) sin dilación indebida y máximo 72 horas; a los interesados si existe alto riesgo', 'Desde que se tenga constancia de la violación de confidencialidad, integridad o disponibilidad'],
          ],
        },
        keyPoints: [
          'Delegado de Protección de Datos (DPD, art. 37): obligatorio para toda autoridad u organismo público; asesora, supervisa el cumplimiento, interviene en las EIPD y actúa como punto de contacto con la AEPD / Consejo de Transparencia y Protección de Datos de Andalucía.',
          'Auditoría de cumplimiento: verificación periódica de trazabilidad de accesos, vigencia de cláusulas de encargo de tratamiento (art. 28 RGPD), ausencia de datos reales en desarrollo/pruebas y adecuación conjunta al ENS.',
        ],
      },
    ],
    andalusiaSpecifics:
      'En la Junta de Andalucía, el organismo autonómico competente en materia de protección de datos del sector público andaluz es el Consejo de Transparencia y Protección de Datos de Andalucía (CTPDA), conforme a su Estatuto y la normativa de transparencia. Todas las consejerías y agencias publican su Registro de Actividades de Tratamiento (RAT) y cuentan con DPD designados (incluido el DPD del SAS y de la ADA). Asimismo, MADEJA exige expresamente la seudonimización o uso de datos sintéticos en los entornos de desarrollo y preproducción.',
    examTrapsAndHighYield: [
      'TRAMPA LOPDGDD DA 1ª: La LOPDGDD NO remite al antiguo RD 1720/2007 para las AAPP, sino que impone expresamente en su Disposición Adicional Primera las medidas del Esquema Nacional de Seguridad (ENS).',
      'RAT PÚBLICO EN AAPP: A diferencia de las empresas privadas (que mantienen su RAT interno y algunas pymes de <250 empleados están parcialmente exentas), las Administraciones Públicas SIEMPRE tienen obligación de hacer público su inventario de actividades de tratamiento por medios electrónicos (art. 31.2 LOPDGDD y art. 6 bis Ley 19/2013).',
      'BLOQUEO DE DATOS (art. 32 LOPDGDD): Al suprimir datos personales en una aplicación tras finalizar el plazo de conservación, en las AAPP y sujetos obligados NO deben borrarse físicamente de inmediato si pueden derivar responsabilidades, sino BLOQUEARSE (impedir su tratamiento salvo puesta a disposición de jueces/tribunales/AAPP durante el plazo de prescripción).',
      'NOTIFICACIÓN DE BRECHAS: 72 horas ante la autoridad de control (art. 33) si hay riesgo; comunicación "sin dilación indebida" (sin plazo fijo en horas) a los afectados (art. 34) solo si hay ALTO riesgo.',
      'DATOS REALES EN DESARROLLO/PRUEBAS: Copiar un volcado de producción con datos personales reales a entornos DEV/TEST constituye una infracción grave del principio de minimización y privacidad por diseño.',
    ],
    flashcards: [
      {
        front: '¿Qué establece la Disposición Adicional 1ª de la LOPDGDD respecto a la seguridad de los datos?',
        back: 'Que los sujetos del art. 77.1 (todo el sector público) y los privados que les presten servicios vinculados a tratamientos deberán aplicar a estos tratamientos las medidas de seguridad correspondientes al Esquema Nacional de Seguridad (ENS).',
      },
      {
        front: '¿En qué se diferencian "privacidad desde el diseño" y "privacidad por defecto" (art. 25 RGPD)?',
        back: 'Desde el diseño integra salvaguardas técnicas/organizativas (cifrado, seudonimización, logs) en toda la arquitectura del sistema; por defecto garantiza que sin acción del usuario solo se traten los datos estrictamente mínimos necesarios.',
      },
      {
        front: '¿Qué diferencia los plazos y requisitos de los arts. 33 y 34 RGPD en brechas de seguridad?',
        back: 'Art. 33: notificar a la autoridad de control en máximo 72 horas salvo que sea improbable que entrañe riesgo; Art. 34: comunicar a los interesados sin dilación indebida cuando entrañe un ALTO riesgo.',
      },
      {
        front: '¿En qué consiste la obligación de bloqueo de datos del art. 32 LOPDGDD?',
        back: 'Consiste en identificar y reservar los datos antes de su supresión definitiva, impidiendo su tratamiento operativo salvo para ponerlos a disposición de jueces, tribunales, Ministerio Fiscal o Administraciones competentes durante el plazo de prescripción de responsabilidades.',
      },
    ],
    essayOutline: {
      introduction:
        'Abordar la convergencia normativa y técnica entre protección de datos personales (RGPD/LOPDGDD) y ciberseguridad pública (ENS), subrayando la responsabilidad de los cuerpos superiores TIC en materializar la privacidad dentro del software.',
      epigraphs: [
        {
          epigraph: '1. Marco jurídico: RGPD, LOPDGDD (DA 1ª) y ENS',
          suggestedMinutes: 20,
          maxPoints: 7,
          mustInclude: [
            'Principios del art. 5 RGPD y categorías especiales (art. 9)',
            'Disposición Adicional 1ª LOPDGDD y vinculación obligatoria al ENS (RD 311/2022)',
            'Bloqueo de datos (art. 32 LOPDGDD)',
          ],
        },
        {
          epigraph: '2. Privacidad desde el diseño y por defecto: adaptación técnica de aplicaciones',
          suggestedMinutes: 25,
          maxPoints: 9,
          mustInclude: [
            'Art. 25 RGPD: minimización, seudonimización vs anonimización, datos sintéticos en DEV/PRE',
            'Cifrado en tránsito y reposo, control de acceso y soporte a derechos ARSOPOL',
            'Logs y trazabilidad de accesos (ENS op.exp.8)',
          ],
        },
        {
          epigraph: '3. Gobernanza y documentación: RAT, EIPD y brechas de seguridad',
          suggestedMinutes: 25,
          maxPoints: 9,
          mustInclude: [
            'RAT (art. 30 RGPD) y publicidad activa en sector público (art. 31.2 LOPDGDD)',
            'EIPD (art. 35) y consulta previa (art. 36)',
            'Gestión de brechas (72 h autoridad art. 33, interesados art. 34)',
          ],
        },
        {
          epigraph: '4. Auditoría de cumplimiento y papel del DPD',
          suggestedMinutes: 10,
          maxPoints: 5,
          mustInclude: [
            'Funciones del DPD (art. 37-39) y encargados del tratamiento (art. 28)',
            'Verificación técnica continua en pipelines y entornos',
          ],
        },
      ],
      andalusiaHook:
        'Destacar la supervisión del Consejo de Transparencia y Protección de Datos de Andalucía (CTPDA), los RAT públicos de la Junta de Andalucía y las reglas de MADEJA sobre saneamiento/seudonimización de datos en entornos no productivos.',
      conclusion:
        'Recalcar que adaptar una aplicación a protección de datos no es añadir un aviso legal de cookies, sino diseñar arquitecturas mínimamente invasivas, trazables y auditables conforme al ENS.',
      oralDeliveryTips: [
        'Menciona siempre los números de artículo clave del RGPD: 5 (principios), 25 (design/default), 28 (encargado), 30 (RAT), 33-34 (brechas) y 35 (EIPD).',
        'El vínculo DA 1ª LOPDGDD <-> ENS RD 311/2022 es el nexo jurídico más importante del tema.',
      ],
    },
  },
  {
    id: 'E37',
    code: 37,
    part: 'especifico',
    block: 'B4 · Ingeniería del Software, Web, Calidad y DevOps',
    officialTitle:
      'Lenguajes y entornos de desarrollo: ecosistema Java (JVM, GC, Spring, Virtual Threads) y otros lenguajes (.NET, Python, TypeScript/Node.js, Go, PHP)',
    examWeight: 'ALTA',
    estimatedStudyMinutes: 90,
    executiveSummary:
      'Este tema evalúa el conocimiento técnico profundo de los lenguajes, máquinas virtuales y plataformas de ejecución más extendidas en la Administración Pública y en el mercado. El foco principal recae en el ecosistema Java (arquitectura interna de la JVM, ClassLoader, bytecode, compilación JIT, gestión de memoria Heap/Metaspace y recolectores de basura modernos como G1, ZGC y Shenandoah, Jakarta EE frente a Spring Boot/Cloud y la revolución de los Virtual Threads en Java 21), contrastándolo con .NET/C# (CLR/IL), Python, TypeScript/Node.js (V8/Event Loop), Go (goroutines) y PHP, así como con las herramientas de construcción y gestión de dependencias.',
    normativeAndStandards: [
      'Java SE 21 LTS (JEP 444 Virtual Threads, JEP 439 Generational ZGC) y Especificación de la JVM',
      'Jakarta EE 10 / 11 y Spring Framework 6 / Spring Boot 3',
      'ECMA-335 (Common Language Infrastructure - .NET 8 LTS)',
      'Ecosistemas Maven / Gradle / npm / pip / Go Modules',
    ],
    sections: [
      {
        title: '1. Arquitectura interna de Java: JVM, bytecode, memoria y Garbage Collectors',
        content:
          'Java ofrece portabilidad ("Write Once, Run Anywhere") compilando código fuente `.java` a bytecode intermedio `.class` ejecutado e instrumentado dinámicamente por la Java Virtual Machine (JVM).',
        keyPoints: [
          'Subsistemas de la JVM: (1) ClassLoader Subsystem (Carga, Enlace: verificación/preparación/resolución, e Inicialización), (2) Runtime Data Areas (compartidas entre hilos: Heap para objetos y Metaspace para metadatos de clases en memoria nativa desde Java 8 sustituyendo a PermGen; privadas por hilo: Stack de marcos, PC Register y Native Method Stack), (3) Execution Engine (Intérprete, compilador JIT Just-In-Time C1/C2 que compila "hot spots" a código máquina nativo, y Garbage Collector).',
          'Recolectores de Basura (GC): Serial GC (un hilo, apps pequeñas), Parallel GC (alto throughput, pausas largas), G1 GC (Garbage First, por defecto desde Java 9, divide el heap en regiones y busca cumplir metas de pausa), ZGC (Z Garbage Collector, pausas sub-milisegundo independientemente del tamaño de heap mediante punteros coloreados y barreras de carga; Generational ZGC desde Java 21) y Shenandoah.',
        ],
      },
      {
        title: '2. Jakarta EE, Spring Boot/Cloud y Concurrencia moderna (Virtual Threads)',
        content:
          'En el desarrollo empresarial Java coexisten el estándar corporativo Jakarta EE y el ecosistema de facto Spring.',
        keyPoints: [
          'Jakarta EE vs Spring: Jakarta EE (sucesora de Java EE bajo Eclipse Foundation) define especificaciones estándar (Servlet, JPA, JAX-RS, CDI, EJB) ejecutadas en servidores de aplicaciones (WildFly, Payara, WebLogic). Spring Framework / Spring Boot adopta enfoque ligero orientado a microservicios y POJOs mediante Inyección de Dependencias (IoC), programación orientada a aspectos (AOP), servidores embebidos (Tomcat/Undertow) y autoconfiguración; Spring Cloud añade descubrimiento, configuración distribuida y resiliencia.',
          'Virtual Threads (Project Loom, Java 21 LTS): frente a los hilos tradicionales de plataforma (1:1 con hilos del SO, costosos ~1 MB de pila), los Virtual Threads son hilos ligeros gestionados por la JVM (M:N sobre un pool de carrier threads mediante ForkJoinPool). Cuando un Virtual Thread realiza E/S bloqueante, la JVM lo desmonta (unmount) liberando el hilo del SO, permitiendo millones de tareas concurrentes con código imperativo bloqueante sencillo (alternativa a la programación reactiva compleja tipo WebFlux).',
        ],
      },
      {
        title: '3. Comparativa con otros lenguajes, runtimes y build tools',
        content:
          'Un perfil A1 debe saber seleccionar el stack adecuado comparando modelos de tipado, ejecución y concurrencia.',
        table: {
          headers: ['Lenguaje / Plataforma', 'Modelo de ejecución', 'Concurrencia principal', 'Casos de uso habituales en AAPP'],
          rows: [
            ['Java 21 (JVM)', 'Bytecode + JIT (y GraalVM Native Image AOT)', 'Platform Threads, CompletableFuture, Virtual Threads (Loom)', 'Core administrativo corporativo (MADEJA), microservicios Spring Boot'],
            ['C# / .NET 8 (CLR)', 'CIL (Common Intermediate Language) + JIT/NativeAOT', 'async/await sobre Task Parallel Library (TPL)', 'Aplicaciones corporativas Windows/Linux multiplataforma, servicios web ASP.NET Core'],
            ['TypeScript / Node.js', 'Transpilado a JS + motor V8 (C++)', 'Event Loop monohilo no bloqueante (libuv)', 'Front-end (Angular/React), BFF y APIs ligeras orientadas a E/S'],
            ['Python', 'Interpretado a bytecode (CPython)', 'GIL (Global Interpreter Lock, opcionalmente desactivable en 3.13); asyncio / multiprocessing', 'Ciencia de datos, IA/ML, scripting, automatización y backend FastAPI/Django'],
            ['Go (Golang)', 'Compilado directamente a binario nativo estático', 'Goroutines (modelo M:N nativo) + Channels (CSP)', 'Herramientas DevOps/Cloud Native (Docker, Kubernetes, Terraform), microservicios'],
            ['PHP (8.x)', 'Motor Zend + OPcache + JIT', 'Modelo por petición (PHP-FPM) o Swoole', 'Gestores de contenidos (Drupal, WordPress), portales informativos legacy'],
          ],
        },
        keyPoints: [
          'IDEs y Build Tools: IntelliJ IDEA, VS Code, Eclipse. Gestión de dependencias y construcción: Maven (`pom.xml` declarativo basado en ciclo de vida estándar) y Gradle (DSL Groovy/Kotlin, caché incremental de builds mucho más rápida) en Java; npm/pnpm/yarn en Node/TS; pip/Poetry/uv en Python; NuGet en .NET; Go Modules (`go.mod`) en Go.',
        ],
      },
    ],
    andalusiaSpecifics:
      'El marco MADEJA de la Junta de Andalucía establece Java (Spring Boot, JPA, Maven) y Angular/TypeScript como pila de referencia principal para los sistemas de información corporativos de nueva generación, complementada con Python en las plataformas de Ciencia de Datos e IA de la ADA y PHP (Drupal) en determinados portales web institucionales.',
    examTrapsAndHighYield: [
      'TRAMPA JVM MEMORIA: Desde Java 8 desapareció el `PermGen` (Permanent Generation dentro del heap) y fue sustituido por `Metaspace`, que reside en MEMORIA NATIVA del sistema operativo.',
      'TRAMPA VIRTUAL THREADS (JAVA 21): Los Virtual Threads NO hacen que una CPU calcule más rápido (no aceleran tareas CPU-bound); su beneficio espectacular es en cargas I/O-bound con alta concurrencia (esperas de BD, HTTP, archivos), evitando la complejidad de la programación reactiva.',
      'TRAMPA NODE.JS EVENT LOOP: Aunque Node.js es muy eficiente en E/S concurrente mediante un único hilo principal de Event Loop, ejecutar una operación síncrona intensiva en CPU bloquea todo el bucle afectando a todos los usuarios.',
      'PYTHON GIL: El Global Interpreter Lock (GIL) en CPython estándar impide que dos hilos del mismo proceso ejecuten bytecode Python simultáneamente en múltiples núcleos (para CPU-bound se usa `multiprocessing` o librerías en C como NumPy).',
      'MAVEN vs GRADLE: Maven sigue convención sobre configuración con XML (`pom.xml`); Gradle usa scripts (Groovy/Kotlin) con grafo acíclico dirigido de tareas y compilación incremental.',
    ],
    flashcards: [
      {
        front: '¿Qué sustituyó al área de memoria PermGen en la JVM desde Java 8 y dónde reside?',
        back: 'Metaspace, que almacena los metadatos de las clases en memoria nativa del sistema operativo (fuera del Heap Java).',
      },
      {
        front: '¿Qué ventaja aportan los Virtual Threads de Java 21 (Project Loom) frente a los hilos tradicionales?',
        back: 'Son hilos ligeros gestionados por la JVM (M:N sobre hilos del SO) que se desmontan automáticamente en operaciones de E/S bloqueantes, permitiendo escalar a millones de tareas I/O-bound manteniendo código síncrono legible.',
      },
      {
        front: '¿Qué diferencia a G1 GC de ZGC en la JVM?',
        back: 'G1 divide el heap en regiones buscando cumplir un objetivo configurable de pausa (decenas de ms); ZGC es un recolector concurrente de ultra-baja latencia que mantiene pausas inferiores a 1 ms independientemente del tamaño del heap.',
      },
      {
        front: '¿Cómo limita el GIL la concurrencia en Python estándar (CPython)?',
        back: 'El Global Interpreter Lock permite que solo un hilo ejecute bytecode Python a la vez dentro de un proceso, por lo que tareas CPU-bound requieren multiprocessing (múltiples procesos) en lugar de threading.',
      },
    ],
    essayOutline: {
      introduction:
        'Exponer la importancia de conocer la arquitectura interna de los entornos de ejecución para diseñar aplicaciones eficientes, depurar cuellos de botella en producción y tomar decisiones tecnológicas fundamentadas en el sector público.',
      epigraphs: [
        {
          epigraph: '1. Arquitectura interna de la JVM y Recolectores de Basura (GC)',
          suggestedMinutes: 25,
          maxPoints: 9,
          mustInclude: [
            'ClassLoader, Runtime Data Areas (Heap, Metaspace, Stack) y Execution Engine (JIT C1/C2)',
            'Evolución de GC: Serial, Parallel, G1 (defecto), ZGC (sub-ms, Generational ZGC) y Shenandoah',
          ],
        },
        {
          epigraph: '2. Ecosistema empresarial Java: Jakarta EE, Spring y Virtual Threads',
          suggestedMinutes: 20,
          maxPoints: 8,
          mustInclude: [
            'Jakarta EE frente a Spring Framework / Spring Boot / Spring Cloud (IoC, AOP, embebido)',
            'Virtual Threads (Java 21, Project Loom): modelo M:N, I/O-bound vs CPU-bound',
          ],
        },
        {
          epigraph: '3. Otros lenguajes y runtimes (.NET, Python, TS/Node.js, Go, PHP)',
          suggestedMinutes: 25,
          maxPoints: 8,
          mustInclude: [
            '.NET/C# (CLR, CIL, async/await) y TypeScript/Node.js (V8, Event Loop)',
            'Python (GIL, asyncio, uso en IA/datos), Go (binarios estáticos, goroutines) y PHP',
          ],
        },
        {
          epigraph: '4. IDEs y herramientas de construcción y dependencias',
          suggestedMinutes: 10,
          maxPoints: 5,
          mustInclude: [
            'Maven vs Gradle, npm/pnpm, pip/uv, NuGet y Go Modules',
          ],
        },
      ],
      andalusiaHook:
        'Vincular el stack corporativo Java/Spring Boot + Angular/TypeScript establecido en MADEJA (Junta de Andalucía) y el uso complementario de Python en los proyectos de analítica e IA de la ADA.',
      conclusion:
        'Concluir que no existe un lenguaje óptimo universal, sino ecosistemas adecuados según criticidad, ecosistema corporativo, concurrencia (I/O vs CPU) y disponibilidad de talento.',
      oralDeliveryTips: [
        'Dibuja mentalmente el diagrama de áreas de memoria de la JVM para recorrerlas en orden sin saltarte ninguna.',
        'Contrasta el modelo de concurrencia de Java Virtual Threads, Go goroutines y Node.js Event Loop: da mucha brillantez técnica.',
      ],
    },
  },
  {
    id: 'E38',
    code: 38,
    part: 'especifico',
    block: 'B4 · Ingeniería del Software, Web, Calidad y DevOps',
    officialTitle:
      'Pruebas y garantía de calidad del software: ISO 29119, ISO 25000 (SQuaRE), pirámide de pruebas, caja negra/blanca, herramientas, CMMI y TMMi',
    examWeight: 'MUY ALTA',
    estimatedStudyMinutes: 100,
    executiveSummary:
      'La calidad del software abarca tanto las características intrínsecas del producto (ISO/IEC 25000 SQuaRE) y la madurez de los procesos de desarrollo y pruebas (CMMI niveles 1-5 y TMMi), como la disciplina técnica de verificación y validación (ISO/IEC/IEEE 29119). El aspirante debe dominar la pirámide de pruebas, las técnicas sistemáticas de diseño de casos de caja negra (clases de equivalencia, valores límite, tablas de decisión) y caja blanca (criterios de cobertura lógica hasta MC/DC y el cálculo exacto de la complejidad ciclomática de McCabe), las prácticas TDD/BDD, las herramientas líderes de automatización y análisis estático, y los niveles de madurez organizativa.',
    normativeAndStandards: [
      'ISO/IEC/IEEE 29119 (Partes 1-5: Conceptos, Procesos, Documentación, Técnicas de prueba y Pruebas basadas en palabras clave)',
      'Familia ISO/IEC 25000 SQuaRE (especialmente ISO/IEC 25010 Calidad de producto/uso e ISO/IEC 25012 Calidad de datos)',
      'Métrica v3 — Interfaz de Aseguramiento de la Calidad (CAL) y pruebas en CSI/IAS',
      'CMMI (Capability Maturity Model Integration, niveles 1-5) y TMMi (Test Maturity Model integration, niveles 1-5)',
      'ISTQB (International Software Testing Qualifications Board) — glosario y técnicas',
    ],
    sections: [
      {
        title: '1. Marcos de calidad de producto y proceso: ISO 25000 (SQuaRE), ISO 29119, CMMI y TMMi',
        content:
          'La garantía de calidad (QA) es preventiva y orientada a procesos, mientras el control de calidad (QC) detecta defectos en los productos resultantes.',
        keyPoints: [
          'ISO/IEC 25000 (SQuaRE): sustituye a ISO 9126. Divide la gestión, modelo, medición, requisitos y evaluación. ISO 25010 define el modelo de Calidad del Producto (8 características clásicas — Adecuación Funcional, Eficiencia de Desempeño, Compatibilidad, Usabilidad, Fiabilidad, Seguridad, Mantenibilidad, Portabilidad — ampliada a 9 en la revisión 2023 al separar Capacidad de Interacción y añadir Seguridad/Protección) y Calidad en Uso (5 características: Eficacia, Eficiencia, Satisfacción, Ausencia de riesgo, Cobertura de contexto).',
          'ISO/IEC/IEEE 29119: estándar internacional unificado de pruebas (sustituye a IEEE 829 y BS 7925); parte 2 define el proceso de prueba en tres niveles (organizativo, gestión de pruebas y pruebas dinámicas) y parte 4 formaliza las técnicas de diseño.',
          'CMMI (niveles 1 a 5): (1) Inicial (impredecible/reactivo), (2) Gestionado (planificado a nivel de proyecto), (3) Definido (procesos estandarizados en toda la organización), (4) Gestionado Cuantitativamente (control estadístico de métricas), (5) En Optimización (mejora continua innovadora).',
          'TMMi (niveles 1 a 5): modelo específico de madurez de pruebas complementario a CMMI: (1) Inicial, (2) Gestionado, (3) Definido, (4) Medido, (5) Optimización.',
        ],
      },
      {
        title: '2. Pirámide de pruebas y tipos de prueba',
        content:
          'Mike Cohn formuló la pirámide de pruebas para optimizar el retorno de inversión: muchas pruebas rápidas y aisladas en la base y pocas pruebas lentas extremo a extremo en la cima.',
        keyPoints: [
          'Niveles de prueba: Unitarias (unidades/clases aisladas mediante dobles de prueba: Mocks, Stubs, Fakes), Integración (interacción entre módulos, contratos y BD/APIs; Contract Testing con Pact), Sistema (sistema completo en entorno similar a producción), Aceptación / UAT (validación de negocio por el usuario).',
          'Tipos transversales: Regresión (re-ejecución automatizada tras cambios para detectar efectos secundarios), Humo/Smoke (verificación rápida post-despliegue de funciones críticas), Carga, Estrés (más allá de límites hasta rotura) y Resistencia/Soak (carga sostenida prolongada para detectar fugas de memoria).',
        ],
      },
      {
        title: '3. Técnicas de diseño de casos: Caja Negra vs Caja Blanca y McCabe',
        content:
          'Un diseño metódico de casos de prueba maximiza la detección de defectos con el mínimo número redundante de ejecuciones.',
        table: {
          headers: ['Enfoque', 'Técnica principal', 'Fundamento / Criterio de cobertura'],
          rows: [
            ['Caja Negra (Especificación)', 'Partición de Equivalencia', 'Divide entradas/salidas en clases válidas e inválidas asumiendo comportamiento homogéneo en cada clase'],
            ['Caja Negra (Especificación)', 'Análisis de Valores Límite (BVA)', 'Prueba valores en fronteras (min-1, min, min+1, max-1, max, max+1) donde se concentran errores de condición'],
            ['Caja Negra (Especificación)', 'Tablas de Decisión y Transición Estados', 'Combina reglas lógicas complejas (causa-efecto) o verifica transiciones válidas/inválidas de estados'],
            ['Caja Blanca (Estructural)', 'Cobertura Sentencias -> Ramas -> Caminos', 'Sentencias (100 % líneas ejecutadas) < Ramas/Decisiones (True y False) < Condiciones Múltiples / MC/DC < Caminos'],
            ['Caja Blanca (Estructural)', 'Complejidad Ciclomática McCabe V(G)', 'V(G) = E - N + 2P = R + 1 = nº nodos predicado + 1 (da el límite superior de caminos linealmente independientes)'],
          ],
        },
        keyPoints: [
          'Cobertura MC/DC (Modified Condition/Decision Coverage): exigida en software crítico (aviación/automoción); cada condición atómica dentro de una decisión compuesta debe demostrar independientemente que afecta al resultado final.',
          'TDD vs BDD: TDD (Test-Driven Development) sigue el ciclo Red (test unitario falla) -> Green (código mínimo para pasar) -> Refactor (limpieza); BDD eleva el enfoque a comportamiento de negocio compartido (Gherkin).',
          'Herramientas: Unitarias/Mocking (JUnit 5, Mockito, pytest, Jest), E2E Web (Playwright, Cypress, Selenium), Carga/Rendimiento (k6, Apache JMeter, Gatling), Análisis estático y deuda técnica (SonarQube mediante Quality Gates).',
        ],
      },
    ],
    andalusiaSpecifics:
      'En MADEJA (Junta de Andalucía), todo proyecto debe superar las Quality Gates de SonarQube corporativo (cobertura mínima de tests unitarios, cero vulnerabilidades bloqueantes/críticas y deuda técnica acotada) y cumplir el Plan de Pruebas integrado en la interfaz CAL de Métrica v3, completado en los aplicativos críticos con pruebas de carga (JMeter/k6) previas al paso a producción.',
    examTrapsAndHighYield: [
      'TRAMPA COMPLEJIDAD CICLOMÁTICA McCABE: V(G) = E - N + 2P (E=aristas, N=nodos, P=componentes conexos, normalmente P=1) o equivalentemente nº de predicados simples + 1 (cada `if`, `while`, `for`, `case` suma 1; si hay `&&` o `||` en condición compuesta se suele descomponer en predicados atómicos). Si V(G) > 10 indica alta complejidad/riesgo de mantenibilidad.',
      'JERARQUÍA COBERTURA CAJA BLANCA: 100 % cobertura de ramas (decisiones) implica SIEMPRE 100 % cobertura de sentencias, pero 100 % de sentencias NO garantiza 100 % de ramas (ej. un `if` sin `else`).',
      'MOCK vs STUB: Un Stub devuelve respuestas preprogramadas fijas para que el test avance; un Mock además verifica expectativas de comportamiento (p. ej. "este método fue invocado exactamente 2 veces con X").',
      'CMMI NIVELES (1..5): Nivel 2 = Gestionado (por proyecto); Nivel 3 = Definido (procesos estándar de organización); Nivel 4 = Gestionado Cuantitativamente; Nivel 5 = En Optimización.',
      'SOAK TESTING vs STRESS TESTING: Estrés lleva el sistema por encima de su capacidad máxima para ver cómo falla y se recupera; Soak (resistencia) mantiene carga normal/alta durante horas o días para descubrir memory leaks o agotamiento de conexiones.',
    ],
    flashcards: [
      {
        front: '¿Cómo se calcula la Complejidad Ciclomática de McCabe V(G) y qué indica?',
        back: 'V(G) = E - N + 2P (aristas menos nodos más 2 veces componentes conexos), equivalente a nº de regiones cerradas + 1 o nº de nodos predicado + 1. Indica el número mínimo de casos para cubrir todos los caminos linealmente independientes.',
      },
      {
        front: '¿Cuál es la relación de subsunción entre cobertura de sentencias, cobertura de ramas y MC/DC?',
        back: 'MC/DC => 100 % Cobertura de Ramas (Decisiones) => 100 % Cobertura de Sentencias. La inversa no se cumple.',
      },
      {
        front: '¿Cuáles son los 5 niveles de madurez de CMMI?',
        back: '1) Inicial, 2) Gestionado, 3) Definido, 4) Gestionado Cuantitativamente, 5) En Optimización.',
      },
      {
        front: '¿Qué características principales evalúa ISO/IEC 25010 (SQuaRE) en Calidad del Producto?',
        back: 'Adecuación funcional, eficiencia de desempeño, compatibilidad, usabilidad (capacidad de interacción en 2023), fiabilidad, seguridad, mantenibilidad y portabilidad (más protección/safety en 2023).',
      },
    ],
    essayOutline: {
      introduction:
        'Presentar el aseguramiento de la calidad (QA) y las pruebas como disciplinas de ingeniería preventivas y verificadoras esenciales para contener los costes de fallo y garantizar la fiabilidad de los servicios públicos.',
      epigraphs: [
        {
          epigraph: '1. Estándares de calidad y madurez: ISO 25000 (SQuaRE), ISO 29119, CMMI y TMMi',
          suggestedMinutes: 20,
          maxPoints: 8,
          mustInclude: [
            'ISO/IEC 25010 (calidad de producto y calidad en uso)',
            'ISO/IEC/IEEE 29119 (procesos y documentación de pruebas)',
            'Niveles 1-5 de CMMI y TMMi',
          ],
        },
        {
          epigraph: '2. Pirámide de pruebas, niveles y tipos de prueba',
          suggestedMinutes: 20,
          maxPoints: 7,
          mustInclude: [
            'Pirámide de Cohn: unitarias (mocks/stubs), integración, sistema, UAT',
            'Regresión, humo, carga, estrés y soak testing',
          ],
        },
        {
          epigraph: '3. Técnicas de diseño de casos: caja negra y caja blanca (McCabe)',
          suggestedMinutes: 25,
          maxPoints: 9,
          mustInclude: [
            'Caja negra: partición de equivalencia, valores límite, tablas decisión, transición estados',
            'Caja blanca: cobertura sentencias, ramas, condiciones, MC/DC y complejidad ciclomática V(G) = E - N + 2P',
          ],
        },
        {
          epigraph: '4. TDD/BDD y ecosistema de herramientas de QA',
          suggestedMinutes: 15,
          maxPoints: 6,
          mustInclude: [
            'Ciclo Red-Green-Refactor de TDD frente a BDD',
            'JUnit, Playwright/Selenium/Cypress, JMeter/k6 y Quality Gates de SonarQube',
          ],
        },
      ],
      andalusiaHook:
        'Citar la interfaz CAL de Métrica v3, los Quality Gates obligatorios de SonarQube en MADEJA y las pruebas de rendimiento exigidas en los sistemas corporativos críticos de la ADA.',
      conclusion:
        'Subrayar que la automatización continua de la pirámide de pruebas (junto a métricas de cobertura y complejidad acotada) habilita despliegues frecuentes sin degradar la calidad.',
      oralDeliveryTips: [
        'Escribe claramente la fórmula de McCabe y explica cómo se relaciona con el número de caminos independientes.',
        'Recuerda distinguir entre QA (prevención/procesos) y QC/Testing (detección en el producto).',
      ],
    },
  },
  {
    id: 'E39',
    code: 39,
    part: 'especifico',
    block: 'B4 · Ingeniería del Software, Web, Calidad y DevOps',
    officialTitle:
      'DevOps, DevSecOps, DataOps, GitOps y SRE: pipelines CI/CD, estrategias de despliegue, IaC, contenedores y observabilidad',
    examWeight: 'MUY ALTA',
    estimatedStudyMinutes: 100,
    executiveSummary:
      'La entrega continua y fiable de software exige superar el muro tradicional entre Desarrollo (Dev) y Operaciones (Ops). Este tema integra la cultura y métricas DORA de DevOps, su extensión hacia la seguridad temprana (DevSecOps), los flujos de datos (DataOps), el despliegue declarativo gobernado por Git (GitOps) y la ingeniería de fiabilidad del sitio (SRE: SLI, SLO, SLA, Error Budget). A nivel técnico, se requieren conocimientos sólidos sobre pipelines CI/CD, estrategias de despliegue sin tiempo de inactividad (Blue/Green, Canary, Rolling, Feature Flags), Infraestructura como Código (Terraform frente a Ansible), contenedores OCI/Docker y Kubernetes, y los tres pilares de la observabilidad moderna (métricas, logs y trazas con Prometheus, Grafana, OpenTelemetry y ELK/EFK).',
    normativeAndStandards: [
      'DORA (DevOps Research and Assessment) — 4 métricas clave y capacidades técnicas',
      'Modelo SRE de Google (SLI / SLO / SLA / Error Budget / Toil)',
      'CNCF (Cloud Native Computing Foundation): OCI, Kubernetes, Prometheus, OpenTelemetry, ArgoCD',
      'ENS RD 311/2022 (`op.exp` Explotación, `mp.sw` Desarrollo y gestión de cambios/parches)',
    ],
    sections: [
      {
        title: '1. Cultura DevOps, extensiones (DevSecOps, DataOps, GitOps) y SRE',
        content:
          'DevOps combina cultura (CAMS: Culture, Automation, Measurement, Sharing), automatización y arquitectura para acortar el ciclo de entrega manteniendo estabilidad.',
        keyPoints: [
          'Las 4 métricas DORA: (1) Deployment Frequency (frecuencia despliegue), (2) Lead Time for Changes (tiempo desde commit hasta producción), (3) Change Failure Rate (% despliegues que causan incidente/rollback), (4) Time to Restore Service / MTTR (tiempo de recuperación).',
          'DevSecOps: desplaza la seguridad a la izquierda (Shift-Left Security) automatizando SAST, DAST, SCA, escaneo de imágenes de contenedores (Trivy), detección de secretos, generación de SBOM y firma criptográfica de artefactos (Sigstore/Cosign) dentro del pipeline.',
          'DataOps y GitOps: DataOps aplica CI/CD y tests de calidad automatizados a pipelines de datos y modelos; GitOps (Weaveworks, ArgoCD, Flux) usa un repositorio Git como única fuente de la verdad declarativa del estado deseado de la infraestructura/clúster, con un agente reconciliador (pull) que sincroniza automáticamente cualquier deriva (drift).',
          'SRE (Site Reliability Engineering): aplica ingeniería de software a operaciones. Define SLI (Service Level Indicator: métrica real, ej. latencia p99 < 300ms), SLO (Service Level Objective: meta interna, ej. 99,95 %), SLA (Acuerdo contractual con penalización, ej. 99,9 %) y Error Budget (100 % - SLO: presupuesto de fallo aceptable que arbitra velocidad de nuevas releases frente a estabilidad y reducción de toil manual).',
        ],
      },
      {
        title: '2. Pipelines CI/CD y estrategias de despliegue',
        content:
          'Un pipeline automatiza la construcción, verificación y promoción de artefactos inmutables entre entornos.',
        keyPoints: [
          'Integración Continua (CI) vs Entrega Continua (Continuous Delivery) vs Despliegue Continuo (Continuous Deployment): en Entrega Continua el paquete queda listo y validado en staging con aprobación manual para pasar a producción; en Despliegue Continuo cada cambio que supera las pruebas pasa automáticamente a producción.',
        ],
        table: {
          headers: ['Estrategia de despliegue', 'Mecanismo de transición', 'Ventaja principal', 'Limitación / Requisito'],
          rows: [
            ['Recreate', 'Detiene la versión antigua por completo y luego arranca la nueva', 'Simplicidad máxima, sin convivencia de versiones', 'Produce tiempo de inactividad (downtime)'],
            ['Rolling Update', 'Reemplaza instancias gradualmente por lotes (ej. Kubernetes por defecto)', 'Cero downtime sin duplicar capacidad completa', 'Conviven v1 y v2 temporalmente (exige retrocompatibilidad BD/API); rollback más lento'],
            ['Blue / Green', 'Mantiene 2 entornos idénticos; cambia el router/balanceador de Blue (v1) a Green (v2)', 'Rollback instantáneo conmutando el tráfico de vuelta', 'Requiere el doble de recursos de cómputo durante el cambio'],
            ['Canary Release', 'Desvía un pequeño porcentaje inicial (1-5 %) a v2, monitoriza KPIs y amplía progresivamente', 'Limita el radio de explosión ante fallos reales en producción', 'Exige enrutamiento avanzado (Service Mesh/Ingress) y observabilidad sólida'],
            ['Feature Flags (Dark Launch)', 'Despliega código apagado detrás de interruptores dinámicos en runtime', 'Desacopla despliegue técnico (deploy) de liberación de negocio (release)', 'Deuda técnica si no se limpian flags obsoletos'],
          ],
        },
      },
      {
        title: '3. Infraestructura como Código (IaC), contenedores y observabilidad',
        content:
          'La infraestructura efímera y declarativa elimina los "servidores copo de nieve" (configurados manualmente) y permite reconstrucción reproducible.',
        keyPoints: [
          'IaC: Terraform / OpenTofu (herramienta de aprovisionamiento declarativa basada en archivo de estado `tfstate` y proveedores cloud/on-prem) frente a Ansible (gestión de configuración sin agentes vía SSH y playbooks YAML idempotentes). Enfoque declarativo ("qué quiero") vs imperativo ("pasos para llegar").',
          'Contenedores y Kubernetes: Docker / OCI (imágenes inmutables en capas sobre namespaces y cgroups del kernel Linux); Kubernetes (Control Plane: API Server, etcd, Scheduler, Controller Manager; Worker Nodes: kubelet, kube-proxy, container runtime; objetos Pod, Deployment, Service, Ingress, ConfigMap/Secret, HPA).',
          'Observabilidad (3 pilares): (1) Métricas (series temporales ligeras agregables: Prometheus + Grafana), (2) Logs (eventos discretos estructurados JSON: stack ELK Elasticsearch-Logstash-Kibana o EFK con Fluentd/Fluent Bit, o Grafana Loki), (3) Trazas distribuidas (seguimiento de una petición entre microservicios mediante TraceID/SpanID: Jaeger, Tempo) unificados bajo el estándar OpenTelemetry (OTel).',
        ],
      },
    ],
    andalusiaSpecifics:
      'La Junta de Andalucía, bajo el impulso de la ADA y las directrices de MADEJA, opera plataformas corporativas de integración continua (GitLab/Jenkins, Nexus/Harbor, SonarQube), despliegue sobre clústeres OpenShift/Kubernetes en la nube híbrida corporativa de la Junta y stacks centralizados de observabilidad (Prometheus/Grafana/ELK) auditados conforme a las medidas de seguridad operacional del ENS.',
    examTrapsAndHighYield: [
      'TRAMPA CONTINUOUS DELIVERY vs DEPLOYMENT: Delivery mantiene una puerta de aprobación humana antes de producción; Deployment despliega automáticamente a producción cada commit verde.',
      'TRAMPA SLA vs SLO vs SLI: Siempre debe cumplirse que el objetivo interno (SLO, ej. 99,95 %) sea MÁS EXIGENTE que el compromiso contractual externo (SLA, ej. 99,9 %), para actuar antes de incurrir en penalizaciones.',
      'GITOPS MODELO PULL vs PUSH: En CI tradicional (push), Jenkins/GitHub tiene credenciales de admin para empujar cambios al clúster Kubernetes; en GitOps (pull con ArgoCD/Flux), un operador dentro del clúster lee Git y reconcilia el estado sin exponer credenciales del clúster al exterior.',
      'TERRAFORM vs ANSIBLE: Terraform es declarativo y orientado a aprovisionar infraestructura manteniendo estado (`tfstate`); Ansible es principalmente gestión de configuración agentless (SSH) sobre máquinas existentes.',
      'BLUE/GREEN Y BASE DE DATOS: Aunque el cambio de router en Blue/Green sea instantáneo, los cambios de esquema de base de datos deben seguir el patrón Expand-and-Contract para ser compatibles simultáneamente con Blue y Green.',
    ],
    flashcards: [
      {
        front: '¿Cuáles son las 4 métricas DORA de desempeño DevOps?',
        back: 'Deployment Frequency (frecuencia de despliegue), Lead Time for Changes (tiempo desde commit a producción), Change Failure Rate (% de cambios fallidos) y Time to Restore Service / MTTR.',
      },
      {
        front: '¿Qué diferencia a SLI, SLO, SLA y Error Budget en SRE?',
        back: 'SLI es el indicador medido; SLO es el objetivo interno de fiabilidad (p.ej. 99,95 %); SLA es el contrato externo con consecuencias (p.ej. 99,9 %); Error Budget es el margen de fallo permitido (100 % - SLO).',
      },
      {
        front: '¿Qué distingue un despliegue Blue/Green de un Canary Release?',
        back: 'Blue/Green conmuta el 100 % del tráfico instantáneamente entre dos entornos completos idénticos; Canary expone la nueva versión gradualmente a un subconjunto reducido de usuarios (1-5 %) antes de escalarla al 100 %.',
      },
      {
        front: '¿Cuáles son los 3 pilares de la observabilidad y qué estándar los unifica?',
        back: 'Métricas (Prometheus/Grafana), Logs (ELK/EFK/Loki) y Trazas distribuidas (Jaeger/Tempo), unificados en instrumentación y exportación mediante el estándar CNCF OpenTelemetry.',
      },
    ],
    essayOutline: {
      introduction:
        'Explicar la convergencia de ingeniería del software y operaciones hacia modelos automatizados, seguros y observables (DevOps, DevSecOps, GitOps, SRE) para acelerar la entrega de valor público sin comprometer la estabilidad.',
      epigraphs: [
        {
          epigraph: '1. Cultura DevOps, métricas DORA y extensiones (DevSecOps, DataOps, GitOps, SRE)',
          suggestedMinutes: 25,
          maxPoints: 9,
          mustInclude: [
            'Principios DevOps (CAMS) y las 4 métricas DORA',
            'DevSecOps (Shift-Left, SAST/SCA/SBOM/firma), DataOps y GitOps (modelo pull reconciliador)',
            'SRE: SLI, SLO, SLA, Error Budget y eliminación de toil',
          ],
        },
        {
          epigraph: '2. Pipelines CI/CD y estrategias de despliegue sin parada',
          suggestedMinutes: 20,
          maxPoints: 8,
          mustInclude: [
            'CI vs Entrega Continua vs Despliegue Continuo',
            'Recreate, Rolling Update, Blue/Green, Canary y Feature Flags (Expand-and-Contract en BD)',
          ],
        },
        {
          epigraph: '3. Infraestructura como Código (IaC) y plataformas de contenedores',
          suggestedMinutes: 20,
          maxPoints: 7,
          mustInclude: [
            'Terraform (declarativo con estado) vs Ansible (configuración agentless)',
            'Contenedores OCI y arquitectura básica de Kubernetes',
          ],
        },
        {
          epigraph: '4. Observabilidad extremo a extremo',
          suggestedMinutes: 15,
          maxPoints: 6,
          mustInclude: [
            '3 pilares: Métricas (Prometheus/Grafana), Logs (ELK/EFK) y Trazas distribuidas',
            'Estándar OpenTelemetry',
          ],
        },
      ],
      andalusiaHook:
        'Mencionar los pipelines corporativos CI/CD de MADEJA (GitLab, SonarQube, Harbor/Nexus), el despliegue sobre OpenShift/Kubernetes corporativo y la monitorización centralizada bajo ENS en la ADA.',
      conclusion:
        'Recalcar que DevSecOps y SRE transforman la seguridad y la fiabilidad en propiedades verificables y automatizadas en cada cambio, superando los despliegues manuales arriesgados.',
      oralDeliveryTips: [
        'Diferencia nítidamente Entrega Continua de Despliegue Continuo y Push CI de Pull GitOps.',
        'En estrategias de despliegue, menciona siempre qué ocurre con las migraciones de esquema de base de datos.',
      ],
    },
  },
  {
    id: 'E40',
    code: 40,
    part: 'especifico',
    block: 'B4 · Ingeniería del Software, Web, Calidad y DevOps',
    officialTitle:
      'Estimación de recursos y esfuerzo: Puntos de Función (IFPUG, Métrica v3, Mark II, COSMIC), COCOMO 81/II, estimación ágil y técnica Delphi',
    examWeight: 'ALTA',
    estimatedStudyMinutes: 90,
    executiveSummary:
      'Estimar con rigor el tamaño funcional, el esfuerzo (personas-mes) y la duración de un proyecto TIC es una competencia directiva clave para elaborar memorias justificativas y presupuestos base de licitación en la LCSP. El opositor debe dominar los métodos de medición de tamaño funcional — Puntos de Función IFPUG (sus 5 componentes ILF, EIF, EI, EO, EQ y el factor de ajuste VAF), la adaptación en Métrica v3, Mark II y COSMIC (ISO/IEC 19761: Entry, Exit, Read, Write) — los modelos algorítmicos COCOMO 81 y COCOMO II (niveles y modos), las técnicas de estimación relativa ágil (Story Points, Planning Poker, velocidad, T-shirt sizing) y los métodos basados en consenso de expertos como Delphi / Wideband Delphi y PERT.',
    normativeAndStandards: [
      'ISO/IEC 20926 (IFPUG Function Point Counting Practices Manual)',
      'Métrica v3 — Técnica de Análisis de Puntos de Función (APF)',
      'ISO/IEC 19761 (COSMIC Functional Size Measurement Method)',
      'ISO/IEC 20968 (Mk II Function Point Analysis)',
      'COCOMO 81 y COCOMO II (Barry Boehm)',
    ],
    sections: [
      {
        title: '1. Puntos de Función: IFPUG, Métrica v3, Mark II y COSMIC',
        content:
          'Los Puntos de Función (Albrecht, 1979) miden el tamaño funcional del software desde la vista del usuario, con independencia del lenguaje de programación empleado (al contrario que las líneas de código LOC).',
        keyPoints: [
          'IFPUG / Métrica v3 — 5 tipos de componentes: Dos de Datos — ILF (Ficheros Lógicos Internos mantenidos dentro de la aplicación) y EIF (Ficheros de Interfaz Externos leídos pero mantenidos por otra app) — y Tres Transaccionales — EI (Entradas Externas que modifican ILFs), EO (Salidas Externas con lógica derivada/cálculos) y EQ (Consultas Externas sin cálculos complejos ni modificación de datos).',
          'Cálculo IFPUG: cada componente se clasifica en complejidad Baja, Media o Alta según sus DET (elementos de dato), RET (tipos de registro) o FTR (ficheros referenciados), obteniendo los Puntos de Función Sin Ajustar (UFP / PFSA). Opcionalmente se aplica el Factor de Ajuste del Valor (VAF = 0,65 + 0,01 × ΣGSC, donde las 14 Características Generales del Sistema GSC valen 0..5, por lo que VAF varía de 0,65 a 1,35): AFP = UFP × VAF.',
          'Mark II (Symons): concibe el sistema como transacciones lógicas formadas por Entrada + Proceso (entidades referenciadas) + Salida; muy usado en Reino Unido y sistemas orientados a transacciones.',
          'COSMIC (ISO/IEC 19761): método de 2ª generación apto para sistemas de tiempo real, embebidos, microservicios y gestión; mide directamente 4 tipos de movimientos de datos de un grupo de datos: Entry (E), Exit (X), Read (R) y Write (W), donde cada movimiento vale 1 CFP (COSMIC Function Point) sin límite superior de complejidad ni VAF.',
        ],
      },
      {
        title: '2. Modelos paramétricos: COCOMO 81 y COCOMO II',
        content:
          'Desarrollados por Barry Boehm, estiman el esfuerzo (Esfuerzo = a × Tamaño^b × EAF en personas-mes) y el plazo óptimo a partir del tamaño (KDSI/KSLOC o Puntos Función convertidos por backfiring) y factores multiplicadores.',
        table: {
          headers: ['Modelo', 'Niveles / Submodelos', 'Modos / Fórmulas clave', 'Diferencias principales'],
          rows: [
            ['COCOMO 81', 'Básico, Intermedio (15 drivers coste), Detallado (por fase)', 'Orgánico (b=1.05), Semiacoplado (b=1.12), Empotrado (b=1.20)', 'Basado en miles de instrucciones fuente (KDSI) y paradigma cascada'],
            ['COCOMO II', 'Application Composition (Object Points), Early Design (7 drivers), Post-Architecture (17 drivers)', 'Esfuerzo = A × (Tamaño)^E × Π EMi, donde E = B + 0,01 × Σ SFj (5 factores escala)', 'Incorpora reutilización, desarrollo iterativo, OOP, Puntos Objeto y 5 factores de escala'],
          ],
        },
      },
      {
        title: '3. Estimación ágil y técnicas de juicio de expertos (Delphi / PERT)',
        content:
          'En proyectos con requisitos emergentes, la estimación absoluta en horas al inicio suele fallar; se prioriza la estimación relativa iterativa y el consenso grupal.',
        keyPoints: [
          'Estimación ágil: Story Points (unidad relativa que combina complejidad, esfuerzo e incertidumbre usando escala de Fibonacci modificada: 1, 2, 3, 5, 8, 13, 20...), Planning Poker (estimación anónima simultánea de todo el equipo seguida de debate sobre extremos), T-shirt Sizing (XS, S, M, L, XL para épicas tempranas) y Velocidad empírica (media de Story Points completados por Sprint para proyectar fecha de entrega).',
          'Wideband Delphi: técnica iterativa anónima coordinada por un moderador donde expertos estiman independientemente, ven la distribución de respuestas anónimas en rondas y convergen sin sesgos de autoridad ("efecto hippo").',
          'Estimación de 3 puntos (PERT): combina estimación Optimista (O), Más Probable (M) y Pesimista (P): E = (O + 4M + P) / 6, con desviación estándar σ = (P - O) / 6.',
        ],
      },
    ],
    andalusiaSpecifics:
      'En los expedientes de contratación TIC de la Junta de Andalucía (LCSP), para justificar el presupuesto base de licitación y las tarifas de desarrollo en acuerdos marco de la ADA se utilizan frecuentemente estimaciones basadas en Puntos de Función (Métrica v3 / IFPUG) y tarifas por perfil/hora o puntos historia en contratos basados en equipos ágiles con Acuerdos de Nivel de Servicio (ANS).',
    examTrapsAndHighYield: [
      'TRAMPA VAF EN IFPUG: El rango posible del Factor de Ajuste (VAF) con 14 características de 0 a 5 puntos es estrictamente [0,65 .. 1,35] (un ajuste máximo de ±35 %). Además, la norma ISO/IEC 20926 estandarizó medir solo los UFP sin ajustar para evitar subjetividad en las GSC.',
      'TRAMPA COSMIC (ISO 19761): Los 4 movimientos de datos son Entry, Exit, Read y Write (NO incluye cálculo ni procesamiento interno como unidad separada). No utiliza límite superior de puntos ni factor VAF.',
      'ILF vs EIF: Un fichero es ILF si es mantenido (altas/bajas/modificaciones) DENTRO de la frontera de la aplicación evaluada; es EIF si nuestra aplicación SOLO lo lee pero es mantenido por otra aplicación.',
      'EO vs EQ: Ambos recuperan datos hacia fuera de la frontera; EO realiza algoritmos matemáticos, genera datos derivados o actualiza un ILF; EQ simplemente recupera y muestra datos sin cálculo derivado ni actualización.',
      'STORY POINTS vs HORAS: Los Story Points miden tamaño/complejidad relativa, NO horas hombre; por eso dos desarrolladores con distinta experiencia deben coincidir en Story Points aunque tarden distintas horas.',
    ],
    flashcards: [
      {
        front: '¿Cuáles son los 5 componentes funcionales de IFPUG / Métrica v3 y en qué se diferencian ILF y EIF?',
        back: 'ILF, EIF, EI, EO y EQ. ILF es un grupo lógico de datos mantenido dentro de la aplicación; EIF es referenciado solo para lectura y mantenido por otra aplicación externa.',
      },
      {
        front: '¿Cuál es el rango de variación del Factor de Ajuste (VAF) en IFPUG clásico?',
        back: 'VAF = 0,65 + 0,01 × ΣGSC (14 factores de 0 a 5), por lo que varía entre 0,65 y 1,35 (±35 %).',
      },
      {
        front: '¿Cuáles son los 4 movimientos de datos que mide el estándar COSMIC (ISO/IEC 19761)?',
        back: 'Entry (E), Exit (X), Read (R) y Write (W), cada uno equivalente a 1 CFP (COSMIC Function Point).',
      },
      {
        front: '¿Cuál es la fórmula de estimación esperada y desviación estándar en PERT de 3 puntos?',
        back: 'Media esperada E = (O + 4M + P) / 6; desviación estándar σ = (P - O) / 6.',
      },
    ],
    essayOutline: {
      introduction:
        'Contextualizar la estimación como pieza clave de la planificación y contratación pública TIC, distinguiendo entre medir el tamaño funcional (independiente de la tecnología) y estimar el esfuerzo/plazo.',
      epigraphs: [
        {
          epigraph: '1. Puntos de Función: IFPUG, Métrica v3, Mark II y COSMIC',
          suggestedMinutes: 25,
          maxPoints: 9,
          mustInclude: [
            'Componentes IFPUG/Métrica v3 (ILF, EIF, EI, EO, EQ), UFP y VAF (0,65-1,35)',
            'Mark II y COSMIC ISO 19761 (Entry, Exit, Read, Write)',
          ],
        },
        {
          epigraph: '2. Modelos algorítmicos COCOMO 81 y COCOMO II',
          suggestedMinutes: 20,
          maxPoints: 8,
          mustInclude: [
            'COCOMO 81: básico/intermedio/detallado y modos orgánico/semiacoplado/empotrado',
            'COCOMO II: 3 submodelos (Application Composition, Early Design, Post-Architecture) y 5 factores de escala',
          ],
        },
        {
          epigraph: '3. Estimación ágil basada en valor relativo y empirismo',
          suggestedMinutes: 20,
          maxPoints: 7,
          mustInclude: [
            'Story Points (Fibonacci), Planning Poker y T-shirt sizing',
            'Velocidad empírica y proyección de entregas',
          ],
        },
        {
          epigraph: '4. Técnicas de consenso y probabilidad (Delphi / PERT)',
          suggestedMinutes: 15,
          maxPoints: 6,
          mustInclude: [
            'Wideband Delphi (rondas anónimas para evitar sesgos)',
            'Fórmula PERT de 3 puntos (O + 4M + P)/6',
          ],
        },
      ],
      andalusiaHook:
        'Conectar con la justificación económica de presupuestos base de licitación en expedientes LCSP de la Junta de Andalucía mediante Métrica v3 / IFPUG y modelos ágiles por velocidad/capacidad.',
      conclusion:
        'Subrayar la conveniencia de triangular estimaciones combinando métricas funcionales históricas (IFPUG/COSMIC) con estimación experta/ágil y recalibración continua.',
      oralDeliveryTips: [
        'Explica claramente el rol de la "frontera de la aplicación" para distinguir ILF de EIF y EI de EO/EQ.',
        'Menciona que en COCOMO el esfuerzo crece de forma superlineal con el tamaño (exponente b > 1 por sobrecoste de comunicación).',
      ],
    },
  },
  {
    id: 'E41',
    code: 41,
    part: 'especifico',
    block: 'B4 · Ingeniería del Software, Web, Calidad y DevOps',
    officialTitle:
      'Mantenimiento de sistemas de información: tipos, proceso MSI de Métrica v3, gestión de cambios/versiones/entornos y migración de aplicaciones (6Rs)',
    examWeight: 'ALTA',
    estimatedStudyMinutes: 85,
    executiveSummary:
      'El mantenimiento consume habitualmente entre el 60 % y el 80 % del coste total del ciclo de vida de un sistema de información. Este tema abarca la taxonomía clásica y moderna del mantenimiento (correctivo, adaptativo, perfectivo, preventivo y predictivo según ISO/IEC 14764), el proceso MSI de Métrica v3, la gestión disciplinada de cambios, configuración y versiones (estrategias GitFlow vs Trunk-Based Development, versionado semántico SemVer, CMDB), la gobernanza de entornos (DEV/INT/PRE/PRO) y las estrategias de migración y modernización ante la obsolescencia técnica o el ajuste dimensional (estrategia 6Rs cloud y patrón Strangler Fig).',
    normativeAndStandards: [
      'ISO/IEC/IEEE 14764:2022 (Procesos de mantenimiento del software)',
      'Métrica v3 — Proceso MSI (Mantenimiento de Sistemas de Información) e Interfaz GC (Gestión de la Configuración)',
      'Semantic Versioning 2.0.0 (SemVer)',
      'ITIL 4 (Enablement of Change / Release Management / Configuration Management - CMDB)',
      'ENS RD 311/2022 (`op.exp.4` Gestión de cambios y `mp.sw.2` Aceptación y puesta en servicio)',
    ],
    sections: [
      {
        title: '1. Tipos de mantenimiento (ISO/IEC 14764) y proceso MSI de Métrica v3',
        content:
          'El mantenimiento abarca todas las modificaciones técnicas y evolutivas realizadas tras la entrega inicial del sistema en producción para corregir fallos, adaptarlo a nuevos entornos o mejorar su rendimiento y mantenibilidad.',
        table: {
          headers: ['Tipo de mantenimiento', 'Naturaleza (ISO 14764)', 'Ejemplo práctico en AAPP'],
          rows: [
            ['Correctivo', 'Reactivo: corrige defectos detectados tras la puesta en producción', 'Arreglar un NullPointerException al presentar un formulario con NIF extranjero'],
            ['Adaptativo', 'Reactivo/Evolutivo: adapta el sistema a cambios en entorno técnico o normativo', 'Adaptar una app a nueva versión de @firma, cambio de Java 11->21 o nueva ley tributaria'],
            ['Perfectivo', 'Proactivo: añade mejoras funcionales solicitadas o mejora rendimiento/usabilidad', 'Añadir descarga masiva en Excel o reducir tiempos de consulta SQL'],
            ['Preventivo', 'Proactivo: reduce deuda técnica y previene fallos latentes futuros', 'Refactorizar código legado, actualizar librerías antes del fin de soporte (EOL)'],
            ['Predictivo', 'Proactivo analítico: anticipa fallos mediante telemetría/IA antes de que ocurran', 'Detectar tendencia de llenado de disco o fuga de memoria vía Prometheus y actuar previo al corte'],
          ],
        },
        keyPoints: [
          'Proceso MSI de Métrica v3: únicamente contempla mantenimiento Correctivo y Evolutivo (el adaptativo y perfectivo en sentido estricto suelen tratarse como proyectos de desarrollo si superan cierto umbral). Actividades: MSI 1 (Registro de la Petición), MSI 2 (Análisis de la Petición — decide si es mantenimiento o nuevo desarrollo), MSI 3 (Preparación de la Implementación de la Modificación), MSI 4 (Seguimiento y Evaluación de los Cambios hasta aceptación) y MSI 5 (Finalización).',
        ],
      },
      {
        title: '2. Gestión de cambios, configuración, versiones y entornos',
        content:
          'Evitar regresiones y garantizar la trazabilidad exige un control estricto de ramas de código, versiones, activos de configuración y segregación de entornos.',
        keyPoints: [
          'Gestión de Configuración (GC / CMDB): identificación de Elementos de Configuración (CI), control de cambios (CAB en ITIL / Comité de Cambios), auditoría y registro de estado. En ITIL 4 distingue cambios Estándar (preautorizados, bajo riesgo), Normales (requieren evaluación/CAB) y de Emergencia (ECAB, urgentes).',
          'Flujos de trabajo Git: GitFlow (ramas permanentes `main` y `develop` + `feature/`, `release/`, `hotfix/`; adecuado para releases planificadas versionadas) frente a Trunk-Based Development (desarrolladores integran frecuentemente sobre `main`/trunk con ramas de vida muy corta y feature flags; óptimo para CI/CD de alta frecuencia).',
          'Versionado Semántico (SemVer `MAJOR.MINOR.PATCH`): MAJOR incompatible hacia atrás; MINOR nueva funcionalidad compatible hacia atrás; PATCH corrección de errores compatible hacia atrás.',
          'Gestión de Entornos: DEV (desarrollo continuo, datos ficticios), INT/QA (integración y pruebas funcionales/automáticas), PRE/Staging (réplica arquitectónica fiel a producción para UAT, pruebas carga y verificación ENS sin datos personales reales sin anonimizar) y PRO (producción protegida, acceso restringido, cambios solo vía pipeline).',
        ],
      },
      {
        title: '3. Migración y modernización de aplicaciones (6Rs y Strangler Fig)',
        content:
          'Cuando un sistema sufre obsolescencia tecnológica (fin de soporte de runtime/SGBD, deuda técnica paralizante) o desajuste dimensional por crecimiento de demanda, se planifica su migración o modernización.',
        keyPoints: [
          'Estrategia de las 6Rs (migración a nube/modernización): (1) Rehost ("Lift & Shift": mover sin cambios de código a IaaS/VMs), (2) Replatform ("Lift, Tinker & Shift": ajustes mínimos p. ej. pasar BD propia a servicio gestionado o contenerizar), (3) Repurchase (sustituir por SaaS comercial/COTS), (4) Refactor / Re-architect (rediseñar a arquitectura moderna cloud-native/microservicios), (5) Retire (desmantelar aplicaciones obsoletas/duplicadas), (6) Retain (mantener temporalmente on-prem sistemas críticos estables).',
          'Patrón Strangler Fig (Martin Fowler): en lugar de una reescritura arriesgada "Big Bang", se coloca un proxy/API Gateway delante del monolito legado y se van extrayendo funcionalidades pieza a pieza hacia nuevos servicios modernos hasta apagar el sistema antiguo.',
        ],
      },
    ],
    andalusiaSpecifics:
      'En la Junta de Andalucía, los contratos de mantenimiento evolutivo y correctivo (ANS) se rigen por las pautas de MADEJA y el proceso MSI de Métrica v3, con separación estricta de entornos (DES/INT/PRE/PRO) en la infraestructura corporativa de la ADA, uso obligatorio de repositorios Git corporativos con SemVer y planes continuos de modernización tecnológica para eliminar componentes legacy (Java 8, Struts, Oracle Forms) mediante contenerización y patrón Strangler Fig.',
    examTrapsAndHighYield: [
      'TRAMPA MÉTRICA v3 MSI: Aunque ISO 14764 distingue 4 tipos clásicos (correctivo, adaptativo, perfectivo, preventivo), Métrica v3 en su proceso MSI contempla explícitamente solo mantenimiento CORRECTIVO y EVOLUTIVO (si una petición requiere gran impacto funcional se deriva a un nuevo proyecto EVS/ASI).',
      'CORRECTIVO vs PREVENTIVO: Correctivo actúa DESPUÉS de que el fallo ocurra en producción; Preventivo actúa ANTES sobre fallos latentes o deuda técnica (refactoring, parches preventivos).',
      'SEMVER (MAJOR.MINOR.PATCH): Si rompes compatibilidad de una API REST pública, DEBES incrementar el dígito MAJOR aunque el cambio en líneas de código sea mínimo.',
      'PREPRODUCCIÓN (PRE): Debe ser arquitectónicamente idéntico o escalado respecto a Producción para validar rendimiento/despliegues, pero NUNCA debe contener datos personales reales sin anonimizar/seudonimizar (RGPD).',
      'STRANGLER FIG vs BIG BANG: Strangler Fig permite coexistencia gradual y retorno seguro frente al altísimo riesgo de fracaso de una sustitución Big Bang de un sistema legado complejo.',
    ],
    flashcards: [
      {
        front: '¿Qué tipos de mantenimiento define ISO/IEC 14764 y cómo los agrupa Métrica v3?',
        back: 'ISO 14764 define Correctivo, Adaptativo, Perfectivo y Preventivo (añadiéndose en la práctica el Predictivo). Métrica v3 (proceso MSI) contempla únicamente Correctivo y Evolutivo.',
      },
      {
        front: '¿Qué significa cada número en Semantic Versioning (SemVer) MAJOR.MINOR.PATCH?',
        back: 'MAJOR: cambios incompatibles de API; MINOR: nueva funcionalidad retrocompatible; PATCH: corrección de fallos retrocompatible.',
      },
      {
        front: '¿En qué se diferencian GitFlow y Trunk-Based Development?',
        back: 'GitFlow usa múltiples ramas duraderas (main, develop, release, hotfix) para entregas programadas; Trunk-Based integra continuamente en una sola rama principal con ramas muy breves y feature flags para CI/CD.',
      },
      {
        front: '¿Qué son las 6Rs de migración de aplicaciones y el patrón Strangler Fig?',
        back: '6Rs: Rehost, Replatform, Repurchase, Refactor, Retire, Retain. Strangler Fig consiste en interceptar peticiones mediante un proxy e ir reemplazando progresivamente funcionalidades del monolito legado por nuevos servicios hasta retirar el antiguo.',
      },
    ],
    essayOutline: {
      introduction:
        'Destacar que la mayor parte del coste total de propiedad (TCO) de un sistema reside en su fase operativa y evolutiva, haciendo crítico dominar el mantenimiento reglado, la gestión de configuración y las estrategias de modernización.',
      epigraphs: [
        {
          epigraph: '1. Tipología del mantenimiento (ISO 14764) y proceso MSI de Métrica v3',
          suggestedMinutes: 20,
          maxPoints: 8,
          mustInclude: [
            'Correctivo, adaptativo, perfectivo, preventivo y predictivo',
            'Proceso MSI de Métrica v3 (MSI 1-5) y alcance correctivo/evolutivo',
          ],
        },
        {
          epigraph: '2. Gestión de cambios, configuración y versiones',
          suggestedMinutes: 20,
          maxPoints: 8,
          mustInclude: [
            'Interfaz GC, CMDB y tipos de cambio ITIL (estándar, normal, emergencia)',
            'GitFlow vs Trunk-Based Development y SemVer (MAJOR.MINOR.PATCH)',
          ],
        },
        {
          epigraph: '3. Gobernanza y segregación de entornos (DEV, INT, PRE, PRO)',
          suggestedMinutes: 15,
          maxPoints: 6,
          mustInclude: [
            'Propósito y reglas de acceso/datos en cada entorno (prohibición datos reales sin anonimizar en DEV/PRE)',
          ],
        },
        {
          epigraph: '4. Migración y modernización ante obsolescencia y ajuste dimensional',
          suggestedMinutes: 25,
          maxPoints: 8,
          mustInclude: [
            'Estrategia 6Rs (Rehost, Replatform, Repurchase, Refactor, Retire, Retain)',
            'Patrón Strangler Fig frente a migraciones Big Bang',
          ],
        },
      ],
      andalusiaHook:
        'Citar la gestión de entornos y versionado en MADEJA, los ANS de mantenimiento evolutivo/correctivo de la ADA y los proyectos de migración de plataformas legadas hacia contenedores y nube híbrida.',
      conclusion:
        'Concluir que un mantenimiento disciplinado evita la degradación progresiva del software (leyes de Lehman) y preserva la sostenibilidad tecnológica de la Administración.',
      oralDeliveryTips: [
        'Menciona brevemente las leyes de Lehman de evolución del software como guiño de alto nivel académico.',
        'Distingue con precisión la taxonomía de 4 tipos de ISO 14764 de los 2 tipos del MSI de Métrica v3.',
      ],
    },
  },
  {
    id: 'E42',
    code: 42,
    part: 'especifico',
    block: 'B5 · Interoperabilidad, Automatización y Sistemas JA',
    officialTitle:
      'Interoperabilidad: Esquema Nacional de Interoperabilidad (ENI RD 4/2010), Normas Técnicas de Interoperabilidad (NTIs), política documental JA y @rchivA',
    examWeight: 'MUY ALTA',
    estimatedStudyMinutes: 115,
    executiveSummary:
      'Tema troncal del ordenamiento jurídico-técnico de la Administración Electrónica española y andaluza. El opositor debe dominar el Real Decreto 4/2010 (ENI): su concepto, principios específicos (art. 4), las cuatro dimensiones (organizativa, semántica, técnica y temporal), las infraestructuras comunes (Red SARA, SCSP, SIR, @firma, VALIDe, DIR3, SIA) y el catálogo completo de las 12 Normas Técnicas de Interoperabilidad (Documento electrónico, Expediente, Digitalización, Copiado auténtico, Firma y certificados, Política de gestión de documentos, Relación modelos de datos comunes, Red SARA, SICRES 3.0/4.0, Protocolos de intermediación, Catálogo de estándares y RISP). Se completa con la Política de Gestión de Documentos Electrónicos de la Junta de Andalucía y su archivo electrónico único @rchivA.',
    normativeAndStandards: [
      'Real Decreto 4/2010, de 8 de enero, por el que se regula el Esquema Nacional de Interoperabilidad (ENI)',
      'Ley 39/2015 (arts. 26-28, 70) y Ley 40/2015 (arts. 155-158 interoperabilidad y reutilización)',
      'Real Decreto 203/2021 (Reglamento de actuación y funcionamiento del sector público por medios electrónicos)',
      'Las 12 Normas Técnicas de Interoperabilidad (NTIs) aprobadas por Resoluciones de la SEAP / Secretaría de Estado',
      'Orden de 21 de febrero de 2018 / Política de Gestión de Documentos Electrónicos de la Junta de Andalucía y Decreto 622/2019',
    ],
    sections: [
      {
        title: '1. Esquema Nacional de Interoperabilidad (RD 4/2010): principios y dimensiones',
        content:
          'El ENI establece el conjunto de criterios y recomendaciones en materia de seguridad, conservación y normalización de la información, los formatos y las aplicaciones que deberán tener en cuenta las Administraciones Públicas para la toma de decisiones tecnológicas que garanticen la interoperabilidad.',
        keyPoints: [
          'Principios específicos del ENI (art. 4): (1) La interoperabilidad como cualidad integral desde la concepción, (2) Carácter multidimensional (organizativa, semántica y técnica, además de la dimensión temporal de conservación), (3) Enfoque de soluciones multilaterales, (4) Uso de estándares abiertos (y complementariamente de uso generalizado), (5) Reutilización y transferencia de tecnología (Centro de Transferencia de Tecnología CTT, licencias EUPL), (6) Enfoque de servicios comunes.',
          '4 Dimensiones de la interoperabilidad (Marco Europeo EIF / ENI): Organizativa (alineamiento de procesos administrativos y acuerdos entre AAPP), Semántica (significado preciso e inequívoco de datos e intercambio mediante vocabularios/esquemas XML/RDF comunes), Técnica (conexión física/lógica, protocolos, seguridad Red SARA, formatos) y Temporal (conservación y acceso a lo largo del ciclo de vida, art. 21-23 ENI).',
          'Infraestructuras comunes de la AGE/AAPP: Red SARA (red troncal segura de comunicaciones), DIR3 (Directorio Común de Unidades Orgánicas y Oficinas), SIA (Sistema de Información Administrativa de procedimientos), SIR (Sistema de Interconexión de Registros sobre SICRES), SCSP / Plataforma de Intermediación de Datos (art. 28 Ley 39/2015 "once-only"), @firma / VALIDe y Cl@ve.',
        ],
      },
      {
        title: '2. Catálogo completo de Normas Técnicas de Interoperabilidad (NTIs)',
        content:
          'La Disposición Adicional 1ª del RD 4/2010 desarrolla el ENI mediante Normas Técnicas de Interoperabilidad de obligado cumplimiento.',
        table: {
          headers: ['NTI', 'Contenido técnico clave (ENI)', 'Detalles habituales de examen'],
          rows: [
            ['Catálogo de estándares', 'Formatos admitidos por dominio (documento, imagen, firma, audio, vídeo, compresión)', 'PDF/A, ODF, OOXML, XML, PNG/JPEG/TIFF, UTF-8; principio de estándar abierto'],
            ['Documento electrónico', 'Componentes: Contenido + Firma(s) + Metadatos mínimos obligatorios (ENI)', 'Identificador único, órgano, fecha captura, origen (ciudadano/Admón), estado elaboración, formato, tipo documental'],
            ['Expediente electrónico', 'Documentos + Índice electrónico firmado + Metadatos + Estructura carpetas', 'Índice electrónico garantiza integridad y orden foliado de los documentos incluidos'],
            ['Digitalización de documentos', 'Requisitos de imagen fiel de papel a electrónico (resolución mínima, metadatos)', 'Resolución mínima 200 ppp (color/escala grises/B&N según caso); firma del digitalizador'],
            ['Copiado auténtico y conversión', 'Procedimientos de copia electrónica auténtica (papel->elec, elec->papel con CSV, elec->elec)', 'Incluye metadato de tipo de copia, órgano que la expide y código seguro de verificación (CSV) en papel'],
            ['Política de firma y certificados', 'Formatos XAdES, CAdES, PAdES; niveles BES/EPES/T/C/X/XL/A (y perfiles B-LT-LTA)', 'Define validación, sellado de tiempo y conservación de firmas'],
            ['Política de gestión de documentos', 'Directrices para crear, capturar, clasificar, valorar, conservar y eliminar documentos', 'Base para las políticas propias de cada Administración (ej. Política JA)'],
            ['Protocolos de intermediación de datos', 'Especificación SCSP (Sustitución de Certificados en Soporte Papel) vía XML/SOAP/REST', 'Permite consultar datos en poder de otras AAPP (DGT, AEAT, INE, TGSS) con consentimiento/base legal'],
            ['Modelo datos asientos registrales (SICRES)', 'SICRES 3.0 (y evolución SICRES 4.0) para intercambio registral entre oficinas (SIR)', 'Estandariza el intercambio de asientos y anexos entre registros electrónicos'],
            ['Conexión a la Red SARA', 'Requisitos técnicos y de seguridad para interconectarse a la Red SARA', 'Puntos de presencia, direccionamiento, cifrado y acuerdos de nivel'],
            ['Modelos de datos comunes', 'Reglas para definir esquemas XSD/XML compartidos de datos troncales (persona, dirección)', 'Evita incompatibilidades semánticas entre aplicaciones'],
            ['Reutilización recursos información (NTI-RISP)', 'Condiciones de publicación de datos abiertos y metadatos DCAT-AP / URIs persistentes', 'Impulsa formatos procesables por máquina (CSV, JSON, RDF) y licencias abiertas'],
          ],
        },
      },
      {
        title: '3. Política de gestión de documentos electrónicos de la Junta de Andalucía y @rchivA',
        content:
          'En cumplimiento de la NTI de Política de Gestión de Documentos Electrónicos y del art. 46 de la Ley 39/2015 (Archivo Electrónico Único), la Junta de Andalucía dispone de su propia Política de Gestión de Documentos Electrónicos (PGDE-JA) y de la plataforma corporativa @rchivA.',
        keyPoints: [
          'PGDE-JA: define gobernanza documental, cuadro de clasificación funcional de series documentales, tablas de valoración documental (Comisión Andaluza de Valoración y Acceso a los Documentos), captura en origen con metadatos ENI ampliados al perfil autonómico (Esquema de Metadatos de la Junta de Andalucía - EMJA), conservación y expurgo reglado.',
          'Sistema @rchivA: plataforma corporativa de Archivo Electrónico Único de la Junta de Andalucía implementada bajo arquitectura de servicios horizontales, orientada a la custodia segura, interoperabilidad ENI-e, validación de formatos de preservación (PDF/A), gestión del ciclo vital completo (archivo de gestión -> archivo central/intermedio -> archivo histórico) y refirmado longevo de expedientes y documentos electrónicos.',
        ],
      },
    ],
    andalusiaSpecifics:
      'La Junta de Andalucía es referente en reutilización e interoperabilidad con su ecosistema de servicios horizontales integrados bajo MADEJA: @rchivA (archivo electrónico único), @ries (registro de entrada/salida conectado a SIR/SICRES), @firma y Port@firmas (firma electrónica), Notific@ (notificaciones electrónicas), Carpeta Ciudadana, el Sistema de Verificación de Datos de la Junta de Andalucía (SCD-JA) conectado a la Plataforma de Intermediación de Datos (PID/SCSP) del Estado y la Plataforma de Contratación y Tramitación (Trewa/Wanda).',
    examTrapsAndHighYield: [
      'TRAMPA DIGITALIZACIÓN NTI: La resolución mínima exigida por la NTI de Digitalización de Documentos es de 200 píxeles por pulgada (ppp) — cuidado con opciones trampa de 150 ppp o 300 ppp como mínimo obligatorio.',
      'TRAMPA EXPEDIENTE ELECTRÓNICO NTI: Lo que se firma para garantizar la integridad inmutable del conjunto de documentos de un expediente electrónico es su ÍNDICE ELECTRÓNICO (art. 70.2 Ley 39/2015 y NTI Expediente), no necesariamente un único PDF concatenado.',
      'DIMENSIONES ENI: Organizativa, Semántica, Técnica (y Temporal de conservación). Nunca "jurídica" como dimensión principal del RD 4/2010 (el marco europeo EIF sí incluye interoperabilidad legal, pero en el texto literal del RD 4/2010 las tres dimensiones del art. 6-11 son Organizativa, Semántica y Técnica más conservación).',
      'SCSP / INTERMEDIACIÓN: El protocolo español de intercambio de datos entre AAPP para eliminar el certificado en papel (art. 28 Ley 39/2015) se llama SCSP (Sustitución de Certificados en Soporte Papel).',
      'EUPL: La licencia recomendada por el art. 16 del ENI para liberar software reutilizable en el CTT de las Administraciones Públicas es la European Union Public Licence (EUPL).',
    ],
    flashcards: [
      {
        front: '¿Qué resolución mínima exige la NTI de Digitalización de Documentos?',
        back: '200 píxeles por pulgada (ppp) tanto para blanco y negro como para escala de grises o color.',
      },
      {
        front: '¿Qué componentes integran un Documento Electrónico y un Expediente Electrónico según sus respectivas NTIs?',
        back: 'Documento: Contenido + Firma(s) + Metadatos mínimos obligatorios ENI. Expediente: Documentos electrónicos + Índice electrónico firmado + Metadatos + Estructura interna.',
      },
      {
        front: '¿Qué es el sistema @rchivA en la Junta de Andalucía?',
        back: 'Es la plataforma corporativa de Archivo Electrónico Único de la Junta de Andalucía que garantiza la custodia, interoperabilidad ENI, preservación a largo plazo y gestión del ciclo de vida de documentos y expedientes electrónicos.',
      },
      {
        front: '¿Qué norma técnica regula el intercambio de asientos registrales entre oficinas de registro (SIR)?',
        back: 'La NTI de Modelo de Datos para el intercambio de asientos entre las Entidades Registrales (SICRES 3.0 / evolución SICRES 4.0).',
      },
    ],
    essayOutline: {
      introduction:
        'Presentar la interoperabilidad (RD 4/2010) como el principio habilitante de la Administración sin papeles y del principio "una sola vez" (once-only), permitiendo que distintos órganos y niveles territoriales intercambien datos y expedientes con validez jurídica.',
      epigraphs: [
        {
          epigraph: '1. Esquema Nacional de Interoperabilidad (RD 4/2010): principios, dimensiones y servicios comunes',
          suggestedMinutes: 25,
          maxPoints: 8,
          mustInclude: [
            'Principios específicos (art. 4) y enfoque de estándares abiertos / reutilización (CTT, EUPL)',
            'Dimensiones organizativa, semántica, técnica y temporal',
            'Infraestructuras comunes: Red SARA, DIR3, SIA, SIR, SCSP/PID, @firma',
          ],
        },
        {
          epigraph: '2. Las Normas Técnicas de Interoperabilidad (NTIs)',
          suggestedMinutes: 30,
          maxPoints: 11,
          mustInclude: [
            'Documento electrónico (contenido, firma, metadatos) y Expediente electrónico (índice firmado)',
            'Digitalización (200 ppp), Copiado auténtico/CSV y Política de firma (XAdES/CAdES/PAdES)',
            'Política de gestión documental, Catálogo estándares, Red SARA, SICRES 3.0/4.0, SCSP, Modelos datos comunes y NTI-RISP',
          ],
        },
        {
          epigraph: '3. Política de Gestión de Documentos Electrónicos de la Junta de Andalucía',
          suggestedMinutes: 15,
          maxPoints: 6,
          mustInclude: [
            'Gobernanza, cuadro de clasificación, valoración documental y perfil de metadatos EMJA',
          ],
        },
        {
          epigraph: '4. El Archivo Electrónico Único corporativo: @rchivA',
          suggestedMinutes: 10,
          maxPoints: 5,
          mustInclude: [
            'Integración con tramitadores (@ries, Trewa, Port@firmas)',
            'Custodia segura, formatos de preservación (PDF/A) y refirmado longevo',
          ],
        },
      ],
      andalusiaHook:
        'Desarrollar ampliamente la PGDE-JA, el esquema de metadatos EMJA y el sistema @rchivA como archivo electrónico único conectado a los servicios horizontales de la Junta de Andalucía.',
      conclusion:
        'Recalcar que el ENI y @rchivA transforman los documentos aislados en activos jurídicos interoperables y preservables a lo largo de décadas.',
      oralDeliveryTips: [
        'Agrupa las 12 NTIs en bloques lógicos (Documentales, Firma/Copia, Datos/Interconexión, Estándares/RISP) para no olvidarte ninguna.',
        'Cita cifras exactas memorables: RD 4/2010, 200 ppp en digitalización, art. 46 Ley 39/2015 de archivo electrónico único.',
      ],
    },
  },
  {
    id: 'E43',
    code: 43,
    part: 'especifico',
    block: 'B5 · Interoperabilidad, Automatización y Sistemas JA',
    officialTitle:
      'Automatización de procesos: RPA, procesamiento inteligente de documentos (IDP), BPM/BPMS, Process Mining, hiperautomatización y Servicio Corporativo RPA de la ADA',
    examWeight: 'ALTA',
    estimatedStudyMinutes: 85,
    executiveSummary:
      'La automatización inteligente es una de las líneas de mayor retorno operativo en las Administraciones Públicas para aliviar la carga burocrática repetitiva en la gestión de subvenciones, nóminas, expedientes masivos y comprobaciones interadministrativas. El tema cubre la Automatización Robótica de Procesos (RPA: bots atendidos frente a desatendidos, orquestadores), el Procesamiento Inteligente de Documentos (IDP: OCR + NLP + modelos multimodales + human-in-the-loop), la diferencia estructural y complementariedad con BPM/BPMS, la Minería de Procesos (Process Mining: descubrimiento, conformidad y mejora sobre logs reales), el concepto integrador de Hiperautomatización y la iniciativa real de la Junta de Andalucía mediante el Servicio Corporativo de RPA de la Agencia Digital de Andalucía (ADA).',
    normativeAndStandards: [
      'Ley 39/2015 y Ley 40/2015 (art. 41: Actuación Administrativa Automatizada y Sello de Órgano)',
      'Reglamento (UE) 2024/1689 (AI Act — obligaciones si la automatización incorpora toma de decisiones de alto riesgo)',
      'OMG BPMN 2.0.2 (modelado de procesos en BPMS)',
      'IEEE 1849 (Estándar XES - eXtensible Event Stream para Process Mining)',
      'Directrices del Servicio Corporativo de RPA de la Agencia Digital de Andalucía (ADA) y ENS RD 311/2022',
    ],
    sections: [
      {
        title: '1. RPA (Robotic Process Automation) e IDP (Intelligent Document Processing)',
        content:
          'RPA permite automatizar tareas repetitivas basadas en reglas imitando la interacción humana sobre interfaces de usuario (UI) o invocando APIs sin necesidad de modificar sistemas heredados ("automatización no invasiva"). Cuando el flujo involucra documentos no estructurados (PDF escaneados, facturas, certificados), se acopla IDP.',
        keyPoints: [
          'Bots RPA Atendidos (Attended) vs Desatendidos (Unattended): los atendidos residen en el puesto del funcionario y se disparan bajo demanda como asistentes; los desatendidos se ejecutan autónomamente 24×7 en servidores virtuales gobernados por un Orquestador central (colas de trabajo, planificación cron, bóveda de credenciales cifradas y logs de auditoría).',
          'Criterios de idoneidad RPA: alto volumen transaccional, tareas repetitivas basadas en reglas explícitas, entradas digitales estructuradas y aplicaciones estables con UI poco cambiante (si existen APIs limpias, preferir integración API/backend antes que screen scraping frágil).',
          'IDP (Intelligent Document Processing): evoluciona del OCR clásico (basado en plantillas rígidas) combinando OCR avanzado, Visión por Computador, NLP y LLMs para clasificar automáticamente documentos adjuntos, extraer entidades clave (NIF, IBAN, importes, fechas) con índice de confianza y derivar a validación humana (Human-in-the-Loop) únicamente los campos dudosos.',
        ],
      },
      {
        title: '2. BPM/BPMS, Process Mining e Hiperautomatización',
        content:
          'Automatizar un proceso ineficiente sin entenderlo ni optimizarlo solo genera ineficiencia más rápida. Aquí convergen BPMS, Process Mining e Hiperautomatización.',
        table: {
          headers: ['Tecnología', 'Objeto y enfoque principal', 'Diferencia clave frente a las demás'],
          rows: [
            ['RPA', 'Automatización de tareas concretas repetitivas a nivel de UI/API', 'Nivel tarea (micro); no rediseña el flujo de extremo a extremo ni gestiona tareas humanas largas'],
            ['BPM / BPMS', 'Orquestación end-to-end de procesos de negocio (humanos + servicios)', 'Nivel proceso completo (macro) usando BPMN 2.0, reglas de negocio (DMN) y bandejas de tramitación'],
            ['IDP', 'Comprensión y extracción de datos de documentos no estructurados', 'Convierte documentos (PDF/imagen) en JSON estructurado consumible por RPA/BPMS'],
            ['Process Mining', 'Análisis empírico de logs reales (XES/CSV) de sistemas transaccionales', 'Descubre el proceso REAL ("as-is" con cuellos de botella y variantes), verifica conformidad y simula mejoras'],
          ],
        },
        keyPoints: [
          'Fases de Process Mining (Wil van der Aalst): (1) Discovery (generar automáticamente el modelo BPMN/red de Petri real desde los Event Logs compuestos por Case ID, Activity y Timestamp), (2) Conformance Checking (comparar log real frente al modelo normativo para hallar desviaciones), (3) Enhancement (enriquecer y optimizar tiempos/costes).',
          'Hiperautomatización (término Gartner): estrategia disciplinada de combinar múltiples herramientas — RPA, BPMS, iPaaS, IDP, Process Mining, IA/ML y reglas de decisión — para automatizar de extremo a extremo todo proceso susceptible de ello con gobierno centralizado.',
        ],
      },
      {
        title: '3. Marco jurídico (Actuación Automatizada) e iniciativas en la Junta de Andalucía',
        content:
          'En la Administración Pública, un robot software que produce resoluciones o trámites jurídicos frente a terceros no puede operar con credenciales personales de un funcionario, sino bajo el régimen de Actuación Administrativa Automatizada.',
        keyPoints: [
          'Art. 41 Ley 40/2015: exige determinar previamente el órgano competente para la definición de especificaciones, programación, mantenimiento, supervisión y control de calidad, así como el órgano responsable a efectos de impugnación, utilizando Sello Electrónico de Órgano o Código Seguro de Verificación (CSV).',
          'Servicio Corporativo RPA de la Agencia Digital de Andalucía (ADA): plataforma horizontal centralizada y multitenant para todas las Consejerías y Agencias de la Junta (construida sobre plataforma empresarial líder con orquestador centralizado y granja de bots desatendidos en infraestructura corporativa bajo ENS). Cubre el ciclo completo desde la detección/valoración de procesos candidatos hasta el desarrollo, despliegue y monitorización 24×7, con casos de éxito en ayudas y subvenciones masivas, verificación documental, gestión tributaria/económica (GIRO) y recursos humanos.',
        ],
      },
    ],
    andalusiaSpecifics:
      'La Junta de Andalucía cuenta con uno de los proyectos más consolidados del sector público español: el Servicio Corporativo de Automatización Robótica de Procesos (RPA) de la ADA, que combina un Centro de Excelencia (CoE) de automatización, infraestructura corporativa compartida de bots desatendidos integrados con GIRO, SIRhUS, @ries, Notific@ y @rchivA, y la incorporación progresiva de capacidades IDP (lectura inteligente de facturas, certificados y solicitudes) e integración con plataformas BPMS corporativas (Wanda/Trewa).',
    examTrapsAndHighYield: [
      'TRAMPA RPA CREDENCIALES: En una AAPP, cuando un bot RPA ejecuta un acto administrativo automatizado con efectos jurídicos (art. 41 Ley 40/2015), NO debe firmar con certificado personal de un empleado público, sino mediante Sello Electrónico de Administración Pública o CSV.',
      'TRAMPA PROCESS MINING LOGS MÍNIMOS: Para aplicar Process Mining sobre un log de eventos (ej. formato XES) son obligatorios al menos TRES atributos por registro: (1) Case ID (identificador del expediente/caso), (2) Activity (actividad/evento ocurrido) y (3) Timestamp (marca temporal).',
      'RPA vs BPMS: RPA NO sustituye a un BPMS; BPMS orquesta el proceso de extremo a extremo combinando tareas humanas, reglas y APIs, mientras RPA actúa como un "brazo ejecutor" ideal para integrar sistemas legados sin API o automatizar sub-tareas repetitivas.',
      'BOT ATENDIDO vs DESATENDIDO: Los bots atendidos se ejecutan en la estación de trabajo del usuario bajo su disparo; los desatendidos corren en servidor/VDI programados por el Orquestador.',
    ],
    flashcards: [
      {
        front: '¿Qué 3 campos mínimos necesita un Event Log para aplicar Process Mining?',
        back: 'Case ID (identificador de caso/expediente), Activity (nombre de la actividad) y Timestamp (marca de tiempo de ejecución).',
      },
      {
        front: '¿Cuáles son los 3 tipos fundamentales de Process Mining?',
        back: 'Discovery (descubrimiento del modelo real desde logs), Conformance Checking (comprobación de conformidad frente al modelo teórico) y Enhancement (mejora/optimización del modelo).',
      },
      {
        front: '¿Qué diferencia existe entre bots RPA atendidos y desatendidos?',
        back: 'Los atendidos trabajan en el equipo del usuario bajo su activación como asistente; los desatendidos se ejecutan de forma autónoma en servidores virtuales gestionados por un Orquestador central.',
      },
      {
        front: '¿Qué exige el art. 41 de la Ley 40/2015 para la Actuación Administrativa Automatizada mediante RPA/BPMS?',
        back: 'Establecer previamente los órganos competentes de definición/mantenimiento/supervisión/control de calidad e impugnación, y emplear firma mediante Sello Electrónico de Administración Pública o CSV.',
      },
    ],
    essayOutline: {
      introduction:
        'Contextualizar la automatización inteligente y la hiperautomatización como palancas clave de eficiencia administrativa, reducción de tiempos de tramitación y eliminación de tareas repetitivas sin valor añadido.',
      epigraphs: [
        {
          epigraph: '1. RPA (atendido/desatendido) e IDP',
          suggestedMinutes: 20,
          maxPoints: 8,
          mustInclude: [
            'Arquitectura RPA: bots atendidos vs desatendidos, orquestador y criterios de idoneidad',
            'IDP: OCR + NLP/LLM + Human-in-the-Loop para documentos no estructurados',
          ],
        },
        {
          epigraph: '2. BPM/BPMS, Process Mining e Hiperautomatización',
          suggestedMinutes: 25,
          maxPoints: 9,
          mustInclude: [
            'Complementariedad RPA vs BPMS (BPMN 2.0)',
            'Process Mining: logs (Case ID, Activity, Timestamp) y Discovery / Conformance / Enhancement',
            'Concepto integrador de Hiperautomatización',
          ],
        },
        {
          epigraph: '3. Marco jurídico en las AAPP (Ley 40/2015 y AI Act)',
          suggestedMinutes: 15,
          maxPoints: 6,
          mustInclude: [
            'Actuación Administrativa Automatizada (art. 41 Ley 40/2015, sello electrónico/CSV)',
            'Consideraciones de privacidad (RGPD art. 22) y riesgo (AI Act)',
          ],
        },
        {
          epigraph: '4. El Servicio Corporativo RPA de la Junta de Andalucía (ADA)',
          suggestedMinutes: 20,
          maxPoints: 7,
          mustInclude: [
            'Centro de Excelencia y plataforma compartida de la ADA',
            'Integración con sistemas corporativos (GIRO, SIRhUS, @ries, @rchivA) y casos de éxito en subvenciones',
          ],
        },
      ],
      andalusiaHook:
        'Profundizar en el Servicio Corporativo de RPA de la Agencia Digital de Andalucía (ADA), destacando su modelo centralizado de gobierno, ahorro de horas de tramitación y evolución hacia IDP e hiperautomatización.',
      conclusion:
        'Recalcar que automatizar con éxito exige primero descubrir y simplificar el proceso (Process Mining / simplificación administrativa) antes de robotizarlo, garantizando siempre trazabilidad jurídica y seguridad ENS.',
      oralDeliveryTips: [
        'Deja clara la tríada necesaria para Process Mining: Case ID, Activity, Timestamp.',
        'La conexión entre RPA e art. 41 de la Ley 40/2015 (actuación automatizada y sello de órgano) aporta un plus jurídico muy valorado por el tribunal.',
      ],
    },
  },
  {
    id: 'E44',
    code: 44,
    part: 'especifico',
    block: 'B5 · Interoperabilidad, Automatización y Sistemas JA',
    officialTitle:
      'Arquitecturas y estándares corporativos de la Junta de Andalucía en el desarrollo de sistemas de información: MADEJA, integración horizontal, seguridad, calidad y migración',
    examWeight: 'MUY ALTA',
    estimatedStudyMinutes: 100,
    executiveSummary:
      'Tema propiamente autonómico de altísima rentabilidad en las oposiciones de la Junta de Andalucía (tanto para test como para el 2º ejercicio y el supuesto práctico). El candidato debe dominar MADEJA (Marco de Desarrollo de la Junta de Andalucía), su estructura de pautas y guías metodológicas, el stack tecnológico corporativo de referencia (Java/Spring Boot, Angular/TypeScript, PostgreSQL/Oracle, APIs OpenAPI), las pautas de arquitectura modular y desacoplada, los requisitos obligatorios de calidad y seguridad (SonarQube, ENS, RGPD, RD 1112/2018), el catálogo completo de Servicios Horizontales Corporativos de la ADA con los que todo aplicativo debe integrarse en lugar de reinventar soluciones (@firma, Port@firmas, Notific@, @ries, @rchivA, Cl@ve, SCD-JA, GIRO, SIRhUS, Trewa/Wanda) y los lineamientos para migrar aplicaciones legadas hacia los estándares actuales.',
    normativeAndStandards: [
      'MADEJA (Marco de Desarrollo de la Junta de Andalucía — Agencia Digital de Andalucía / Portal de la Junta de Andalucía)',
      'Decreto 128/2021, de 30 de marzo, por el que se crean los estatutos de la Agencia Digital de Andalucía (ADA)',
      'Decreto 622/2019, de 27 de diciembre, de administración electrónica, simplificación de procedimientos y racionalización organizativa de la Junta de Andalucía',
      'Decreto 1/2011 de política de seguridad TIC en la Junta de Andalucía y ENS (RD 311/2022)',
      'Catálogo de Servicios Corporativos Horizontales y Herramientas de la Junta de Andalucía',
    ],
    sections: [
      {
        title: '1. ¿Qué es MADEJA? Objetivos, estructura y ciclo de vida corporativo',
        content:
          'MADEJA (Marco de Desarrollo de la Junta de Andalucía) es el conjunto de directrices, pautas técnicas, herramientas y estándares que homogeneizan la construcción, evolución y mantenimiento de los sistemas de información en la Administración de la Junta de Andalucía, garantizando calidad, mantenibilidad, seguridad, interoperabilidad y reutilización entre Consejerías y Agencias.',
        keyPoints: [
          'Objetivos clave: (1) Estandarizar tecnologías y arquitecturas entre proveedores externos e internos en los contratos LCSP, (2) Evitar la fragmentación técnica y la dependencia excesiva de un único contratista (vendor lock-in), (3) Asegurar calidad de código, accesibilidad y cumplimiento normativo (ENS, ENI, RGPD) antes de pasar a producción, (4) Fomentar el uso obligatorio de Servicios Horizontales Corporativos.',
          'Estructura documental de MADEJA: se organiza en áreas de conocimiento / disciplinas que abarcan Gestión de Proyectos y Metodología (convivencia de entregables Métrica v3 con iteraciones ágiles), Arquitectura y Diseño (pautas de capas, APIs REST, microservicios, front-end), Seguridad y Privacidad (OWASP, ENS, RGPD), Usabilidad y Accesibilidad, Calidad y Pruebas, y Despliegue/Operación (CI/CD y entornos).',
        ],
      },
      {
        title: '2. Pautas tecnológicas de arquitectura, calidad, seguridad y accesibilidad',
        content:
          'MADEJA define un catálogo tecnológico homologado que simplifica el soporte corporativo en los CPDs y nube privada de la ADA.',
        keyPoints: [
          'Stack tecnológico de referencia: Back-end en Java LTS (Spring Boot / Spring Framework / Spring Security, JPA/Hibernate, Maven/Gradle, APIs REST documentadas con OpenAPI); Front-end en Angular / TypeScript con librerías de componentes corporativos y diseño responsive conforme a la guía de estilo institucional de la Junta; Bases de datos corporativas (PostgreSQL como referente open source estratégico junto a Oracle en sistemas corporativos heredados/transaccionales).',
          'Calidad y CI/CD: repositorios Git corporativos, integración continua (GitLab CI / Jenkins), registro de artefactos/contenedores (Nexus/Harbor) y paso obligatorio por SonarQube corporativo verificando el umbral de Quality Gate (deuda técnica, bugs, code smells, cobertura de pruebas y vulnerabilidades) antes de promocionar a PRE/PRO.',
          'Seguridad y Privacidad por defecto: prohibición de credenciales hardcodeadas, uso de autenticación federada corporativa (OIDC/SAML2 con Cl@ve / AD corporativo / @firma), análisis SAST/SCA, registros de auditoría conforme a ENS (`op.exp.8`) y prohibición estricta de datos personales reales en DEV/PRE.',
          'Accesibilidad y Usabilidad: cumplimiento obligatorio de UNE-EN 301549 / WCAG 2.1-2.2 nivel AA (RD 1112/2018) e identidad visual corporativa unificada.',
        ],
      },
      {
        title: '3. Integración con Servicios Horizontales Corporativos y migración de componentes',
        content:
          'Uno de los mandatos más estrictos de MADEJA y del Decreto 622/2019 es el principio de reutilización obligatoria: ninguna aplicación departamental debe desarrollar su propio registro, portafirmas, notificadora o archivo.',
        table: {
          headers: ['Servicio Horizontal JA', 'Función corporativa', 'Equivalente / Estándar relacionado'],
          rows: [
            ['@firma / Cliente @firma / Cl@ve', 'Autenticación y firma electrónica ciudadana y de empleados públicos', 'eIDAS, XAdES/CAdES/PAdES, SAML2/OIDC'],
            ['Port@firmas', 'Circuito interno de firma y visto bueno electrónico para cargos y empleados públicos', 'Flujos paralelos/en cascada, sello órgano'],
            ['@ries', 'Registro de Entrada y Salida unificado de la Junta de Andalucía', 'Conectado a SIR / SICRES 3.0'],
            ['Notific@', 'Sistema de notificaciones y comunicaciones electrónicas fehacientes', 'Comparecencia en Sede / DEHú'],
            ['@rchivA', 'Archivo Electrónico Único de documentos y expedientes electrónicos', 'ENI, PGDE-JA, OAIS, PDF/A'],
            ['SCD-JA (Plataforma Intermediación)', 'Verificación y consulta de datos entre Administraciones sin pedir papeles al ciudadano', 'Protocolo SCSP / PID Estatal (art. 28 Ley 39/2015)'],
            ['Trewa / Wanda', 'Motores corporativos de tramitación electrónica de expedientes (BPMN)', 'Carpeta Ciudadana / Sede Electrónica General'],
            ['GIRO y SIRhUS', 'ERP económico-financiero (GIRO) y gestión de RRHH/nóminas (SIRhUS)', 'Integración mediante servicios web / APIs corporativas'],
          ],
        },
        keyPoints: [
          'Migración y evolución de componentes: MADEJA establece guías de transición desde sistemas heredados (JEE antiguos con Struts/JSF/JSP, SOAP monolítico, servidores WebLogic/JBoss antiguos, Java 8) hacia microservicios Spring Boot y clientes Angular contenerizados desplegables en la plataforma OpenShift/Kubernetes corporativa, aplicando adaptación progresiva (Strangler Fig), desacoplamiento mediante API Gateway y sustitución de librerías obsoletas sin soporte.',
        ],
      },
    ],
    andalusiaSpecifics:
      'Todo el tema versa específicamente sobre la arquitectura corporativa de la Junta de Andalucía. Resulta clave relacionar MADEJA con la consolidación orgánica producida por el Decreto 128/2021 (Agencia Digital de Andalucía - ADA) y el Decreto 622/2019 (que ordena la racionalización de aplicaciones, el punto único de acceso en Sede Electrónica General y la reutilización de servicios comunes), así como conocer la nomenclatura exacta de los servicios corporativos (@firma, Port@firmas, @ries, Notific@, @rchivA, Trewa, Wanda, SCD-JA, GIRO, SIRhUS).',
    examTrapsAndHighYield: [
      'TRAMPA NOMBRES SERVICIOS HORIZONTALES JA: No confundir `@ries` (Registro de Entrada y Salida) con `@rchivA` (Archivo Electrónico Único), ni `@firma` (validación/firma criptográfica) con `Port@firmas` (portafirmas de flujos internos de autoridades/empleados).',
      'OBLIGACIÓN DE REUTILIZACIÓN: Según MADEJA y el Decreto 622/2019, está prohibido construir módulos ad-hoc de registro, firma, notificación o archivo cuando existen los servicios horizontales corporativos de la Junta.',
      'STACK FRONT Y BACK MADEJA ACTUAL: Front-end de referencia = Angular (TypeScript); Back-end de referencia = Java (Spring Boot); BD open source prioritaria = PostgreSQL.',
      'CALIDAD OBLIGATORIA: Un despliegue a producción requiere superar las Quality Gates definidas en el SonarQube corporativo y cumplir WCAG AA + ENS.',
      'MIGRACIÓN LEGACY: Se desaconsejan migraciones "Big Bang"; MADEJA promueve contenerización, sustitución progresiva de frontends JSP/JSF a Angular mediante APIs REST/OpenAPI y evolución hacia Java LTS.',
    ],
    flashcards: [
      {
        front: '¿Qué es MADEJA y qué organismo lo impulsa en la Junta de Andalucía?',
        back: 'Es el Marco de Desarrollo de la Junta de Andalucía que estandariza metodologías, arquitectura tecnológica, calidad, seguridad e integración horizontal; está gobernado por la Agencia Digital de Andalucía (ADA).',
      },
      {
        front: '¿Para qué sirven @ries, @rchivA, Notific@ y Port@firmas en la Junta de Andalucía?',
        back: '@ries: registro electrónico E/S; @rchivA: archivo electrónico único; Notific@: notificaciones electrónicas; Port@firmas: circuito interno de firma electrónica de empleados y cargos.',
      },
      {
        front: '¿Cuál es el stack tecnológico principal recomendado por MADEJA para nuevas aplicaciones web?',
        back: 'Front-end en Angular (TypeScript) y Back-end en Java con Spring Boot (APIs REST/OpenAPI, JPA/Hibernate), con PostgreSQL como SGBD open source de referencia y despliegue contenerizado.',
      },
      {
        front: '¿Qué es SCD-JA (Sistema de Comunicación/Verificación de Datos de la Junta)?',
        back: 'El servicio horizontal de intermediación de datos de la Junta de Andalucía que interconecta aplicaciones autonómicas con la Plataforma de Intermediación del Estado (SCSP) para evitar pedir documentos al ciudadano (art. 28 Ley 39/2015).',
      },
    ],
    essayOutline: {
      introduction:
        'Presentar MADEJA como el estándar vertebrador de la ingeniería del software pública en Andalucía, clave para evitar la dispersión tecnológica, garantizar la calidad contractual y materializar los mandatos del Decreto 622/2019 y la ADA.',
      epigraphs: [
        {
          epigraph: '1. MADEJA: concepto, objetivos, gobernanza (ADA) y metodología',
          suggestedMinutes: 15,
          maxPoints: 6,
          mustInclude: [
            'Definición y objetivos (homogeneización, calidad, evitar vendor lock-in)',
            'Relación con Decreto 128/2021 (ADA) y Decreto 622/2019',
            'Convivencia Métrica v3 y prácticas ágiles',
          ],
        },
        {
          epigraph: '2. Pautas de arquitectura, stack tecnológico, calidad, seguridad y accesibilidad',
          suggestedMinutes: 25,
          maxPoints: 9,
          mustInclude: [
            'Stack corporativo: Java/Spring Boot, Angular/TS, PostgreSQL/Oracle, OpenAPI',
            'Calidad y CI/CD: Git, SonarQube (Quality Gates), pruebas automatizadas',
            'Seguridad (ENS, OIDC/Cl@ve, sin datos reales en DEV/PRE) y Accesibilidad (RD 1112/2018 WCAG AA)',
          ],
        },
        {
          epigraph: '3. Integración obligatoria con Servicios Horizontales Corporativos',
          suggestedMinutes: 25,
          maxPoints: 9,
          mustInclude: [
            '@firma, Port@firmas, Cl@ve',
            '@ries, Notific@, @rchivA y SCD-JA (SCSP)',
            'Tramitadores (Trewa/Wanda) y corporativos (GIRO, SIRhUS)',
          ],
        },
        {
          epigraph: '4. Migración de componentes y modernización de sistemas legados',
          suggestedMinutes: 15,
          maxPoints: 6,
          mustInclude: [
            'Transición de JSP/JSF/Struts/SOAP hacia Angular + microservicios Spring Boot',
            'Contenerización (OpenShift/Kubernetes) y estrategia incremental (Strangler Fig)',
          ],
        },
      ],
      andalusiaHook:
        'Todo el tema constituye el núcleo práctico de la Junta de Andalucía; ejemplificar con un expediente completo que entra por @ries/Trewa, consulta datos por SCD-JA, se firma en Port@firmas, notifica por Notific@ y archiva en @rchivA.',
      conclusion:
        'Recalcar que MADEJA convierte el conocimiento técnico en activo institucional reutilizable, asegurando la sostenibilidad a largo plazo de todo el parque aplicacional andaluz.',
      oralDeliveryTips: [
        'El recorrido completo del ciclo de vida de un expediente citando en orden @ries -> Trewa/Wanda -> SCD-JA -> Port@firmas -> Notific@ -> @rchivA impresiona muchísimo al tribunal.',
        'Menciona explícitamente el rol de SonarQube y la prohibición de datos reales en DEV/PRE.',
      ],
    },
  },
  {
    id: 'E45',
    code: 45,
    part: 'especifico',
    block: 'B5 · Interoperabilidad, Automatización y Sistemas JA',
    officialTitle:
      'Sistemas CRM y ERP: arquitectura modular, soluciones comerciales y abiertas, integración con GIRO y SIRhUS, y generación de informes a la dirección (BI y OLAP)',
    examWeight: 'ALTA',
    estimatedStudyMinutes: 85,
    executiveSummary:
      'Este tema conecta los grandes sistemas de gestión interna de recursos y relación con el ciudadano/cliente (ERP y CRM) con la explotación analítica y reporting ejecutivo para la alta dirección. En el ámbito del Cuerpo A1.2019 de la Junta de Andalucía es imprescindible conocer la arquitectura modular de un ERP y las tipologías de CRM (operacional, analítico y colaborativo), las plataformas líderes propietarias y open source (SAP S/4HANA, Microsoft Dynamics 365, Odoo, Salesforce), los equivalentes corporativos en la Administración andaluza (GIRO en gestión económico-financiera y SIRhUS en recursos humanos) y el diseño de sistemas de Business Intelligence (BI), almacenamiento multidimensional OLAP (ROLAP, MOLAP, HOLAP, esquemas en estrella y copo de nieve), cuadros de mando integrales (Balanced Scorecard) e informes directivos.',
    normativeAndStandards: [
      'Decreto 622/2019 y normativa presupuestaria/de función pública de la Junta de Andalucía (sistemas GIRO y SIRhUS)',
      'ENS RD 311/2022 y RGPD aplicables a sistemas económico-financieros y de RRHH',
      'Modelo de Cuadro de Mando Integral / Balanced Scorecard (Kaplan y Norton)',
      'Modelado Dimensional (Ralph Kimball) vs Corporativo (Bill Inmon)',
    ],
    sections: [
      {
        title: '1. Sistemas ERP y CRM: arquitectura modular y soluciones del mercado',
        content:
          'Los sistemas ERP (Enterprise Resource Planning) integran sobre una base de datos unificada y modular los procesos internos troncales (finanzas, presupuestos, compras, logística, RRHH), eliminando duplicidades y garantizando trazabilidad contable; los CRM (Customer Relationship Management) gestionan el ciclo completo de relación con clientes o ciudadanos.',
        keyPoints: [
          'Arquitectura ERP: núcleo transaccional común con módulos desacoplados (Finanzas/Contabilidad FI-CO, Presupuesto/Tesorería, Compras/Aprovisionamiento MM, Gestión de Proyectos, RRHH/Nómina HCM) conectados vía APIs/eventos a sistemas satélites. Soluciones: SAP S/4HANA (en memoria HANA, tecnología Fiori), Microsoft Dynamics 365, Oracle Fusion/E-Business Suite y soluciones Open Source como Odoo (Python/PostgreSQL, arquitectura modular abierta muy extendida en pymes y entes instrumentales).',
          'Tipologías de CRM: (1) Operacional (automatiza atención multicanal, casos/incidencias, citas y campañas), (2) Analítico (segmenta perfiles, analiza tiempos de respuesta y satisfacción cruzando con BI) y (3) Colaborativo (sincroniza canales web, teléfono/contact center 012, presencial y mensajería). Soluciones: Salesforce, Dynamics 365 CRM, SuiteCRM / EspoCRM (open source).',
        ],
      },
      {
        title: '2. Los ERP corporativos de la Junta de Andalucía: GIRO y SIRhUS',
        content:
          'Aunque la Administración Pública no usa ERPs comerciales genéricos sin adaptación por la singularidad del Derecho Presupuestario y la Función Pública, la Junta de Andalucía dispone de grandes sistemas transversales equivalentes de obligado uso e integración.',
        keyPoints: [
          'GIRO (Gestión Integral de Recursos Organizativos): plataforma económico-financiera y presupuestaria corporativa de la Junta de Andalucía (sustituyó históricamente a Júpiter en contabilidad/presupuestos). Gestiona elaboración y ejecución presupuestaria (fases A, D, O, K, P), contabilidad pública, tesorería, contratos, ingresos, patrimonio y facturación electrónica (integración con PUEF / FACe). Las aplicaciones sectoriales de subvenciones o contratación deben integrarse mediante servicios web corporativos con GIRO para automatizar reservas de crédito y propuestas de pago.',
          'SIRhUS (Sistema de Información de Recursos Humanos): sistema corporativo integral de gestión de personal y nóminas de la Junta de Andalucía (expediente personal del empleado público, puestos RPT, situaciones administrativas, nóminas, retenciones, compatibilidad y permisos). Se integra con los portales del empleado, sistemas de control horario y plataformas de provisión de puestos/oposiciones.',
          'CRM ciudadano en la Junta: atención multicanal articulada en torno al Teléfono 012 / Ventanilla Electrónica / Carpeta Ciudadana y gestores corporativos de sugerencias, quejas y citas previas.',
        ],
      },
      {
        title: '3. Generación de informes a la dirección: BI, OLAP y Cuadros de Mando',
        content:
          'Los ERP/CRM transaccionales (OLTP) están optimizados para escrituras concurrentes y normalización (3FN), no para consultas agregadas históricas masivas; por ello alimentan sistemas OLAP y herramientas de Business Intelligence (BI) para el soporte a la decisión directiva.',
        table: {
          headers: ['Modelo OLAP', 'Almacenamiento físico', 'Ventajas', 'Inconvenientes'],
          rows: [
            ['ROLAP (Relational OLAP)', 'Tablas relacionales en esquema Estrella o Copo de Nieve', 'Escala a enormes volúmenes de datos sin precalcular todo', 'Mayor latencia en consultas complejas sin agregados'],
            ['MOLAP (Multidimensional OLAP)', 'Cubos multidimensionales propietarios precalculados en memoria/disco', 'Consultas instantáneas (slice, dice, drill-down, roll-up)', 'Explosión combinatoria de almacenamiento ante alta cardinalidad'],
            ['HOLAP (Hybrid OLAP)', 'Agregados resumidos en cubo MOLAP y detalle granular en tablas ROLAP', 'Equilibra velocidad de resumen y profundidad de detalle', 'Mayor complejidad de arquitectura y mantenimiento'],
          ],
        },
        keyPoints: [
          'Esquema en Estrella vs Copo de Nieve (Kimball): ambos tienen una Tabla de Hechos central (métricas cuantitativas aditivas/semiaditivas y claves foráneas) rodeada de Tablas de Dimensiones (tiempo, órgano, consejería, territorio). En Estrella las dimensiones están desnormalizadas (1 nivel, menos JOINs, consultas más rápidas); en Copo de Nieve se normalizan jerarquías (ahorra espacio pero exige más JOINs).',
          'Operaciones OLAP: Roll-up (agregar subiendo jerarquía, ej. provincia -> comunidad), Drill-down (desagregar bajando a mayor detalle), Slice (cortar fijando un valor de una dimensión), Dice (subcubo filtrando varias dimensiones) y Pivot (rotar ejes).',
          'Cuadros de Mando (Dashboards) y Reporting: Cuadro de Mando Integral (Balanced Scorecard: 4 perspectivas — financiera/presupuestaria, ciudadana/cliente, procesos internos y aprendizaje/crecimiento), KPIs estratégicos frente a informes operativos parametrizados (reporting corporativo con JasperReports, Pentaho, Power BI, Apache Superset, MicroStrategy).',
        ],
      },
    ],
    andalusiaSpecifics:
      'El conocimiento de GIRO (gestión económico-financiera y presupuestaria) y SIRhUS (recursos humanos y nóminas) es esencial en Andalucía, tanto para integraciones de aplicaciones departamentales (subvenciones, contratación, tasas) como en supuestos prácticos. Asimismo, en el reporting corporativo de la Junta conviven herramientas como MicroStrategy, Power BI, JasperReports (en PDFs oficiales de tramitación) y Apache Superset dentro de la estrategia abierta de la ADA.',
    examTrapsAndHighYield: [
      'TRAMPA OLTP vs OLAP: Los ERP (como GIRO/SIRhUS) son sistemas OLTP (On-Line Transaction Processing) normalizados en 3FN para integridad transaccional; los Data Warehouses/BI son sistemas OLAP desnormalizados (esquema en estrella) optimizados para lectura analítica masiva.',
      'ESTRELLA vs COPO DE NIEVE: El esquema en Estrella desnormaliza las tablas de dimensiones para reducir el número de JOINs y maximizar el rendimiento de lectura; el Copo de Nieve las normaliza.',
      'OPERACIONES OLAP: No confundir Slice (fija un valor en UNA dimensión, reduciendo la dimensionalidad del cubo) con Dice (filtra rangos/valores en DOS o más dimensiones generando un subcubo).',
      'GIRO vs SIRhUS: GIRO gestiona presupuesto, contabilidad, tesorería y ejecución del gasto/ingreso (sustituyó a Júpiter); SIRhUS gestiona personal, RPT y nóminas de la Junta de Andalucía.',
      'CRM TIPOS: CRM Operacional = front-office/atención/casos; CRM Analítico = minería/segmentación de clientes; CRM Colaborativo = integración omnicanal con el usuario.',
    ],
    flashcards: [
      {
        front: '¿Qué gestionan los sistemas corporativos GIRO y SIRhUS en la Junta de Andalucía?',
        back: 'GIRO gestiona los recursos económico-financieros, presupuestarios y contables; SIRhUS gestiona los recursos humanos, puestos (RPT) y nóminas de la Junta de Andalucía.',
      },
      {
        front: '¿Qué diferencia existe entre un esquema en Estrella y uno en Copo de Nieve en BI?',
        back: 'Ambos giran en torno a una tabla de hechos, pero en Estrella las tablas de dimensiones están desnormalizadas (un único nivel, consultas más rápidas), mientras que en Copo de Nieve se normalizan en subdimensiones jerárquicas.',
      },
      {
        front: '¿Cuáles son las 5 operaciones analíticas típicas sobre un cubo OLAP?',
        back: 'Roll-up (subir nivel de agregación), Drill-down (bajar al detalle), Slice (cortar fijando una dimensión), Dice (seleccionar subcubo por varias dimensiones) y Pivot (rotar ejes de análisis).',
      },
      {
        front: '¿Cuáles son las 4 perspectivas clásicas del Cuadro de Mando Integral (Balanced Scorecard)?',
        back: 'Financiera (presupuestaria en AAPP), Cliente/Ciudadano, Procesos Internos y Aprendizaje y Crecimiento.',
      },
    ],
    essayOutline: {
      introduction:
        'Explicar cómo los sistemas ERP y CRM vertebran la operación administrativa interna y la relación con el ciudadano, mientras que la capa de BI/OLAP transforma sus datos transaccionales en inteligencia directiva.',
      epigraphs: [
        {
          epigraph: '1. Sistemas ERP y CRM: arquitectura modular y soluciones',
          suggestedMinutes: 20,
          maxPoints: 8,
          mustInclude: [
            'Arquitectura modular ERP (finanzas, compras, RRHH) y soluciones (SAP S/4HANA, Dynamics 365, Odoo)',
            'CRM Operacional, Analítico y Colaborativo (Salesforce, Dynamics, SuiteCRM)',
          ],
        },
        {
          epigraph: '2. Los sistemas corporativos de la Junta de Andalucía: GIRO y SIRhUS',
          suggestedMinutes: 20,
          maxPoints: 8,
          mustInclude: [
            'GIRO (gestión económico-financiera y presupuestaria, integración PUEF/facturación)',
            'SIRhUS (gestión de RRHH, RPT y nóminas) e integración API con apps sectoriales',
          ],
        },
        {
          epigraph: '3. Business Intelligence y OLAP',
          suggestedMinutes: 25,
          maxPoints: 8,
          mustInclude: [
            'Diferencia OLTP vs OLAP',
            'ROLAP, MOLAP, HOLAP y modelado dimensional (Estrella vs Copo de Nieve)',
            'Operaciones OLAP: Roll-up, Drill-down, Slice, Dice, Pivot',
          ],
        },
        {
          epigraph: '4. Generación de informes a la dirección y Cuadros de Mando',
          suggestedMinutes: 15,
          maxPoints: 6,
          mustInclude: [
            'Balanced Scorecard (4 perspectivas) y definición de KPIs',
            'Herramientas de reporting y visualización (Power BI, Superset, MicroStrategy, JasperReports)',
          ],
        },
      ],
      andalusiaHook:
        'Integrar de forma natural GIRO, SIRhUS, la factura electrónica (PUEF), la atención ciudadana multicanal (012/Carpeta Ciudadana) y las plataformas BI de la Junta.',
      conclusion:
        'Destacar que conectar la capa transaccional (ERP/CRM) con almacenes analíticos gobernados (BI/OLAP) permite pasar de la gestión reactiva del expediente a la dirección pública basada en evidencias.',
      oralDeliveryTips: [
        'Contrasta nítidamente OLTP (normalizado 3FN, escritura rápida) frente a OLAP (desnormalizado en estrella, agregación rápida).',
        'No confundas GIRO (económico-presupuestario) con SIRhUS (personal y nóminas).',
      ],
    },
  },
];
