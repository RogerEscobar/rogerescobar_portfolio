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
      "Integro UX, motion y código para construir soluciones que realmente funcionan.",
  },
};

// ============================================
// PROYECTOS DESTACADOS (BentoGrid en Home)
// ============================================
export const FEATURED_PROJECTS = [
  {
    id: 1, // ← era id:2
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
    id: 2, // ← era id:1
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
  title: "Product Designer",
  image: "/images/about/img_profile.webp",

  sections: {
    intro: {
      title: "Hola, soy Roger",
      lead: "Product Designer enfocado en optimizar sistemas digitales, identificando fricciones y transformándolas en soluciones funcionales con impacto operativo real.",
    },

    currently: {
      title: "Actualmente",
      content:
        "Actualmente trabajo en Emtelco, donde diseño y mejoro arquitecturas de información y experiencias e-learning, integrando UX, contenido y lógica de uso en entornos reales.",
    },

    experience: {
      title: "Experiencia",
      content:
        "Cuento con más de 10 años de experiencia en diseño digital, evolucionando desde lo visual hacia el diseño de producto. He trabajado en UX/UI, motion design y producción digital, lo que me permite entender no solo la interfaz, sino el sistema completo.",
    },

    approach: {
      title: "Cómo trabajo",
      content:
        "Mi enfoque está en diagnosticar problemas antes de diseñar soluciones. Analizo procesos, detecto puntos de fricción y propongo mejoras que reducen tiempos, simplifican flujos y generan consistencia Actúo como puente entre diseño, desarrollo y negocio, facilitando decisiones y aterrizando ideas en soluciones viables. Utilizo UX, motion y código como herramientas para prototipar, comunicar y ejecutar con mayor claridad.",
    },
  },

  stack: ["Figma", "After Effects", "Lottie", "HTML/CSS"],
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
