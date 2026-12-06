import { useState } from 'react'

/**
 * Camada de granulado sobre a pagina inteira.
 *
 * O ruido e um ladrilho de 128px gerado uma unica vez num canvas e repetido
 * por CSS. Antes era um filtro SVG (feTurbulence) numa camada fixa com o dobro
 * do tamanho da tela e mix-blend-overlay: o blend obrigava o navegador a
 * recompor a pagina inteira a cada quadro, inclusive por cima do WebGL do
 * hero, e isso travava a rolagem em maquinas mais fracas. Agora a camada usa
 * mistura normal (pixels brancos e pretos quase transparentes), o que a GPU
 * compoe de graca, e so se move por transform.
 *
 * `-inset-16` da folga para o micro-deslocamento da animacao nunca revelar
 * as bordas.
 */
export function Grain() {
  const [tile] = useState(gerarRuido)

  return (
    <div
      className="animate-drift pointer-events-none fixed -inset-16 z-9999 opacity-[0.045] will-change-transform"
      style={tile ? { backgroundImage: `url(${tile})` } : undefined}
      aria-hidden="true"
    />
  )
}

function gerarRuido(): string | null {
  if (typeof document === 'undefined') return null
  const lado = 128
  const canvas = document.createElement('canvas')
  canvas.width = lado
  canvas.height = lado
  const ctx = canvas.getContext('2d')
  if (!ctx) return null

  const img = ctx.createImageData(lado, lado)
  const d = img.data
  for (let i = 0; i < d.length; i += 4) {
    // Metade dos pixels clareia, metade escurece, com forca aleatoria: e o
    // que o overlay fazia, sem precisar de blend.
    const v = Math.random()
    const cor = v > 0.5 ? 255 : 0
    d[i] = cor
    d[i + 1] = cor
    d[i + 2] = cor
    d[i + 3] = Math.round(Math.abs(v - 0.5) * 2 * 255)
  }
  ctx.putImageData(img, 0, 0)
  return canvas.toDataURL('image/png')
}
