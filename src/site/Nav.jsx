import { useEffect, useState } from 'react'
import { VAP } from './data.js'
import { InstaIcon } from './Bits.jsx'

/* Le menu : le logo Vappy New Year, centré. Dès qu'on défile, il rétrécit et se range en haut à gauche.
   En haut à droite, l'Instagram de VAP (dès que le compte est renseigné dans data.js). */
export default function Nav({ on }) {
  const [small, setSmall] = useState(false)
  useEffect(() => {
    const onScroll = () => setSmall(window.scrollY > 60)
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [])
  const toTop = () => {
    if (window.location.hash === '' || window.location.hash === '#/') window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  return (
    <header className={`nav ${small ? 'small' : ''}`} inert={on ? undefined : ''}>
      <a className="nav-logo" href="#/" onClick={toTop} aria-label="Vappy New Year, accueil" />
      {VAP.instagram && (
        <a className="nav-insta" href={`https://www.instagram.com/${VAP.instagram}/`} target="_blank" rel="noopener noreferrer" aria-label={`VAP sur Instagram, @${VAP.instagram}`}>
          <InstaIcon size={20} />
        </a>
      )}
    </header>
  )
}
