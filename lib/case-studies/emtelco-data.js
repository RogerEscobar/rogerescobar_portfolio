const emtelco = {
  slug: "emtelco",
  meta: {
    cliente: "Emtelco",
    año: "2026",
    categoria: "UX · UI",
    tags: ["Figma", "Joomla", "Clarity"],
  },

  hero: {
    eyebrow: "Biblioteca de conocimiento",
    title: "Emtelco — Biblioteca de conocimiento",
    question:
      "¿Por qué seguimos organizando el conocimiento como un sitio web y no como una herramienta de trabajo?",
  },

  metrics: [
    {
      id: "clicks",
      value: "-49%",
      label: "Clics muertos en navegación",
      detail: "Medido con Clarity",
    },
    {
      id: "recoverable",
      value: "15.2h",
      label: "Horas operativas recuperables al mes",
      detail: "Oportunidad identificada, no capturada aún",
    },
    {
      id: "aht",
      value: "-7s",
      label: "Mejora promedio por interacción",
      detail: "341s → 334s en AHT",
    },
  ],

  insightCallout:
    "El hallazgo no estaba donde lo buscábamos. La biblioteca no solo aceleró a quienes ya la usaban — el AHT promedio mejoró incluso en agentes que nunca la visitan. Eso es lo que hace el proyecto exponencial: el impacto no depende de forzar adopción, sino de una oportunidad de recuperación de tiempo que ya existe, sin tocar el comportamiento de nadie.",

  scopeLine:
    "Medido sobre un artículo de la biblioteca como muestra operativa. El comportamiento se repite en el resto del contenido — escalarlo es la oportunidad.",

  criterio:
    "Transformé la biblioteca de conocimiento de un modelo jerárquico tipo sitio web a una herramienta de consulta operativa. No prioricé cómo se ve la información, sino qué tan rápido permite resolver un caso. Las decisiones no fueron visuales sino estructurales: eliminé fricción medida en navegación y enfoqué el diseño en adopción, no solo en usabilidad.",

  context: {
    intro:
      "La biblioteca existía desde una lógica heredada: múltiples niveles anidados, pensados para organizar contenido, no para usarlo bajo presión. El equipo venía de una migración técnica de Joomla 3 a Joomla 5 — el objetivo inicial no era rediseñar la experiencia, sino actualizar la plataforma.",
    tension: [
      "La organización del contenido respondía a quien lo administra.",
      "El uso real dependía de agentes en operación, con tiempos limitados.",
    ],
    closing:
      "El problema no era evidente desde la interfaz: la biblioteca 'funcionaba', pero el comportamiento mostraba fricción — navegación errática, clics sin resultado, dependencia de la memoria del agente. El reto no era rediseñar una pantalla, sino cambiar el modelo mental de cómo se accede al conocimiento.",
  },

  decisions: [
    {
      id: "d1",
      title: "Eliminar la navegación superior anidada",
      problema:
        "La estructura en múltiples niveles obligaba a recorrer rutas largas para encontrar información crítica.",
      evidencia: "Alta cantidad de clics sin resultado (clics muertos).",
      decision:
        "Reemplazar el menú superior por una navegación lateral persistente, visible en todo momento.",
      impacto: "Reducción del 49% en fricción de navegación.",
    },
    {
      id: "d2",
      title: "Diseñar para resolver, no para explorar",
      problema: "La biblioteca estaba pensada como un repositorio de lectura.",
      evidencia:
        "Los agentes no navegan contenido, buscan respuestas rápidas bajo presión.",
      decision:
        "Priorizar accesos directos, estructura escaneable y rutas cortas.",
      impacto: "Mejora en el desempeño operativo reflejado en AHT.",
    },
    {
      id: "d3",
      title: "Medir comportamiento real, no percepción",
      problema:
        "Las decisiones previas se basaban en estructura lógica, no en uso real.",
      evidencia:
        "Datos de comportamiento (Clarity): navegación errática, rutas largas, fricción acumulada.",
      decision: "Usar datos de interacción para validar cambios estructurales.",
      impacto: "El rediseño responde a uso real, no a supuestos.",
    },
    {
      id: "d4",
      title: "Entender la adopción como problema de diseño",
      problema: "Un grupo relevante de agentes no utilizaba la biblioteca.",
      evidencia:
        "El valor del sistema no está solo en su existencia, sino en su integración al flujo de trabajo.",
      decision:
        "Visibilizar el impacto operativo de la herramienta y detectar oportunidades de adopción.",
      impacto:
        "Identificación de 15.2 horas operativas recuperables mensualmente.",
    },
  ],

  designProcess: [
    {
      id: "dp1",
      etapa: "01",
      titulo: "Diagnóstico",
      descripcion:
        "Análisis con Clarity que evidenció clics muertos, rutas largas y navegación errática.",
      imagenes: [
        {
          id: "dp1-img1",
          caption:
            "Alta concentración de interacción distribuida sin patrón claro en la navegación principal.",
        },
        {
          id: "dp1-img2",
          caption:
            "Clics repetidos sin resultado evidencian fricción en puntos clave de la navegación.",
        },
        {
          id: "dp1-img3",
          caption:
            "Rutas de navegación extensas y no lineales para الوصول a información crítica.",
        },
      ],
    },
    {
      id: "dp2",
      etapa: "02",
      titulo: "Replanteamiento estructural",
      descripcion:
        "Se eliminó la jerarquía profunda e implementé una navegación lateral persistente.",
      imagenes: [
        {
          id: "dp2-img1",
          caption:
            "Estructura jerárquica profunda que obliga a recorrer múltiples niveles para encontrar contenido.",
        },
        {
          id: "dp2-img2",
          caption:
            "Reorganización en una estructura plana que reduce la profundidad sin eliminar contenido.",
        },
        {
          id: "dp2-img3",
          caption:
            "La estructura se materializa en una navegación lateral persistente que elimina la dependencia de rutas profundas.",
        },
      ],
    },
    {
      id: "dp3",
      etapa: "03",
      titulo: "Validación en baja fidelidad",
      descripcion:
        "Wireframes testeados contra comportamiento real antes de UI.",
      imagenes: [
        {
          id: "dp3-img1",
          caption:
            "Navegación persistente que elimina la pérdida de contexto durante la consulta.",
        },
        {
          id: "dp3-img2",
          caption:
            "Contenido estructurado para lectura rápida bajo condiciones de operación.",
        },
        {
          id: "dp3-img3",
          caption:
            "Reducción de pasos necesarios para acceder a la información crítica.",
        },
      ],
    },
    {
      id: "dp4",
      etapa: "04",
      titulo: "Materialización dentro de restricciones",
      descripcion: "Diseño aplicado en Joomla sin romper el sistema existente.",
      imagenes: [
        {
          id: "dp4-img1",
          caption:
            "Interfaz final implementada dentro de Joomla con contenido operativo real.",
        },
        {
          id: "dp4-img2",
          caption:
            "Uso consistente de componentes para asegurar escalabilidad dentro del CMS.",
        },
        {
          id: "dp4-img3",
          caption:
            "El diseño se adapta a las restricciones del CMS sin comprometer la lógica de acceso al contenido.",
        },
      ],
    },
  ],

  evidence: [
    { id: "e1", decisionId: "d1", caption: "Menú superior anidado — antes" },
    { id: "e2", decisionId: "d1", caption: "Navegación lateral — después" },
  ],

  closing: {
    context:
      "Este proyecto no consistió en rediseñar una interfaz, sino en cuestionar cómo se organiza y se consume el conocimiento en operación.",
    insight:
      "Optimizar la experiencia no siempre implica agregar funcionalidades, sino eliminar fricción invisible que afecta directamente el desempeño.",
  },
};

export default emtelco;
