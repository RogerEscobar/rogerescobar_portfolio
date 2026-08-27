import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Lógica de detección de sección activa:
//
// threshold = 40% del viewport height (~350px en pantallas típicas).
// Una sección se activa cuando su borde superior cruza esa línea —
// es decir, cuando es claramente visible en la pantalla, no solo
// cuando casi desaparece hacia arriba.
//
// El check de "fondo de página": cuando el usuario scrolleó hasta
// el final, el último ítem se fuerza activo aunque su top nunca
// cruce el threshold (secciones cortas al final de página larga).
//
// Por qué no IntersectionObserver: con múltiples secciones cortas
// visibles al mismo tiempo, el orden de callbacks es impredecible.
// El scroll event con este threshold es determinístico.

export default function CaseStudyNav({ sections = [] }) {
  const [activeId, setActiveId] = useState(null);
  const [hoveredId, setHoveredId] = useState(null);

  useEffect(() => {
    if (!sections.length) return;

    const detectActive = () => {
      // 40% del viewport: la sección activa es la que está
      // claramente visible, no la que ya casi salió por arriba
      const threshold = window.innerHeight * 0.4;
      let current = null;

      for (const { id } of sections) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= threshold) {
          current = id;
        }
      }

      // Si el usuario llegó al fondo, forzar el último ítem activo
      const scrollBottom = window.scrollY + window.innerHeight;
      const pageHeight = document.documentElement.scrollHeight;
      if (scrollBottom >= pageHeight - 80 && sections.length > 0) {
        current = sections[sections.length - 1].id;
      }

      setActiveId(current);
    };

    detectActive(); // estado inicial al montar
    window.addEventListener("scroll", detectActive, { passive: true });
    return () => window.removeEventListener("scroll", detectActive);
  }, [sections]);

  const handleClick = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  if (!sections.length) return null;

  return (
    <nav
      aria-label="Secciones del caso"
      className="fixed right-8 top-1/2 -translate-y-1/2 z-50 hidden xl:flex flex-col gap-5">
      {sections.map(({ id, label }) => {
        const isActive = activeId === id;
        const isHovered = hoveredId === id;
        const showLabel = isActive || isHovered;

        return (
          <button
            key={id}
            onClick={() => handleClick(id)}
            onMouseEnter={() => setHoveredId(id)}
            onMouseLeave={() => setHoveredId(null)}
            aria-label={`Ir a ${label}`}
            className="relative flex items-center justify-center w-5 h-5">
            <AnimatePresence>
              {showLabel && (
                <motion.span
                  initial={{ opacity: 0, x: 6 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 6 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-7 text-caption font-medium whitespace-nowrap"
                  style={{
                    color: isActive
                      ? "var(--color-accent-secondary)"
                      : "var(--color-muted)",
                  }}>
                  {label}
                </motion.span>
              )}
            </AnimatePresence>

            <motion.div
              className="absolute rounded-full"
              animate={{ width: isActive ? 12 : 6, height: isActive ? 12 : 6 }}
              style={{
                backgroundColor: isActive
                  ? "var(--color-accent-secondary)"
                  : isHovered
                    ? "var(--color-foreground)"
                    : "var(--color-muted)",
                opacity: isActive ? 1 : 0.45,
              }}
              transition={{ duration: 0.2 }}
            />
          </button>
        );
      })}
    </nav>
  );
}
