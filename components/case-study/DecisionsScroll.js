import { motion } from "framer-motion";

// Por qué scroll y no accordion:
// El accordion esconde el razonamiento. Para un portafolio senior donde
// la fortaleza del caso está en la calidad de las decisiones, colapsar
// esa información manda el mensaje equivocado. Scroll continuo → el
// visitante ve el pensamiento completo.
//
// Números grandes (01, 02...) en text-display + text-accent:
// Son decorativos/jerarquizantes, no son el contenido principal.
// El título es lo que se lee primero → el número es el ancla visual.
//
// Grid 2x2 para los sub-campos:
// Problema/Evidencia en la fila superior, Decisión/Impacto en la inferior.
// Este layout hace que el ojo recorra: diagnóstico → acción.
// Impacto siempre en la posición inferior-derecha, en color acento:
// es el cierre de cada decisión.
//
// NOTA: elimina DecisionsAccordion.js de components/case-study/
// — ya no se usa en ninguna página.

export default function DecisionsScroll({ decisions }) {
  return (
    <section>
      <p className="text-caption uppercase tracking-widest text-muted mb-12">
        Decisiones clave
      </p>

      <div>
        {decisions.map((d, i) => (
          <motion.div
            key={d.id}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="border-t py-12 md:py-16"
            style={{ borderColor: "var(--color-border)" }}>
            {/* Número — ancla visual */}
            <p className="text-display font-bold text-accent leading-none mb-4">
              {String(i + 1).padStart(2, "0")}
            </p>

            {/* Título de la decisión */}
            <h3 className="text-h2 font-semibold text-foreground mb-10">
              {d.title}
            </h3>

            {/* Sub-campos en grid: diagnóstico arriba, acción abajo */}
            <div className="grid md:grid-cols-2 gap-8">
              <Field label="Problema" value={d.problema} />
              <Field label="Evidencia" value={d.evidencia} />
              <Field label="Decisión" value={d.decision} />
              <Field label="Impacto" value={d.impacto} highlight />
            </div>
          </motion.div>
        ))}

        {/* Línea de cierre del último item */}
        <div
          className="border-t"
          style={{ borderColor: "var(--color-border)" }}
        />
      </div>
    </section>
  );
}

function Field({ label, value, highlight }) {
  return (
    <div>
      <p className="text-caption uppercase tracking-widest text-muted mb-2">
        {label}
      </p>
      <p
        className={
          highlight
            ? "text-body-lg font-semibold"
            : "text-body-lg text-foreground leading-relaxed"
        }
        style={highlight ? { color: "var(--color-accent)" } : undefined}>
        {value}
      </p>
    </div>
  );
}
