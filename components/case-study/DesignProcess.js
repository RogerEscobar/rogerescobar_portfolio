import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Lógica de renderizado por etapa:
// - 1 imagen  → placeholder estático, sin controles
// - 2+ imágenes → StageCarousel con prev/next y dots
//
// Por qué carousel y no grid de imágenes:
// Varias etapas tienen 2-3 pantallas que cuentan una historia secuencial
// (antes/después, paso 1/paso 2). El grid las muestra todas a la vez y
// pierde ese orden. El carousel fuerza al visitante a recorrerlas en
// el orden que el diseñador eligió — más cercano a una presentación de Figma.
//
// El número de etapa usa --color-accent-secondary (magenta) para
// mantener consistencia con el nav lateral activo.

export default function DesignProcess({ etapas }) {
  if (!etapas?.length) return null;

  return (
    <section>
      <p className="text-caption uppercase tracking-widest text-muted mb-12">
        Cómo se llegó a estas decisiones
      </p>

      <div className="space-y-20 md:space-y-28">
        {etapas.map((etapa) => (
          <motion.div
            key={etapa.id}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}>
            {/* Header de etapa */}
            <div className="mb-8">
              <p
                className="text-display font-bold leading-none mb-3"
                style={{ color: "var(--color-accent-secondary)" }}>
                {etapa.etapa}
              </p>
              <h3 className="text-h2 font-semibold text-foreground mb-4">
                {etapa.titulo}
              </h3>
              <p className="text-body-lg text-muted leading-relaxed max-w-2xl">
                {etapa.descripcion}
              </p>
            </div>

            {/* Imagen única o carousel */}
            {etapa.imagenes.length === 1 ? (
              <SingleImage imagen={etapa.imagenes[0]} />
            ) : (
              <StageCarousel imagenes={etapa.imagenes} />
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}

// ─── Imagen única ─────────────────────────────────────────────────────────────
function SingleImage({ imagen }) {
  return (
    <figure>
      <div
        className="aspect-video w-full rounded-xl border-2 border-dashed flex items-center justify-center"
        style={{ borderColor: "var(--color-border)" }}>
        {/* Reemplaza por <Image> de next/image cuando tengas el asset */}
        <span className="text-body-sm text-muted">Imagen pendiente</span>
      </div>
      <figcaption className="text-body-sm text-muted mt-3">
        {imagen.caption}
      </figcaption>
    </figure>
  );
}

// ─── Carousel ─────────────────────────────────────────────────────────────────
function StageCarousel({ imagenes }) {
  const [current, setCurrent] = useState(0);
  const total = imagenes.length;

  const prev = () => setCurrent((i) => Math.max(0, i - 1));
  const next = () => setCurrent((i) => Math.min(total - 1, i + 1));

  return (
    <figure>
      {/* Track */}
      <div className="overflow-hidden rounded-xl">
        <motion.div
          className="flex"
          animate={{ x: `-${current * 100}%` }}
          transition={{ type: "spring", stiffness: 300, damping: 35 }}>
          {imagenes.map((img) => (
            <div
              key={img.id}
              className="w-full flex-shrink-0 aspect-video border-2 border-dashed flex items-center justify-center"
              style={{ borderColor: "var(--color-border)" }}>
              {/* Reemplaza por <Image> de next/image cuando tengas el asset */}
              <span className="text-body-sm text-muted">Imagen pendiente</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Controles */}
      <div className="flex items-center justify-between mt-4">
        {/* Prev */}
        <button
          onClick={prev}
          disabled={current === 0}
          className="text-body-sm font-medium transition-opacity duration-150"
          style={{
            color: "var(--color-foreground)",
            opacity: current === 0 ? 0.2 : 0.7,
          }}
          aria-label="Imagen anterior">
          ← Anterior
        </button>

        {/* Dots + contador */}
        <div className="flex items-center gap-3">
          <div className="flex gap-2">
            {imagenes.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                aria-label={`Ir a imagen ${i + 1}`}
                className="rounded-full transition-all duration-200"
                style={{
                  width: i === current ? 20 : 8,
                  height: 8,
                  backgroundColor:
                    i === current
                      ? "var(--color-accent-secondary)"
                      : "var(--color-muted)",
                  opacity: i === current ? 1 : 0.35,
                }}
              />
            ))}
          </div>
          <span className="text-caption text-muted">
            {current + 1} / {total}
          </span>
        </div>

        {/* Next */}
        <button
          onClick={next}
          disabled={current === total - 1}
          className="text-body-sm font-medium transition-opacity duration-150"
          style={{
            color: "var(--color-foreground)",
            opacity: current === total - 1 ? 0.2 : 0.7,
          }}
          aria-label="Imagen siguiente">
          Siguiente →
        </button>
      </div>

      {/* Caption dinámica — cambia con la imagen activa */}
      <AnimatePresence mode="wait">
        <motion.figcaption
          key={current}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.15 }}
          className="text-body-sm text-muted mt-3">
          {imagenes[current].caption}
        </motion.figcaption>
      </AnimatePresence>
    </figure>
  );
}
