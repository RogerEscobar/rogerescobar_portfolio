const euno = {
  slug: "euno",
  meta: {
    cliente: "Euno",
    año: "2023",
    categoria: "Motion Design · Design System",
    tags: ["After Effects", "Motion Design", "E-Learning"],
  },

  hero: {
    eyebrow: "Paquetes gráficos para e-learning",
    title: "EUNO — Sistema de producción audiovisual",
    question:
      "¿Es posible diseñar consistencia visual sin limitar la creatividad de múltiples productores?",
  },

  metrics: [
    {
      id: "pack",
      value: "1",
      label: "Pack gráfico / Demo audiovisual",
      detail:
        "Estándar de producción y validado con cliente antes de iniciar postproducción",
    },
    {
      id: "videos",
      value: "30+",
      label: "Videos por proyecto",
      detail: "Producción distribuida entre varios motion designers",
    },
    {
      id: "elementos",
      value: "∞",
      label: "Elementos reutilizables",
      detail: "Composiciones, transiciones y layouts listos para producción",
    },
  ],

  insightCallout:
    "No se diseñó un paquete de animaciones. Se diseñó un sistema de producción donde múltiples motion designers podían trabajar en paralelo sin perder unidad visual. La consistencia dejó de depender del criterio individual de cada productor y pasó a vivir en un universo gráfico compartido, reutilizable y escalable.",

  scopeLine:
    "Un solo proyecto en Euno podía incluir 30 videos, infografías, evaluaciones y recursos interactivos — producidos en paralelo por varios motion designers.",

  criterio:
    "No diseñé un paquete de animaciones. Diseñé un sistema de producción donde múltiples motion designers podían trabajar en paralelo sin perder unidad visual. La pregunta ya no era cómo animar mejor — era cómo lograr que diez personas produjeran como si fueran una sola.",

  context: {
    intro:
      "Euno producía contenidos de eduteinment para clientes B2B. Un solo proyecto podía incluir 30 videos, infografías, evaluaciones y recursos interactivos. El flujo funcionaba así: se aprobaba el concepto visual con el cliente, se producía el material estático y el rodaje, y la postproducción se dividía entre varios motion designers.",
    tension: [
      "El problema aparecía exactamente en la postproducción.",
      "Aunque todos compartían tipografía y color, cada productor resolvía entradas, transiciones y lower thirds con su propio estilo.",
    ],
    closing:
      "El resultado era un curso donde cada video parecía pertenecer a una identidad distinta. La pregunta ya no era cómo animar mejor — era cómo lograr que diez personas produjeran como si fueran una sola.",
  },

  decisions: [
    {
      id: "d1",
      title: "Convertir un key visual en un sistema animado",
      problema:
        "El key visual resolvía la identidad estática, pero no definía el comportamiento de la gráfica en movimiento.",
      evidencia:
        "Cada productor interpretaba el key visual de forma distinta al animarlo — el resultado eran videos con identidad coherente en reposo e inconsistente en movimiento.",
      decision:
        "Transformar el key visual en un pack gráfico maestro: un collect de After Effects con todas las piezas animadas listas para reutilizar.",
      impacto:
        "La identidad del curso dejó de depender del primer video producido — el estándar existía antes de que cualquier productor abriera After Effects.",
    },
    {
      id: "d2",
      title: "Estandarizar el movimiento, no la creatividad",
      problema:
        "Dos productores podían usar exactamente los mismos íconos y generar videos completamente distintos — el lenguaje se rompía aunque los assets fueran iguales.",
      evidencia:
        "Un ícono podía entrar con Trim Paths, otro con escala y otro con opacidad. La identidad no vivía en los assets, sino en el comportamiento.",
      decision:
        "Definir el comportamiento de los elementos comunes (cortinillas, lower thirds, transiciones, títulos, frames) y permitir libertad únicamente en composición y narrativa.",
      impacto:
        "La creatividad no desapareció — cambió de lugar. Dejó de estar en reinventar una transición y pasó a construir mejores historias audiovisuales.",
    },
    {
      id: "d3",
      title: "Diseñar para otros productores",
      problema:
        "Cada proyecto implicaba pedir collects, importar composiciones, adaptar resoluciones y reorganizar archivos — tiempo invertido en logística, no en contenido.",
      evidencia:
        "El sistema solo funcionaba si el autor original estaba disponible. Sin documentación ni estructura, era un cuello de botella.",
      decision:
        "Crear una estructura con naming, carpetas y composiciones anidadas que cualquier productor pudiera entender sin depender del autor original.",
      impacto:
        "El tiempo dejó de invertirse construyendo recursos repetitivos y pasó a enfocarse en el contenido y la narrativa.",
    },
    {
      id: "d4",
      title: "Convertir el sistema interno en herramienta comercial",
      problema:
        "Los clientes aprobaban la identidad visual demasiado tarde — cuando los videos ya estaban producidos, las devoluciones sobre elementos gráficos eran costosas.",
      evidencia:
        "La aprobación ocurría sobre piezas terminadas, no sobre el lenguaje visual. Cualquier cambio implicaba rehacer postproducción ya completada.",
      decision:
        "Renderizar el pack como un layout animado de demostración — similar a un preview de Envato — usando textos ficticios para mostrar el sistema completo antes de producir.",
      impacto:
        "El cliente validaba la experiencia audiovisual antes de iniciar la postproducción, reduciendo devoluciones sobre elementos gráficos.",
    },
  ],

  // Alimenta SystemChecklist
  checklist: {
    intro:
      "El estándar se consolidó en un sistema de componentes compartido por todo el equipo. Lo fijo garantizaba la identidad; lo flexible preservaba la creatividad.",
    items: [
      {
        id: "c1",
        componente: "Cortinilla de entrada con logo y título",
        estado: "Animado",
      },
      { id: "c2", componente: "3 transiciones base", estado: "Reutilizable" },
      { id: "c3", componente: "Lower thirds", estado: "Modular" },
      { id: "c4", componente: "Títulos H1 / Hero", estado: "Plantilla" },
      {
        id: "c5",
        componente: "Cuadros de texto (ícono + párrafo)",
        estado: "Modular",
      },
      {
        id: "c6",
        componente: "Bullets y listas numeradas",
        estado: "Reutilizable",
      },
      {
        id: "c7",
        componente: "Frames para imágenes y gráficas",
        estado: "Escalable",
      },
      { id: "c8", componente: "Elementos decorativos", estado: "Variable" },
      {
        id: "c9",
        componente: "Cierre con logo del cliente",
        estado: "Animado",
      },
    ],
    nota: "La creatividad no desaparecía: cambiaba de lugar. Dejaba de estar en reinventar una transición para concentrarse en construir mejores historias audiovisuales.",
  },

  designProcess: [
    {
      id: "dp1",
      etapa: "01",
      titulo: "Detectar dónde se rompía la unidad",
      descripcion:
        "El problema no estaba en los assets — todos compartían tipografía y color. La diferencia aparecía en cómo cada productor animaba los elementos. Transiciones, entradas y lower thirds variaban según el criterio individual. Con varios clips desarrollándose en paralelo, la inconsistencia se hacía evidente para el usuario final.",
      imagenes: [
        {
          id: "dp1-img1",
          caption: "Comparativa de estilos de animación entre productores",
        },
        { id: "dp1-img2", caption: "Assets idénticos, resultados distintos" },
        {
          id: "dp1-img3",
          caption: "La identidad se rompía en el movimiento, no en el color",
        },
      ],
    },
    {
      id: "dp2",
      etapa: "02",
      titulo: "Del key visual al universo visual",
      descripcion:
        "Todo comenzaba con el key visual — la identidad gráfica ya existía. El reto era convertirla en comportamiento audiovisual. Un collect maestro reunió intros, transiciones, títulos y recursos listos para reutilizar. El key visual evolucionó de pieza estática a sistema gráfico animado aplicable a cualquier curso o módulo.",
      imagenes: [
        { id: "dp2-img1", caption: "Key visual original — identidad estática" },
        {
          id: "dp2-img2",
          caption: "Pack maestro — el key visual en movimiento",
        },
        { id: "dp2-img3", caption: "Sistema aplicado a módulo completo" },
      ],
    },
    {
      id: "dp3",
      etapa: "03",
      titulo: "Diseñar un lenguaje reutilizable",
      descripcion:
        "Componentes antes que composiciones — cada recurso pensado para reutilizarse: títulos, lower thirds, textos e identificadores. Las animaciones formaban parte del sistema, no de la improvisación del productor. La nomenclatura, las carpetas y las composiciones anidadas facilitaron el trabajo colaborativo sin depender del autor original.",
      imagenes: [
        {
          id: "dp3-img1",
          caption: "Estructura de carpetas — nomenclatura compartida",
        },
        {
          id: "dp3-img2",
          caption: "Composiciones anidadas — componentes listos para usar",
        },
        {
          id: "dp3-img3",
          caption: "Lower thirds y títulos — sistema de plantillas",
        },
      ],
    },
    {
      id: "dp4",
      etapa: "04",
      titulo: "Un MVP audiovisual antes de producir",
      descripcion:
        "Un render con textos ficticios mostraba el comportamiento completo del sistema gráfico antes de producir un solo video real. No se aprobaban videos terminados — se aprobaba el lenguaje visual del curso. La aprobación ocurría antes de la postproducción, reduciendo devoluciones como consecuencia directa de diseñar un sistema.",
      imagenes: [
        {
          id: "dp4-img1",
          caption: "Demo audiovisual — render con textos ficticios",
        },
        {
          id: "dp4-img2",
          caption: "Preview del sistema completo antes de producción",
        },
        {
          id: "dp4-img3",
          caption: "Aprobación del lenguaje visual, no de piezas terminadas",
        },
      ],
    },
  ],

  closing: {
    context:
      "Antes pensaba que la consistencia visual era usar los mismos colores y la misma tipografía. Este proyecto cambió esa idea por completo.",
    insight:
      "La consistencia es diseñar un universo donde múltiples personas puedan crear sin romper la identidad del producto.",
  },
};

export default euno;
