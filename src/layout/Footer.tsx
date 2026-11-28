import { GravityText } from '@components/space/GravityText'

export default function Footer() {
  return (
    <footer className="relative z-10 mx-auto flex max-w-[1200px] flex-wrap justify-between gap-4 border-t border-line px-5 py-8 font-mono text-label text-muted md:px-12">
      <span>
        <GravityText text={`© ${new Date().getFullYear()} Oscar Estrada`} />
      </span>
      <span>
        <GravityText text="Hecho con React y un poco de relatividad general" />
      </span>
    </footer>
  )
}
