import Section, { Eyebrow, H2, Reveal, Stagger, StaggerItem } from "./Section";
import Mark from "./Mark";
import { Brain, Send, FileOutput } from "lucide-react";

const camadas = [
  {
    icon: Brain,
    tag: "Camada 1 · o produto de verdade",
    t: "O seu método, documentado",
    intro:
      "Antes de qualquer tecnologia, a gente senta e escreve o que hoje só existe na sua cabeça:",
    itens: [
      "As perguntas que você sempre se faz",
      "O que faz um encontro entre gerações funcionar",
      "Como você monta uma proposta boa",
      "O que combina com quem",
    ],
    destaque: true,
  },
  {
    icon: Send,
    tag: "Camada 2",
    t: "O agente, no Telegram",
    intro: "Áudio ou texto, direto do celular:",
    itens: [
      "Ele transcreve, entende e pergunta o que falta",
      "Monta o projeto no seu padrão",
      "Telegram primeiro porque é gratuito e imediato",
      "WhatsApp depois, com o método já validado",
    ],
  },
  {
    icon: FileOutput,
    tag: "Camada 3",
    t: "A saída aplicável",
    intro: "O agente entrega peça pronta, não parágrafo pra você formatar:",
    itens: [
      "Documento formatado",
      "Planilha de cronograma e elenco",
      "Resumo curto pra mandar pro artista ou produtor",
    ],
  },
];

export default function Camadas() {
  return (
    <Section id="camadas">
      <Reveal className="max-w-3xl">
        <Eyebrow>A construção</Eyebrow>
        <H2>Três camadas. E a primeira é a que vale.</H2>
        <p className="mt-6 text-lg md:text-xl text-muted leading-relaxed">
          Qualquer um pluga uma IA num bot.{" "}
          <Mark>O que ninguém tem é o seu repertório de decisão.</Mark> É por aí
          que a gente começa.
        </p>
      </Reveal>

      <Stagger className="mt-12 space-y-5" step={0.14}>
        {camadas.map(({ icon: Icon, tag, t, intro, itens, destaque }) => (
          <StaggerItem
            key={t}
            className={`rounded-2xl border p-6 md:p-8 transition-colors duration-300 ${
              destaque
                ? "border-accent/40 bg-accent/[0.06]"
                : "border-line bg-ink-2 hover:border-accent/30"
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-start gap-5">
              <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${
                  destaque
                    ? "bg-accent text-black border-accent"
                    : "bg-ink-3 text-accent border-line"
                }`}
              >
                <Icon className="w-6 h-6" />
              </div>
              <div className="min-w-0">
                <span
                  className={`text-[11px] font-bold uppercase tracking-[0.18em] ${
                    destaque ? "text-accent" : "text-muted"
                  }`}
                >
                  {tag}
                </span>
                <h3 className="mt-2 text-xl md:text-2xl font-bold">{t}</h3>
                <p className="mt-3 text-base md:text-lg text-muted leading-relaxed max-w-3xl">
                  {intro}
                </p>
                <ul className="mt-4 space-y-2.5 max-w-3xl">
                  {itens.map((i) => (
                    <li key={i} className="flex gap-3 items-start">
                      <span
                        className={`mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full ${
                          destaque ? "bg-accent" : "bg-muted"
                        }`}
                      />
                      <span className="text-base md:text-lg text-muted leading-relaxed">
                        {i}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </StaggerItem>
        ))}
      </Stagger>

      <Reveal delay={0.1}>
        <p className="mt-8 text-base text-muted max-w-3xl leading-relaxed border-l-2 border-accent pl-5">
          Sem a Camada 1, isso vira só mais um ChatGPT no Telegram. É por isso
          que o trabalho começa com uma conversa sua comigo, não com código.
        </p>
      </Reveal>
    </Section>
  );
}
