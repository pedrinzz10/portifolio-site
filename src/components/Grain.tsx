/**
 * Camada de granulado sobre a pagina inteira.
 *
 * O ruido vem de um filtro SVG (feTurbulence) renderizado uma unica vez —
 * nao ha imagem baixada nem custo de rede. `-inset-1/2` da folga para o
 * micro-deslocamento da animacao nunca revelar as bordas.
 */
export function Grain() {
  return (
    <div
      className="animate-drift pointer-events-none fixed -inset-1/2 z-9999 opacity-[0.035] mix-blend-overlay will-change-transform"
      aria-hidden="true"
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
        <filter id="ruido">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.8"
            numOctaves="4"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#ruido)" />
      </svg>
    </div>
  )
}
