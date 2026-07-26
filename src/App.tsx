import { Grain } from './components/Grain'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Stack } from './components/Stack'
import { Projects } from './components/Projects'
import { Timeline } from './components/Timeline'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { useReveal } from './hooks/useReveal'

export default function App() {
  // Um unico observer para toda a pagina cuida das animacoes de entrada.
  useReveal()

  return (
    <>
      <Grain />
      <Nav />

      {/* Atalho para quem navega por teclado pular o menu. Fica escondido ate
          receber foco — ai aparece de verdade, senao nao serve para nada. */}
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-9999 focus:bg-accent focus:px-4 focus:py-2 focus:font-mono focus:text-small focus:text-ink"
      >
        Pular para o conteúdo
      </a>

      <main id="conteudo">
        <Hero />
        <About />
        <Stack />
        <Projects />
        <Timeline />
        <Contact />
      </main>

      <Footer />
    </>
  )
}
