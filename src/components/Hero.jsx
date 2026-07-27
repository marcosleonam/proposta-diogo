import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import { Mic } from "lucide-react";
import { site } from "../config";
import Mark from "./Mark";

const EASE = [0.22, 1, 0.36, 1];

const entra = {
  hidden: {},
  show: { transition: { staggerChildren: 0.13, delayChildren: 0.1 } },
};

export default function Hero() {
  const ref = useRef(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    mass: 0.4,
  });

  // A dobra 1 "sobe e apaga" conforme sai — corte de cinema, não corte seco.
  const y = useTransform(smooth, [0, 1], [0, -110]);
  const opacity = useTransform(smooth, [0, 0.75], [1, 0]);
  const glowY = useTransform(smooth, [0, 1], [0, 160]);
  const glowScale = useTransform(smooth, [0, 1], [1, 1.35]);

  const item = {
    hidden: { opacity: 0, y: reduce ? 0 : 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.85, ease: EASE } },
  };

  return (
    <section
      ref={ref}
      className="relative min-h-[100svh] flex items-center overflow-hidden"
    >
      <motion.div
        style={reduce ? undefined : { y: glowY, scale: glowScale }}
        className="absolute inset-0 stage-glow pointer-events-none will-change-transform"
      />
      {/* varredura de refletor: passa uma vez, devagar */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0, x: "-30%" }}
        animate={{ opacity: [0, 0.5, 0], x: "40%" }}
        transition={{ duration: 3.2, ease: "easeInOut", delay: 0.4 }}
        className="absolute -top-1/4 left-0 h-[150%] w-1/2 pointer-events-none
                   bg-[linear-gradient(100deg,transparent,rgba(227,178,60,0.10),transparent)]
                   blur-2xl will-change-transform"
      />

      <motion.div
        style={reduce ? undefined : { y, opacity }}
        className="relative w-full max-w-6xl mx-auto px-5 sm:px-6 py-28 md:py-32 will-change-transform"
      >
        <motion.div variants={entra} initial="hidden" animate="show">
          <motion.div variants={item}>
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-ink-2 px-4 py-2 text-[10px] sm:text-xs uppercase tracking-[0.18em] text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
              Proposta feita só para {site.cliente}
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="display mt-7 text-[clamp(2.5rem,10.5vw,4.75rem)] leading-[1.02] lg:text-[5.25rem] max-w-4xl"
          >
            Sua ideia vira{" "}
            <span className="font-display italic font-medium text-accent normal-case tracking-normal">
              projeto pronto
            </span>{" "}
            em minutos.
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-7 text-[clamp(1rem,4.3vw,1.3rem)] text-muted max-w-2xl leading-relaxed"
          >
            Você manda um áudio. Um agente que conhece o{" "}
            <Mark>seu método</Mark> devolve conceito, narrativa, line-up
            justificado e a proposta comercial, montados do jeito que você
            monta. Sem reexplicar tudo do zero, de novo, pro ChatGPT.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-10 flex items-start gap-3 rounded-2xl border border-line bg-ink-2/70 p-5 max-w-xl backdrop-blur-sm"
          >
            <Mic className="w-5 h-5 text-accent shrink-0 mt-0.5" />
            <p className="text-[15px] sm:text-base text-muted leading-relaxed">
              <span className="text-white">Você manda um áudio:</span> “bora
              montar um Gilberto Gil com a nova geração do afrobeat brasileiro,
              formato imersivo.”
              <br />
              <span className="text-accent">
                → documento estruturado de volta.
              </span>
            </p>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* indicador de rolagem */}
      <motion.div
        aria-hidden
        style={reduce ? undefined : { opacity }}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 h-10 w-px overflow-hidden bg-line"
      >
        <motion.span
          animate={{ y: ["-100%", "180%"] }}
          transition={{ duration: 2.1, repeat: Infinity, ease: "easeInOut" }}
          className="block h-4 w-full bg-accent"
        />
      </motion.div>
    </section>
  );
}
