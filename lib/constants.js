/**
 * CONSTANTES DEL SITIO
 *
 * Centraliza todo el contenido textual del portafolio.
 * Cambiar copy aquí se refleja automáticamente en todo el sitio.
 */
// ============================================
// OPENGRAPH / SEO
// ============================================

export const SITE_URL = "https://rogerescobar.vercel.app";

export const SEO_DEFAULTS = {
  title: "Roger Escobar — Senior UX/UI Designer",
  description:
    "Senior designer with 10+ years spanning UX/UI, motion, and frontend. I design systems that are functional, human, and coherent.",
  image: `${SITE_URL}/og/og-default.png`,
};

// ============================================
// NAVEGACIÓN
// ============================================
export const NAV_ITEMS = [
  { name: "Proyectos", href: "/projects" },
  //{ name: "Experimentos IA", href: "/experiments" },
  { name: "About", href: "/about" },
];

// ============================================
// HOME PAGE
// ============================================
export const HOME_CONTENT = {
  hero: {
    title: "Optimizo experiencias digitales entendiendo el sistema completo",
    subtitle:
      "Exploro más allá de lo evidente y conecto disciplinas para encontrar nuevas formas de resolver problemas.",
  },
};

// ============================================
// PROYECTOS DESTACADOS (BentoGrid en Home)
// ============================================
export const FEATURED_PROJECTS = [
  {
    id: 1,
    gancho: "De sitio web a herramienta de trabajo",
    nombreProyecto: "Emtelco — Biblioteca de conocimiento",
    cliente: "Emtelco",
    año: "2024",
    categoria: "UX/UI",
    imagen: "/images/projects/emtelco.jpg", // actualiza cuando tengas el asset
    slug: "emtelco", // ← nuevo campo para el link
    size: "large", // primer proyecto = card grande
  },
  {
    id: 2,
    gancho: "Optimizando experiencias de autoatención",
    nombreProyecto: "Kioscos Grupo Éxito",
    cliente: "Tekus SAS",
    año: "2019",
    categoria: "UX/UI",
    imagen: "/images/projects/kiosko.webp",
    slug: "kioscos", // ← nuevo campo (para cuando construyas ese caso)
    size: "small",
  },
  {
    id: 3,
    gancho: "Cuando el modelo educativo es el problema, no la interfaz",
    nombreProyecto: "El Arte de Liderar",
    cliente: "Grupo Spira",
    año: "2016",
    categoria: "UX · E-Learning",
    imagen: "/images/projects/curso-liderazgo.jpg",
    slug: "el-arte-de-liderar",
    size: "small",
  },
  {
    id: 4,
    gancho: "Cuando diez personas deben producir como si fueran una sola",
    nombreProyecto: "EUNO — Sistema de producción audiovisual",
    cliente: "Euno",
    año: "2019",
    categoria: "Motion Design",
    imagen: "/images/projects/euno.jpg",
    slug: "euno",
    size: "small",
  },
  {
    id: 5,
    gancho: "Transformando datos complejos en insights",
    nombreProyecto: "Proyecto 5",
    cliente: "Cliente 5",
    año: "2023",
    categoria: "Data Viz",
    imagen: "/images/projects/proyecto-5.jpg",
    size: "small",
  },
];

// ============================================
// PROYECTOS COMPLETOS (Página /proyectos)
// ============================================
export const ALL_PROJECTS = [
  {
    id: 1,
    gancho: "De sitio web a herramienta de trabajo",
    nombreProyecto: "Emtelco — Biblioteca de conocimiento",
    cliente: "Emtelco",
    año: "2024",
    categoria: "UX/UI",
    descripcion:
      "Rediseño estructural de la biblioteca de conocimiento operativa: de modelo jerárquico a herramienta de consulta bajo presión.",
    imagen: "/images/projects/emtelco.jpg",
    tags: ["Joomla", "Clarity", "Information Architecture"],
    slug: "emtelco",
  },
  {
    id: 2,
    gancho: "Optimizando experiencias de autoatención en retail",
    nombreProyecto: "Kioscos Grupo Éxito",
    cliente: "Tekus SAS",
    año: "2019",
    categoria: "UX/UI",
    descripcion: "Diseño de flujos de autoatención para puntos de venta.",
    imagen: "/images/projects/exito-kioscos.jpg",
    tags: ["UX Research", "Prototyping", "User Flows"],
    slug: "kioscos",
  },
  {
    id: 3,
    gancho: "Cuando el modelo educativo es el problema, no la interfaz",
    nombreProyecto: "El Arte de Liderar",
    cliente: "Grupo Spira",
    año: "2016",
    categoria: "UX · E-Learning",
    descripcion:
      "Rediseño del modelo de aprendizaje corporativo: de navegación lineal a experiencia explorable con construcción activa y aplicación contextual.",
    imagen: "/images/projects/curso-liderazgo.jpg",
    tags: ["Interaction Design", "E-Learning", "Instructional Design"],
    slug: "el-arte-de-liderar",
  },
  {
    id: 4,
    gancho: "Cuando diez personas deben producir como si fueran una sola",
    nombreProyecto: "EUNO — Sistema de producción audiovisual",
    cliente: "Euno",
    año: "2019",
    categoria: "Motion Design",
    descripcion:
      "Diseño de un sistema de producción audiovisual que permitió a múltiples motion designers trabajar en paralelo manteniendo consistencia visual en proyectos de 30+ videos.",
    imagen: "/images/projects/euno.jpg",
    tags: ["Motion Design", "Design System", "After Effects"],
    slug: "euno",
  },
  // Agrega más proyectos aquí
];

// ============================================
// ABOUT PAGE
// ============================================
export const ABOUT_CONTENT = {
  name: "Roger Escobar",
  title: "UX & Product Designer",
  image: "/images/about/img_profile.webp",

  intro: {
    title: "Hola, soy Roger",
    lead: "Siempre he sentido curiosidad por entender cómo funcionan las cosas, por qué se hacen de cierta manera y qué otras posibilidades existen; esa curiosidad me ha llevado, durante más de 12 años de trayectoria profesional, a explorar diferentes disciplinas del diseño y la tecnología, ampliando mi perspectiva y mi forma de resolver problemas.",
  },

  sections: [
    {
      id: "mindset",
      title: "Cómo pienso",
      content:
        "Me gusta entender las cosas en conjunto, reconocer cómo se relacionan las personas, los procesos y la tecnología; no todos los problemas que vemos en una interfaz tienen su origen en ella, por eso prefiero cuestionar lo evidente, comprender el contexto y explorar otras perspectivas antes de plantear una solución.",
    },
    {
      id: "approach",
      title: "Cómo diseño",
      content:
        "Parto del diagnóstico, buscando un equilibrio entre lo que necesitan las personas, lo que busca el negocio y cómo podemos medir el impacto de nuestras decisiones; creo en el diseño como un ejercicio colectivo, en el que cada persona aporta desde su conocimiento y las limitaciones también pueden convertirse en oportunidades para explorar nuevas soluciones.",
    },
    {
      id: "philosophy",
      title: "Mi filosofía",
      highlight: "Comprender el todo para intervenir donde realmente importa.",
      content:
        "Para mí, saber qué no diseñar es tan importante como saber qué diseñar; busco simplificar antes que agregar, cuestionar antes que asumir y utilizar la tecnología, incluida la inteligencia artificial, para ampliar las posibilidades de lo que podemos hacer, sin delegar nuestro criterio.",
    },
  ],

  links: {
    linkedin: "https://linkedin.com/in/rogerescobar",
    cv: "/cv/roger-escobar-cv.pdf",
    projects: {
      href: "/projects",
      label: "Del pensamiento a la práctica",
    },
  },

  seo: {
    title: "About",
    description:
      "Conoce mi forma de pensar y diseñar experiencias digitales desde el diagnóstico, la visión sistémica y el pensamiento crítico.",
  },
};

// ============================================
// EXPERIMENTOS IA PAGE
// ============================================
export const EXPERIMENTS_CONTENT = {
  title: "Experimentos IA",
  description:
    "Un espacio para prototipos, agentes y aplicaciones construidas con IA. Próximamente: workflows con Claude, apps en Lovable, y más.",
  placeholder: "Coming soon",
};

// ============================================
// METADATA (SEO)
// ============================================
export const SITE_METADATA = {
  title: "Roger Escobar - Product Designer",
  description:
    "Diseño experiencias digitales con visión de producto. UX/UI + Motion + Código.",
  url: "https://rogerescobar.vercel.app",
  author: "Roger Escobar",
};
