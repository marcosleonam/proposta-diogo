import { motion, useReducedMotion } from "framer-motion";

const GOLD = "rgba(227,178,60,0.33)";

/**
 * Marca-texto dourado. Um por dobra, sempre na frase-foco.
 * O traço é "pintado" da esquerda pra direita quando a frase entra em tela.
 * Usa background-size (e não width) pra acompanhar quebra de linha no mobile.
 */
export default function Mark({ children, className = "" }) {
  const reduce = useReducedMotion();
  return (
    <motion.mark
      initial={{ backgroundSize: reduce ? "100% 100%" : "0% 100%" }}
      whileInView={{ backgroundSize: "100% 100%" }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
      style={{
        backgroundImage: `linear-gradient(${GOLD}, ${GOLD})`,
        backgroundRepeat: "no-repeat",
        backgroundPosition: "left center",
        WebkitBoxDecorationBreak: "clone",
        boxDecorationBreak: "clone",
      }}
      className={`bg-transparent text-white font-semibold rounded-[3px] px-1.5 -mx-0.5 py-[0.1em] ${className}`}
    >
      {children}
    </motion.mark>
  );
}
