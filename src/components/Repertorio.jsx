import Section, { Eyebrow, H2 } from "./Section";
import { projetos } from "../config";

export default function Repertorio() {
  return (
    <Section id="repertorio" className="bg-ink-2/40">
      <div className="max-w-3xl">
        <Eyebrow>Feito pro seu repertório</Eyebrow>
        <H2>Não é uma IA que aprendeu música na internet.</H2>
        <p className="mt-6 text-base md:text-lg text-muted leading-relaxed">
          É um sistema que estuda como{" "}
          <strong className="text-white font-semibold">você</strong> conecta
          gerações — formação original com nome novo, consagrado com quem está
          chegando, show com narrativa em vez de setlist.
        </p>
      </div>

      <div className="mt-10 flex flex-wrap gap-3">
        {projetos.map((p) => (
          <span
            key={p}
            className="rounded-full border border-line bg-ink px-4 py-2.5 text-sm text-muted"
          >
            {p}
          </span>
        ))}
      </div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-line bg-ink p-6 md:p-8">
          <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-muted">
            Hoje
          </h3>
          <ul className="mt-5 space-y-3 text-[15px] text-muted">
            <li>Ideia na cabeça</li>
            <li>Horas digitando contexto no ChatGPT</li>
            <li>Resposta genérica que você reescreve</li>
            <li>Copiar, colar, formatar documento</li>
            <li className="text-white">Dias até a proposta sair</li>
          </ul>
        </div>
        <div className="rounded-2xl border border-accent/40 bg-accent/[0.06] p-6 md:p-8">
          <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-accent">
            Com o agente
          </h3>
          <ul className="mt-5 space-y-3 text-[15px] text-white/90">
            <li>Áudio de 30 segundos</li>
            <li>Duas ou três respostas suas</li>
            <li>Estrutura montada no seu padrão</li>
            <li>Documento pronto, já formatado</li>
            <li className="text-accent font-semibold">
              Proposta na rua no mesmo dia
            </li>
          </ul>
        </div>
      </div>
    </Section>
  );
}
