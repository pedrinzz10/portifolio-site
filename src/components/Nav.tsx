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
      {/* Fio de progresso da leitura, na borda absoluta da tela. Agora que a
          bolha e compacta, alinhar a barra a largura dela sugeriria uma
          relacao que nao existe — ela mede a pagina inteira, nao o menu.
          scaleX e a unica propriedade animada: nao dispara layout nem paint. */}
      <div
        className="fixed inset-x-0 top-0 z-120 h-0.5 origin-left bg-accent will-change-transform"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />

      {/* O <header> vira só um trilho de posicionamento: sem fundo e sem
          captura de clique, para a área vazia ao redor da bolha não bloquear
          o que estiver embaixo dela. */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-110 px-gutter pt-5">
        {/* A bolha.
            - bg-ink/45 garante contraste do texto por baixo de qualquer seção
            - backdrop-blur-xl é o que de fato "amassa" o fundo atrás do vidro
            - o ::before é o brilho de cúpula: claro na borda de cima,
              dissolvendo para baixo. É esse degradê que lê como bolha em vez
              de retângulo arredondado. */}
        {/* w-fit: sem o nome e sem o selo, a bolha encolhe ate o tamanho do
            conteudo e se centraliza. Uma pilula larga e quase vazia leria como
            barra; uma justa leria como bolha. */}
        <div className="pointer-events-auto relative mx-auto flex w-fit max-w-full items-center gap-7 rounded-full bg-ink/45 px-3.5 py-2 shadow-2xl shadow-ink/60 ring-1 ring-paper/15 backdrop-blur-xl backdrop-saturate-150 before:pointer-events-none before:absolute before:inset-0 before:rounded-full before:bg-linear-to-b before:from-paper/12 before:to-transparent">
          {/* `relative` nos filhos diretos: sem isso eles ficariam ABAIXO do
              ::before (que é posicionado) e o conteúdo sairia lavado pelo
              brilho. Elemento posicionado pinta sobre não-posicionado. */}
          <a
            href="#topo"
            className="group relative shrink-0"
            aria-label={`${site.name} — voltar ao topo`}
          >
            <span className="grid size-9 place-items-center rounded-full bg-accent font-mono text-[0.8rem] font-semibold text-ink transition-transform duration-500 ease-expo group-hover:scale-110">
              {initialsOf(site.name)}
            </span>
          </a>

          <nav
            className="relative hidden gap-[clamp(1rem,2.2vw,2.1rem)] lg:flex"
            aria-label="Seções do site"
          >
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

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            className="relative shrink-0 cursor-pointer rounded-full border border-paper/20 px-4.5 py-2 font-mono text-small uppercase tracking-[0.08em] text-paper lg:hidden"
          >
            {menuOpen ? 'Fechar' : 'Menu'}
          </button>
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
