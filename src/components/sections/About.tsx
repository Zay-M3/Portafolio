import { GravityText } from '@components/space/GravityText'
import { Eyebrow } from '@components/ui/Eyebrow'
import { STACK } from '@/data/profile'
import { useI18n } from '@/i18n/LanguageProvider'

export function About() {
  const { t } = useI18n()

  return (
    <section id="sobre-mi" className="relative z-10 mx-auto max-w-[1200px] px-5 py-20 md:px-12 md:py-32">
      <div className="flex flex-wrap gap-x-24 gap-y-8">
        <Eyebrow className="mt-2 flex-[0_0_200px]">{t.about.eyebrow}</Eyebrow>
        <div className="min-w-0 flex-[1_1_560px]">
          <p className="m-0 text-lead font-light">
            <GravityText text={t.about.lead} />
          </p>
          <p className="mt-8 mb-0 text-body text-muted">
            <GravityText text={t.about.body} />
          </p>
          <dl className="mt-16 grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-8 border-t border-line pt-8">
            {STACK.map((group) => (
              <div key={group.id}>
                <dt className="mb-2 font-mono text-label uppercase text-muted">
                  <GravityText text={t.about.stack[group.id]} split="char" />
                </dt>
                <dd className="m-0 text-small">
                  <GravityText text={group.items.join(', ')} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
