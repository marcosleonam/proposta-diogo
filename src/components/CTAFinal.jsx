import { motion } from "framer-motion";
import { site } from "../config";

export default function CTAFinal() {
  return (
    <section id="contato" className="relative overflow-hidden py-20 md:py-28">
      <div className="absolute inset-0 stage-glow pointer-events-none" />
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative max-w-3xl mx-auto px-6 text-center"
      >
        <h2 className="display text-3xl sm:text-4xl md:text-5xl">
          Dez minutos e você decide.
        </h2>
        <p className="mt-6 text-base md:text-lg text-muted leading-relaxed">
          Já montei um protótipo com projetos seus que são públicos. Você manda um
          áudio na minha frente e vê o que volta. Se não te economizar tempo, eu
          sumo — sem proposta comprida, sem insistência.
        </p>
        <p className="mt-10 text-sm md:text-base text-white">
          É só me responder por aqui mesmo que a gente marca.
        </p>
        <p className="mt-3 text-sm text-muted">
          {site.autor} · {site.autorDescricao}
        </p>
      </motion.div>
    </section>
  );
}
