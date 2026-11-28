import { useI18n } from '@/i18n/LanguageProvider'
import { LOCALE_CHOICES } from '@/i18n/locales'

export function LanguageSwitcher() {
  const { locale, setLocale, t } = useI18n()

  return (
    <div role="group" aria-label={t.nav.language} className="flex flex-wrap items-center gap-x-3 gap-y-1">
      {LOCALE_CHOICES.map((choice) => {
        const active = choice.code === locale
        return (
          <button
            key={choice.code}
            type="button"
            lang={choice.code}
            title={choice.name}
            aria-label={choice.name}
            aria-pressed={active}
            onClick={() => setLocale(choice.code)}
            className={`min-h-6 cursor-[inherit] border-0 bg-transparent p-0 font-mono text-label transition-colors duration-200 ease-out hover:text-accent ${
              active ? 'text-fg' : 'text-muted'
            }`}
          >
            {choice.label}
          </button>
        )
      })}
    </div>
  )
}
