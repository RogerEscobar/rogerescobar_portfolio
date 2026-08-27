import { motion } from "framer-motion";

export default function InsightCallout({ text, scopeLine, id }) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.7 }}
      className="w-full bg-navy-500 py-20 md:py-28"
      style={{ scrollMarginTop: "96px" }}>
      <div className="max-w-4xl mx-auto px-6">
        <p className="text-caption uppercase tracking-widest text-cyan-300 mb-8">
          El hallazgo
        </p>

        <p className="text-h3 md:text-h2 font-medium text-neutral-100 leading-snug mb-8">
          {text}
        </p>

        {scopeLine && (
          <p
            className="text-body-sm text-neutral-100 pt-6 border-t"
            style={{ borderColor: "rgba(241,241,241,0.15)", opacity: 0.6 }}>
            {scopeLine}
          </p>
        )}
      </div>
    </motion.section>
  );
}
