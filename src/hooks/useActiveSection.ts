import { useEffect, useState } from 'react'

/**
 * Devolve o id da secao visivel no momento, para destacar o item certo do menu.
 *
 * Usamos um rootMargin que recorta a viewport numa faixa fina no meio da tela:
 * a secao "ativa" e a que estiver cruzando esse miolo. Isso evita o efeito
 * chato de duas secoes disputarem o destaque durante o scroll.
 */
export function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState<string>('')

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return

    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting)
        if (visible) setActive(visible.target.id)
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 },
    )

    elements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [ids])

  return active
}
