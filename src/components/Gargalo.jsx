import Section, { Eyebrow, H2, Reveal, Stagger, StaggerItem } from "./Section";
import Mark from "./Mark";

const dores = [
  {
    n: "01",
    t: "A ideia nasce em 5 minutos. O projeto leva vários dias.",
    d: "Conceito, narrativa, line-up, roteiro, proposta. Tudo digitado do zero, toda vez.",
  },
  {
    n: "02",
    t: "Você reexplica seu método a cada conversa nova.",
    d: "O ChatGPT não sabe como você conecta gerações. Você é que carrega isso.",
  },
  {
    n: "03",
    t: "Projeto que não vira proposta é show que não acontece.",
    d: "O que trava não é a criação. É o tempo de transformar a ideia em documento apresentável.",
  },
  {
    n: "04",
    t: "Sua melhor curadoria depende de você estar descansado.",
    d: "Sem um padrão de fora, o projeto sai no nível do dia, não no nível do seu melhor.",
  },
];

export default function Gargalo() {
  return (
    <Section id="gargalo">
      <Reveal className="max-w-3xl">
        <Eyebrow>O gargalo</Eyebrow>
        <H2>
          O trabalho pesado não é criar.
          <br />É estruturar.
        </H2>
        <p className="mt-6 text-lg md:text-xl text-muted leading-relaxed">
          Você já sabe qual encontro faz sentido antes de qualquer um.{" "}
          <Mark>O que consome é o parto:</Mark> virar a ideia em algo que dá pra
          mandar pro artista, pro produtor, pro patrocinador.
        </p>
      </Reveal>

      <Stagger className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
        {dores.map((d) => (
          <StaggerItem
            key={d.n}
            className="group rounded-2xl border border-line bg-ink-2 p-6 md:p-7
                       transition-colors duration-300 hover:border-accent/35"
          >
            <span className="text-xs font-bold tracking-[0.2em] text-accent">
              {d.n}
            </span>
            <h3 className="mt-3 text-lg md:text-xl font-bold leading-snug">
              {d.t}
            </h3>
            <p className="mt-3 text-base text-muted leading-relaxed">{d.d}</p>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
