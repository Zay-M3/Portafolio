import { Hero } from '@components/sections/Hero'
import { Projects } from '@components/sections/Projects'
import { Experience } from '@components/sections/Experience'
import { About } from '@components/sections/About'
import { Contact } from '@components/sections/Contact'
import { useSpace } from '@layout/spaceContext'

const HomePage = () => {
  const { pointer, reducedMotion, heroRef, merger } = useSpace()

  return (
    <>
      <Hero ref={heroRef} pointer={pointer} merger={merger} reducedMotion={reducedMotion} />
      <Projects />
      <Experience />
      <About />
      <Contact />
    </>
  )
}

export default HomePage
