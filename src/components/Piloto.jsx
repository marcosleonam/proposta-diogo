import Section, { Eyebrow, H2, Reveal, Stagger, StaggerItem } from "./Section";
import Mark from "./Mark";
import { Check } from "lucide-react";

const inclui = [
  "Sessão de método: 1h30 comigo, gravada, pra documentar o seu jeito de montar projeto",
  "Base de conhecimento v1: seus projetos, sua estrutura de proposta, suas fichas de artista",
  "Agente rodando no Telegram, aceitando áudio e texto",
  "Saída automática em documento formatado (Google Docs), pronto pra enviar",
  "15 dias de ajuste fino com você usando de verdade",
];

export default function Piloto() {
  return (
    <Section id="piloto">
      <Reveal className="max-w-3xl">
        <Eyebrow>O primeiro passo</Eyebrow>
        <H2>Piloto de 15 dias. Um fluxo só, funcionando.</H2>
        <p className="mt-6 text-lg md:text-xl text-muted leading-relaxed">
          Nada de projeto de seis meses. A gente monta o caminho mais curto:
          áudio entra, projeto estruturado sai, e você usa no seu próximo
          encontro de verdade.{" "}
          <Mark>Se não economizar seu tempo, para aí.</Mark>
        </p>
      </Reveal>

      <div className="mt-12 grid grid-cols-1 lg:grid-cols-5 gap-6">
        <Reveal className="lg:col-span-3 rounded-2xl border border-line bg-ink-2 p-6 md:p-8 h-full">
          <h3 className="text-lg font-bold">O que entra no piloto</h3>
          <Stagger className="mt-6 space-y-4" step={0.09}>
            {inclui.map((i) => (
              <StaggerItem key={i} className="flex gap-3">
                <Check className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <span className="text-base text-muted leading-relaxed">{i}</span>
              </StaggerItem>
            ))}
          </Stagger>
        </Reveal>

        <Reveal
          delay={0.15}
          className="lg:col-span-2 rounded-2xl border border-accent/40 bg-accent/[0.06] p-6 md:p-8 h-full"
        >
          <h3 className="text-lg font-bold">Depois do piloto</h3>
          <p className="mt-4 text-base text-muted leading-relaxed">
            Com o método validado, a gente amplia: mais fluxos, planilha de
            cronograma e elenco, espelho no WhatsApp e manutenção mensal.
          </p>
          <p className="mt-4 text-base text-muted leading-relaxed">
            A base de conhecimento é <strong className="text-white">sua</strong>,
            na sua conta. Você leva embora quando quiser.
          </p>
        </Reveal>
      </div>
    </Section>
  );
}
