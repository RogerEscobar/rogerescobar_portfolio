// Los placeholders usan aspect-video para reservar exactamente el espacio
// que ocupará la imagen real. Cuando tengas los assets, reemplaza el div
// de placeholder por <Image> de next/image — el grid no cambia.

export default function EvidenceGrid({ evidence }) {
  if (!evidence?.length) return null;

  return (
    <section>
      <p className="text-caption uppercase tracking-widest text-muted mb-8">
        Evidencia
      </p>

      <div className="grid sm:grid-cols-2 gap-6">
        {evidence.map((item) => (
          <figure key={item.id}>
            <div
              className="aspect-video rounded-xl border-2 border-dashed flex items-center justify-center"
              style={{ borderColor: "var(--color-border)" }}>
              <span className="text-body-sm text-muted">Imagen pendiente</span>
            </div>
            <figcaption className="text-body-sm text-muted mt-3">
              {item.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
