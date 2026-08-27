import { motion } from "framer-motion";

// Por qué este componente existe solo en este caso:
// El caso de Emtelco tenía métricas (MetricsRow).
// El de Kioscos tenía actores (ActorsMap).
// Este tiene un concepto central que no es ni datos ni personas —
// es un modelo de aprendizaje con metáfora propia.
// ConceptBlock presenta ese modelo antes de que el visitante
// llegue a las decisiones y al proceso — establece el "por qué"
// de todas las decisiones que vienen después.
//
// Estructura visual:
// 1. Contraste viejo vs nuevo: dos columnas con tratamiento opuesto
// 2. Metáfora central: la frase que ancla el concepto
// 3. Tres momentos: grid 1:1:1 con número grande + título + descripción

export default function ConceptBlock({ concept }) {
  if (!concept) return null;

  return (
    <section>
      <p className="text-caption uppercase tracking-widest text-muted mb-6">
        El concepto
      </p>

      <p className="text-h2 font-semibold text-foreground mb-12 max-w-2xl">
        {concept.intro}
      </p>

      {/* Contraste: modelo viejo vs modelo nuevo */}
      <div className="grid md:grid-cols-2 gap-4 mb-14">
        {/* Modelo tradicional — atenuado, tachado */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4 }}
          className="rounded-xl p-6 border"
          style={{ borderColor: "var(--color-border)" }}>
          <p className="text-caption uppercase tracking-widest text-muted mb-5">
            Modelo tradicional
          </p>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            {concept.flujoViejo.map((paso, i) => (
              <span key={i} className="flex items-center gap-3">
                <span className="text-h4 font-medium text-muted line-through">
                  {paso}
                </span>
                {i < concept.flujoViejo.length - 1 && (
                  <span className="text-muted/30 text-body">→</span>
                )}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Modelo propuesto — fuerte, activo */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="rounded-xl p-6 border-2"
          style={{ borderColor: "var(--color-accent-secondary)" }}>
          <p
            className="text-caption uppercase tracking-widest font-semibold mb-5"
            style={{ color: "var(--color-accent-secondary)" }}>
            Modelo propuesto
          </p>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            {concept.flujoNuevo.map((paso, i) => (
              <span key={i} className="flex items-center gap-3">
                <span className="text-h4 font-semibold text-foreground">
                  {paso}
                </span>
                {i < concept.flujoNuevo.length - 1 && (
                  <span
                    className="text-body"
                    style={{
                      color: "var(--color-accent-secondary)",
                      opacity: 0.5,
                    }}>
                    →
                  </span>
                )}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Metáfora central */}
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="text-h3 font-medium text-muted italic mb-16 max-w-xl">
        &ldquo;{concept.metafora}&rdquo;
      </motion.p>

      {/* Tres momentos */}
      <div className="grid md:grid-cols-3 gap-8 md:gap-6 lg:gap-10">
        {concept.momentos.map((momento, i) => (
          <motion.div
            key={momento.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: i * 0.1 }}>
            {/* Número grande — mismo patrón que DecisionsScroll */}
            <p
              className="text-display font-bold leading-none mb-3"
              style={{ color: "var(--color-accent-secondary)" }}>
              {momento.numero}
            </p>

            <p className="text-h3 font-semibold text-foreground mb-1">
              {momento.titulo}
            </p>

            <p className="text-caption uppercase tracking-widest text-muted mb-4">
              {momento.subtitulo}
            </p>

            <p className="text-body text-muted leading-relaxed">
              {momento.descripcion}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
