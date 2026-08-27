import { motion } from "framer-motion";

// Por qué clamp() en el font-size de los valores:
// text-display (56px) se ve bien en desktop, pero aplasta en móvil.
// clamp(3rem, 6vw, 5rem) = mínimo 48px, escala con viewport, máximo 80px.
// Tailwind no tiene esto en el config actual, así que inline style es la
// forma más limpia de lograrlo sin modificar tailwind.config.mjs.
//
// Por qué el criterio queda en este componente y no en uno separado:
// Son la cara A y cara B del mismo argumento: los números muestran QUÉ pasó,
// el criterio explica POR QUÉ las decisiones fueron esas. Separarlos
// cortaría la conexión narrativa.

export default function MetricsRow({ metrics, criterio }) {
  return (
    <section>
      {/* Fila de números */}
      <div
        className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 pb-16 mb-16 border-b"
        style={{ borderColor: "var(--color-border)" }}>
        {metrics.map((metric, i) => (
          <motion.div
            key={metric.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.1 }}>
            <p
              className="font-bold text-foreground leading-none mb-3"
              style={{ fontSize: "clamp(3rem, 6vw, 5rem)" }}>
              {metric.value}
            </p>
            <p className="text-body font-medium text-foreground mb-1">
              {metric.label}
            </p>
            <p className="text-body-sm text-muted">{metric.detail}</p>
          </motion.div>
        ))}
      </div>

      {/* Criterio */}
      <div className="max-w-2xl">
        <p className="text-caption uppercase tracking-widest text-muted mb-4">
          Criterio
        </p>
        <p className="text-body-lg text-foreground leading-relaxed">
          {criterio}
        </p>
      </div>
    </section>
  );
}
