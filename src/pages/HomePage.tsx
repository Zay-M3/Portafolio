import { Hero } from '@components/sections/Hero'
import { Projects } from '@components/sections/Projects'
import { About } from '@components/sections/About'
import { Contact } from '@components/sections/Contact'
import { useSpace } from '@layout/spaceContext'

const HomePage = () => {
  const { pointer, reducedMotion, heroRef } = useSpace()

  return (
    <>
      <Hero ref={heroRef} pointer={pointer} reducedMotion={reducedMotion} />
      <Projects />
      <About />
      <Contact />
    </>
  )
}

export default HomePage
