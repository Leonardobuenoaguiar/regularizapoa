import Reveal from "./Reveal";

export default function CTA() {
  return (
    <section id="contato" className="relative px-4 py-24 sm:px-6 md:py-32">
      <Reveal>
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[3rem] bg-gradient-to-br from-indigo-600 via-violet-600 to-indigo-700 px-6 py-20 text-center shadow-2xl shadow-indigo-300/60 sm:px-12 md:py-28">
          {/* decorative blobs */}
          <div className="pointer-events-none absolute inset-0" aria-hidden>
            <div className="absolute -top-24 -left-24 h-80 w-80 animate-blob rounded-full bg-sky-400/30 blur-3xl" />
            <div className="absolute -right-24 -bottom-24 h-80 w-80 animate-blob rounded-full bg-fuchsia-400/30 blur-3xl [animation-delay:-7s]" />
            <div className="absolute top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/10 blur-3xl" />
            {/* subtle grid */}
            <div
              className="absolute inset-0 opacity-[0.07]"
              style={{
                backgroundImage:
                  "linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)",
                backgroundSize: "48px 48px",
              }}
            />
          </div>

          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-bold tracking-wide text-white/90 backdrop-blur">
              ✦ DIAGNÓSTICO GRATUITO EM 48H
            </span>

            <h2 className="font-display mx-auto mt-6 max-w-2xl text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.4rem] lg:leading-[1.1]">
              Vamos regularizar seu imóvel?
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-lg text-indigo-100">
              Conte a situação do seu imóvel e receba um plano claro, com prazo e valor fechado.
              Sem burocracia, sem letras miúdas.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="https://wa.me/5551991446413?text=Ol%C3%A1!%20Quero%20regularizar%20meu%20im%C3%B3vel."
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 text-base font-bold text-indigo-700 shadow-xl shadow-indigo-900/30 transition-all hover:-translate-y-0.5 hover:shadow-2xl"
              >
                Falar com um Especialista
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 text-white transition-transform group-hover:translate-x-1">
                  <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </a>
              <span className="text-sm font-medium text-indigo-200">
                Resposta em poucos minutos · Porto Alegre e região
              </span>
            </div>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 text-sm font-medium text-indigo-200 sm:flex-row sm:gap-8">
              <a
                href="https://wa.me/5551991446413"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-white"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2Zm5.5 14.1c-.2.6-1.2 1.2-1.7 1.2-.5.1-1 .3-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5s.8 1.9.8 2c.1.1.1.3 0 .5-.1.2-.2.3-.3.5l-.5.5c-.2.2-.3.4-.1.7.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.4 2.6 1.6.3.1.5.1.7-.1.2-.2.8-.9 1-1.2.2-.3.4-.3.7-.2l2 1c.3.1.5.2.6.4 0 .1 0 .7-.2 1.4Z" />
                </svg>
                (51) 99144-6413
              </a>
              <a
                href="mailto:catanimoveis@hotmail.com"
                className="inline-flex items-center gap-2 transition-colors hover:text-white"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="5" width="18" height="14" rx="3" />
                  <path d="m3 8 9 6 9-6" />
                </svg>
                catanimoveis@hotmail.com
              </a>
              <span className="inline-flex items-center gap-2">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
                Porto Alegre e região
              </span>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
