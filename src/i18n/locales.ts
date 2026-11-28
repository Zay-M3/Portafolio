import { ca } from './ca'
import { en } from './en'
import { es, type Dictionary } from './es'
import { ja } from './ja'
import { zh } from './zh'

export type Locale = 'es' | 'en' | 'ca' | 'zh' | 'ja'

export const DEFAULT_LOCALE: Locale = 'es'
export const LOCALE_STORAGE_KEY = 'locale'
export const LOCALE_QUERY_PARAM = 'lang'

/** Every catalogue must have the same keys as Spanish: TypeScript fails the build otherwise. */
export const CATALOGUES: Record<Locale, Dictionary> = { es, en, ca, zh, ja }

export interface LocaleChoice {
  code: Locale
  /** Short label for the switcher. */
  label: string
  /** The language's own name, for tooltips and screen readers. */
  name: string
}

export const LOCALE_CHOICES: LocaleChoice[] = [
  { code: 'es', label: 'ES', name: 'Español' },
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'ca', label: 'CA', name: 'Català' },
  { code: 'zh', label: '中文', name: '简体中文' },
  { code: 'ja', label: '日本語', name: '日本語' },
]

export function isLocale(value: string | null | undefined): value is Locale {
  return value != null && value in CATALOGUES
}

/** First supported language among the browser's preferences ("ca-ES" → "ca", "zh-CN" → "zh"). */
export function localeFromBrowser(languages: readonly string[]): Locale | null {
  for (const tag of languages) {
    const base = tag.toLowerCase().split('-')[0]
    if (isLocale(base)) return base
  }
  return null
}

function readStored(): string | null {
  try {
    return localStorage.getItem(LOCALE_STORAGE_KEY)
  } catch {
    return null
  }
}

/** Priority: ?lang= in the URL (shareable links), then the visitor's last choice, then the browser, then Spanish. */
export function resolveInitialLocale(): Locale {
  const fromUrl = new URLSearchParams(window.location.search).get(LOCALE_QUERY_PARAM)
  if (isLocale(fromUrl)) return fromUrl
  const stored = readStored()
  if (isLocale(stored)) return stored
  return localeFromBrowser(navigator.languages ?? [navigator.language]) ?? DEFAULT_LOCALE
}

export function storeLocale(locale: Locale) {
  try {
    localStorage.setItem(LOCALE_STORAGE_KEY, locale)
  } catch {
    // Private mode or blocked storage: the choice simply isn't remembered.
  }
}
