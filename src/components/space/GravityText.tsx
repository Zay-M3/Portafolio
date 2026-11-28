import { Fragment } from 'react'
import { useI18n } from '@/i18n/LanguageProvider'

interface GravityTextProps {
  text: string
  /** 'char' for short, large text (names, titles); 'word' for sentences. */
  split?: 'char' | 'word'
}

/** Marks each piece of text the cursor's gravity can move. Read by useGravityField. */
export const GRAVITY_ATTR = 'data-gravity'

const PIECE = 'inline-block will-change-transform'
/** Chinese and Japanese characters (CJK ideographs, kana, full-width punctuation). */
const CJK = /[⺀-鿿豈-﫿＀-￯]/
const gravity = { [GRAVITY_ATTR]: '' }

/**
 * Chinese and Japanese have no spaces, so a whole sentence would be one unbreakable piece.
 * Split it into words with Intl.Segmenter (or into characters where unsupported).
 */
function splitCjk(text: string, locale: string, split: 'char' | 'word') {
  if (split === 'word' && typeof Intl !== 'undefined' && 'Segmenter' in Intl) {
    const segmenter = new Intl.Segmenter(locale, { granularity: 'word' })
    return Array.from(segmenter.segment(text), (s) => s.segment)
  }
  return Array.from(text)
}

/**
 * Renders text as small pieces the cursor can pull. Screen readers get the plain text;
 * the split copy is hidden from them.
 */
export function GravityText({ text, split = 'word' }: GravityTextProps) {
  const { locale } = useI18n()
  const words = text.split(' ')

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, i) => (
          <Fragment key={i}>
            {CJK.test(word) ? (
              splitCjk(word, locale, split).map((piece, j) => (
                <span key={j} className={PIECE} {...gravity}>
                  {piece}
                </span>
              ))
            ) : split === 'word' ? (
              <span className={PIECE} {...gravity}>
                {word}
              </span>
            ) : (
              <span className="inline-block whitespace-nowrap">
                {Array.from(word).map((char, j) => (
                  <span key={j} className={PIECE} {...gravity}>
                    {char}
                  </span>
                ))}
              </span>
            )}
            {i < words.length - 1 && ' '}
          </Fragment>
        ))}
      </span>
    </>
  )
}
