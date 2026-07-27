import { motion } from "framer-motion";

export default function Section({ children, className = "", id }) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`py-16 md:py-24 ${className}`}
    >
      <div className="max-w-6xl mx-auto px-6">{children}</div>
    </motion.section>
  );
}

export function Eyebrow({ children }) {
  return (
    <span className="inline-block uppercase tracking-[0.22em] text-[11px] sm:text-xs text-accent font-bold">
      {children}
    </span>
  );
}

export function H2({ children, className = "" }) {
  return (
    <h2 className={`display mt-4 text-3xl sm:text-4xl md:text-5xl ${className}`}>
      {children}
    </h2>
  );
}
