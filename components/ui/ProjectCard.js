import { motion } from "framer-motion";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

/**
 * PROJECT CARD - Card de proyecto para BentoGrid
 *
 * Cambio respecto a la versión anterior:
 * - Si el proyecto tiene `slug`, el card completo es un Link a /projects/[slug]
 * - Si no tiene `slug` (proyectos placeholder), se renderiza sin link
 *   para no generar rutas rotas en proyectos que todavía no tienen caso
 *
 * Por qué esta decisión: un <Link> sin destino válido es peor UX que
 * no tener link. Cuando definas el caso de Kioscos, solo agregas el
 * slug en constants.js y el card ya queda linkeable automáticamente.
 */

export default function ProjectCard({ project }) {
  const { gancho, nombreProyecto, cliente, año, categoria, imagen, slug } =
    project;
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const card = (
    <motion.article
      className="group relative overflow-hidden rounded-xl bg-neutral-100 dark:bg-neutral-700"
      whileHover={{ y: -8 }}
      transition={{
        duration: 0.3,
        ease: [0.34, 1.56, 0.64, 1],
      }}
      onMouseMove={handleMouseMove}>
      {/* Glow effect en bordes (solo desktop) */}
      <div
        className="pointer-events-none absolute inset-0 hidden opacity-0 transition-opacity duration-300 group-hover:opacity-100 md:block"
        style={{
          background: `radial-gradient(400px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(6, 234, 214, 0.15), transparent 60%)`,
        }}
      />

      {/* Borde que se ilumina con el glow */}
      <div className="pointer-events-none absolute inset-0 rounded-xl border border-transparent transition-colors duration-300 group-hover:border-cyan-500/20" />

      {/* Imagen con filtro grayscale */}
      <div className="relative aspect-video w-full overflow-hidden">
        <Image
          src={imagen}
          alt={nombreProyecto}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover grayscale transition-all duration-300 group-hover:scale-105 group-hover:grayscale-0"
        />

        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-navy-700/80 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-90" />
      </div>

      {/* Gancho (siempre visible, se oculta en hover) */}
      <div className="absolute bottom-0 left-0 right-0 p-6">
        <p className="text-body-lg font-medium text-white transition-opacity duration-300 group-hover:opacity-0">
          {gancho}
        </p>
      </div>

      {/* Overlay de info (visible en hover) */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileHover={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, delay: 0.1 }}
        className="absolute bottom-0 left-0 right-0 translate-y-full p-6 transition-transform duration-300 group-hover:translate-y-0">
        <div className="space-y-2 text-white">
          <span className="text-caption font-medium uppercase tracking-wider text-cyan-300">
            {categoria}
          </span>
          <h3 className="text-h4 font-bold">{nombreProyecto}</h3>
          <p className="text-body-sm text-neutral-100">
            {cliente} · {año}
          </p>
          {/* Indicador visual de que el card es clickeable */}
          {slug && (
            <p className="text-caption text-cyan-300/70 pt-1">Ver caso →</p>
          )}
        </div>
      </motion.div>

      {/* Sombra de elevación */}
      <div className="pointer-events-none absolute inset-0 rounded-xl shadow-card-hover opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
    </motion.article>
  );

  // Si tiene slug: card completo es un link
  // Si no tiene slug: se renderiza sin link (placeholder)
  if (slug) {
    return (
      <Link href={`/projects/${slug}`} className="block">
        {card}
      </Link>
    );
  }

  return card;
}
