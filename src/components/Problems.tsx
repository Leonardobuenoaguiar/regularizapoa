import { useState } from "react";
import Reveal from "./Reveal";

const problems = [
  {
    title: "Imóvel sem escritura",
    desc: "Transformamos contratos de gaveta e posses antigas em propriedade registrada no seu nome.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
        <path d="M7 3h8l4 4v14H7z" />
        <path d="M15 3v4h4" />
        <path d="m10 13 2 2 4-4" />
      </svg>
    ),
    accent: "from-indigo-500 to-violet-500",
    bg: "bg-indigo-50 text-indigo-600",
    span: "lg:col-span-2",
  },
  {
    title: "Construção irregular",
    desc: "Legalizamos ampliações, reformas e obras sem habite-se junto aos órgãos competentes.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
        <path d="M3 21h18" />
        <path d="M5 21V8l7-5 7 5v13" />
        <path d="M9 21v-6h6v6" />
      </svg>
    ),
    accent: "from-sky-500 to-cyan-500",
    bg: "bg-sky-50 text-sky-600",
    span: "",
  },
  {
    title: "Averbação pendente",
    desc: "Atualizamos a matrícula do imóvel com tudo o que ainda não foi registrado.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
      </svg>
    ),
    accent: "from-violet-500 to-fuchsia-500",
    bg: "bg-violet-50 text-violet-600",
    span: "",
  },
  {
    title: "Inventário",
    desc: "Conduzimos a transferência de bens de forma ágil, organizada e sem desgaste familiar.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
        <path d="M16 3.5a3.5 3.5 0 1 1-8 0 3.5 3.5 0 0 1 8 0" transform="translate(0 4)" />
        <path d="M4 21c0-3.3 3.6-5 8-5s8 1.7 8 5" />
      </svg>
    ),
    accent: "from-emerald-500 to-teal-500",
    bg: "bg-emerald-50 text-emerald-600",
    span: "",
  },
  {
    title: "Usucapião",
    desc: "Reconhecemos a propriedade de quem ocupa o imóvel há anos, pelo caminho mais rápido possível.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 3" />
      </svg>
    ),
    accent: "from-amber-500 to-orange-500",
    bg: "bg-amber-50 text-amber-600",
    span: "",
  },
  {
    title: "Regularização para venda ou financiamento",
    desc: "Deixamos toda a documentação pronta para você vender, financiar ou usar o imóvel como garantia.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
        <path d="M3 17l5-5 4 4 8-8" />
        <path d="M14 8h6v6" />
      </svg>
    ),
    accent: "from-rose-500 to-pink-500",
    bg: "bg-rose-50 text-rose-600",
    span: "lg:col-span-2",
  },
];

function MobileChecklist() {
  const [open, setOpen] = useState<number>(0);

  return (
    <div className="overflow-hidden rounded-[1.75rem] border border-slate-100 bg-white shadow-lg shadow-indigo-100/40">
      {problems.map((p, i) => {
        const isOpen = open === i;
        return (
          <div key={p.title} className={i > 0 ? "border-t border-slate-100" : ""}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? -1 : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center gap-4 px-5 py-4 text-left"
            >
              <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${p.bg} [&>svg]:h-5 [&>svg]:w-5`}>
                {p.icon}
              </span>
              <span className="font-display flex-1 text-[15px] leading-snug font-semibold text-slate-900">
                <span className="mr-1.5 text-emerald-500">✓</span>
                {p.title}
              </span>
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-50 text-slate-400 transition-transform duration-300 ${
                  isOpen ? "rotate-180 bg-indigo-50 text-indigo-500" : ""
                }`}
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </span>
            </button>
            <div
              className={`grid transition-all duration-300 ease-out ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-5 pl-[4.75rem] text-sm leading-relaxed text-slate-500">
                  {p.desc}
                </p>
                <div className={`mx-5 mb-4 ml-[4.75rem] h-1 w-12 rounded-full bg-gradient-to-r ${p.accent} ${isOpen ? "" : "hidden"}`} aria-hidden />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function Problems() {
  return (
    <section id="solucoes" className="relative py-24 md:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-full bg-gradient-to-b from-white via-slate-50/80 to-white" aria-hidden />

      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl">
          <Reveal>
            <span className="text-xs font-bold tracking-[0.2em] text-indigo-500 uppercase">
              O que resolvemos
            </span>
            <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
              Qualquer pendência do seu imóvel,{" "}
              <span className="bg-gradient-to-r from-indigo-500 to-sky-500 bg-clip-text text-transparent">
                resolvida de ponta a ponta
              </span>
            </h2>
            <p className="mt-4 text-lg text-slate-500">
              Você não precisa entender de cartório, prefeitura ou processos. A gente cuida de tudo
              e você acompanha pelo celular.
            </p>
          </Reveal>
        </div>

        {/* Mobile: expandable checklist */}
        <Reveal className="mt-10 sm:hidden">
          <MobileChecklist />
        </Reveal>

        {/* Desktop / tablet: card grid */}
        <div className="mt-14 hidden gap-5 sm:grid sm:grid-cols-2 lg:grid-cols-4">
          {problems.map((p, i) => (
            <Reveal key={p.title} delay={i * 80} className={p.span}>
              <div className="group relative h-full overflow-hidden rounded-[1.75rem] border border-slate-100 bg-white p-7 shadow-sm shadow-slate-100 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-indigo-100/60">
                <div
                  className={`absolute -top-16 -right-16 h-36 w-36 rounded-full bg-gradient-to-br ${p.accent} opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-20`}
                  aria-hidden
                />
                <div className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${p.bg}`}>
                  {p.icon}
                </div>
                <h3 className="font-display mt-5 text-lg font-semibold text-slate-900">
                  <span className="mr-1.5 text-emerald-500">✓</span>
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">{p.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
