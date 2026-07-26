import { useEffect, useState } from 'react'

/**
 * Progresso da leitura, de 0 a 1.
 *
 * O listener e passivo e o calculo e barato, mas ainda assim agendamos a
 * atualizacao num requestAnimationFrame: o navegador dispara scroll muitas
 * vezes por frame e nao adianta nada atualizar o state mais de uma vez por
 * quadro de video.
 */
export function useScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      setProgress(scrollable > 0 ? window.scrollY / scrollable : 0)
    }

    const onScroll = () => {
      if (frame) return
      frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    return () => {
      if (frame) cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return progress
}
