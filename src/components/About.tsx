import { about } from '../data/content'
import { SectionHeading } from './SectionHeading'
import { LiquidChrome } from './LiquidChrome'
import { revealDelay } from '../utils/delays'

export function About() {
  return (
    <section id="sobre" aria-labelledby="sobre-titulo" className="relative overflow-hidden">
      {/* Mesma peça do hero em mode="ambient": cai para 34% do brilho, continua
          se movendo e devolve o contraste ao texto. É o uso que o design
          especifica para as seções internas. */}
      <LiquidChrome intensity={4} speed={0.7} mode="ambient" loop={18} />

      {/* Véu extra: o texto aqui é corrido e longo, não um título gigante. */}
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,var(--color-ink)_0%,rgb(4_5_7/0.72)_18%,rgb(4_5_7/0.72)_82%,var(--color-ink)_100%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-shell px-gutter py-section">
      <SectionHeading
        id="sobre-titulo"
        index="01"
        label="Sobre"
        title="Quem está"
        accent="por trás do código"
      />

      <div className="grid items-start gap-[clamp(2.5rem,7vw,7rem)] lg:grid-cols-[1.55fr_1fr]">
        <div className="grid max-w-[62ch] gap-6 text-pretty leading-relaxed text-paper-dim">
          {about.paragraphs.map((paragraph, i) => (
            <p
              key={i}
              data-reveal
              className={`reveal ${revealDelay(i)} ${
                // O primeiro paragrafo puxa o olho: maior e mais claro.
                i === 0 ? 'text-lede leading-snug text-paper' : ''
              }`}
            >
              {paragraph}
            </p>
          ))}
        </div>

        {/* sticky: a ficha acompanha a leitura dos paragrafos no desktop. */}
        <aside
          data-reveal
          className="reveal delay-150 border-t border-line-strong pt-5 lg:sticky lg:top-24"
        >
          <p className="mb-6 font-mono text-small uppercase tracking-[0.18em] text-paper-faint">
            Ficha técnica
          </p>
          <dl>
            {about.facts.map(([term, value]) => (
              <div key={term} className="grid gap-1 border-b border-line py-3.5">
                <dt className="font-mono text-meta uppercase tracking-[0.14em] text-paper-faint">
                  {term}
                </dt>
                <dd className="text-body text-paper">{value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>

      <ul className="mt-[clamp(3.5rem,10vh,7rem)] grid gap-[clamp(1rem,4vw,3rem)] border-t border-line-strong pt-10 max-md:gap-8 md:grid-cols-3">
        {about.stats.map((stat, i) => (
          <li
            key={stat.label}
            data-reveal
            className={`reveal ${revealDelay(i)} grid gap-2 max-md:grid-cols-[auto_1fr] max-md:items-baseline max-md:gap-4`}
          >
            <span className="wonk font-display text-section font-light leading-none tracking-[-0.03em] text-accent">
              {stat.value}
            </span>
            <span className="font-mono text-small tracking-wide text-paper-faint">{stat.label}</span>
          </li>
        ))}
      </ul>
      </div>
    </section>
  )
}
