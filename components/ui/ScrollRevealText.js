import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

/**
 * SCROLL REVEAL TEXT — Sticky scroll-driven
 *
 * El usuario DEBE scrollear a través de todo el bloque antes de que
 * la página continúe. Esto se logra con el patrón sticky container:
 *
 * ┌─────────────────────────────────────────┐  ← contenedor alto (200vh)
 * │  ┌───────────────────────────────────┐  │
 * │  │  sección sticky (100vh)           │  │  ← pegada al top del viewport
 * │  │  texto se ilumina con el scroll   │  │
 * │  └───────────────────────────────────┘  │
 * │                                         │
 * │  (espacio de scroll: ~100vh extra)      │
 * │                                         │
 * └─────────────────────────────────────────┘  ← solo aquí continúa el scroll
 *
 * Por qué funciona sin interceptar eventos:
 * - El contenedor exterior tiene height: 200vh
 * - La sección interior es position: sticky, top: 0
 * - El browser mantiene la sección visible mientras el usuario
 *   scrollea a través del espacio del contenedor
 * - useScroll trackea el contenedor exterior con offset ["start start", "end end"]
 *   → scrollYProgress va de 0 a 1 exactamente mientras la sección es visible
 * - Cuando el contenedor se agota, el sticky se suelta y el scroll continúa
 *
 * Opacity: inicia en 0 (invisible absoluto), termina en 1.
 * El overlap de 1.5 entre palabras hace que la revelación sea fluida.
 */

function Word({ word, scrollYProgress, start, end }) {
  const opacity = useTransform(scrollYProgress, [start, end], [0.15, 1]);

  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.25em]">
      {word}
    </motion.span>
  );
}

export default function ScrollRevealText({ text, className = "" }) {
  // ref en el contenedor EXTERIOR (el alto), no en la sección sticky
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    // "start start": scrollYProgress=0 cuando el TOP del contenedor
    //   toca el TOP del viewport (la sección acaba de volverse sticky)
    // "end end": scrollYProgress=1 cuando el BOTTOM del contenedor
    //   toca el BOTTOM del viewport (el sticky está a punto de soltarse)
    offset: ["start start", "end end"],
  });

  const words = text.split(" ").filter(Boolean);
  const total = words.length;

  return (
    // Contenedor exterior: la altura extra es el "scroll room"
    // 200vh = 100vh de la sección + 100vh de recorrido de scroll
    // Ajusta este valor si quieres que el efecto sea más lento (250vh)
    // o más rápido (150vh)
    <div ref={containerRef} style={{ height: "120vh" }} className={className}>
      {/* Sección sticky: se queda en pantalla mientras el usuario
          scrollea a través del contenedor exterior */}
      <div className="sticky top-0 flex min-h-[45vh] items-center pt-24 md:pt-72">
        <p className="text-2xl font-bold uppercase leading-tight tracking-tight md:text-4xl lg:text-6xl">
          {words.map((word, i) => (
            <Word
              key={`${word}-${i}`}
              word={word}
              scrollYProgress={scrollYProgress}
              start={i / total}
              end={Math.min((i + 1.5) / total, 1)}
            />
          ))}
        </p>
      </div>
    </div>
  );
}
