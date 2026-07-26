type Props = {
  /** Id aplicado ao <h2>, para a <section> referenciar via aria-labelledby. */
  id: string
  /** Numero da secao, ja formatado. Ex: '01'. */
  index: string
  /** Rotulo curto em monoespaçada. Ex: 'Projetos'. */
  label: string
  /** Titulo grande, em serifada. */
  title: string
  /** Trecho do titulo que sai em italico colorido, logo apos o titulo. */
  accent?: string
}

/**
 * Cabecalho padrao de secao: numero + rotulo em cima, titulo grande embaixo.
 * Centralizar isso num componente e o que mantem o ritmo visual identico em
 * todas as secoes — mudou aqui, mudou em todas.
 */
export function SectionHeading({ id, index, label, title, accent }: Props) {
  return (
    <header className="group reveal mb-flow" data-reveal>
      <p className="mb-6 flex items-center gap-4">
        <span className="font-mono text-small font-medium tracking-widest text-accent">{index}</span>

        {/* Fio que cresce da esquerda quando a secao entra na tela. */}
        <span
          className="block h-px w-[clamp(2rem,8vw,6rem)] origin-left scale-x-0 bg-line-strong transition-transform delay-150 duration-1000 ease-expo group-data-[visible=true]:scale-x-100"
          aria-hidden="true"
        />

        <span className="font-mono text-small uppercase tracking-[0.18em] text-paper-faint">
          {label}
        </span>
      </p>

      <h2
        id={id}
        className="max-w-[18ch] text-balance font-display text-section font-normal leading-[0.98] tracking-tight"
      >
        {title}
        {accent && <em className="wonk text-accent"> {accent}</em>}
      </h2>
    </header>
  )
}
