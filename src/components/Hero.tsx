import Reveal from "./Reveal";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-36 pb-24 md:pt-44 md:pb-32">
      {/* soft gradient blobs */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute -top-32 -left-32 h-[480px] w-[480px] animate-blob rounded-full bg-gradient-to-br from-indigo-200/60 to-sky-200/40 blur-3xl" />
        <div className="absolute top-1/3 -right-40 h-[520px] w-[520px] animate-blob rounded-full bg-gradient-to-br from-violet-200/50 to-rose-100/40 blur-3xl [animation-delay:-6s]" />
        <div className="absolute bottom-0 left-1/3 h-[320px] w-[420px] rounded-full bg-sky-100/50 blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:gap-8">
        {/* copy */}
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white/80 px-4 py-1.5 text-xs font-bold tracking-wide text-indigo-600 shadow-sm backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              REGULARIZAÇÃO IMOBILIÁRIA PORTO ALEGRE E REGIÃO
            </span>
          </Reveal>

          <Reveal delay={100}>
            <h1 className="font-display mt-6 text-4xl leading-[1.08] font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.6rem]">
              Seu imóvel com{" "}
              <span className="bg-gradient-to-r from-indigo-500 via-violet-500 to-sky-500 bg-clip-text text-transparent">
                documentação em dia
              </span>
              , sem burocracia.
            </h1>
          </Reveal>

          <Reveal delay={200}>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-slate-500">
              Resolvemos problemas de regularização imobiliária de forma{" "}
              <strong className="font-semibold text-slate-700">simples, rápida e segura</strong> —
              com tecnologia, acompanhamento em tempo real e zero complicação.
            </p>
          </Reveal>

          <Reveal delay={300}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#contato"
                className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-7 py-4 text-sm font-bold text-white shadow-xl shadow-indigo-300/50 transition-all hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-indigo-400/50"
              >
                Falar com um Especialista
                <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
              <a
                href="#processo"
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-7 py-4 text-sm font-bold text-slate-700 backdrop-blur transition-all hover:border-indigo-200 hover:bg-white hover:text-indigo-600"
              >
                Como funciona
              </a>
            </div>
          </Reveal>

          <Reveal delay={400}>
            <div className="mt-10 flex items-center gap-6">
              <div className="flex -space-x-2.5">
                {["from-indigo-400 to-violet-500", "from-sky-400 to-cyan-500", "from-emerald-400 to-teal-500", "from-rose-400 to-pink-500"].map((g, i) => (
                  <span
                    key={i}
                    className={`flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br ${g} ring-[3px] ring-white text-[10px] font-bold text-white`}
                  >
                    {["MC", "AL", "RS", "JP"][i]}
                  </span>
                ))}
              </div>
              <p className="text-sm text-slate-500">
                <span className="font-bold text-slate-800">+500 proprietários</span> já
                regularizaram com a gente
              </p>
            </div>
          </Reveal>
        </div>

        {/* visual composition */}
        <Reveal delay={250} className="relative">
          <div className="relative mx-auto max-w-lg lg:max-w-none">
            <div className="absolute inset-0 -z-10 scale-90 rounded-[3rem] bg-gradient-to-br from-indigo-100 via-violet-50 to-sky-100 blur-2xl" />
            <img
              src="/images/hero-illustration.png"
              alt="Ilustração 3D de imóvel regularizado com cards flutuantes"
              className="w-full rounded-[2.5rem] shadow-2xl shadow-indigo-200/60 ring-1 ring-white/60"
            />

            {/* floating card: status */}
            <div className="absolute -left-4 top-10 animate-float rounded-2xl border border-white/60 bg-white/90 px-5 py-4 shadow-xl shadow-indigo-100 backdrop-blur-xl sm:-left-10">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                    <path d="m5 13 4 4L19 7" />
                  </svg>
                </span>
                <div>
                  <p className="text-xs font-semibold text-slate-400">Status do imóvel</p>
                  <p className="text-sm font-bold text-slate-800">Escritura registrada ✓</p>
                </div>
              </div>
            </div>

            {/* floating card: progress */}
            <div className="absolute -right-2 bottom-14 animate-float-slow rounded-2xl border border-white/60 bg-white/90 px-5 py-4 shadow-xl shadow-violet-100 backdrop-blur-xl sm:-right-8">
              <p className="text-xs font-semibold text-slate-400">Progresso da regularização</p>
              <div className="mt-2 h-2 w-44 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full w-[92%] rounded-full bg-gradient-to-r from-indigo-500 to-emerald-400" />
              </div>
              <p className="mt-1.5 text-right text-xs font-bold text-indigo-600">92%</p>
            </div>

            {/* floating pill */}
            <div className="absolute -bottom-5 left-8 animate-float rounded-full border border-white/60 bg-white/90 px-4 py-2 text-xs font-bold text-slate-700 shadow-lg backdrop-blur-xl [animation-delay:-3s]">
              ⚡ Acompanhamento em tempo real
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
