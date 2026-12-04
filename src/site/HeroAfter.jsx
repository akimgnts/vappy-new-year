import { useEffect, useState } from 'react'
import { CONFIG, pad } from './data.js'
import { Stub } from './Bits.jsx'

function useCountdown() {
  const left = () => Math.max(0, Math.floor((new Date(CONFIG.midnight) - new Date()) / 1000))
  const [s, setS] = useState(left)
  useEffect(() => {
    const id = setInterval(() => setS(left()), 1000)
    return () => clearInterval(id)
  }, [])
  return [Math.floor(s / 86400), Math.floor((s % 86400) / 3600), Math.floor((s % 3600) / 60), s % 60]
}

/* Sous le billet, une fois la moquette arrivée : le compte à rebours et le bouton. */
export default function HeroAfter() {
  const [d, h, m, s] = useCountdown()
  return (
    <>
      <h1 className="sr">Vappy New Year, The Final Chapter, au Victoria Club le 31 décembre 2026</h1>
      <div className="count a-in" aria-label="Compte à rebours jusqu'à minuit">
        {[
          [d, 'jours'],
          [h, 'heures'],
          [m, 'min'],
          [s, 'sec'],
        ].map(([v, l]) => (
          <div key={l}>
            <b className="gt-text">{pad(v)}</b>
            <span>{l}</span>
          </div>
        ))}
      </div>
      <div className="a-in" style={{ '--d': '.2s' }}>
        <Stub href="#billets">Prendre ma place</Stub>
      </div>
    </>
  )
}
