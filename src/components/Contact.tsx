import { contact, site, socials } from '../data/content'

export function Contact() {
  return (
    <section id="contato" aria-labelledby="contato-titulo" className="relative overflow-hidden py-section">
      {/* Halo quente subindo do rodape: fecha a pagina com a mesma cor que abriu. */}
      <div
        aria-hidden="true"
        className="glow-accent pointer-events-none absolute bottom-[-60%] left-1/2 aspect-2/1 w-[min(90rem,150vw)] -translate-x-1/2"
      />

      <div className="relative mx-auto w-full max-w-shell px-gutter">
        <p
          data-reveal
          className="reveal mb-8 flex items-center gap-4 font-mono text-small uppercase tracking-[0.18em] text-paper-faint"
        >
          <span className="font-medium tracking-widest text-accent">05</span>
          <span className="h-px w-[clamp(2rem,8vw,6rem)] bg-line-strong" aria-hidden="true" />
          Contato
        </p>

        <h2
          id="contato-titulo"
          data-reveal
          className="wonk reveal mb-8 max-w-[14ch] text-balance font-display text-display font-light leading-[0.95] tracking-[-0.04em]"
        >
          {contact.title} <em className="text-accent">{contact.titleAccent}</em>
        </h2>

        <p
          data-reveal
          className="reveal delay-150 mb-[clamp(2.5rem,7vh,4rem)] max-w-[44ch] text-pretty text-lede leading-snug text-paper-dim"
        >
          {contact.blurb}
        </p>

        {/* O preenchimento sobe de baixo no hover, em vez de trocar a cor de
            vez. isolate + -z-10 mantem o ::before atras do texto sem escapar
            do contexto de empilhamento da pagina. */}
        <a
          href={`mailto:${site.email}`}
          data-reveal
          className="group reveal delay-200 relative isolate mb-[clamp(3rem,8vh,5rem)] inline-flex flex-col gap-1.5 overflow-hidden border border-line-strong px-9 py-6 transition-colors duration-300 before:absolute before:inset-0 before:-z-10 before:translate-y-full before:bg-accent before:transition-transform before:duration-500 before:ease-expo hover:border-accent hover:text-ink hover:before:translate-y-0"
        >
          <span className="font-mono text-meta uppercase tracking-[0.16em] text-paper-faint transition-colors duration-300 group-hover:text-ink/70">
            {contact.ctaLabel}
          </span>
          <span className="wonk break-all font-display text-lede tracking-[-0.01em]">
            {site.email}
          </span>
        </a>

        <ul
          data-reveal
          className="reveal delay-300 flex flex-wrap gap-[clamp(1.5rem,5vw,4rem)] border-t border-line pt-8"
        >
          {socials.map((social) => {
            const external = social.href.startsWith('http')
            return (
              <li key={social.label}>
                <a
                  href={social.href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  className="group/social inline-flex items-center gap-1.5 font-mono text-small uppercase tracking-[0.08em] text-paper-dim transition-colors duration-300 hover:text-accent"
                >
                  {social.label}
                  <span
                    className="inline-block transition-transform duration-300 ease-expo group-hover/social:translate-x-0.5 group-hover/social:-translate-y-0.5"
                    aria-hidden="true"
                  >
                    ↗
                  </span>
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
