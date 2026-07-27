import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Section, { Eyebrow, H2 } from "./Section";

const itens = [
  {
    q: "Isso não é só um ChatGPT com outro nome?",
    a: "O modelo é parecido. A diferença é o que ele sabe. O ChatGPT começa do zero em toda conversa — você reexplica seu método, seus artistas, seu formato de proposta. Esse já parte do seu acervo. E devolve documento pronto, não texto pra você formatar.",
  },
  {
    q: "Meu método é meu diferencial. Vou entregar isso pra uma IA?",
    a: "A base fica na sua conta, no seu nome, e você pode apagar quando quiser. Ela não vira treino de modelo público nem é compartilhada. Documentar seu método também protege você: hoje ele existe só na sua cabeça.",
  },
  {
    q: "A IA vai criar no meu lugar?",
    a: "Não. Ela monta o esqueleto — conceito, estrutura, opções de line-up justificadas. A curadoria continua sua. O que muda é que você passa a editar em vez de começar da página em branco.",
  },
  {
    q: "Por que Telegram e não WhatsApp?",
    a: "Telegram é gratuito e imediato para bots. WhatsApp exige API oficial paga e aprovação. Começamos onde é rápido, validamos o método, e espelhamos no WhatsApp depois se fizer sentido.",
  },
  {
    q: "Quanto tempo até estar de pé?",
    a: "Uma sessão de método com você (1h30) e alguns dias de montagem. Dentro dos 15 dias do piloto você já usa em projeto real.",
  },
  {
    q: "E se eu não gostar?",
    a: "Para no piloto. Você fica com o documento do seu método — que já vale por si só, e é seu de qualquer forma.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <Section id="faq" className="bg-ink-2/40">
      <div className="max-w-3xl">
        <Eyebrow>Perguntas justas</Eyebrow>
        <H2>O que você deve estar pensando.</H2>
      </div>

      <div className="mt-10 max-w-3xl">
        {itens.map((it, i) => (
          <div key={i} className="border-b border-line">
            <button
              onClick={() => setOpen(open === i ? null : i)}
              aria-expanded={open === i}
              className="w-full flex justify-between items-center gap-4 py-5 text-left font-semibold text-[15px] md:text-base focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
            >
              {it.q}
              <ChevronDown
                className={`w-5 h-5 shrink-0 text-accent transition-transform ${
                  open === i ? "rotate-180" : ""
                }`}
              />
            </button>
            {open === i && (
              <p className="pb-6 text-[15px] text-muted leading-relaxed">{it.a}</p>
            )}
          </div>
        ))}
      </div>
    </Section>
  );
}
