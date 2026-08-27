import { motion } from "framer-motion";

export default function QuestionBlock({ question, id }) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="w-full bg-navy-600 py-20 md:py-28"
      style={{ scrollMarginTop: "96px" }}>
      <div className="max-w-4xl mx-auto px-6">
        <p className="text-caption uppercase tracking-widest text-cyan-300 mb-6">
          La pregunta que lo inició todo
        </p>
        <p className="text-h2 md:text-display font-semibold text-neutral-100 leading-tight">
          {question}
        </p>
      </div>
    </motion.section>
  );
}
