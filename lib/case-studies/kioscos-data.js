const kioscos = {
  slug: "kioscos",
  meta: {
    cliente: "Tekus SAS / Grupo Éxito",
    año: "2018–2019",
    categoria: "UX · UI · Product",
    tags: ["Figma", "Autoservicio", "Retail"],
  },

  hero: {
    eyebrow: "Autoatención en carnes",
    title: "Kiosco de autoatención en carnes",
    question:
      "¿Puede el autoservicio reemplazar la confianza en un proceso como comprar carne?",
  },

  // Los números corresponden al formato Éxito Wow como concepto.
  // El kiosco de carnes fue uno de sus componentes de innovación.
  // Atribución correcta: el kiosco contribuyó a un formato que alcanzó estos resultados.
  metrics: [
    {
      id: "escala",
      value: "+20",
      label: "Módulos operativos desplegados",
      detail:
        "De 3–4 kioscos en 2018 a más de 20 en formatos Wow y Fresh Market",
    },
    {
      id: "ventas-wow",
      value: "22.9%",
      label: "De ventas totales de marca Éxito",
      detail: "Aporte del formato Éxito Wow al cierre de abril 2021",
    },
    {
      id: "crecimiento",
      value: "+16.5%",
      label: "Crecimiento en tiendas reconvertidas",
      detail: "Vs. formato tradicional previo a remodelación",
    },
  ],

  insightCallout:
    "El sistema encontró valor donde no lo buscábamos. Los Rappi tenderos — usuarios no previstos en el diseño — adoptaron el kiosco para optimizar sus tiempos de pedido. Eso no estaba en ningún brief. Fue la señal más honesta de que el producto resolvía algo real, aunque no fuera exactamente lo que el equipo había planeado.",

  scopeLine:
    "El análisis del sistema de actores y las tensiones descritas aquí son observación directa del proceso. Las decisiones de producto fueron del equipo. La participación fue en el diseño del concepto inicial y las primeras interfaces.",

  criterio:
    "El proyecto no nació desde un problema validado, sino desde una oportunidad percibida: modernizar la experiencia de carnes en el hipermercado del futuro. Eso implicó diseñar no solo una interfaz, sino una hipótesis — que comprar carne podía comportarse como un flujo de autoservicio. El reto real no fue construir el kiosco, sino entender cuándo el autoservicio agrega valor y cuándo lo rompe.",

  context: {
    intro:
      "Tekus desarrolló una solución para modernizar la sección de carnes en Grupo Éxito, en los formatos Éxito WOW y Carulla Fresh Market. El punto de partida era preciso: reemplazar el turnero físico y el llamado manual del carnicero. Pero la propuesta evolucionó hacia algo más ambicioso — un kiosco de autoatención inspirado en fast food.",
    tension: [
      "Negocio: reducir filas y aumentar velocidad de venta.",
      "Cliente: rapidez versus confianza en el proceso de compra.",
      "Operación: carniceros con dinámicas y motivaciones distintas entre sí.",
    ],
    closing:
      "No había un problema claramente definido, pero sí una fricción observable: comprar carne interrumpía el flujo de compra por filas y tiempos de espera. El equipo apostó por que esa fricción era el problema. Lo que se descubrió en el proceso fue más complejo.",
  },

  // Sistema de actores — alimenta el componente ActorsMap
  actores: {
    intro:
      "El diseño centrado en el humano en este caso no era una metodología — era una necesidad. El sistema tenía actores con motivaciones completamente distintas, y ignorar cualquiera de ellos comprometía el producto.",
    grupos: [
      {
        id: "clientes",
        titulo: "Clientes",
        actores: [
          {
            id: "explorador",
            nombre: "Explorador",
            descripcion:
              "Necesita asesoría. Depende del carnicero para decidir qué corte comprar.",
          },
          {
            id: "practico",
            nombre: "Práctico",
            descripcion:
              "Sabe qué necesita. Quiere rapidez y no necesita interacción.",
          },
          {
            id: "tradicional",
            nombre: "Tradicional",
            descripcion:
              "Prefiere la interacción humana. Confía en 'su carnicero' de siempre.",
          },
        ],
      },
      {
        id: "carniceros",
        titulo: "Carniceros",
        actores: [
          {
            id: "front",
            nombre: "Front",
            descripcion:
              "Cómodos atendiendo. La interacción con el cliente es parte central de su trabajo.",
          },
          {
            id: "back",
            nombre: "Back",
            descripcion:
              "Prefieren operar. Su foco está en producción, no en atención al público.",
          },
        ],
      },
      {
        id: "negocio",
        titulo: "Negocio",
        actores: [
          {
            id: "exito",
            nombre: "Grupo Éxito",
            descripcion:
              "Mide toneladas vendidas. Percibe las filas como el problema principal a resolver.",
          },
        ],
      },
    ],
  },

  decisions: [
    {
      id: "d1",
      title: "Convertir un proceso asistido en autoservicio",
      problema:
        "La compra de carnes dependía de un intermediario humano en cada etapa.",
      evidencia:
        "El modelo de fast food demostraba que los flujos autodirigidos podían funcionar en contextos de alimentos.",
      decision:
        "El equipo apostó por transferir ese modelo a la sección de carnes, asumiendo que la fricción principal eran las filas, no la necesidad de asesoría.",
      impacto:
        "El autoservicio funcionó para clientes con decisión de compra clara. Para el perfil Explorador, la ausencia del carnicero era una barrera, no una mejora.",
    },
    {
      id: "d2",
      title: "Estandarizar la selección de producto",
      problema:
        "La variedad de cortes, usos y preparaciones hace que la decisión de compra sea heterogénea.",
      evidencia:
        "Los clientes necesitaban traducir su intención ('algo para asar') en parámetros concretos (tipo, corte, gramaje).",
      decision:
        "Se diseñó un flujo de selección estructurado por tipo de carne, corte y uso previsto.",
      impacto:
        "Simplificó la experiencia para el perfil Práctico. Para el Explorador, la pantalla no reemplazaba la conversación con el carnicero.",
    },
    {
      id: "d3",
      title: "Separar pedido y producción",
      problema:
        "El modelo tradicional mezclaba la atención al cliente con la operación del carnicero.",
      evidencia:
        "Los carniceros Back preferían operar sin interrupciones. El modelo actual los obligaba a alternar entre producción y atención.",
      decision:
        "El kiosco separó ambos flujos: el cliente genera el pedido de forma autónoma, el carnicero lo recibe y produce sin salir del área de operación.",
      impacto:
        "Efecto positivo inesperado: los Rappi tenderos adoptaron el sistema para hacer pedidos eficientes sin esperar turno. Un usuario no previsto validó el modelo de separación.",
    },
  ],

  // Proceso de diseño — alimenta el componente DesignProcess
  designProcess: [
    {
      id: "dp1",
      etapa: "01",
      titulo: "Punto de partida: no había problema validado",
      descripcion:
        "El proyecto comenzó desde una oportunidad percibida, no desde un problema investigado. El primer ejercicio fue entender qué se estaba reemplazando realmente.",
      imagenes: [
        {
          id: "dp1-img1",
          caption:
            "Turnero tradicional — el sistema que el kiosco reemplazaría",
        },
        {
          id: "dp1-img2",
          caption: "Concepto inicial — pantalla simple de turnos digitales",
        },
        {
          id: "dp1-img3",
          caption:
            "Escalamiento de la idea — de turnos a kiosco de autoservicio completo",
        },
      ],
    },
    {
      id: "dp2",
      etapa: "02",
      titulo: "Observación en campo",
      descripcion:
        "Antes de diseñar la interfaz, el equipo observó el comportamiento real en tienda. Eso reveló que el sistema de actores era más complejo de lo que el brief describía.",
      imagenes: [
        {
          id: "dp2-img1",
          caption:
            "Filas en carnes — la fricción observable que motivó el proyecto",
        },
        {
          id: "dp2-img2",
          caption:
            "Interacción cliente-carnicero — la asesoría como parte del producto",
        },
        {
          id: "dp2-img3",
          caption:
            "Rappi tendero — el usuario no previsto que encontró valor en el sistema",
        },
      ],
    },
    {
      id: "dp3",
      etapa: "03",
      titulo: "Traducción a interfaz",
      descripcion:
        "El reto de diseño fue traducir decisiones de compra complejas en opciones estructuradas, sin perder la información que el cliente necesita para decidir.",
      imagenes: [
        {
          id: "dp3-img1",
          caption: "Selección de producto — categorías, corte y gramaje",
        },
        {
          id: "dp3-img2",
          caption: "Flujo de pedido — inspirado en fast food aplicado a carnes",
        },
        {
          id: "dp3-img3",
          caption: "Confirmación — separación entre solicitud y entrega",
        },
      ],
    },
    {
      id: "dp4",
      etapa: "04",
      titulo: "Resultado en operación",
      descripcion:
        "El kiosco llegó a producción como componente del concepto Éxito WOW. Lo que el equipo observó en operación matizó las hipótesis del diseño.",
      imagenes: [
        {
          id: "dp4-img1",
          caption: "Uso real en lanzamiento — alto interés inicial",
        },
        {
          id: "dp4-img2",
          caption:
            "Adopción diferenciada — no todos los perfiles adoptaron igual",
        },
        {
          id: "dp4-img3",
          caption:
            "Kiosco en operación — integrado al concepto de hipermercado del futuro",
        },
      ],
    },
  ],

  evidence: [],

  closing: {
    context:
      "El kiosco cumplió su objetivo como parte del concepto de hipermercado del futuro. El formato que lo albergó alcanzó escala real y resultados comerciales concretos.",
    insight:
      "Diseñar para autoservicio es diseñar una hipótesis sobre el comportamiento. No todos los procesos se optimizan eliminando interacción humana — en algunos, la conversación es el producto.",
  },
};

export default kioscos;
