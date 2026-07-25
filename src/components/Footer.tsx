export default function Footer() {
  return (
    <footer className="border-t border-slate-100 bg-white py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 md:flex-row">
        <a href="#" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 via-violet-500 to-sky-400">
            <svg className="h-4.5 w-4.5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 11.5 12 4l9 7.5" />
              <path d="M5.5 10.5V20h13v-9.5" />
              <path d="m9.5 14.5 2 2 3.5-3.5" />
            </svg>
          </span>
          <span className="font-display font-bold tracking-tight text-slate-900">
            regulariza<span className="text-indigo-500">.</span>
          </span>
        </a>

        <nav className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm font-semibold text-slate-500">
          <a href="#solucoes" className="transition-colors hover:text-slate-900">Soluções</a>
          <a href="#processo" className="transition-colors hover:text-slate-900">Como funciona</a>
          <a href="#resultados" className="transition-colors hover:text-slate-900">Resultados</a>
          <a href="#contato" className="transition-colors hover:text-slate-900">Contato</a>
        </nav>

        <div className="flex flex-col items-center gap-1.5 text-sm text-slate-500 md:items-end">
          <a
            href="https://wa.me/5551998661062"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold transition-colors hover:text-indigo-600"
          >
            (51) 99144-6413
          </a>
          <a
            href="mailto:catanimoveis@hotmail.com"
            className="transition-colors hover:text-indigo-600"
          >
            catanimoveis@hotmail.com
          </a>
          <p className="text-slate-400">Porto Alegre e região</p>
        </div>
      </div>

      <p className="mt-8 text-center text-sm text-slate-400">
        © {new Date().getFullYear()} Regulariza. Todos os direitos reservados.
      </p>
    </footer>
  );
}
