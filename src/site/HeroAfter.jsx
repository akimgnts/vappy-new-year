import { useEffect, useState } from 'react'
import { CONFIG, pad } from './data.js'
import { sfx } from './sound.js'

function useCountdown() {
  const left = () => Math.max(0, Math.floor((new Date(CONFIG.midnight) - new Date()) / 1000))
  const [s, setS] = useState(left)
  useEffect(() => {
    const id = setInterval(() => setS(left()), 1000)
    return () => clearInterval(id)
  }, [])
  return [Math.floor(s / 86400), Math.floor((s % 86400) / 3600), Math.floor((s % 3600) / 60), s % 60]
}

/* Ce qui apparaît sous le billet une fois l'enveloppe partie. */
export default function HeroAfter({ guest }) {
  const [d, h, m, s] = useCountdown()
  return (
    <>
      <h1 className="sr">VAPP New Year, The Final Chapter, au Victoria le 31 décembre 2026</h1>
      <p className="hello">{guest ? `Bienvenue ${guest.prenom}, ton nom est sur la liste.` : ''}</p>
      <div className="btns a-in" style={{ '--d': '0s' }}>
        <a className="btn" href="#guestlist" onClick={() => sfx.open()}>
          Rejoindre la guestlist
        </a>
      </div>
      <div className="count a-in" style={{ '--d': '.15s' }} aria-label="Compte à rebours jusqu'à minuit">
        {[
          [d, 'jours'],
          [h, 'heures'],
          [m, 'min'],
          [s, 'sec'],
        ].map(([v, l]) => (
          <div key={l}>
            <b>{pad(v)}</b>
            <span>{l}</span>
          </div>
        ))}
      </div>
      <a className="skiplink a-in" style={{ '--d': '.3s' }} href="#billets">
        Voir les billets
      </a>
    </>
  )
}
