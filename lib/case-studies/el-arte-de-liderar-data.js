const elArteDeLiderar = {
  slug: "el-arte-de-liderar",
  meta: {
    cliente: "Grupo Spira",
    año: "2015",
    categoria: "UX · E-Learning · Interaction Design",
    tags: ["Figma", "E-Learning", "Instructional Design"],
  },

  hero: {
    eyebrow: "E-Learning corporativo",
    title: "El Arte de Liderar",
    question:
      "¿Por qué los cursos corporativos están diseñados para completarse y no para recordarse?",
  },

  // Sin MetricsRow — el impacto es cualitativo.
  // Se integra en InsightCallout y en el cierre.

  insightCallout:
    "El e-learning corporativo no está diseñado para generar aprendizaje — está diseñado para certificar cumplimiento. El mayor ajuste no fue de interfaz: fue de modelo. Cambiar la lógica de avanzar sin procesar a explorar, construir y aplicar transforma el curso en una experiencia que deja huella.",

  scopeLine:
    "El proyecto nació como un curso más en una biblioteca de más de 100. Se convirtió en la pieza que demostró que el e-learning corporativo podía funcionar diferente.",

  criterio:
    "El problema no era la interfaz. Era el modelo. La mayoría de cursos corporativos responden a una lógica de eficiencia: contenido plano, navegación lineal, evaluación final. Esto produce un comportamiento claro: avanzar sin procesar, completar sin aprender. La decisión fue no optimizar ese flujo — sino cuestionarlo desde la interacción.",

  // Alimenta ConceptBlock — el componente exclusivo de este caso
  concept: {
    intro: "Aprender liderazgo como construir",
    metafora: "El liderazgo no se consume, se construye.",
    flujoViejo: ["siguiente", "siguiente", "evaluación"],
    flujoNuevo: ["exploración", "construcción", "aplicación"],
    momentos: [
      {
        id: "m1",
        numero: "01",
        titulo: "Piezas",
        subtitulo: "Exploración",
        descripcion:
          "Conceptos base y definiciones presentados como elementos independientes. El usuario elige qué explorar primero — no hay una ruta obligatoria.",
      },
      {
        id: "m2",
        numero: "02",
        titulo: "Ensamblaje",
        subtitulo: "Construcción",
        descripcion:
          "Las piezas exploradas se convierten en habilidades. El progreso es acumulativo y se hace visible en el personaje que el usuario construye.",
      },
      {
        id: "m3",
        numero: "03",
        titulo: "Contexto",
        subtitulo: "Aplicación",
        descripcion:
          "El conocimiento construido se pone a prueba en escenarios situacionales. No se trata de recordar — se trata de decidir.",
      },
    ],
  },

  context: {
    intro:
      "Grupo Spira desarrollaba una biblioteca corporativa con más de 100 cursos genéricos — ventas, liderazgo, habilidades blandas. El valor comercial no estaba en cada curso, sino en el volumen del catálogo.",
    tension: [
      "Lo que se construía: cursos para cumplir.",
      "Lo que se necesitaba: experiencias que se recuerden.",
    ],
    closing:
      "El patrón dominante era claro: contenidos genéricos, bajo nivel de profundidad, experiencia tipo presentación. Cambiar ese patrón no era solo un reto de diseño — era un reto de convicción frente al modelo que el negocio ya conocía y aceptaba.",
  },

  // Restricciones reencuadradas como decisiones — misma estructura que los otros casos
  decisions: [
    {
      id: "d1",
      title: "Diseñar experiencia sobre contenido plano",
      problema:
        "El diseño instruccional no podía modificarse en fondo — solo en forma.",
      evidencia:
        "Contenido genérico construido para cumplimiento, no para retención.",
      decision:
        "Asumir la restricción como punto de partida y diseñar la capa de interacción sobre el contenido existente sin tocarlo.",
      impacto:
        "Demostró que la experiencia puede transformarse sin reescribir el contenido — el diseño de interacción tiene peso propio.",
    },
    {
      id: "d2",
      title: "Asumir los límites de producción como restricción visible",
      problema:
        "Los recursos de video disponibles eran externos, con limitaciones de calidad narrativa fuera del control del equipo.",
      evidencia:
        "La propuesta visual dependía de recursos que el equipo no producía ni controlaba.",
      decision:
        "Decisión consciente de compromiso: integrar los recursos disponibles sin fingir que las restricciones no existían.",
      impacto:
        "La transparencia sobre los límites fortaleció la propuesta — no pretendía ser lo que no era.",
    },
    {
      id: "d3",
      title: "Defender el desarrollo a medida",
      problema:
        "La navegación no lineal en canvas requería desarrollo personalizado con mayor costo y tiempo que las herramientas estándar.",
      evidencia:
        "Resistencia del negocio ante el incremento de complejidad técnica.",
      decision:
        "Sostener la propuesta argumentando que la experiencia diferencial no podía lograrse con herramientas de autor convencionales.",
      impacto:
        "El curso se convirtió en pieza de demo comercial. El costo adicional generó retorno en posicionamiento.",
    },
    {
      id: "d4",
      title: "Sostener la propuesta frente al modelo esperado",
      problema:
        "La expectativa organizacional era un curso tradicional. La propuesta generó rechazo inicial por complejidad.",
      evidencia:
        "El modelo conocido — PPT interactivo — era la referencia de éxito para el equipo y el cliente.",
      decision:
        "No retroceder al patrón conocido. Presentar el rechazo inicial como señal de que algo diferente estaba ocurriendo.",
      impacto:
        "Validación interna posterior. El curso abrió la conversación sobre si el modelo tradicional era el correcto.",
    },
  ],

  // Los 4 sistemas de interacción como etapas del proceso
  designProcess: [
    {
      id: "dp1",
      etapa: "01",
      titulo: "Navegación no lineal",
      descripcion:
        "Un manual de instrucciones abierto. Navegación en canvas con scroll horizontal y vertical, acceso por zonas — no por pasos. El usuario no avanza: explora.",
      imagenes: [
        { id: "dp1-img1", caption: "Canvas navegable — estructura de zonas" },
        {
          id: "dp1-img2",
          caption: "Acceso por zonas, no por secuencia lineal",
        },
        {
          id: "dp1-img3",
          caption: "La estructura responde a un sistema, no a una lista",
        },
      ],
    },
    {
      id: "dp2",
      etapa: "02",
      titulo: "Progreso como transformación visual",
      descripcion:
        "Zonas bloqueadas en escala de grises que se desbloquean a color conforme el usuario avanza. El progreso no se mide en porcentaje — se percibe visualmente.",
      imagenes: [
        { id: "dp2-img1", caption: "Estado bloqueado — zona en grises" },
        { id: "dp2-img2", caption: "Transición — desbloqueo a color" },
        {
          id: "dp2-img3",
          caption: "Estado completado — el aprendizaje se hace visible",
        },
      ],
    },
    {
      id: "dp3",
      etapa: "03",
      titulo: "Construcción activa",
      descripcion:
        "Drag & drop de piezas para construir progresivamente el personaje. El usuario no consume contenido — lo ensambla. Cada concepto tiene una representación tangible.",
      imagenes: [
        {
          id: "dp3-img1",
          caption: "Piezas disponibles — conceptos sin ensamblar",
        },
        {
          id: "dp3-img2",
          caption: "Proceso de construcción — arrastre y ensamblaje",
        },
        {
          id: "dp3-img3",
          caption: "Personaje construido — habilidades representadas",
        },
      ],
    },
    {
      id: "dp4",
      etapa: "04",
      titulo: "Aplicación contextual",
      descripcion:
        "El personaje construido se usa en escenarios situacionales. El conocimiento se valida en contexto — no en preguntas de opción múltiple, sino en decisiones reales.",
      imagenes: [
        {
          id: "dp4-img1",
          caption: "Escenario situacional — contexto de liderazgo",
        },
        {
          id: "dp4-img2",
          caption: "Decisión situacional — el conocimiento en acción",
        },
        {
          id: "dp4-img3",
          caption: "Resultado — aplicación del aprendizaje construido",
        },
      ],
    },
  ],

  closing: {
    context:
      "El curso no se midió en métricas de completación. Se midió en algo más difícil: abrir una conversación sobre el modelo que nadie cuestionaba.",
    insight:
      "Innovar en educación corporativa no es optimizar el flujo — es preguntarse si el flujo tiene sentido.",
  },
};

export default elArteDeLiderar;
