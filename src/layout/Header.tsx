import { GravityText } from '@components/space/GravityText'
import { CV_FILENAME, CV_PATH } from '@/data/profile'

const LINK = 'text-fg no-underline transition-colors duration-200 ease-out hover:text-accent'

const NAV = [
  { label: 'Proyectos', href: '/#proyectos' },
  { label: 'Experiencia', href: '/#experiencia' },
  { label: 'Sobre mí', href: '/#sobre-mi' },
  { label: 'Contacto', href: '/#contacto' },
]

export default function Header() {
  return (
    <header className="absolute top-0 right-0 left-0 z-20 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 px-5 py-5 md:px-12 md:py-7">
      <a href="/#inicio" className={`${LINK} font-mono text-label`} aria-label="Oscar Estrada, inicio">
        <GravityText text="OE" split="char" />
      </a>
      <nav aria-label="Principal" className="flex flex-wrap gap-x-8 gap-y-2 text-small">
        {NAV.map((item) => (
          <a key={item.href} href={item.href} className={LINK}>
            <GravityText text={item.label} />
          </a>
        ))}
        <a href={CV_PATH} download={CV_FILENAME} className={`${LINK} text-muted`}>
          <GravityText text="CV ↓" />
        </a>
      </nav>
    </header>
  )
}
