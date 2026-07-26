import { useEffect, useState } from 'react'

import { sections, site } from '../data/content'
import { useActiveSection } from '../hooks/useActiveSection'
import { useScrollProgress } from '../hooks/useScrollProgress'
import { animationDelay } from '../utils/delays'

/** Ids das secoes, calculados uma vez fora do componente. */
const sectionIds = sections.map((section) => section.id)

export function Nav() {
  const progress = useScrollProgress()
  const active = useActiveSection(sectionIds)
  const [menuOpen, setMenuOpen] = useState(false)

  // Menu aberto trava o scroll do fundo — senao a pagina rola por baixo dele.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  // Esc fecha o menu. Detalhe pequeno, mas separa "funciona" de "pronto".
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  return (
    <>
      {/* Fio de progresso da leitura, colado no topo absoluto da tela.
          scaleX e a unica propriedade animada: nao dispara layout nem paint. */}
      <div
        className="fixed inset-x-0 top-0 z-120 h-0.5 origin-left bg-accent will-change-transform"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />

      <header className="fixed inset-x-0 top-0 z-110 border-b border-line bg-ink/70 backdrop-blur-md backdrop-saturate-150">
        <div className="mx-auto flex w-full max-w-shell items-center justify-between gap-8 px-gutter py-3.5">
          <a href="#topo" className="group flex shrink-0 items-center gap-3" aria-label="Voltar ao topo">
            <span className="grid size-8 place-items-center bg-accent font-mono text-[0.72rem] font-semibold text-ink transition-transform duration-500 ease-expo group-hover:-rotate-6 group-hover:scale-110">
              {initialsOf(site.name)}
            </span>
            <span className="font-mono text-small text-paper-dim transition-colors duration-300 group-hover:text-paper max-[30rem]:hidden">
              {site.name}
            </span>
          </a>

          <nav className="hidden gap-[clamp(1rem,2.5vw,2.2rem)] lg:flex" aria-label="Seções do site">
            {sections.map((section, i) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                data-active={active === section.id}
                className="relative inline-flex items-baseline gap-1.5 py-1 font-mono text-small text-paper-dim transition-colors duration-300 ease-expo after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-right after:scale-x-0 after:bg-accent after:transition-transform after:duration-500 after:ease-expo hover:text-paper hover:after:origin-left hover:after:scale-x-100 data-[active=true]:text-paper data-[active=true]:after:origin-left data-[active=true]:after:scale-x-100"
              >
                <span className="text-[0.62em] text-accent/80">{pad(i + 1)}</span>
                {section.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-4">
            {site.available && (
              <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-line-strong px-3 py-1.5 font-mono text-[0.72rem] uppercase tracking-[0.06em] text-paper-dim max-lg:hidden">
                <span className="animate-beacon size-1.5 rounded-full bg-signal" aria-hidden="true" />
                {site.availabilityLabel}
              </span>
            )}

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              className="cursor-pointer border border-line-strong px-3 py-1.5 font-mono text-small uppercase tracking-[0.08em] text-paper lg:hidden"
            >
              {menuOpen ? 'Fechar' : 'Menu'}
            </button>
          </div>
        </div>
      </header>

      {/* Menu de tela cheia. Montado so quando aberto, para a escadinha de
          entrada dos links tocar de novo a cada abertura. */}
      {menuOpen && (
        <div className="fixed inset-0 z-105 grid place-content-center gap-2 bg-ink lg:hidden">
          <nav aria-label="Seções do site">
            {sections.map((section, i) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                onClick={() => setMenuOpen(false)}
                className={`animate-sheet-in flex items-baseline gap-4 font-display text-title leading-snug ${animationDelay(i)}`}
              >
                <span className="font-mono text-[0.7rem] text-accent">{pad(i + 1)}</span>
                {section.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </>
  )
}

/** 1 -> '01'. Mantem o alinhamento da numeracao. */
function pad(n: number) {
  return String(n).padStart(2, '0')
}

/** 'Pedro Henrique Oliveira' -> 'PH' */
function initialsOf(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()
}
