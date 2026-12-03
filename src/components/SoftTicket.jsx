import { useEffect, useMemo, useRef } from 'react'
import TicketFace from './TicketFace.jsx'

/*
 * Un billet en papier souple.
 * Le billet est découpé en N tranches verticales emboîtées : chaque tranche est accrochée au bord de la précédente
 * et pivote un tout petit peu. Mises bout à bout, elles forment une courbe qui se plie, ondule et se détend.
 * L'ombre et le reflet de chaque tranche dépendent de son angle, comme sur un vrai papier.
 */
const N = 20 // nombre de tranches
const TEETH = 46 // dents sur le bord haut et bas
const DEPTH = 2.4 // profondeur d'une dent, en % de la hauteur

const tri = (p) => (p < 0.5 ? p * 2 : (1 - p) * 2)
const clamp = (v, a, b) => Math.max(a, Math.min(b, v))
const rad = (d) => (d * Math.PI) / 180

/** Découpe en dents, calculée sur toute la largeur pour que les dents se suivent d'une tranche à l'autre. */
function clipFor(i) {
  const x0 = i / N
  const x1 = (i + 1) / N
  const per = 1 / TEETH
  const xs = [x0]
  for (let x = Math.ceil(x0 / (per / 2) + 1e-6) * (per / 2); x < x1 - 1e-6; x += per / 2) xs.push(x)
  xs.push(x1)
  const local = (x) => (((x - x0) / (x1 - x0)) * 100).toFixed(2)
  const top = xs.map((x) => `${local(x)}% ${(DEPTH * tri((x / per) % 1)).toFixed(2)}%`)
  const bottom = xs.map((x) => `${local(x)}% ${(100 - DEPTH * tri((x / per) % 1)).toFixed(2)}%`).reverse()
  return `polygon(${top.concat(bottom).join(',')})`
}

function Slice({ i, clips, name }) {
  return (
    <div className="sl" data-i={i} style={{ '--i': i }}>
      <div className="sl-face" style={{ clipPath: clips[i] }}>
        <div className="sl-in">
          <TicketFace name={name} />
        </div>
      </div>
      {i < N - 1 && <Slice i={i + 1} clips={clips} name={name} />}
    </div>
  )
}

export default function SoftTicket({ spring, level, reduceMotion, name, pulse }) {
  const root = useRef(null)
  const levelRef = useRef(level)
  levelRef.current = level
  const clips = useMemo(() => Array.from({ length: N }, (_, i) => clipFor(i)), [])

  /* quand un nom est gravé, le papier ondule une fois */
  const kick = useRef(0)
  useEffect(() => {
    if (pulse) kick.current = 46
  }, [pulse])

  useEffect(() => {
    const el = root.current
    const slices = [...el.querySelectorAll('.sl')]
    let raf
    let bend = 0 // pliure totale, en degrés
    let bendVel = 0

    const loop = (now) => {
      const t = now / 1000
      const s = spring.current
      const lv = levelRef.current

      // le billet se courbe quand il sort de l'enveloppe, puis se détend ; il suit aussi la vitesse du pointeur
      const target = (lv === 3 ? 22 : 0) + clamp(-s.vx * 260, -26, 26)
      if (kick.current) {
        bendVel += kick.current
        kick.current = 0
      }
      bendVel = (bendVel + (target - bend) * 0.06) * 0.86
      bend += bendVel

      const flutter = reduceMotion ? 0 : lv >= 3 ? 1 : 0.35
      const deltas = []
      let total = 0
      for (let i = 0; i < N; i++) {
        const d = bend / N + Math.sin(t * 1.5 + i * 0.5) * 0.17 * flutter + s.x * 0.2
        deltas.push(d)
        total += d
      }
      // la courbe est centrée : le milieu du billet reste en face de nous
      el.style.setProperty('--root', `${(-total / 2).toFixed(3)}deg`)

      let angle = -total / 2
      for (let i = 0; i < N; i++) {
        const sl = slices[i]
        angle += deltas[i]
        sl.style.setProperty('--a', `${deltas[i].toFixed(3)}deg`)
        sl.style.setProperty('--b', `${(Math.sin(t * 1.1 + i * 0.7) * 0.3 * flutter).toFixed(3)}deg`)
        // ombre (lumière venant d'en haut à gauche) et reflet (qui suit le pointeur)
        const lambert = Math.max(0, Math.cos(rad(angle + 25)))
        // le reflet n'apparaît que sur les tranches inclinées vers la lumière : à plat, le papier reste franc
        const spec = Math.pow(Math.max(0, Math.cos(rad((angle - 12 + s.x * 30) * 2.5))), 20) * 0.42
        sl.style.setProperty('--sh', ((1 - lambert) * 0.34).toFixed(3))
        sl.style.setProperty('--hl', spec.toFixed(3))
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [spring, reduceMotion])

  return (
    // le texte est répété dans chaque tranche : on le cache aux lecteurs d'écran (voir le texte lu dans Envelope.jsx)
    <div className="paper" ref={root} aria-hidden="true">
      <Slice i={0} clips={clips} name={name} />
    </div>
  )
}
