import { useEffect } from 'react'
import Lenis from 'lenis'
import { REDUCED } from './data.js'

/* Défilement fluide, apparitions au scroll, bandeau qui suit la vitesse du scroll.
   Tant que l'enveloppe n'est pas ouverte, la page est bloquée. */
let lenis = null

export function scrollToTarget(target) {
  if (lenis) {
    lenis.scrollTo(target, { offset: typeof target === 'number' ? 0 : -64, duration: 1.5 })
  } else if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior: REDUCED ? 'auto' : 'smooth' })
  } else {
    target.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth' })
  }
}

export function useSiteMotion(on) {
  useEffect(() => {
    const root = document.documentElement
    if (!on) {
      root.classList.add('locked')
      return
    }
    root.classList.remove('locked')
    root.classList.add('site-on')

    if (!REDUCED) {
      lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true })
    }

    /* liens internes : défilement doux */
    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]')
      if (!a) return
      const id = a.getAttribute('href')
      e.preventDefault()
      if (id === '#') return scrollToTarget(0)
      const t = document.querySelector(id)
      if (t) scrollToTarget(t)
    }
    document.addEventListener('click', onClick)

    /* apparitions */
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((x) => {
          if (x.isIntersecting) {
            x.target.classList.add('in')
            io.unobserve(x.target)
          }
        }),
      { threshold: 0.12 },
    )
    document.querySelectorAll('.rv, .kin').forEach((el) => io.observe(el))

    /* bandeau et accueil qui s'efface au scroll */
    const mq = document.querySelector('.mq-track')
    const para = document.querySelector('.para')
    let mqW = 0
    let mqX = 0
    let mqDir = -1
    let lastY = window.scrollY
    const measure = () => {
      mqW = mq ? mq.scrollWidth / 4 : 0
    }
    measure()
    if (document.fonts) document.fonts.ready.then(measure)
    window.addEventListener('resize', measure)

    let raf
    const frame = (t) => {
      if (lenis) lenis.raf(t)
      const y = window.scrollY
      const vel = y - lastY
      lastY = y
      if (!REDUCED) {
        if (mq && mqW) {
          if (Math.abs(vel) > 0.5) mqDir = vel > 0 ? -1 : 1
          mqX += mqDir * (0.7 + Math.min(Math.abs(vel), 70) * 0.55)
          if (mqX <= -mqW) mqX += mqW
          if (mqX > 0) mqX -= mqW
          mq.style.transform = `translate3d(${mqX.toFixed(1)}px,0,0)`
        }
        if (para && y < window.innerHeight * 1.3) {
          para.style.transform = `translate3d(0,${(y * 0.22).toFixed(1)}px,0)`
          para.style.opacity = Math.max(0, 1 - y / (window.innerHeight * 0.85)).toFixed(3)
        }
      }
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      document.removeEventListener('click', onClick)
      window.removeEventListener('resize', measure)
      io.disconnect()
      if (lenis) lenis.destroy()
      lenis = null
    }
  }, [on])
}
