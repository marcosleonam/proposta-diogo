import { projetos } from "../config";

export default function Marquee() {
  const linha = [...projetos, ...projetos];
  return (
    <div className="relative border-y border-line bg-ink-2 py-4 overflow-hidden">
      {/* bordas esfumaçadas: a faixa "entra e sai" do escuro, não corta seco */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-28 bg-gradient-to-r from-ink-2 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-28 bg-gradient-to-l from-ink-2 to-transparent" />
      <div className="marquee-track">
        {linha.map((p, i) => (
          <span
            key={i}
            className="mx-6 text-sm sm:text-base uppercase tracking-[0.16em] text-muted whitespace-nowrap"
          >
            {p}
            <span className="ml-6 text-accent">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
