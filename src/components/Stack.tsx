import { marquee, stack } from '../data/content'
import { SectionHeading } from './SectionHeading'
import { revealDelay } from '../utils/delays'

export function Stack() {
  return (
    <section id="stack" aria-labelledby="stack-titulo" className="py-section">
      {/* Fita rolante. Sai do container e ocupa a largura toda, de proposito.
          A mascara esmaece as pontas para o texto nao bater na borda da tela. */}
      <div
        className="group mb-[clamp(4rem,10vh,7rem)] overflow-hidden border-y border-line bg-forest py-4 mask-[linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]"
        aria-hidden="true"
      >
        <div className="animate-marquee flex w-max group-hover:[animation-play-state:paused]">
          {/* A lista aparece duas vezes: quando a primeira copia sai da tela,
              a segunda ja esta exatamente no lugar dela — loop sem emenda. */}
          {[0, 1].map((copy) => (
            <ul key={copy} className="flex items-center">
              {marquee.map((item) => (
                <li
                  key={item}
                  className="wonk flex items-center gap-[clamp(1.5rem,4vw,3rem)] whitespace-nowrap pr-[clamp(1.5rem,4vw,3rem)] font-display text-title font-light tracking-[-0.02em] text-paper-dim"
                >
                  {item}
                  <span className="translate-y-[-0.15em] text-[0.3em] text-accent">◆</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <div className="mx-auto w-full max-w-shell px-gutter">
        <SectionHeading
          id="stack-titulo"
          index="02"
          label="Stack"
          title="Ferramentas que uso"
          accent="todo dia"
        />

        <div className="grid gap-[clamp(2rem,4vw,3.5rem)] sm:grid-cols-2 lg:grid-cols-4">
          {stack.map((group, i) => (
            <article
              key={group.label}
              data-reveal
              className={`reveal ${revealDelay(i)} border-t border-line-strong pt-5`}
            >
              <h3 className="mb-5 flex items-baseline gap-3 text-body font-semibold">
                <span className="font-mono text-[0.65rem] font-normal text-accent">
                  {String(i + 1).padStart(2, '0')}
                </span>
                {group.label}
              </h3>

              <ul className="grid gap-0.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="border-b border-line py-2 font-mono text-small text-paper-dim transition-[color,padding] duration-300 ease-expo hover:pl-2 hover:text-paper"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
