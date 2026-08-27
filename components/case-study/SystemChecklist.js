import { motion } from "framer-motion";

// Por qué este componente existe:
// El checklist del paquete gráfico es documentación de design system
// aplicada a motion — algo que ningún otro componente del portafolio
// resuelve bien. Una lista de texto plano aplana el argumento;
// los badges de estado comunican que cada elemento tiene un rol
// dentro del sistema, no solo un nombre.
//
// Paleta de estados:
// Animado    → magenta (--color-accent-secondary): es lo más dinámico del sistema
// Reutilizable → cyan (--color-accent): es la base del sistema
// Modular    → cyan con menos peso: variante estructural
// Plantilla  → foreground/muted: neutro, base tipográfica
// Escalable  → cyan: crece sin cambiar
// Variable   → muted: el único elemento sin restricción de comportamiento

const STATUS_STYLES = {
  Animado: {
    background: "rgba(233, 30, 140, 0.1)",
    color: "var(--color-accent-secondary)",
  },
  Reutilizable: {
    background: "rgba(6, 234, 214, 0.1)",
    color: "var(--color-accent)",
  },
  Modular: {
    background: "rgba(6, 234, 214, 0.08)",
    color: "var(--color-accent)",
  },
  Plantilla: {
    background: "var(--color-border)",
    color: "var(--color-foreground)",
  },
  Escalable: {
    background: "rgba(6, 234, 214, 0.1)",
    color: "var(--color-accent)",
  },
  Variable: {
    background: "transparent",
    color: "var(--color-muted)",
  },
};

export default function SystemChecklist({ checklist }) {
  if (!checklist?.items?.length) return null;

  return (
    <section>
      <p className="text-caption uppercase tracking-widest text-muted mb-4">
        El paquete gráfico
      </p>

      {checklist.intro && (
        <p className="text-body-lg text-muted leading-relaxed mb-10 max-w-2xl">
          {checklist.intro}
        </p>
      )}

      {/* Lista de componentes */}
      <div className="border-t" style={{ borderColor: "var(--color-border)" }}>
        {checklist.items.map((item, i) => {
          const statusStyle =
            STATUS_STYLES[item.estado] ?? STATUS_STYLES.Variable;

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              className="flex items-center justify-between gap-6 py-4 border-b"
              style={{ borderColor: "var(--color-border)" }}>
              {/* Nombre del componente */}
              <p className="text-body text-foreground">{item.componente}</p>

              {/* Badge de estado */}
              <span
                className="text-caption font-semibold uppercase tracking-wider px-3 py-1 rounded-full whitespace-nowrap flex-shrink-0"
                style={{
                  background: statusStyle.background,
                  color: statusStyle.color,
                }}>
                {item.estado}
              </span>
            </motion.div>
          );
        })}
      </div>

      {/* Nota de cierre */}
      {checklist.nota && (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-body-sm text-muted italic mt-8 max-w-xl">
          {checklist.nota}
        </motion.p>
      )}
    </section>
  );
}
