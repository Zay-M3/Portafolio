import { Fragment } from 'react'

interface GravityTextProps {
  text: string
  /** 'char' for short, large text (names, titles); 'word' for sentences. */
  split?: 'char' | 'word'
}

/** Marks each piece of text the cursor's gravity can move. Read by useGravityField. */
export const GRAVITY_ATTR = 'data-gravity'

const PIECE = 'inline-block will-change-transform'

/**
 * Renders text as small pieces the cursor can pull. Screen readers get the plain text;
 * the split copy is hidden from them.
 */
export function GravityText({ text, split = 'word' }: GravityTextProps) {
  const words = text.split(' ')
  const gravity = { [GRAVITY_ATTR]: '' }

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, i) => (
          <Fragment key={i}>
            {split === 'word' ? (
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
