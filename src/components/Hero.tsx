import type { ReactNode } from 'react'

import { site } from '../data/content'
import { emphasize } from '../utils/emphasize'
import { animationDelay } from '../utils/delays'
import { LiquidChrome } from './LiquidChrome'

const currentYear = new Date().getFullYear()

/**
 * Recuo progressivo das linhas do nome, como no design: cada linha entra mais
 * para dentro que a anterior. Classes literais porque o Tailwind só gera o que
 * encontra escrito no código.
 */
const RECUO = ['', 'pl-[8vw]', 'pl-[16vw]', 'pl-[24vw]']

export function Hero() {
  const ultimaLinha = site.nameLines.length - 1

  return (
    <section
      id="topo"
      className="relative flex min-h-svh items-end overflow-hidden pb-[clamp(2.5rem,6vh,4rem)] pt-[clamp(8rem,18vh,12rem)]"
    >
      <LiquidChrome intensity={5} speed={1} loop={18} />

      {/* Os dois véus do design. Não são decoração: o cromo tem estouros
          brancos, e sem eles nem o texto do hero nem a navegação sobreviveriam
          por cima. O de baixo também costura o hero na cor do site. */}
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,var(--color-ink)_0%,rgb(4_5_7/0.8)_22%,rgb(4_5_7/0.08)_56%,transparent_100%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgb(4_5_7/0.86)_0%,rgb(4_5_7/0.22)_12%,transparent_26%)]"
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

        {/* O text-shadow largo e suave vem do design: ele descola o nome dos
            estouros brancos do cromo sem escurecer a imagem em volta. */}
        <h1 className="mb-[clamp(2rem,5vh,3.5rem)] font-display text-hero font-light leading-[0.86] tracking-[-0.03em] [text-shadow:0_2px_48px_rgb(4_5_7/0.7)]">
          {site.nameLines.map((line, i) => (
            // overflow-hidden recorta a linha; o filho sobe de dentro dela.
            // O padding compensa os descendentes longos da Fraunces (p, q, g).
            <span key={line} className="mb-[-0.08em] block overflow-hidden pb-[0.08em]">
              <span
                className={`animate-rise block ${animationDelay(i)} ${RECUO[i] ?? ''} ${
                  i === ultimaLinha && ultimaLinha > 0 ? 'text-paper-dim' : ''
                }`}
              >
                {line}
              </span>
            </span>
          ))}
        </h1>

        {/* ml-auto empurra a frase para a direita: assimetria proposital. */}
        <p className="animate-fade-up mb-[clamp(3rem,9vh,6rem)] ml-auto max-w-[34ch] text-pretty text-lede leading-snug text-paper [animation-delay:650ms] max-md:ml-0">
          {emphasize(site.headline, 'wonk font-display text-[1.1em] text-white')}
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
