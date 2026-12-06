import { useEffect } from 'react'

/**
 * Revela elementos conforme eles entram na viewport.
 *
 * Em vez de um observer por componente, montamos UM observer para a pagina
 * inteira e observamos todo elemento marcado com [data-reveal]. Quando o
 * elemento cruza o limiar, marcamos data-visible="true" e o CSS cuida da
 * transicao, e o React nao re-renderiza nada nesse processo.
 *
 * `unobserve` apos revelar evita trabalho a toa: um elemento so aparece uma vez.
 */
export function useReveal() {
  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>('[data-reveal]')

    // Sem suporte a IntersectionObserver: mostra tudo em vez de esconder.
    if (typeof IntersectionObserver === 'undefined') {
      targets.forEach((el) => el.setAttribute('data-visible', 'true'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.setAttribute('data-visible', 'true')
          observer.unobserve(entry.target)
        })
      },
      {
        // Dispara um pouco antes do elemento aparecer de fato: a animacao
        // termina bem na hora em que o olho chega nele.
        rootMargin: '0px 0px -12% 0px',
        threshold: 0.12,
      },
    )

    targets.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])
}
