import type { ReactNode } from 'react'

import { site } from '../data/content'
import { emphasize } from '../utils/emphasize'
import { animationDelay } from '../utils/delays'

const currentYear = new Date().getFullYear()

export function Hero() {
  return (
    <section
      id="topo"
      className="relative flex min-h-svh items-end overflow-hidden pb-[clamp(2.5rem,6vh,4rem)] pt-[clamp(8rem,18vh,12rem)]"
    >
      {/* Brilho quente atras do nome: atmosfera, nao decoracao gratuita. */}
      <div
        className="glow-accent animate-glow-in pointer-events-none absolute -top-1/4 -right-[10%] aspect-square w-[min(70rem,110vw)] [animation-delay:300ms]"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-shell px-gutter">
        <p className="animate-fade-up mb-[clamp(1.5rem,4vh,3rem)] flex flex-wrap items-center gap-3 font-mono text-small uppercase tracking-[0.18em] text-paper-dim [animation-delay:100ms]">
          {site.role}
          <span className="text-accent" aria-hidden="true">
            /
          </span>
          {site.location}
        </p>

        <h1 className="mb-[clamp(2rem,5vh,3.5rem)] font-display text-hero font-light leading-[0.82] tracking-[-0.045em]">
          {site.nameLines.map((line, i) => (
            // overflow-hidden recorta a linha; o filho sobe de dentro dela.
            // O padding compensa os descendentes longos da Fraunces (p, q, g).
            <span key={line} className="-mb-[0.08em] block overflow-hidden pb-[0.08em]">
              <span
                // A segunda linha recua e escurece: quebra a simetria e cria
                // uma diagonal na leitura do nome.
                // Sem translate-y-full aqui: a posicao inicial vem do
                // @keyframes. A classe usaria a propriedade `translate`, que
                // e independente de `transform` e sobreviveria a animacao.
                className={`animate-rise block ${animationDelay(i)} ${
                  i % 2 === 1 ? 'pl-[clamp(1.5rem,9vw,9rem)] text-paper-dim' : ''
                }`}
              >
                {line}
              </span>
            </span>
          ))}
        </h1>

        {/* ml-auto empurra a frase para a direita: assimetria proposital. */}
        <p className="animate-fade-up mb-[clamp(3rem,9vh,6rem)] ml-auto max-w-[34ch] text-pretty text-lede leading-snug text-paper-dim [animation-delay:650ms] max-md:ml-0">
          {emphasize(site.headline, 'wonk font-display text-[1.1em] text-paper')}
        </p>

        <div className="animate-fade-up flex flex-wrap items-end justify-between gap-8 border-t border-line pt-6 [animation-delay:850ms] max-md:flex-col max-md:items-start">
          <dl className="flex flex-wrap gap-[clamp(1.5rem,5vw,4rem)]">
            <MetaItem term="Ano">{currentYear}</MetaItem>
            <MetaItem term="Codando desde">{site.codingSince}</MetaItem>
            <MetaItem term="Contato">
              <a
                href={`mailto:${site.email}`}
                className="border-b border-line-strong pb-px transition-colors duration-300 hover:border-accent hover:text-accent"
              >
                {site.email}
              </a>
            </MetaItem>
          </dl>

          <a
            href="#sobre"
            className="flex items-center gap-3 font-mono text-meta uppercase tracking-[0.16em] text-paper-faint transition-colors duration-300 hover:text-accent"
          >
            <span>Role para ver</span>
            <span className="animate-sweep block h-px w-14 origin-left bg-current" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}

function MetaItem({ term, children }: { term: string; children: ReactNode }) {
  return (
    <div>
      <dt className="mb-1.5 font-mono text-meta uppercase tracking-[0.16em] text-paper-faint">
        {term}
      </dt>
      <dd className="font-mono text-small text-paper">{children}</dd>
    </div>
  )
}
