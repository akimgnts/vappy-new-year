import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import SoftTicket from './SoftTicket.jsx'
import WaxSeal from './WaxSeal.jsx'
import { usePointerSpring } from '../usePointerSpring.js'

const asset = (name) => `${import.meta.env.BASE_URL}assets/${name}`
const reduceMotion =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* étapes : 0 fermée, 1 le rabat s'ouvre, 2 le rabat passe derrière, 3 le billet monte, 4 l'enveloppe tombe, 5 terminé */
const STEPS = [
  [2, 520],
  [3, 1080],
  [4, 2230],
  [5, 3330],
]

export default function Envelope() {
  const spring = usePointerSpring()
  const [level, setLevel] = useState(0)
  const levelRef = useRef(0)
  const timers = useRef([])
  const envRef = useRef(null)
  const ticketRef = useRef(null)

  const goTo = useCallback((n) => {
    levelRef.current = n
    setLevel(n)
  }, [])

  const open = useCallback(() => {
    if (levelRef.current) return
    goTo(1)
    for (const [n, ms] of STEPS) {
      timers.current.push(setTimeout(() => goTo(n), reduceMotion ? Math.min(ms, 80) : ms))
    }
  }, [goTo])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  /* l'enveloppe suit le pointeur (inclinaison) */
  useEffect(() => {
    let raf
    const loop = () => {
      const s = spring.current
      const k = levelRef.current === 5 ? 1.25 : 0.8
      const env = envRef.current
      if (env) {
        env.style.setProperty('--ry', `${(s.x * 22 * k).toFixed(3)}deg`)
        env.style.setProperty('--rx', `${(-s.y * 16 * k).toFixed(3)}deg`)
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [spring])

  /* taille du billet : sert aux unités du billet et à l'agrandissement final */
  useLayoutEffect(() => {
    const t = ticketRef.current
    const measure = () => {
      const w = t.offsetWidth
      if (!w) return
      t.style.setProperty('--tw', `${w}px`)
      const target = Math.min(window.innerWidth * 0.88, 780)
      t.style.setProperty('--ts', (target / w).toFixed(3))
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(t)
    window.addEventListener('resize', measure)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [])

  const cls = ['open', 'under', 'rise', 'drop', 'live'].filter((_, i) => level > i).join(' ')

  return (
    <section className={`hero ${cls}`}>
      <div className="float">
        <div className="env" ref={envRef}>
          <div className="ground" />
          <div className="fall z-fond">
            <img className="l" src={asset('env-fond.webp')} alt="" />
          </div>

          <div className="ticket" ref={ticketRef} inert={level < 5 ? '' : undefined}>
            <div className="tshadow" />
            <SoftTicket spring={spring} level={level} reduceMotion={reduceMotion} />
            <p className="sr">Golden Ticket VAPP New Year, The Final Chapter, 31 décembre 2026. Ton nom sera gravé ici.</p>
            <p className="invite">Le Victoria accueille le</p>
          </div>

          <div className="fall z-poche">
            <img className="l" src={asset('env-poche.webp')} alt="" />
          </div>
          <div className="fall z-flap">
            <div className="flap">
              <img className="l" src={asset('env-rabat.webp')} alt="" />
              <img className="l inside" src={asset('env-rabat-envers.webp')} alt="" />
            </div>
          </div>

          <button className="seal" type="button" onClick={open} aria-label="Ouvrir l'enveloppe">
            <WaxSeal />
          </button>
          <p className="hint" aria-hidden="true">
            Touche le sceau
          </p>
        </div>
      </div>
    </section>
  )
}
