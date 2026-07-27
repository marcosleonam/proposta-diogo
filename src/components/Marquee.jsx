import { projetos } from "../config";

export default function Marquee() {
  const linha = [...projetos, ...projetos];
  return (
    <div className="border-y border-line bg-ink-2 py-4 overflow-hidden">
      <div className="marquee-track">
        {linha.map((p, i) => (
          <span
            key={i}
            className="mx-6 text-sm sm:text-base uppercase tracking-[0.16em] text-muted"
          >
            {p}
            <span className="ml-6 text-accent">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
