import { Link } from 'react-router-dom'
import { GravityText } from '@components/space/GravityText'
import { Eyebrow } from '@components/ui/Eyebrow'
import { useI18n } from '@/i18n/LanguageProvider'

const NotFoundPage = () => {
  const { t } = useI18n()

  return (
    <section className="mx-auto flex min-h-[80svh] max-w-[1200px] flex-col justify-end px-5 pt-32 pb-24 md:px-12">
      <Eyebrow className="mb-8">{t.notFound.eyebrow}</Eyebrow>
      <h1 className="m-0 text-display font-light">
        <GravityText text={t.notFound.title} />
      </h1>
      <Link
        to="/"
        className="mt-12 self-start text-small text-fg no-underline transition-colors duration-200 ease-out hover:text-accent"
      >
        <GravityText text={t.notFound.back} />
      </Link>
    </section>
  )
}

export default NotFoundPage
