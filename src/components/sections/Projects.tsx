import { GravityText } from '@components/space/GravityText'
import { Eyebrow } from '@components/ui/Eyebrow'
import { ProjectRow } from '@components/ui/ProjectRow'
import { PROJECTS } from '@/data/profile'

export function Projects() {
  return (
    <section id="proyectos" className="relative z-10 mx-auto max-w-[1200px] px-5 py-20 md:px-12 md:py-32">
      <div className="mb-16 flex flex-wrap items-baseline justify-between gap-4">
        <h2 className="m-0 text-title font-normal"><GravityText text="Trabajo seleccionado" split="char" /></h2>
        <Eyebrow>01 — Proyectos</Eyebrow>
      </div>
      <div className="border-t border-line">
        {PROJECTS.map((project, index) => (
          <ProjectRow key={project.title} project={project} index={index} />
        ))}
      </div>
    </section>
  )
}
