import { GravityText } from '@components/space/GravityText'
import { Eyebrow } from '@components/ui/Eyebrow'
import { STACK } from '@/data/profile'

export function About() {
  return (
    <section id="sobre-mi" className="relative z-10 mx-auto max-w-[1200px] px-5 py-20 md:px-12 md:py-32">
      <div className="flex flex-wrap gap-x-24 gap-y-8">
        <Eyebrow className="mt-2 flex-[0_0_200px]">03 — Sobre mí</Eyebrow>
        <div className="min-w-0 flex-[1_1_560px]">
          <p className="m-0 text-lead font-light">
            <GravityText text="Desarrollador full stack con experiencia en Python, FastAPI, Django, React y TypeScript. Me interesa el software que resuelve problemas operativos reales." />
          </p>
          <p className="mt-8 mb-0 text-body text-muted">
            <GravityText text="Tecnólogo en Desarrollo de Software por la Universidad del Valle. Fuera del código, la astronomía." />
          </p>
          <dl className="mt-16 grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-8 border-t border-line pt-8">
            {STACK.map((group) => (
              <div key={group.label}>
                <dt className="mb-2 font-mono text-label uppercase text-muted"><GravityText text={group.label} split="char" /></dt>
                <dd className="m-0 text-small"><GravityText text={group.items.join(', ')} /></dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
