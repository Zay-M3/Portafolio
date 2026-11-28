import { GravityText } from '@components/space/GravityText'
import { Eyebrow } from '@components/ui/Eyebrow'
import { EXPERIENCE } from '@/data/profile'
import { useI18n } from '@/i18n/LanguageProvider'

export function Experience() {
  const { t } = useI18n()

  return (
    <section id="experiencia" className="relative z-10 mx-auto max-w-[1200px] px-5 py-20 md:px-12 md:py-32">
      <div className="mb-16 flex flex-wrap items-baseline justify-between gap-4">
        <h2 className="m-0 text-title font-normal">
          <GravityText text={t.experience.title} split="char" />
        </h2>
        <Eyebrow>{t.experience.eyebrow}</Eyebrow>
      </div>
      <ol className="m-0 list-none border-t border-line p-0">
        {EXPERIENCE.map((job) => {
          const copy = t.experience.items[job.id]
          const company = job.remote ? `${job.company} · ${t.experience.remote}` : job.company
          return (
            <li key={job.id} className="flex flex-wrap gap-x-8 gap-y-3 border-b border-line py-8">
              <p className="m-0 flex-[0_0_200px] pt-2 font-mono text-label uppercase text-muted">
                <GravityText text={copy.period} />
              </p>
              <div className="min-w-0 flex-[1_1_480px]">
                <h3 className="m-0 text-item font-normal">
                  <GravityText text={copy.role} />
                </h3>
                <p className="m-0 text-small text-fg/80">
                  <GravityText text={company} />
                </p>
                <p className="mt-3 mb-0 max-w-[640px] text-small text-muted">
                  <GravityText text={copy.summary} />
                </p>
                <p className="mt-3 mb-0 font-mono text-label text-muted">
                  <GravityText text={job.stack.join(' · ')} />
                </p>
              </div>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
