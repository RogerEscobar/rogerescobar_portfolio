import { useEffect, useState } from "react";

/**
 * ANIMATED BACKGROUND - Partículas tipo brasas reactivas al mouse
 *
 * Al mover el cursor, aparecen 2-3 puntos pequeños que derivan
 * levemente hacia arriba en direcciones aleatorias y se desvanecen.
 * Solo en desktop (≥768px), mobile tiene fondo estático.
 *
 * Cómo funciona:
 * - mousemove (throttled) → spawnParticles() crea 2-3 objetos
 * - Cada partícula tiene dx/dy únicos calculados en JS
 * - Esos valores se pasan como CSS custom properties (--dx, --dy)
 *   al elemento, así UN solo @keyframes sirve para todas las trayectorias
 * - setTimeout limpia el estado al terminar la animación
 *
 * Por qué CSS vars en lugar de Framer Motion aquí:
 * - Las partículas son elementos efímeros de alta frecuencia
 * - CSS animations corren en el compositor del browser (off main thread)
 * - Framer Motion añadiría overhead de JS innecesario para este caso
 */

// Genera un array de N partículas desde una posición (x, y)
function spawnParticles(x, y, count = 3) {
  return Array.from({ length: count }, (_, i) => {
    // Ángulo con tendencia hacia arriba (-150° a -30°)
    // En coordenadas CSS: 0° = derecha, -90° = arriba
    const angle = (-150 + Math.random() * 120) * (Math.PI / 180);
    const distance = 25 + Math.random() * 35; // 25-60px de viaje

    return {
      id: `${Date.now()}-${i}`,
      x,
      y,
      dx: Math.cos(angle) * distance,
      dy: Math.sin(angle) * distance,
      // 1.5-3px: puntos pequeños, no llamativos
      size: 1.5 + Math.random() * 1.5,
      // 70% cyan, 30% magenta — ambos funcionan en light y dark
      color:
        Math.random() > 0.3
          ? "var(--color-accent)"
          : "var(--color-accent-secondary)",
      // Leve variación de duración para que no parezcan clonadas
      duration: 500 + Math.random() * 200,
    };
  });
}

export default function AnimatedBackground() {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    if (typeof window === "undefined" || window.innerWidth < 768) return;

    let lastTime = 0;

    const handleMouseMove = (e) => {
      const now = Date.now();
      // Throttle: 1 spawn cada 80ms máximo (~12/seg)
      if (now - lastTime < 80) return;
      lastTime = now;

      const newParticles = spawnParticles(e.clientX, e.clientY, 3);
      setParticles((prev) => [...prev, ...newParticles]);

      // Limpiar al terminar animación (duración máx + buffer)
      setTimeout(() => {
        const ids = new Set(newParticles.map((p) => p.id));
        setParticles((prev) => prev.filter((p) => !ids.has(p.id)));
      }, 750);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <div className="hidden md:block">
        {particles.map((p) => (
          <div
            key={p.id}
            className="absolute rounded-full"
            style={{
              left: p.x,
              top: p.y,
              width: p.size,
              height: p.size,
              background: p.color,
              // CSS custom props por partícula: el keyframe lee
              // --dx y --dy para la trayectoria única de cada una
              "--dx": `${p.dx}px`,
              "--dy": `${p.dy}px`,
              animation: `particle-spark ${p.duration}ms ease-out forwards`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
