import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import { site } from "../config";
import Mark from "./Mark";

export default function CTAFinal() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 30,
    mass: 0.4,
  });
  // o refletor acende conforme a última dobra entra
  const glowOpacity = useTransform(smooth, [0, 1], [0.25, 1]);
  const glowScale = useTransform(smooth, [0, 1], [0.85, 1.1]);

  return (
    <section
      ref={ref}
      id="contato"
      className="relative overflow-hidden py-24 md:py-32"
    >
      <motion.div
        style={
          reduce ? undefined : { opacity: glowOpacity, scale: glowScale }
        }
        className="absolute inset-0 stage-glow pointer-events-none will-change-transform"
      />
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="relative max-w-3xl mx-auto px-5 sm:px-6 text-center"
      >
        <h2 className="display text-[clamp(1.9rem,8vw,3.25rem)] lg:text-[3.5rem]">
          Dez minutos e você decide.
        </h2>
        <p className="mt-6 text-lg md:text-xl text-muted leading-relaxed">
          Já montei um protótipo com projetos seus que são públicos.{" "}
          <Mark>Você manda um áudio na minha frente e vê o que volta.</Mark> Se
          não te economizar tempo, eu sumo, sem proposta comprida, sem
          insistência.
        </p>
        <p className="mt-10 text-base md:text-lg text-white">
          É só me responder por aqui mesmo que a gente marca.
        </p>
        <p className="mt-3 text-sm text-muted">
          {site.autor} · {site.autorDescricao}
        </p>
      </motion.div>
    </section>
  );
}
