import { useEffect, useState, type RefObject } from 'react'
import { holeGeometry, MergerController } from '@components/space/merger'
import type { PointerState } from './usePointer'

/** Elements that shake when the gravitational wave hits: header, main and footer. */
export const QUAKE_ATTR = 'data-quake'
/** Set on <html> while a merger plays, so the system cursor comes back (the cursor's black hole is busy). */
const MERGING_ATTR = 'data-merging'
const MAX_STEP = 0.05

/**
 * Runs the merger timeline every frame: arms it while the cursor rests on the black hole,
 * and shakes the page when the black holes merge. The black hole, the dust and the text
 * read the same controller.
 */
export function useMerger(pointer: RefObject<PointerState>, hero: RefObject<HTMLElement | null>, enabled: boolean) {
  const [merger] = useState(() => new MergerController())

  useEffect(() => {
    if (!enabled) return
    const quakeTargets = () => document.querySelectorAll<HTMLElement>(`[${QUAKE_ATTR}]`)
    let frame = 0
    let last = performance.now()
    let shaking = false

    const tick = (now: number) => {
      const dt = Math.min(MAX_STEP, (now - last) / 1000)
      last = now

      const heroEl = hero.current
      if (heroEl) {
        const rect = heroEl.getBoundingClientRect()
        const geometry = holeGeometry(rect)
        merger.center = geometry.center
        merger.unit = geometry.unit
        const p = pointer.current
        const offset = { x: p.x - geometry.center.x, y: p.y - geometry.center.y }
        const inHero = p.active && p.x >= rect.left && p.x <= rect.right && p.y >= rect.top && p.y <= rect.bottom
        merger.update(dt, inHero && Math.hypot(offset.x, offset.y) < geometry.zone, offset)
      } else if (merger.busy) {
        merger.update(dt, false, { x: 0, y: 0 })
      }

      document.documentElement.toggleAttribute(MERGING_ATTR, merger.busy)

      const { shakeX, shakeY } = merger.frame
      if (Math.abs(shakeX) > 0.05 || Math.abs(shakeY) > 0.05) {
        const transform = `translate(${shakeX.toFixed(2)}px, ${shakeY.toFixed(2)}px)`
        quakeTargets().forEach((el) => (el.style.transform = transform))
        shaking = true
      } else if (shaking) {
        quakeTargets().forEach((el) => (el.style.transform = ''))
        shaking = false
      }

      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(frame)
      quakeTargets().forEach((el) => (el.style.transform = ''))
      document.documentElement.removeAttribute(MERGING_ATTR)
    }
  }, [merger, pointer, hero, enabled])

  return merger
}
