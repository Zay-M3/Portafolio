import { useEffect, type RefObject } from 'react'
import { GRAVITY_ATTR } from '@components/space/GravityText'
import type { MergerController } from '@components/space/merger'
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
/** A gravitational wave this weak (px) no longer moves anything. */
const WAVE_FLOOR = 0.05
/** Degrees of tilt per px of wave displacement. */
const WAVE_TILT = 0.6
/** Largest fall (px) towards the merged black hole, felt by text right next to it. */
const WELL_PX = 55
/** Distance (px) at which that fall is halved. */
const WELL_RADIUS = 350
/** How much text near the merged black hole shrinks (tidal squeeze). */
const WELL_SQUASH = 0.1

interface Piece {
  el: HTMLElement
  /** Centre in page coordinates with no displacement applied. */
  cx: number
  cy: number
  /** Eased pull from the cursor. */
  dx: number
  dy: number
  scale: number
  turn: number
  /** Displacement from a passing gravitational wave (not eased: the wave itself is smooth). */
  wx: number
  wy: number
  /** Whether a transform is currently applied. */
  moved: boolean
}

/**
 * Makes every [data-gravity] piece of text inside `root` lean towards the cursor, as if the
 * cursor were a small black hole, ripple when a merger's gravitational wave passes, and
 * fall towards the merged black hole while it is heavier.
 * Transforms only, so layout never changes.
 */
export function useGravityField(
  root: RefObject<HTMLElement | null>,
  pointer: RefObject<PointerState>,
  merger: MergerController,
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
        const dx = (old?.dx ?? 0) + (old?.wx ?? 0)
        const dy = (old?.dy ?? 0) + (old?.wy ?? 0)
        return {
          el,
          cx: rect.left + rect.width / 2 + window.scrollX - dx,
          cy: rect.top + rect.height / 2 + window.scrollY - dy,
          dx: old?.dx ?? 0,
          dy: old?.dy ?? 0,
          scale: old?.scale ?? 1,
          turn: old?.turn ?? 0,
          wx: old?.wx ?? 0,
          wy: old?.wy ?? 0,
          moved: old?.moved ?? false,
        }
      })
    }

    const tick = () => {
      const p = pointer.current
      const px = p.x + window.scrollX
      const py = p.y + window.scrollY
      const wave = merger.frame
      const waveOn = wave.waveAmp > WAVE_FLOOR
      const wellOn = wave.pull > 0.01
      const ox0 = merger.center.x + window.scrollX
      const oy0 = merger.center.y + window.scrollY

      for (let i = 0; i < pieces.length; i++) {
        const piece = pieces[i]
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

        const cursorAtRest =
          tx === 0 &&
          ty === 0 &&
          Math.abs(piece.dx) < REST &&
          Math.abs(piece.dy) < REST &&
          Math.abs(piece.scale - 1) < 0.002
        if (cursorAtRest) {
          piece.dx = piece.dy = piece.turn = 0
          piece.scale = 1
        } else {
          piece.dx += (tx - piece.dx) * EASE
          piece.dy += (ty - piece.dy) * EASE
          piece.scale += (ts - piece.scale) * EASE
          piece.turn += (tr - piece.turn) * EASE
        }

        // Gravitational wave: a ring of displacement travelling out from the black hole.
        piece.wx = piece.wy = 0
        let waveTurn = 0
        if (waveOn) {
          const ox = piece.cx - ox0
          const oy = piece.cy - oy0
          const dist = Math.hypot(ox, oy) || 1
          const k = (dist - wave.waveRadius) / wave.waveWidth
          if (k > -3 && k < 3) {
            const h = wave.waveAmp * Math.exp(-k * k) * Math.sin(k * Math.PI)
            piece.wx = (ox / dist) * h
            piece.wy = (oy / dist) * h
            waveTurn = h * WAVE_TILT
          }
        }

        // The merged black hole's own gravity: everything leans towards it and trembles.
        let wellScale = 1
        if (wellOn) {
          const ox = ox0 - piece.cx
          const oy = oy0 - piece.cy
          const dist = Math.hypot(ox, oy) || 1
          const near = WELL_RADIUS / (dist + WELL_RADIUS)
          const fall = Math.min(dist * 0.5, wave.pull * WELL_PX * near)
          piece.wx += (ox / dist) * fall + wave.tremble * Math.sin(wave.time * 61 + i * 1.7)
          piece.wy += (oy / dist) * fall + wave.tremble * Math.cos(wave.time * 53 + i * 2.3)
          wellScale = 1 - WELL_SQUASH * wave.pull * near
        }

        const still = cursorAtRest && piece.wx === 0 && piece.wy === 0 && wellScale === 1
        if (still) {
          if (piece.moved) {
            piece.el.style.transform = ''
            piece.moved = false
          }
          continue
        }
        const x = piece.dx + piece.wx
        const y = piece.dy + piece.wy
        piece.el.style.transform = `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px) rotate(${(piece.turn + waveTurn).toFixed(2)}deg) scale(${(piece.scale * wellScale).toFixed(3)})`
        piece.moved = true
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
  }, [root, pointer, merger, enabled])
}
