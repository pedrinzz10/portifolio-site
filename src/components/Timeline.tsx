import { certifications, timeline } from '../data/content'
import type { TimelineEntry } from '../data/content'
import { SectionHeading } from './SectionHeading'
import { revealDelay } from '../utils/delays'

export function Timeline() {
  return (
    <section
      id="trajetoria"
      aria-labelledby="trajetoria-titulo"
      className="mx-auto w-full max-w-shell px-gutter py-section"
    >
      <SectionHeading
        id="trajetoria-titulo"
        index="04"
        label="Trajetória"
        title="Como cheguei"
        accent="até aqui"
      />

      <ol className="max-w-4xl">
        {timeline.map((entry, i) => (
          <Entry
            key={entry.id}
            entry={entry}
            delay={revealDelay(i)}
            isLast={i === timeline.length - 1}
          />
        ))}
      </ol>

      <div data-reveal className="reveal mt-[clamp(3.5rem,9vh,6rem)] max-w-4xl border-t border-line-strong pt-8">
        <h3 className="mb-6 font-mono text-small uppercase tracking-[0.18em] text-paper-faint">
          Certificações
        </h3>
        <ul className="grid sm:grid-cols-2">
          {certifications.map((cert) => (
            <li
              key={cert.title}
              className="grid gap-1 border-b border-line py-3.5 pr-5 transition-colors duration-300 hover:border-accent"
            >
              <span className="text-pretty text-body leading-snug">{cert.title}</span>
              <span className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-paper-faint">
                {cert.issuer}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Entry({
  entry,
  delay,
  isLast,
}: {
  entry: TimelineEntry
  delay: string
  isLast: boolean
}) {
  return (
    <li data-reveal className={`reveal ${delay} group grid grid-cols-[2.5rem_1fr] gap-[clamp(1rem,3vw,2.5rem)]`}>
      {/* A linha vertical e um pseudo-elemento da coluna, nao um elemento
          proprio: assim ela acompanha a altura do item automaticamente.
          No ultimo item vira um toco curto em vez de continuar para baixo. */}
      <div
        aria-hidden="true"
        className={`relative flex justify-center before:absolute before:top-0 before:w-px before:bg-line-strong ${
          isLast ? 'before:h-3.5' : 'before:bottom-0'
        }`}
      >
        <span
          className={`relative z-1 mt-1.5 size-2.5 rounded-full border transition-[background-color,border-color,transform] duration-300 ease-expo group-hover:scale-135 group-hover:border-accent ${
            entry.current
              ? 'border-accent bg-accent after:absolute after:inset-0 after:-z-1 after:rounded-full after:bg-accent after:animate-halo'
              : 'border-line-strong bg-ink'
          }`}
        />
      </div>

      <div className={isLast ? '' : 'pb-[clamp(2.5rem,7vh,4.5rem)]'}>
        <p className="mb-2.5 flex flex-wrap items-center gap-3 font-mono text-small tracking-[0.08em] text-accent">
          <span>{entry.period}</span>
          <span className="border border-line px-2 py-0.5 text-[0.62rem] uppercase tracking-[0.14em] text-paper-faint">
            {entry.kind}
          </span>
        </p>

        <h3 className="wonk mb-1 font-display text-title font-light leading-tight tracking-[-0.02em]">
          {entry.title}
        </h3>
        <p className="mb-3.5 font-mono text-small text-paper-dim">{entry.org}</p>
        <p className="max-w-[54ch] text-pretty leading-relaxed text-paper-dim">
          {entry.description}
        </p>
      </div>
    </li>
  )
}
