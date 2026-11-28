import type { RefObject } from 'react'
import { BlackHole } from '@components/space/BlackHole'
import { GravityText } from '@components/space/GravityText'
import { Eyebrow } from '@components/ui/Eyebrow'
import type { PointerState } from '@hooks/usePointer'

interface HeroProps {
  pointer: RefObject<PointerState>
  reducedMotion: boolean
  ref: RefObject<HTMLElement | null>
}

export function Hero({ pointer, reducedMotion, ref }: HeroProps) {
  return (
    <section id="inicio" ref={ref} className="relative z-10 h-[max(640px,100svh)] bg-ink">
      <BlackHole pointer={pointer} reducedMotion={reducedMotion} className="absolute inset-0 block h-full w-full" />
      <div className="pointer-events-none absolute right-5 bottom-8 left-5 max-w-[640px] md:right-auto md:bottom-14 md:left-12">
        <Eyebrow className="mb-4">Desarrollador full stack</Eyebrow>
        <h1 className="m-0 text-display font-light">
          <GravityText text="Oscar Estrada" split="char" />
        </h1>
        <p className="mt-6 mb-0 max-w-[520px] text-body text-muted">
          <GravityText text="Construyo software que se usa en operaciones reales: plataformas de mantenimiento industrial, CRMs y herramientas de IA." />
        </p>
      </div>
      {!reducedMotion && (
        <Eyebrow className="pointer-events-none absolute right-12 bottom-15 hidden [@media(pointer:fine)]:md:block">
          Tu cursor también tiene gravedad
        </Eyebrow>
      )}
    </section>
  )
}
