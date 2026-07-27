import { motion, useReducedMotion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];

export default function Section({ children, className = "", id }) {
  return (
    <section id={id} className={`relative py-20 md:py-28 lg:py-32 ${className}`}>
      <div className="max-w-6xl mx-auto px-5 sm:px-6">{children}</div>
    </section>
  );
}

/** Entrada padrão da página: mesma assinatura em toda dobra. */
export function Reveal({ children, delay = 0, y = 36, className = "" }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={{ opacity: 0, y: reduce ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.75, ease: EASE, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Lista com entrada em cascata — usada nos grids de card. */
export function Stagger({ children, className = "", step = 0.1 }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: step } } }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className = "" }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: reduce ? 0 : 28 },
        show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
      }}
      className={className}
    >
      {children}
    </motion.div>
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
    <h2
      className={`display mt-4 text-[clamp(1.85rem,7vw,3.25rem)] lg:text-[3.5rem] ${className}`}
    >
      {children}
    </h2>
  );
}
