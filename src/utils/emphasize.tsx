import { Fragment } from 'react'
import type { ReactNode } from 'react'

/**
 * Converte trechos entre *asteriscos* em <em>, para que os textos de
 * `content.ts` possam ter enfase sem virar HTML solto.
 *
 * Escrevemos isso em vez de usar dangerouslySetInnerHTML de proposito: aqui o
 * texto nunca e interpretado como HTML, entao nao ha caminho para injecao.
 */
export function emphasize(text: string, className?: string): ReactNode {
  return text.split(/\*(.+?)\*/g).map((chunk, i) =>
    // O split com grupo de captura alterna: par = texto normal, impar = enfase.
    i % 2 === 1 ? (
      <em key={i} className={className}>
        {chunk}
      </em>
    ) : (
      <Fragment key={i}>{chunk}</Fragment>
    ),
  )
}
