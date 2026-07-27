import { motion } from "framer-motion";
import { Mic } from "lucide-react";
import { site } from "../config";

export default function Hero() {
  return (
    <section className="relative min-h-[92vh] flex items-center overflow-hidden">
      <div className="absolute inset-0 stage-glow pointer-events-none" />
      <div className="relative max-w-6xl mx-auto px-6 py-24 md:py-28">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-ink-2 px-4 py-2 text-[11px] sm:text-xs uppercase tracking-[0.18em] text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Proposta feita só para {site.cliente}
          </span>

          <h1 className="display mt-7 text-[2.6rem] leading-[1.02] sm:text-6xl lg:text-7xl max-w-4xl">
            Sua ideia vira{" "}
            <span className="font-display italic font-medium text-accent normal-case tracking-normal">
              projeto pronto
            </span>{" "}
            em minutos.
          </h1>

          <p className="mt-7 text-base sm:text-lg md:text-xl text-muted max-w-2xl leading-relaxed">
            Você manda um áudio. Um agente que conhece o{" "}
            <strong className="text-white font-semibold">seu método</strong> devolve
            conceito, narrativa, line-up justificado e a proposta comercial,
            montados do jeito que você monta. Sem reexplicar tudo do zero, de novo,
            pro ChatGPT.
          </p>

          <div className="mt-10 flex items-start gap-3 rounded-2xl border border-line bg-ink-2/70 p-5 max-w-xl">
            <Mic className="w-5 h-5 text-accent shrink-0 mt-0.5" />
            <p className="text-[15px] sm:text-base text-muted leading-relaxed">
              <span className="text-white">Áudio de 30 segundos:</span> “bora montar
              um Gilberto Gil com a nova geração do afrobeat brasileiro, formato
              imersivo.”
              <br />
              <span className="text-accent">→ documento estruturado de volta.</span>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
