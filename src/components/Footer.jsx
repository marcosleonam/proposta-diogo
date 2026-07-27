import { site } from "../config";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-ink py-12">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-center sm:text-left">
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
