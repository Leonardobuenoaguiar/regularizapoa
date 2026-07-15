import { useState } from "react";
import Reveal from "./Reveal";

const steps = [
  {
    n: "01",
    title: "Diagnóstico gratuito",
    desc: "Você conta a situação do imóvel e nossa equipe analisa a documentação em até 48h — sem custo e sem compromisso.",
    tag: "48h",
    gradient: "from-indigo-500 to-violet-500",
  },
  {
    n: "02",
    title: "Plano de regularização",
    desc: "Montamos a estratégia ideal para o seu caso, com etapas, prazos e valor fechado. Transparência total desde o início.",
    tag: "Valor fechado",
    gradient: "from-violet-500 to-fuchsia-500",
  },
  {
    n: "03",
    title: "Execução acompanhada",
    desc: "Cuidamos de toda a papelada e trâmites enquanto você acompanha cada avanço em tempo real, direto do celular.",
    tag: "Tempo real",
    gradient: "from-sky-500 to-cyan-500",
  },
  {
    n: "04",
    title: "Imóvel 100% regular",
    desc: "Você recebe a documentação completa e atualizada, pronta para vender, financiar, construir ou simplesmente ficar tranquilo.",
    tag: "Entrega final",
    gradient: "from-emerald-500 to-teal-500",
  },
];

export default function Process() {
  const [active, setActive] = useState(0);

  return (
    <section id="processo" className="relative overflow-hidden py-24 md:py-32">
      {/* curved band background */}
      <div className="absolute inset-x-0 top-16 bottom-16 -z-10 mx-auto max-w-[96rem] rounded-[4rem] bg-gradient-to-br from-slate-50 via-indigo-50/60 to-sky-50/60" aria-hidden />
      <div className="pointer-events-none absolute -left-24 top-1/4 -z-10 h-72 w-72 rounded-full bg-violet-100/70 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute -right-24 bottom-1/4 -z-10 h-72 w-72 rounded-full bg-sky-100/70 blur-3xl" aria-hidden />

      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="text-xs font-bold tracking-[0.2em] text-indigo-500 uppercase">
              Como funciona
            </span>
            <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.75rem]">
              Um caminho simples, do início ao fim
            </h2>
            <p className="mt-4 text-lg text-slate-500">
              Quatro etapas claras. Nenhuma surpresa no meio do caminho.
            </p>
          </Reveal>
        </div>

        {/* timeline */}
        <div className="relative mt-16">
          {/* connector line (desktop) */}
          <div className="absolute top-7 right-[12%] left-[12%] hidden h-0.5 bg-gradient-to-r from-indigo-200 via-violet-200 to-emerald-200 lg:block" aria-hidden />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 120}>
                <button
                  type="button"
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className={`group relative w-full cursor-pointer rounded-[1.75rem] border p-7 text-left transition-all duration-300 ${
                    active === i
                      ? "-translate-y-2 border-white bg-white shadow-2xl shadow-indigo-200/60"
                      : "border-white/60 bg-white/60 shadow-sm backdrop-blur hover:-translate-y-1 hover:bg-white/90"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-display flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br text-lg font-bold text-white shadow-lg ${s.gradient} ${
                        active === i ? "scale-110" : ""
                      } transition-transform duration-300`}
                    >
                      {s.n}
                    </span>
                    <span
                      className={`rounded-full px-3 py-1 text-[11px] font-bold tracking-wide transition-colors ${
                        active === i ? "bg-indigo-50 text-indigo-600" : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {s.tag}
                    </span>
                  </div>
                  <h3 className="font-display mt-5 text-lg font-semibold text-slate-900">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-500">{s.desc}</p>

                  <div
                    className={`mt-5 h-1 rounded-full bg-gradient-to-r transition-all duration-500 ${s.gradient} ${
                      active === i ? "w-full opacity-100" : "w-8 opacity-40"
                    }`}
                    aria-hidden
                  />
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
