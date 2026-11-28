import { useRef } from 'react'
import { Outlet } from 'react-router-dom'
import { DustField } from '@components/space/DustField'
import { usePointer } from '@hooks/usePointer'
import { useReducedMotion } from '@hooks/useReducedMotion'
import { useGravityField } from '@hooks/useGravityField'
import type { SpaceContext } from './spaceContext'
import Header from './Header'
import Footer from './Footer'

const AppLayout = () => {
  const pointer = usePointer()
  const reducedMotion = useReducedMotion()
  const rootRef = useRef<HTMLDivElement>(null)
  const heroRef = useRef<HTMLElement>(null)
  useGravityField(rootRef, pointer, !reducedMotion)

  const context: SpaceContext = { pointer, reducedMotion, heroRef }
  // The cursor is drawn as a small black hole, so the system arrow is hidden for mice.
  const cursorClass = reducedMotion ? '' : '[@media(pointer:fine)]:cursor-none'

  return (
    <div ref={rootRef} className={`relative min-h-screen bg-ink text-fg ${cursorClass}`}>
      <DustField pointer={pointer} reducedMotion={reducedMotion} exclude={heroRef} />
      <Header />
      <main>
        <Outlet context={context} />
      </main>
      <Footer />
    </div>
  )
}

export default AppLayout
