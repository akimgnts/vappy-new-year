import { Fragment } from 'react'

/* Texte cinétique : les mots d'un titre montent un par un, ceux d'un paragraphe se révèlent en douceur.
   L'animation part quand l'élément reçoit la classe `in` (voir useSiteMotion). */
export function Kin({ as: Tag = 'h2', text, lead = false }) {
  const words = text.split(/\s+/)
  return (
    <Tag className={lead ? 'kin lead lead-w' : 'kin'} aria-label={text}>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="sw" aria-hidden="true">
            <span className={lead ? 'sp-f' : 'sp-w'} style={{ '--i': i }}>
              {w}
            </span>
          </span>
          {i < words.length - 1 ? ' ' : ''}
        </Fragment>
      ))}
    </Tag>
  )
}
