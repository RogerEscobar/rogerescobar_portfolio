import { motion } from "framer-motion";

// Jerarquía redefinida:
// Antes: title en text-display competía visualmente con la pregunta.
// Ahora: cliente + año como eyebrow, proyecto como text-h3 semibold.
// El tamaño grande se reserva para la QuestionBlock — que es donde
// el visitante debe detenerse.

export default function CaseStudyHero({ meta, hero }) {
  return (
    <motion.header
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}>
      {/* Eyebrow: cliente · año */}
      <p className="text-caption uppercase tracking-widest text-muted mb-3">
        {meta.cliente} · {meta.año}
      </p>

      {/* Título: informativo, no protagónico */}
      <h1 className="text-h3 font-semibold text-foreground mb-6">
        {hero.eyebrow}
      </h1>

      {/* Metadata: categoría + tools en una línea */}
      <p className="text-body-sm text-muted">
        {meta.categoria} · {meta.tags.join(" · ")}
      </p>
    </motion.header>
  );
}
