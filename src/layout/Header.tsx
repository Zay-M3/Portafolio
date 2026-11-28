import { GravityText } from '@components/space/GravityText'
import { LanguageSwitcher } from '@components/ui/LanguageSwitcher'
import { CV_FILENAME, CV_PATH } from '@/data/profile'
import { useI18n } from '@/i18n/LanguageProvider'
import { QUAKE_ATTR } from '@hooks/useMerger'

const LINK = 'text-fg no-underline transition-colors duration-200 ease-out hover:text-accent'

export default function Header() {
  const { t } = useI18n()
  const nav = [
    { label: t.nav.projects, href: '/#proyectos' },
    { label: t.nav.experience, href: '/#experiencia' },
    { label: t.nav.about, href: '/#sobre-mi' },
    { label: t.nav.contact, href: '/#contacto' },
  ]

  return (
    <header {...{ [QUAKE_ATTR]: '' }} className="absolute top-0 right-0 left-0 z-20 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 px-5 py-5 md:px-12 md:py-7">
      <a href="/#inicio" className={`${LINK} font-mono text-label`} aria-label={t.nav.home}>
        <GravityText text="OE" split="char" />
      </a>
      <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
        <nav aria-label={t.nav.label} className="flex flex-wrap gap-x-8 gap-y-2 text-small">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className={LINK}>
              <GravityText text={item.label} />
            </a>
          ))}
          <a href={CV_PATH} download={CV_FILENAME} className={`${LINK} text-muted`}>
            <GravityText text={t.nav.cv} />
          </a>
        </nav>
        <LanguageSwitcher />
      </div>
    </header>
  )
}
