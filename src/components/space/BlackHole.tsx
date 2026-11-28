import { useEffect, useRef, type RefObject } from 'react'
import type { PointerState } from '@hooks/usePointer'
import { FRAGMENT_SHADER, VERTEX_SHADER } from './blackHoleShader'
import type { MergerController } from './merger'

interface BlackHoleProps {
  pointer: RefObject<PointerState>
  merger: MergerController
  reducedMotion: boolean
  monochrome?: boolean
  /** Accessible description of the scene, in the current language. */
  label: string
  className?: string
}

/** Time shown when motion is reduced: a still frame where the disk already has its streaks. */
const STILL_TIME = 8
const NARROW_SCREEN = 720
const CURSOR_EASE = 0.12
const CURSOR_FOLLOW = 0.5
const PARALLAX_EASE = 0.04
/** While arming a merger the cursor's black hole swells a little, as a hint. */
const DWELL_SWELL = 0.4

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)
  if (!shader) return null
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  return shader
}

function createProgram(gl: WebGLRenderingContext) {
  const vs = compile(gl, gl.VERTEX_SHADER, VERTEX_SHADER)
  const fs = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER)
  const program = gl.createProgram()
  if (!vs || !fs || !program) return null
  gl.attachShader(program, vs)
  gl.attachShader(program, fs)
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.warn('Black hole shader failed to link:', gl.getProgramInfoLog(program), gl.getShaderInfoLog(fs))
    return null
  }
  return program
}

/** Hero background: a ray-traced black hole that also turns the cursor into a small one. */
export function BlackHole({ pointer, merger, reducedMotion, monochrome = false, label, className }: BlackHoleProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const gl = canvas?.getContext('webgl', { antialias: false })
    if (!canvas || !gl) return
    const program = createProgram(gl)
    if (!program) return

    gl.useProgram(program)
    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const position = gl.getAttribLocation(program, 'p')
    gl.enableVertexAttribArray(position)
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)
    const u = (name: string) => gl.getUniformLocation(program, name)
    const uniforms = {
      R: u('R'),
      T: u('T'),
      M: u('M'),
      C: u('C'),
      CA: u('CA'),
      P: u('P'),
      S: u('S'),
      F: u('F'),
      HS: u('HS'),
      WV: u('WV'),
    }

    const cursor = { x: 0, y: 0, strength: 0, parallaxX: 0, parallaxY: 0 }
    const start = performance.now()
    let frame = 0
    let visible = true

    /** Where the cursor's black hole is and how strong, in CSS px inside the canvas. */
    const placeCompanion = (rect: DOMRect) => {
      const f = merger.frame
      if (merger.busy) {
        const c = f.companion
        if (c) {
          cursor.x = merger.center.x + c.x - rect.left
          cursor.y = merger.center.y + c.y - rect.top
        }
        cursor.strength = f.companionStrength
        return
      }
      const p = pointer.current
      const localX = p.x - rect.left
      const localY = p.y - rect.top
      const inside = p.active && localX >= 0 && localX <= rect.width && localY >= 0 && localY <= rect.height
      if (inside) {
        // Snap when it reappears; follow closely otherwise (smooths the hand-back after a merger).
        const follow = cursor.strength < 0.05 ? 1 : CURSOR_FOLLOW
        cursor.x += (localX - cursor.x) * follow
        cursor.y += (localY - cursor.y) * follow
      }
      const target = inside ? 1 + DWELL_SWELL * merger.dwellProgress : 0
      cursor.strength += (target - cursor.strength) * CURSOR_EASE
    }

    const draw = (now: number) => {
      const rect = canvas.getBoundingClientRect()
      const scale = Math.min(window.devicePixelRatio || 1, 1.25) * (rect.width < NARROW_SCREEN ? 0.6 : 0.8)
      const width = Math.max(1, Math.round(rect.width * scale))
      const height = Math.max(1, Math.round(rect.height * scale))
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width
        canvas.height = height
      }

      placeCompanion(rect)
      const p = pointer.current
      const localX = p.x - rect.left
      const localY = p.y - rect.top
      const inside = p.active && localX >= 0 && localX <= rect.width && localY >= 0 && localY <= rect.height
      const targetX = inside ? localX / rect.width - 0.5 : 0
      const targetY = inside ? 0.5 - localY / rect.height : 0
      cursor.parallaxX += (targetX - cursor.parallaxX) * PARALLAX_EASE
      cursor.parallaxY += (targetY - cursor.parallaxY) * PARALLAX_EASE

      const f = merger.frame
      const unit = merger.unit || rect.height
      gl.viewport(0, 0, width, height)
      gl.uniform2f(uniforms.R, width, height)
      gl.uniform1f(uniforms.T, reducedMotion ? STILL_TIME : (now - start) / 1000)
      gl.uniform2f(uniforms.M, cursor.parallaxX, cursor.parallaxY)
      gl.uniform2f(uniforms.C, cursor.x * scale, (rect.height - cursor.y) * scale)
      gl.uniform1f(uniforms.CA, reducedMotion ? 0 : cursor.strength)
      gl.uniform1f(uniforms.P, monochrome ? 1 : 0)
      gl.uniform1f(uniforms.S, f.scale)
      gl.uniform1f(uniforms.F, f.flash)
      gl.uniform2f(uniforms.HS, f.strain, f.strainPhase)
      gl.uniform3f(uniforms.WV, f.waveRadius / unit, f.waveAmp / unit, f.waveWidth / unit)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }

    const loop = (now: number) => {
      draw(now)
      frame = visible && !document.hidden ? requestAnimationFrame(loop) : 0
    }
    const resume = () => {
      if (!frame && visible && !document.hidden) frame = requestAnimationFrame(loop)
    }

    if (reducedMotion) {
      draw(start)
      const redraw = () => draw(performance.now())
      window.addEventListener('resize', redraw)
      return () => window.removeEventListener('resize', redraw)
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      resume()
    })
    observer.observe(canvas)
    document.addEventListener('visibilitychange', resume)
    resume()

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      document.removeEventListener('visibilitychange', resume)
      gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
    }
  }, [pointer, merger, reducedMotion, monochrome])

  return <canvas ref={canvasRef} role="img" aria-label={label} className={className} />
}
