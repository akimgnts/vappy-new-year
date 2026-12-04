import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

/*
 * Un objet posé sur la moquette qu'on ramasse : il se soulève depuis sa place, vient au centre,
 * puis se retourne tout seul pour montrer son verso. Un clic dessus le retourne, un clic à côté le repose.
 *
 * pick(el, { kind, front, back, flip })
 *   kind  : 'card' | 'dj' | 'ticket' (donne les proportions)
 *   front : le recto (JSX)   back : le verso (JSX, facultatif)   flip : se retourne seul (par défaut oui s'il y a un verso)
 */
const PickContext = createContext({ pick: () => {}, close: () => {} })
export const usePick = () => useContext(PickContext)

function sizeFor(kind, rect) {
  const vw = window.innerWidth
  const vh = window.innerHeight
  const W = Math.min(vw * 0.88, kind === 'ticket' ? 620 : 420)
  let H
  if (kind === 'dj') H = (W * 4) / 3
  else if (kind === 'ticket') H = vw < 560 ? W * 0.95 : W / 2.1
  else H = W * Math.max(rect.height / rect.width, 1.1)
  const k = Math.min(1, (vh * 0.8) / H) // reste dans l'écran
  return { w: W * k, h: H * k }
}

export function PickProvider({ children }) {
  const [item, setItem] = useState(null) // { el, kind, front, back, flip }
  const [phase, setPhase] = useState('idle') // idle | from | center | back
  const [flipped, setFlipped] = useState(false)
  const timers = useRef([])

  const clear = () => {
    timers.current.forEach(clearTimeout)
    timers.current = []
  }

  const pick = useCallback((el, opts) => {
    clear()
    setFlipped(false)
    setItem({ el, ...opts })
    setPhase('from')
  }, [])

  const close = useCallback(() => {
    clear()
    setFlipped(false)
    setPhase('back')
    timers.current.push(
      setTimeout(() => {
        setItem((it) => {
          if (it?.el) it.el.style.visibility = ''
          return null
        })
        setPhase('idle')
      }, 800),
    )
  }, [])

  /* départ à la place de l'objet, puis au centre à l'image suivante */
  useLayoutEffect(() => {
    if (phase !== 'from' || !item) return
    item.el.style.visibility = 'hidden'
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setPhase('center')))
    return () => cancelAnimationFrame(id)
  }, [phase, item])

  useEffect(() => {
    if (phase !== 'center' || !item) return
    const wantsFlip = item.flip ?? Boolean(item.back)
    if (wantsFlip) timers.current.push(setTimeout(() => setFlipped(true), item.kind === 'dj' ? 900 : 450))
  }, [phase, item])

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && item && close()
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [item, close])

  let style = null
  if (item) {
    const r = item.el.getBoundingClientRect()
    if (phase === 'center') {
      const { w, h } = sizeFor(item.kind, r)
      style = { left: (innerWidth - w) / 2, top: (innerHeight - h) / 2, width: w, height: h }
    } else {
      style = { left: r.left, top: r.top, width: r.width, height: r.height }
    }
  }

  return (
    <PickContext.Provider value={{ pick, close }}>
      {children}
      {createPortal(
        <>
          <div className={`veil ${item && phase === 'center' ? 'on' : ''}`} onClick={close} aria-hidden="true" />
          {item && (
            <div className={`lifted ${flipped ? 'flip' : ''}`} style={style} role="dialog" aria-modal="true">
              <div
                className="lf-in"
                onClick={(e) => {
                  if (!item.back || e.target.closest('button, a, input, select, label')) return
                  setFlipped((f) => !f)
                }}
                style={item.back ? null : { cursor: 'default' }}
              >
                <div className="lf-face lf-a">{item.front}</div>
                {item.back && <div className="lf-face lf-b">{item.back}</div>}
              </div>
              <p className="lf-tip small">{item.back ? 'Clique pour retourner · clique à côté pour reposer' : 'Clique à côté pour reposer'}</p>
            </div>
          )}
        </>,
        document.body,
      )}
    </PickContext.Provider>
  )
}
