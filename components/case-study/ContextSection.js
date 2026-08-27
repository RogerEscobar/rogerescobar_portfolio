// Las líneas de "tension" son afirmaciones cortas que se contrastan entre sí.
// Tratarlas como text-h4 en vez de text-body-lg les da el peso que merecen:
// no son datos, son el diagnóstico del problema sistémico del proyecto.

export default function ContextSection({ context }) {
  return (
    <section>
      <p className="text-caption uppercase tracking-widest text-muted mb-10">
        Tensión + contexto
      </p>

      <p className="text-body-lg text-foreground leading-relaxed mb-10">
        {context.intro}
      </p>

      <div className="space-y-4 mb-10">
        {context.tension.map((line, i) => (
          <p
            key={i}
            className="text-h4 text-foreground font-medium pl-5 border-l-2"
            style={{ borderColor: "var(--color-accent)" }}>
            {line}
          </p>
        ))}
      </div>

      <p className="text-body-lg text-foreground leading-relaxed">
        {context.closing}
      </p>
    </section>
  );
}
