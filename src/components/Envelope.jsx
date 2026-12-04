import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import SoftTicket from './SoftTicket.jsx'
import WaxSeal from './WaxSeal.jsx'
import { usePointerSpring } from '../usePointerSpring.js'
import { asset } from '../site/Bits.jsx'

const reduceMotion =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* étapes : 0 fermée, 1 le rabat s'ouvre, 2 le rabat passe derrière, 3 le billet monte, 4 l'enveloppe tombe,
   5 le billet est posé, 6 le site arrive (moquette de velours, billet en haut de l'accueil) */
const STEPS = [
  [2, 520],
  [3, 1080],
  [4, 2230],
  [5, 3330],
  [6, 5400],
]
const NAV_H = 112 // place du logo en haut de l'écran
const GAP = 30 // espace entre le billet et le bouton

/* startOpen : l'enveloppe a déjà été ouverte pendant cette visite, on arrive directement sur la moquette */
export default function Envelope({ onSite, startOpen = false, children }) {
  const spring = usePointerSpring()
  const [level, setLevel] = useState(startOpen ? 6 : 0)
  const levelRef = useRef(startOpen ? 6 : 0)
  const timers = useRef([])
  const heroRef = useRef(null)
  const envRef = useRef(null)
  const ticketRef = useRef(null)
  const afterRef = useRef(null)
  const liftRef = useRef(null)
  const isSite = level >= 6
  const siteRef = useRef(false)
  siteRef.current = isSite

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
  useEffect(() => {
    if (isSite) onSite?.()
  }, [isSite, onSite])

  /* l'enveloppe suit le pointeur (inclinaison) */
  useEffect(() => {
    let raf
    const loop = () => {
      const s = spring.current
      const k = levelRef.current >= 5 ? 1.25 : 0.8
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

  /* Taille et place du billet.
     Posé sur le beige, il prend presque toute la largeur. Quand le site arrive, il rapetisse si besoin
     et remonte pour laisser la place au bouton et au compte à rebours, le tout centré sous le menu. */
  const measure = useRef(() => {})
  useLayoutEffect(() => {
    const t = ticketRef.current
    const hero = heroRef.current
    const lift = liftRef.current
    const para = lift.parentElement
    const after = afterRef.current
    measure.current = () => {
      const w = t.offsetWidth
      if (!w) return
      t.style.setProperty('--tw', `${w}px`)
      let target = Math.min(window.innerWidth * 0.88, 780)
      if (siteRef.current) {
        const H = hero.offsetHeight
        const afterH = after.offsetHeight
        // texte d'invitation ≈ 0.109 × largeur, billet = largeur / 2.3 : 0.544 × largeur en tout
        target = Math.max(240, Math.min(window.innerWidth * 0.88, 640, (H - NAV_H - 48 - GAP - afterH) / 0.544))
        const ts = (target / w).toFixed(3)
        /* Le billet est dans une scène 3D (perspective) : il ne monte pas d'autant de pixels qu'on le demande.
           On essaie donc la position finale sans animation, on mesure, on corrige, puis on lance l'animation. */
        const invite = t.querySelector('.invite')
        const want = NAV_H + (H - NAV_H) / 2 // milieu de l'écran sous le menu
        const place = (L) => {
          lift.style.transform = `translateY(${-L}px)`
          const p = para.getBoundingClientRect().top
          const tb = t.getBoundingClientRect().bottom - p
          const top = invite.getBoundingClientRect().top - p
          return { tb, mid: (top + tb + GAP + afterH) / 2 }
        }
        const oldTs = t.style.getPropertyValue('--ts')
        t.style.transition = 'none'
        lift.style.transition = 'none'
        t.style.setProperty('--ts', ts)
        let L = parseFloat(hero.style.getPropertyValue('--lift')) || 0
        for (let k = 0; k < 4; k++) L += (place(L).mid - want) / 0.8
        const { tb } = place(L)
        // retour à l'état de départ, puis animation vers la nouvelle place
        t.style.setProperty('--ts', oldTs)
        lift.style.transform = ''
        t.getBoundingClientRect()
        t.style.transition = ''
        lift.style.transition = ''
        t.style.setProperty('--ts', ts)
        hero.style.setProperty('--lift', `${L.toFixed(1)}px`)
        hero.style.setProperty('--after-top', `${(tb + GAP).toFixed(1)}px`)
        return
      }
      t.style.setProperty('--ts', (target / w).toFixed(3))
    }
    measure.current()
    const run = () => measure.current()
    const ro = new ResizeObserver(run)
    ro.observe(t)
    ro.observe(after)
    window.addEventListener('resize', run)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', run)
    }
  }, [])
  useLayoutEffect(() => measure.current(), [isSite])

  const cls = ['open', 'under', 'rise', 'drop', 'live', 'site'].filter((_, i) => level > i).join(' ')

  return (
    <section className={`hero ${cls}`} ref={heroRef}>
      <div className="para">
        <div className="lift" ref={liftRef}>
          <div className="float">
            <div className="env" ref={envRef}>
              <div className="ground" />
              <div className="fall z-fond">
                <img className="l" src={asset('env-fond.webp')} alt="" />
              </div>

              <div className="ticket" ref={ticketRef} inert={level < 5 ? '' : undefined}>
                <div className="tshadow" />
                <SoftTicket spring={spring} level={level} reduceMotion={reduceMotion} />
                <p className="sr">Billet Vappy New Year, The Final Chapter, 31 décembre 2026.</p>
                {/* la phrase passe du bordeaux (sur le beige) au doré (sur la moquette) */}
                <p className="invite">
                  <span className="iv-w">Le Victoria accueille le</span>
                  <span className="iv-g gt-text" aria-hidden="true">
                    Le Victoria accueille le
                  </span>
                </p>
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
        </div>
        <div className="after" ref={afterRef}>
          {children}
        </div>
      </div>
    </section>
  )
}
