import { projects } from '../data/content'
import type { Project, ProjectImage } from '../data/content'
import { SectionHeading } from './SectionHeading'

export function Projects() {
  return (
    <section
      id="projetos"
      aria-labelledby="projetos-titulo"
      className="mx-auto w-full max-w-shell px-gutter py-section"
    >
      <SectionHeading
        id="projetos-titulo"
        index="03"
        label="Projetos"
        title="O que eu construí"
        accent="e por quê"
      />

      <ol className="grid gap-[clamp(4rem,12vh,9rem)]">
        {projects.map((project, i) => (
          <ProjectRow key={project.id} project={project} index={i + 1} />
        ))}
      </ol>
    </section>
  )
}

function ProjectRow({ project, index }: { project: Project; index: number }) {
  const [from, to] = project.swatch
  // Alterna o lado da capa: o olho zigue-zagueia em vez de descer reto.
  const coverOnRight = index % 2 === 0

  return (
    <li
      data-reveal
      className="reveal group grid items-center gap-[clamp(1.75rem,5vw,4.5rem)] lg:grid-cols-[0.85fr_1.15fr]"
    >
      {/* Capa gerada por CSS a partir das cores do projeto. Quando o projeto
          tem prints, o gradiente vira a moldura e as telas ficam por cima.
          As cores vem dos dados, entao vao no style: classe do Tailwind
          precisa ser estatica. */}
      <div
        style={{ backgroundImage: `linear-gradient(145deg, ${from} 0%, ${to} 100%)` }}
        className={`relative overflow-hidden transition-transform duration-700 ease-expo group-hover:-translate-y-1.5 lg:aspect-5/4 ${
          project.images?.length ? 'aspect-4/3' : 'aspect-video'
        } ${coverOnRight ? 'lg:order-2' : ''}`}
      >
        {/* Inicial gigante do projeto, cortada pela borda da capa. */}
        <span
          aria-hidden="true"
          className="wonk absolute right-[-0.08em] bottom-[-0.34em] font-display text-[clamp(8rem,22vw,18rem)] font-light leading-none text-ink/55 transition-transform duration-700 ease-expo group-hover:translate-x-[-4%] group-hover:-rotate-3"
        >
          {project.title.charAt(0)}
        </span>

        {/* Malha tecnica por cima do gradiente. */}
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(to_right,rgb(13_22_40/0.22)_1px,transparent_1px),linear-gradient(to_bottom,rgb(13_22_40/0.22)_1px,transparent_1px)] bg-size-[2.5rem_2.5rem] mix-blend-multiply"
        />

        {project.images?.length ? (
          project.device === 'tablet' ? (
            <TabletShots images={project.images} />
          ) : (
            <PhoneShots images={project.images} />
          )
        ) : null}
      </div>

      <div className="min-w-0">
        <p className="mb-4 flex flex-wrap items-center gap-2.5 font-mono text-small uppercase tracking-[0.06em] text-paper-faint">
          <span className="font-medium text-accent">{String(index).padStart(2, '0')}</span>
          <span className="opacity-45" aria-hidden="true">
            /
          </span>
          <span>{project.year}</span>
          <span className="opacity-45" aria-hidden="true">
            /
          </span>
          <span>{project.kind}</span>
          {project.featured && (
            <span className="ml-1.5 bg-accent px-2 py-0.5 text-[0.62rem] tracking-[0.12em] text-ink">
              Destaque
            </span>
          )}
        </p>

        {/* Projeto em destaque ganha titulo maior: hierarquia sem cor extra. */}
        <h3
          className={`wonk mb-2.5 text-balance font-display font-light leading-none tracking-[-0.03em] ${
            project.featured ? 'text-display' : 'text-section'
          }`}
        >
          {project.title}
        </h3>

        <p className="mb-6 text-pretty font-display text-lede italic leading-snug text-accent">
          {project.tagline}
        </p>

        <p className="mb-7 max-w-[52ch] text-pretty leading-relaxed text-paper-dim">
          {project.description}
        </p>

        <ul className="mb-7 flex flex-wrap gap-1.5">
          {project.tech.map((item) => (
            <li
              key={item}
              className="border border-line-strong px-2.5 py-1 font-mono text-[0.72rem] tracking-wide text-paper-dim transition-colors duration-300 group-hover:border-accent/45 group-hover:text-paper"
            >
              {item}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-6">
          {/* Projeto de trabalho sem repositorio publico: dizer isso
              explicitamente vale mais que deixar o espaco vazio. */}
          {project.links.length === 0 && (
            <p className="border-l border-line-strong pl-3 font-mono text-small tracking-wide text-paper-faint">
              Código proprietário, disponível para conversa
            </p>
          )}

          {project.links.map((link) => {
            const external = link.href.startsWith('http')
            return (
              <a
                key={link.label}
                href={link.href}
                target={external ? '_blank' : undefined}
                // noopener impede que a nova aba manipule a aba de origem.
                rel={external ? 'noopener noreferrer' : undefined}
                className="group/link inline-flex items-center gap-1.5 border-b border-line-strong pb-1.5 font-mono text-small uppercase tracking-[0.06em] transition-colors duration-300 hover:border-accent hover:text-accent"
              >
                {link.label}
                <span
                  className="inline-block transition-transform duration-300 ease-expo group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                  aria-hidden="true"
                >
                  ↗
                </span>
                <span className="sr-only">, projeto {project.title}</span>
              </a>
            )
          })}
        </div>
      </div>
    </li>
  )
}

const shotClass =
  'block h-auto rounded-[clamp(0.5rem,1.2vw,0.9rem)] shadow-[0_1.5rem_3rem_-1rem_rgb(0_0_0/0.6)] ring-1 ring-black/25'

function Shot({ image, className }: { image: ProjectImage; className: string }) {
  return (
    <img
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      loading="lazy"
      decoding="async"
      className={`${shotClass} ${className}`}
    />
  )
}

/**
 * Ate 3 telas de celular lado a lado. A primeira (principal) fica no meio,
 * maior e na frente; as outras ficam menores atras dela.
 */
function PhoneShots({ images }: { images: ProjectImage[] }) {
  const [main, ...rest] = images.slice(0, 3)
  const [left, right] = rest
  return (
    <div className="absolute inset-0 flex items-center justify-center gap-[3%] px-[5%]">
      {left && (
        <Shot
          image={left}
          className="w-[26%] translate-y-[6%] opacity-90 transition-transform duration-700 ease-expo group-hover:translate-y-[3%]"
        />
      )}
      <Shot image={main} className="relative z-10 w-[31%] -translate-y-[2%]" />
      {right && (
        <Shot
          image={right}
          className="w-[26%] translate-y-[6%] opacity-90 transition-transform duration-700 ease-expo group-hover:translate-y-[3%]"
        />
      )}
    </div>
  )
}

/** Ate 2 telas de tablet: a principal na frente e a segunda deslocada atras. */
function TabletShots({ images }: { images: ProjectImage[] }) {
  const [main, back] = images.slice(0, 2)
  return (
    <div className="absolute inset-0">
      {back && (
        <Shot
          image={back}
          className="absolute top-[7%] left-[6%] w-[68%] opacity-85 transition-transform duration-700 ease-expo group-hover:-translate-x-[2%]"
        />
      )}
      <Shot image={main} className="absolute right-[6%] bottom-[7%] z-10 w-[74%]" />
    </div>
  )
}
