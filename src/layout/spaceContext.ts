import type { RefObject } from 'react'
import { useOutletContext } from 'react-router-dom'
import type { PointerState } from '@hooks/usePointer'
import type { MergerController } from '@components/space/merger'

/** What the layout shares with its pages so the whole site feels the same cursor. */
export interface SpaceContext {
  pointer: RefObject<PointerState>
  reducedMotion: boolean
  heroRef: RefObject<HTMLElement | null>
  merger: MergerController
}

export function useSpace() {
  return useOutletContext<SpaceContext>()
}
