import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";

function useCountUp(target: number, start: boolean, duration = 1600) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - t0) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, target, duration]);
  return value;
}

export default function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const processos = useCountUp(500, inView);
  const aprovacao = useCountUp(98, inView);

  return (
    <section id="resultados" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-10">
          {/* image composition */}
          <Reveal className="relative order-2 lg:order-1">
            <div className="relative">
              <div className="absolute -inset-6 -z-10 rounded-[3rem] bg-gradient-to-br from-indigo-100 via-sky-50 to-emerald-50" aria-hidden />
              <img
                src="https://images.pexels.com/photos/8134821/pexels-photo-8134821.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
                alt="Casa moderna com documentação regularizada"
                className="w-full rounded-[2.5rem] object-cover shadow-2xl shadow-slate-300/50"
                loading="lazy"
              />

              {/* overlapping stat card */}
              <div ref={ref} className="absolute -bottom-8 -right-2 animate-float-slow rounded-3xl border border-white/70 bg-white/95 p-6 shadow-2xl shadow-indigo-200/60 backdrop-blur-xl sm:-right-8">
                <p className="font-display text-4xl font-bold tracking-tight text-slate-900">
                  +{processos}
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-500">processos concluídos</p>
                <div className="mt-3 flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="h-4 w-4 text-amber-400" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M9.05 2.93c.3-.92 1.6-.92 1.9 0l1.3 4a1 1 0 0 0 .95.69h4.2c.97 0 1.37 1.24.59 1.81l-3.4 2.47a1 1 0 0 0-.36 1.12l1.3 4c.3.92-.76 1.69-1.54 1.12l-3.4-2.47a1 1 0 0 0-1.18 0l-3.4 2.47c-.78.57-1.84-.2-1.54-1.12l1.3-4a1 1 0 0 0-.36-1.12L2.01 9.43c-.78-.57-.38-1.81.6-1.81h4.2a1 1 0 0 0 .94-.69l1.3-4Z" />
                    </svg>
                  ))}
                </div>
              </div>

              {/* small floating pill */}
              <div className="absolute -top-5 left-8 animate-float rounded-full border border-white/70 bg-white/95 px-5 py-2.5 text-sm font-bold text-slate-800 shadow-xl backdrop-blur-xl">
                🏡 Imóvel liberado para venda
              </div>
            </div>
          </Reveal>

          {/* copy + indicators */}
          <div className="order-1 lg:order-2">
            <Reveal>
              <span className="text-xs font-bold tracking-[0.2em] text-indigo-500 uppercase">
                Por que a Regulariza
              </span>
              <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
                Resultados que falam{" "}
                <span className="bg-gradient-to-r from-indigo-500 to-emerald-500 bg-clip-text text-transparent">
                  mais alto que promessas
                </span>
              </h2>
              <p className="mt-4 max-w-lg text-lg text-slate-500">
                Combinamos tecnologia e especialistas dedicados para transformar processos lentos em
                experiências simples.
              </p>
            </Reveal>

            <div className="mt-10 space-y-5">
              <Reveal delay={100}>
                <div className="flex items-center gap-5 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-indigo-100">
                  <span className="font-display shrink-0 bg-gradient-to-br from-indigo-500 to-violet-500 bg-clip-text text-4xl font-bold text-transparent">
                    +{processos}
                  </span>
                  <div>
                    <p className="font-display font-semibold text-slate-900">Processos concluídos</p>
                    <p className="text-sm text-slate-500">
                      Imóveis regularizados em todo o Brasil, dos mais simples aos mais complexos.
                    </p>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={200}>
                <div className="flex items-center gap-5 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-emerald-100">
                  <span className="font-display shrink-0 bg-gradient-to-br from-emerald-500 to-teal-500 bg-clip-text text-4xl font-bold text-transparent">
                    {aprovacao}%
                  </span>
                  <div>
                    <p className="font-display font-semibold text-slate-900">Aprovação documental</p>
                    <div className="mt-2 h-2 w-full max-w-[220px] overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-teal-500 transition-all duration-1000"
                        style={{ width: inView ? "98%" : "0%" }}
                      />
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={300}>
                <div className="flex items-center gap-5 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-sky-100">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-400 to-cyan-500 text-white shadow-lg shadow-sky-200">
                    <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 11.5a8.38 8.38 0 0 1-9 8.36 8.5 8.5 0 0 1-3.4-.7L3 20l.84-5.6a8.5 8.5 0 1 1 17.16-2.9Z" />
                    </svg>
                  </span>
                  <div>
                    <p className="font-display font-semibold text-slate-900">
                      Atendimento especializado
                    </p>
                    <p className="text-sm text-slate-500">
                      Um especialista dedicado ao seu caso, com resposta rápida e linguagem simples.
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
