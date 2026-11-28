import { useEffect, useRef, type RefObject } from 'react'
import type { PointerState } from '@hooks/usePointer'
import type { MergerController } from './merger'

interface DustFieldProps {
  pointer: RefObject<PointerState>
  merger: MergerController
  reducedMotion: boolean
  /** While the cursor is over this element the field leaves it alone (the hero draws its own black hole). */
  exclude: RefObject<HTMLElement | null>
  count?: number
}

interface Grain {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  alpha: number
}

const REACH = 300
const SWALLOW_RADIUS = 7
const PULL = 420
const SWIRL = 0.9
const DAMPING = 0.97
const TINT = '240,200,160'
/** Velocity a grain gets per px of gravitational-wave amplitude. */
const WAVE_KICK = 0.08
/** Acceleration towards the merged black hole per unit of its pull. */
const WELL_FALL = 0.025

function spawn(width: number, height: number): Grain {
  return {
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.15,
    vy: (Math.random() - 0.5) * 0.15,
    size: Math.random() < 0.15 ? 1.6 : 1,
    alpha: 0.15 + Math.random() * 0.45,
  }
}

/**
 * Fixed layer of dust behind the page. The cursor acts as a small black hole:
 * nearby grains spiral in and are swallowed, then reappear somewhere else.
 */
export function DustField({ pointer, merger, reducedMotion, exclude, count = 260 }: DustFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    let width = 0
    let height = 0
    let grains: Grain[] = []
    let frame = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (grains.length === 0) grains = Array.from({ length: count }, () => spawn(width, height))
    }

    const cursorOutsideExcluded = () => {
      const p = pointer.current
      if (!p.active) return false
      const box = exclude.current?.getBoundingClientRect()
      if (!box) return true
      return p.x < box.left || p.x > box.right || p.y < box.top || p.y > box.bottom
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      const p = pointer.current
      const pulling = !reducedMotion && cursorOutsideExcluded()
      const wave = merger.frame
      const waveOn = wave.waveAmp > 0.05

      for (const g of grains) {
        let glow = 0
        if (waveOn) {
          // The merger's gravitational wave pushes dust outwards (inwards while rewinding).
          const ox = g.x - merger.center.x
          const oy = g.y - merger.center.y
          const dist = Math.hypot(ox, oy) || 1
          const k = (dist - wave.waveRadius) / wave.waveWidth
          if (k > -2 && k < 2) {
            const kick = wave.direction * wave.waveAmp * WAVE_KICK * Math.exp(-k * k)
            g.vx += (ox / dist) * kick
            g.vy += (oy / dist) * kick
            glow = Math.max(glow, Math.exp(-k * k) * 0.8)
          }
        }
        if (wave.pull > 0.01) {
          // While the merged black hole is heavier, dust drifts towards it.
          const ox = merger.center.x - g.x
          const oy = merger.center.y - g.y
          const dist = Math.hypot(ox, oy) || 1
          g.vx += (ox / dist) * wave.pull * WELL_FALL
          g.vy += (oy / dist) * wave.pull * WELL_FALL
        }
        if (pulling) {
          const dx = p.x - g.x
          const dy = p.y - g.y
          const d2 = dx * dx + dy * dy
          if (d2 < REACH * REACH) {
            const dist = Math.sqrt(d2) || 1
            if (dist < SWALLOW_RADIUS) {
              Object.assign(g, spawn(width, height))
              continue
            }
            const force = PULL / (d2 + 900)
            g.vx += (dx / dist) * force - (dy / dist) * force * SWIRL
            g.vy += (dy / dist) * force + (dx / dist) * force * SWIRL
            glow = 1 - dist / REACH
          }
        }
        if (!reducedMotion) {
          g.vx = g.vx * DAMPING + (Math.random() - 0.5) * 0.01
          g.vy = g.vy * DAMPING + (Math.random() - 0.5) * 0.01
          g.x = (g.x + g.vx + width) % width
          g.y = (g.y + g.vy + height) % height
        }
        const size = g.size + glow * 1.2
        ctx.fillStyle = `rgba(${TINT},${Math.min(1, g.alpha + glow * 0.6)})`
        ctx.fillRect(g.x, g.y, size, size)
      }

      if (pulling) {
        const halo = ctx.createRadialGradient(p.x, p.y, 6, p.x, p.y, 60)
        halo.addColorStop(0, 'rgba(240,163,94,0.18)')
        halo.addColorStop(1, 'rgba(0,0,0,0)')
        ctx.fillStyle = halo
        ctx.beginPath()
        ctx.arc(p.x, p.y, 60, 0, Math.PI * 2)
        ctx.fill()
        ctx.fillStyle = '#000'
        ctx.beginPath()
        ctx.arc(p.x, p.y, SWALLOW_RADIUS, 0, Math.PI * 2)
        ctx.fill()
        ctx.strokeStyle = 'rgba(255,214,170,0.85)'
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.arc(p.x, p.y, SWALLOW_RADIUS + 0.5, 0, Math.PI * 2)
        ctx.stroke()
      }
    }

    const loop = () => {
      draw()
      frame = document.hidden ? 0 : requestAnimationFrame(loop)
    }
    const resume = () => {
      if (!frame && !document.hidden) frame = requestAnimationFrame(loop)
    }

    resize()
    window.addEventListener('resize', resize)
    if (reducedMotion) {
      draw()
      const redraw = () => draw()
      window.addEventListener('resize', redraw)
      return () => {
        window.removeEventListener('resize', resize)
        window.removeEventListener('resize', redraw)
      }
    }
    document.addEventListener('visibilitychange', resume)
    resume()

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', resume)
    }
  }, [pointer, merger, reducedMotion, exclude, count])

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 h-full w-full" />
}
