import { useEffect, type RefObject } from 'react'
import { GRAVITY_ATTR } from '@components/space/GravityText'
import type { PointerState } from './usePointer'

/** Distance in px within which text feels the cursor. */
const REACH = 190
/** Largest pull in px, felt right next to the cursor. */
const MAX_PULL = 30
/** Share of the pull turned sideways, so text swirls around the cursor instead of only falling in. */
const SWIRL = 0.35
/** How much a piece shrinks at the cursor (tidal stretching). */
const SHRINK = 0.3
const EASE = 0.16
const REST = 0.05

interface Piece {
  el: HTMLElement
  /** Centre in page coordinates with no displacement applied. */
  cx: number
  cy: number
  dx: number
  dy: number
  scale: number
  turn: number
}

/**
 * Makes every [data-gravity] piece of text inside `root` lean towards the cursor,
 * as if the cursor were a small black hole. Transforms only, so layout never changes.
 */
export function useGravityField(
  root: RefObject<HTMLElement | null>,
  pointer: RefObject<PointerState>,
  enabled: boolean,
) {
  useEffect(() => {
    const container = root.current
    if (!container || !enabled) return

    let pieces: Piece[] = []
    let frame = 0

    const measure = () => {
      const previous = new Map(pieces.map((p) => [p.el, p]))
      pieces = Array.from(container.querySelectorAll<HTMLElement>(`[${GRAVITY_ATTR}]`)).map((el) => {
        const rect = el.getBoundingClientRect()
        const old = previous.get(el)
        const dx = old?.dx ?? 0
        const dy = old?.dy ?? 0
        return {
          el,
          cx: rect.left + rect.width / 2 + window.scrollX - dx,
          cy: rect.top + rect.height / 2 + window.scrollY - dy,
          dx,
          dy,
          scale: old?.scale ?? 1,
          turn: old?.turn ?? 0,
        }
      })
    }

    const tick = () => {
      const p = pointer.current
      const px = p.x + window.scrollX
      const py = p.y + window.scrollY

      for (const piece of pieces) {
        let tx = 0
        let ty = 0
        let ts = 1
        let tr = 0
        if (p.active) {
          const ox = px - piece.cx
          const oy = py - piece.cy
          const dist = Math.hypot(ox, oy)
          if (dist < REACH && dist > 0.5) {
            const k = (1 - dist / REACH) ** 2
            const pull = Math.min(dist * 0.7, MAX_PULL * k)
            const ux = ox / dist
            const uy = oy / dist
            tx = ux * pull - uy * pull * SWIRL
            ty = uy * pull + ux * pull * SWIRL
            ts = 1 - SHRINK * k
            tr = 14 * k * Math.sign(ox || 1)
          }
        }
        const atRest = Math.abs(piece.dx) < REST && Math.abs(piece.dy) < REST && Math.abs(piece.scale - 1) < 0.002
        if (tx === 0 && ty === 0 && atRest) {
          if (piece.dx !== 0 || piece.dy !== 0) {
            piece.dx = piece.dy = piece.turn = 0
            piece.scale = 1
            piece.el.style.transform = ''
          }
          continue
        }
        piece.dx += (tx - piece.dx) * EASE
        piece.dy += (ty - piece.dy) * EASE
        piece.scale += (ts - piece.scale) * EASE
        piece.turn += (tr - piece.turn) * EASE
        piece.el.style.transform = `translate(${piece.dx.toFixed(2)}px, ${piece.dy.toFixed(2)}px) rotate(${piece.turn.toFixed(2)}deg) scale(${piece.scale.toFixed(3)})`
      }
      frame = requestAnimationFrame(tick)
    }

    // Text is re-rendered when the language changes: re-measure once per frame at most.
    let measureQueued = false
    const queueMeasure = () => {
      if (measureQueued) return
      measureQueued = true
      requestAnimationFrame(() => {
        measureQueued = false
        measure()
      })
    }

    measure()
    const observer = new ResizeObserver(queueMeasure)
    observer.observe(container)
    const mutations = new MutationObserver(queueMeasure)
    mutations.observe(container, { childList: true, subtree: true, characterData: true })
    document.fonts?.ready.then(measure)
    frame = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      mutations.disconnect()
      for (const piece of pieces) piece.el.style.transform = ''
    }
  }, [root, pointer, enabled])
}
