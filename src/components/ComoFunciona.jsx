import Section, { Eyebrow, H2 } from "./Section";
import { Mic, MessagesSquare, BookOpen, FileCheck2 } from "lucide-react";

const passos = [
  {
    icon: Mic,
    n: "1",
    t: "Você manda um áudio",
    d: "“Quero um encontro do Zeca com um nome novo do samba, tema virada de geração, formato teatro.” Do celular, andando na rua.",
  },
  {
    icon: MessagesSquare,
    n: "2",
    t: "Ele pergunta só o que falta",
    d: "Praça, data, duração, porte de orçamento. As mesmas perguntas que você já se faz — porque foram tiradas de você.",
  },
  {
    icon: BookOpen,
    n: "3",
    t: "Consulta o seu acervo",
    d: "Seus projetos passados, suas fichas de artista, sua estrutura de proposta. Ele constrói como você construiria.",
  },
  {
    icon: FileCheck2,
    n: "4",
    t: "Devolve o entregável",
    d: "Conceito, sinopse narrativa, line-up justificado, esqueleto de roteiro e rascunho de proposta — em documento formatado, não em texto solto pra copiar e colar.",
  },
];

export default function ComoFunciona() {
  return (
    <Section id="como-funciona" className="bg-ink-2/40">
      <div className="max-w-3xl">
        <Eyebrow>Como funciona</Eyebrow>
        <H2>Da ideia ao documento, sem sair da conversa.</H2>
      </div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
        {passos.map(({ icon: Icon, n, t, d }) => (
          <div
            key={n}
            className="relative rounded-2xl border border-line bg-ink p-6 md:p-8"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent/12 border border-accent/30">
                <Icon className="w-5 h-5 text-accent" />
              </div>
              <span className="display text-4xl text-line select-none">{n}</span>
            </div>
            <h3 className="mt-5 text-lg md:text-xl font-bold">{t}</h3>
            <p className="mt-3 text-[15px] text-muted leading-relaxed">{d}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-2xl border border-accent/25 bg-accent/[0.06] p-6 md:p-7">
        <p className="text-[15px] md:text-base leading-relaxed">
          <strong className="text-accent">Fim.</strong> Sem abrir o ChatGPT, sem
          reescrever prompt, sem formatar documento à mão. A ideia sai da sua
          cabeça e entra na rua no mesmo dia.
        </p>
      </div>
    </Section>
  );
}
