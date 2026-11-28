import type { RefObject } from 'react'
import { BlackHole } from '@components/space/BlackHole'
import { GravityText } from '@components/space/GravityText'
import { Eyebrow } from '@components/ui/Eyebrow'
import type { PointerState } from '@hooks/usePointer'
import type { MergerController } from '@components/space/merger'
import { useI18n } from '@/i18n/LanguageProvider'

interface HeroProps {
  pointer: RefObject<PointerState>
  merger: MergerController
  reducedMotion: boolean
  ref: RefObject<HTMLElement | null>
}

export function Hero({ pointer, merger, reducedMotion, ref }: HeroProps) {
  const { t } = useI18n()

  return (
    <section id="inicio" ref={ref} className="relative z-10 h-[max(640px,100svh)] bg-ink">
      <BlackHole
        pointer={pointer}
        merger={merger}
        reducedMotion={reducedMotion}
        label={t.hero.canvas}
        className="absolute inset-0 block h-full w-full"
      />
      <div className="pointer-events-none absolute right-5 bottom-8 left-5 max-w-[640px] md:right-auto md:bottom-14 md:left-12">
        <Eyebrow className="mb-4">{t.hero.role}</Eyebrow>
        <h1 className="m-0 text-display font-light">
          <GravityText text="Oscar Estrada" split="char" />
        </h1>
        <p className="mt-6 mb-0 max-w-[520px] text-body text-muted">
          <GravityText text={t.hero.intro} />
        </p>
      </div>
      {!reducedMotion && (
        <Eyebrow className="pointer-events-none absolute right-12 bottom-15 hidden [@media(pointer:fine)]:md:block">
          {t.hero.hint}
        </Eyebrow>
      )}
    </section>
  )
}
