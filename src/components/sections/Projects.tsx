import { GravityText } from '@components/space/GravityText'
import { Eyebrow } from '@components/ui/Eyebrow'
import { ProjectRow } from '@components/ui/ProjectRow'
import { PROJECTS } from '@/data/profile'
import { useI18n } from '@/i18n/LanguageProvider'

export function Projects() {
  const { t } = useI18n()

  return (
    <section id="proyectos" className="relative z-10 mx-auto max-w-[1200px] px-5 py-20 md:px-12 md:py-32">
      <div className="mb-16 flex flex-wrap items-baseline justify-between gap-4">
        <h2 className="m-0 text-title font-normal">
          <GravityText text={t.projects.title} split="char" />
        </h2>
        <Eyebrow>{t.projects.eyebrow}</Eyebrow>
      </div>
      <div className="border-t border-line">
        {PROJECTS.map((project, index) => (
          <ProjectRow
            key={project.id}
            project={project}
            index={index}
            summary={t.projects.items[project.id]}
            privateLabel={t.projects.private}
          />
        ))}
      </div>
    </section>
  )
}
