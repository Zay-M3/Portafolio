import { useEffect, useRef } from 'react'

export interface PointerState {
  /** Viewport coordinates (clientX / clientY). */
  x: number
  y: number
  /** True while a mouse or pen is over the page; touch never sets it. */
  active: boolean
}

/**
 * Tracks the mouse in a ref so animation loops can read it every frame
 * without re-rendering React.
 */
export function usePointer() {
  const pointer = useRef<PointerState>({ x: 0, y: 0, active: false })

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return
      pointer.current.x = e.clientX
      pointer.current.y = e.clientY
      pointer.current.active = true
    }
    const onLeave = () => {
      pointer.current.active = false
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    window.addEventListener('blur', onLeave)
    return () => {
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('blur', onLeave)
    }
  }, [])

  return pointer
}
