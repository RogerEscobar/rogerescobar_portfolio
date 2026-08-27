import { motion } from "framer-motion";

// Layout: 3 columnas en desktop (una por grupo), apiladas en mobile.
// Cada grupo tiene un color distinto para que el ojo entienda la separación
// sin necesitar un encabezado grande — el color hace el trabajo estructural.
//
// Clientes  → cyan   (--color-accent)
// Carniceros → magenta (--color-accent-secondary)
// Negocio   → foreground (neutro, es el actor con menos matices)
//
// Por qué cards y no lista de bullets:
// Los actores tienen roles, motivaciones y relaciones con el producto
// que son el argumento central del caso. Una lista los aplana.
// Las cards les dan peso individual — cada actor es una pieza del sistema,
// no un punto de una enumeración.

const GROUP_COLORS = [
  "var(--color-accent)",
  "var(--color-accent-secondary)",
  "var(--color-foreground)",
];

export default function ActorsMap({ actores }) {
  if (!actores?.grupos?.length) return null;

  return (
    <section>
      <p className="text-caption uppercase tracking-widest text-muted mb-4">
        Sistema de actores
      </p>

      {actores.intro && (
        <p className="text-body-lg text-muted leading-relaxed mb-12 max-w-2xl">
          {actores.intro}
        </p>
      )}

      <div className="grid md:grid-cols-3 gap-8 md:gap-6 lg:gap-10">
        {actores.grupos.map((grupo, gi) => {
          const color = GROUP_COLORS[gi] ?? "var(--color-foreground)";

          return (
            <motion.div
              key={grupo.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: gi * 0.1 }}>
              {/* Header del grupo */}
              <div className="flex items-center gap-2 mb-5">
                <div
                  className="w-2 h-2 rounded-full flex-shrink-0"
                  style={{ backgroundColor: color }}
                />
                <p
                  className="text-caption uppercase tracking-widest font-semibold"
                  style={{ color }}>
                  {grupo.titulo}
                </p>
              </div>

              {/* Cards de actores */}
              <div className="space-y-3">
                {grupo.actores.map((actor, ai) => (
                  <motion.div
                    key={actor.id}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.35, delay: gi * 0.1 + ai * 0.07 }}
                    className="rounded-xl p-5 border"
                    style={{ borderColor: "var(--color-border)" }}>
                    {/* Indicador de color + nombre */}
                    <div className="flex items-start gap-3 mb-2">
                      <div
                        className="w-1 rounded-full flex-shrink-0 mt-1"
                        style={{
                          backgroundColor: color,
                          height: "1.1em",
                          opacity: 0.6,
                        }}
                      />
                      <p className="text-body font-semibold text-foreground">
                        {actor.nombre}
                      </p>
                    </div>

                    <p className="text-body-sm text-muted leading-relaxed pl-4">
                      {actor.descripcion}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
