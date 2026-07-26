/**
 * Escadinha de atrasos para as animacoes de entrada.
 *
 * O Tailwind funciona lendo os arquivos-fonte e gerando SO as classes que
 * encontra escritas por extenso. Por isso `delay-${i * 75}` nao funcionaria:
 * essa string so existe em tempo de execucao, e o Tailwind nunca a veria.
 *
 * A saida e manter as classes literais numa lista e indexar por ela.
 */
const REVEAL_DELAYS = [
  'delay-0',
  'delay-75',
  'delay-150',
  'delay-200',
  'delay-300',
  'delay-500',
  'delay-700',
] as const

/** Atraso da transicao de revelacao para o item de indice `i`. */
export function revealDelay(i: number): string {
  return REVEAL_DELAYS[Math.min(i, REVEAL_DELAYS.length - 1)]
}

/**
 * Mesma ideia, mas para animation-delay (keyframes) em vez de
 * transition-delay. O Tailwind nao tem utilitario pronto para isso, entao
 * usamos a sintaxe de propriedade arbitraria.
 */
const ANIMATION_DELAYS = [
  '[animation-delay:100ms]',
  '[animation-delay:160ms]',
  '[animation-delay:220ms]',
  '[animation-delay:280ms]',
  '[animation-delay:340ms]',
  '[animation-delay:400ms]',
] as const

export function animationDelay(i: number): string {
  return ANIMATION_DELAYS[Math.min(i, ANIMATION_DELAYS.length - 1)]
}
