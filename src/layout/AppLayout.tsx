import { useRef } from 'react'
import { Outlet } from 'react-router-dom'
import { DustField } from '@components/space/DustField'
import { usePointer } from '@hooks/usePointer'
import { useReducedMotion } from '@hooks/useReducedMotion'
import { useGravityField } from '@hooks/useGravityField'
import { QUAKE_ATTR, useMerger } from '@hooks/useMerger'
import type { SpaceContext } from './spaceContext'
import Header from './Header'
import Footer from './Footer'

const AppLayout = () => {
  const pointer = usePointer()
  const reducedMotion = useReducedMotion()
  const rootRef = useRef<HTMLDivElement>(null)
  const heroRef = useRef<HTMLElement>(null)
  const merger = useMerger(pointer, heroRef, !reducedMotion)
  useGravityField(rootRef, pointer, merger, !reducedMotion)

  const context: SpaceContext = { pointer, reducedMotion, heroRef, merger }
  // The cursor is drawn as a small black hole, so the system arrow is hidden for mice.
  const cursorClass = reducedMotion ? '' : 'space-cursor'

  // overflow-x-clip: the merger's shake and wave nudge content past the edges; clip it
  // instead of flashing a horizontal scrollbar.
  return (
    <div ref={rootRef} className={`relative min-h-screen overflow-x-clip bg-ink text-fg ${cursorClass}`}>
      <DustField pointer={pointer} merger={merger} reducedMotion={reducedMotion} exclude={heroRef} />
      <Header />
      <main {...{ [QUAKE_ATTR]: '' }}>
        <Outlet context={context} />
      </main>
      <Footer />
    </div>
  )
}

export default AppLayout
