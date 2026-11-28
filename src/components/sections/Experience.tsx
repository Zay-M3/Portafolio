import { GravityText } from '@components/space/GravityText'
import { Eyebrow } from '@components/ui/Eyebrow'
import { EXPERIENCE } from '@/data/profile'

export function Experience() {
  return (
    <section id="experiencia" className="relative z-10 mx-auto max-w-[1200px] px-5 py-20 md:px-12 md:py-32">
      <div className="mb-16 flex flex-wrap items-baseline justify-between gap-4">
        <h2 className="m-0 text-title font-normal">
          <GravityText text="Experiencia" split="char" />
        </h2>
        <Eyebrow>02 — Trayectoria</Eyebrow>
      </div>
      <ol className="m-0 list-none border-t border-line p-0">
        {EXPERIENCE.map((job) => (
          <li
            key={`${job.company}-${job.period}`}
            className="flex flex-wrap gap-x-8 gap-y-3 border-b border-line py-8"
          >
            <p className="m-0 flex-[0_0_200px] pt-2 font-mono text-label uppercase text-muted">
              <GravityText text={job.period} />
            </p>
            <div className="min-w-0 flex-[1_1_480px]">
              <h3 className="m-0 text-item font-normal">
                <GravityText text={job.role} />
              </h3>
              <p className="m-0 text-small text-fg/80">
                <GravityText text={job.company} />
              </p>
              <p className="mt-3 mb-0 max-w-[640px] text-small text-muted">
                <GravityText text={job.summary} />
              </p>
              <p className="mt-3 mb-0 font-mono text-label text-muted">
                <GravityText text={job.stack.join(' · ')} />
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
