import { site } from "../config";

export default function Footer() {
  return (
    <footer className="relative border-t border-line bg-ink pt-14 pb-12 overflow-hidden">
      {/* wordmark gigante em outline: fecha a página como cartaz de show */}
      <span
        aria-hidden
        className="pointer-events-none select-none absolute -bottom-3 left-1/2 -translate-x-1/2
                   display text-[19vw] leading-none whitespace-nowrap text-transparent
                   [-webkit-text-stroke:1px_rgba(255,255,255,0.055)]"
      >
        {site.cliente}
      </span>
      <div className="relative max-w-6xl mx-auto px-5 sm:px-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-center sm:text-left">
        <div>
          <p className="font-display text-xl text-white">{site.autor}</p>
          <p className="mt-1 text-sm text-muted">{site.autorDescricao}</p>
        </div>
        <p className="text-xs text-muted">
          © {new Date().getFullYear()} · Proposta preparada para {site.cliente}
        </p>
      </div>
    </footer>
  );
}
