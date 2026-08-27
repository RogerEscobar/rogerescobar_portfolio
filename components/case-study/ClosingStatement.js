import { motion } from "framer-motion";

// Layout de dos columnas:
// Izquierda — "Reflexión" + texto de contexto (muted, body-lg)
// Derecha  — "Aprendizaje" + conclusión real (foreground, h2 bold)
//
// El contraste entre columnas (texto secundario / texto primario) hace
// el trabajo que antes intentaba hacer el cambio de tamaño en una sola
// columna. La asimetría de pesos es más limpia en grid que apilada.
//
// Por qué "Reflexión" a la izquierda y "Aprendizaje" a la derecha:
// El ojo lee izquierda → derecha. La reflexión contextualiza ("qué fue"),
// el aprendizaje concluye ("qué me llevo"). Ese orden es la narrativa correcta.

export default function ClosingStatement({ closing }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.6 }}>
      <div className="grid md:grid-cols-3 gap-12 md:gap-16 items-start">
        {/* Columna izquierda: Reflexión */}
        <div className="md:col-span-1">
          <p className="text-caption uppercase tracking-widest text-muted mb-5">
            Reflexión
          </p>
          <p className="text-body-lg text-muted leading-relaxed">
            {closing.context}
          </p>
        </div>

        {/* Columna derecha: Aprendizaje */}
        <div className="md:col-span-2">
          <p className="text-caption uppercase tracking-widest text-muted mb-5">
            Aprendizaje
          </p>
          <p className="text-h2 font-bold text-foreground leading-tight">
            {closing.insight}
          </p>
        </div>
      </div>
    </motion.section>
  );
}
