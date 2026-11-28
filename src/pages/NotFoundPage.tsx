import { GravityText } from '@components/space/GravityText'
import { Link } from 'react-router-dom'
import { Eyebrow } from '@components/ui/Eyebrow'

const NotFoundPage = () => {
  return (
    <section className="mx-auto flex min-h-[80svh] max-w-[1200px] flex-col justify-end px-5 pt-32 pb-24 md:px-12">
      <Eyebrow className="mb-8">Error 404</Eyebrow>
      <h1 className="m-0 text-display font-light">
        <GravityText text="Esta página cruzó el horizonte de eventos." />
      </h1>
      <Link
        to="/"
        className="mt-12 self-start text-small text-fg no-underline transition-colors duration-200 ease-out hover:text-accent"
      >
        <GravityText text="← Volver al inicio" />
      </Link>
    </section>
  )
}

export default NotFoundPage
