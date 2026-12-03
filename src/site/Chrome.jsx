import { useState } from 'react'
import { money } from './data.js'
import { sfx, sound } from './sound.js'

const LINKS = [
  ['#guestlist', 'Guestlist'],
  ['#billets', 'Billets'],
  ['#extras', 'Extras'],
  ['#vip', 'VIP'],
  ['#addition', 'Mon addition'],
]

export function Nav({ on }) {
  return (
    <nav className="nav" inert={on ? undefined : ''}>
      <div className="wrap">
        <a className="logo" href="#" aria-label="VAPP New Year, accueil" onClick={() => sfx.tick()}>
          <b className="mk">[VAPP]</b>
          <span className="foil">New Year</span>
        </a>
        <div className="links">
          {LINKS.map(([href, label]) => (
            <a key={href} href={href} onClick={() => sfx.tick()}>
              {label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  )
}

export function CartBar({ count, total }) {
  return (
    <div className={`cartbar ${count > 0 ? 'show' : ''}`} aria-live="polite">
      <div className="wrap">
        <div className="sum">
          <small>
            {count} {count > 1 ? 'articles' : 'article'}
          </small>
          <span>{money(total)}</span>
        </div>
        <a className="btn" href="#addition">
          Voir mon addition
        </a>
      </div>
    </div>
  )
}

export function SoundButton({ on }) {
  const [enabled, setEnabled] = useState(sound.on)
  const toggle = () => {
    sound.set(!enabled)
    setEnabled(!enabled)
    if (!enabled) sfx.add()
  }
  return (
    <button className={`sound ${enabled ? '' : 'muted'}`} type="button" onClick={toggle} aria-label="Activer ou couper le son" title="Son" inert={on ? undefined : ''}>
      {enabled ? (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 9v6h4l5 4V5L8 9H4z" />
          <path d="M16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12" />
        </svg>
      ) : (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 9v6h4l5 4V5L8 9H4z" />
          <path d="M17 9l5 6M22 9l-5 6" />
        </svg>
      )}
    </button>
  )
}
