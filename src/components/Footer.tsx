import { site } from '../data/content'

export function Footer() {
  return (
    <footer className="border-t border-line py-8">
      <div className="mx-auto flex w-full max-w-shell flex-wrap items-center justify-between gap-4 px-gutter font-mono text-[0.72rem] tracking-[0.06em] text-paper-faint">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        <p className="max-sm:text-left sm:text-right">
          Construído com React, TypeScript, Tailwind e Vite —{' '}
          <a href="#topo" className="text-paper-dim transition-colors duration-300 hover:text-accent">
            voltar ao topo ↑
          </a>
        </p>
      </div>
    </footer>
  )
}
