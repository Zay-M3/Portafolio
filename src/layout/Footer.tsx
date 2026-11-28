import { GravityText } from '@components/space/GravityText'
import { useI18n } from '@/i18n/LanguageProvider'
import { QUAKE_ATTR } from '@hooks/useMerger'

export default function Footer() {
  const { t } = useI18n()

  return (
    <footer {...{ [QUAKE_ATTR]: '' }} className="relative z-10 mx-auto flex max-w-[1200px] flex-wrap justify-between gap-4 border-t border-line px-5 py-8 font-mono text-label text-muted md:px-12">
      <span>
        <GravityText text={`© ${new Date().getFullYear()} Oscar Estrada`} />
      </span>
      <span>
        <GravityText text={t.footer.made} />
      </span>
    </footer>
  )
}
