import { GravityText } from '@components/space/GravityText'
import { Eyebrow } from '@components/ui/Eyebrow'
import { CV_FILENAME, CV_PATH, EMAIL, SOCIALS } from '@/data/profile'
import { useI18n } from '@/i18n/LanguageProvider'

const LINK = 'text-fg no-underline transition-colors duration-200 ease-out hover:text-accent'

export function Contact() {
  const { t } = useI18n()

  return (
    <section id="contacto" className="relative z-10 mx-auto max-w-[1200px] px-5 pt-20 pb-24 md:px-12 md:pt-32">
      <Eyebrow className="mb-8">{t.contact.eyebrow}</Eyebrow>
      <h2 className="m-0 text-display font-light">
        <GravityText text={t.contact.title} split="char" />
      </h2>
      <a href={`mailto:${EMAIL}`} className={`${LINK} mt-8 inline-block border-b border-line pb-1 text-item break-all`}>
        <GravityText text={EMAIL} />
      </a>
      <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4 text-small">
        {SOCIALS.map((social) => (
          <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" className={LINK}>
            <GravityText text={`${social.label} ↗`} />
          </a>
        ))}
        <a href={CV_PATH} download={CV_FILENAME} className={LINK}>
          <GravityText text={t.contact.downloadCv} />
        </a>
      </div>
    </section>
  )
}
