import Section, { Eyebrow, H2 } from "./Section";
import { Brain, Send, FileOutput } from "lucide-react";

const camadas = [
  {
    icon: Brain,
    tag: "Camada 1 — o produto de verdade",
    t: "O seu método, documentado",
    d: "Antes de qualquer tecnologia, a gente senta e escreve o que hoje só existe na sua cabeça: as perguntas que você sempre se faz, o que faz um encontro entre gerações funcionar, como você monta uma proposta boa, o que combina com quem.",
    destaque: true,
  },
  {
    icon: Send,
    tag: "Camada 2",
    t: "O agente, no Telegram",
    d: "Áudio ou texto, do celular. Ele transcreve, entende, pergunta o que falta e constrói. Telegram primeiro porque é gratuito e imediato; espelhar no WhatsApp depois, com o método já validado.",
  },
  {
    icon: FileOutput,
    tag: "Camada 3",
    t: "A saída aplicável",
    d: "Documento formatado, planilha de cronograma e elenco, e um resumo curto pronto pra mandar pro artista ou produtor. O agente entrega peça pronta — não parágrafo pra você formatar.",
  },
];

export default function Camadas() {
  return (
    <Section id="camadas">
      <div className="max-w-3xl">
        <Eyebrow>A construção</Eyebrow>
        <H2>Três camadas — e a primeira é a que vale.</H2>
        <p className="mt-6 text-base md:text-lg text-muted leading-relaxed">
          Qualquer um pluga uma IA num bot. O que ninguém tem é o seu repertório
          de decisão. É por aí que a gente começa.
        </p>
      </div>

      <div className="mt-12 space-y-5">
        {camadas.map(({ icon: Icon, tag, t, d, destaque }) => (
          <div
            key={t}
            className={`rounded-2xl border p-6 md:p-8 ${
              destaque
                ? "border-accent/40 bg-accent/[0.06]"
                : "border-line bg-ink-2"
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
              <div>
                <span
                  className={`text-[11px] font-bold uppercase tracking-[0.18em] ${
                    destaque ? "text-accent" : "text-muted"
                  }`}
                >
                  {tag}
                </span>
                <h3 className="mt-2 text-xl md:text-2xl font-bold">{t}</h3>
                <p className="mt-3 text-[15px] md:text-base text-muted leading-relaxed max-w-3xl">
                  {d}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-8 text-sm md:text-[15px] text-muted max-w-3xl leading-relaxed border-l-2 border-accent pl-5">
        Sem a Camada 1, isso vira só mais um ChatGPT no Telegram. É por isso que
        o trabalho começa com uma conversa sua comigo — não com código.
      </p>
    </Section>
  );
}
