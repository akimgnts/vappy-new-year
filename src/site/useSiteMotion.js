import { useEffect } from 'react'
import Lenis from 'lenis'
import { REDUCED } from './data.js'

/* Défilement fluide, apparitions au scroll, accueil qui s'efface en descendant.
   Tant que l'enveloppe n'est pas ouverte, la page est bloquée. */
let lenis = null

export function scrollToTarget(target) {
  if (lenis) {
    lenis.scrollTo(target, { offset: typeof target === 'number' ? 0 : -40, duration: 1.5 })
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
    document.querySelectorAll('.rv').forEach((el) => io.observe(el))

    /* l'accueil s'efface en descendant */
    const para = document.querySelector('.para')
    let raf
    const frame = (t) => {
      if (lenis) lenis.raf(t)
      const y = window.scrollY
      if (!REDUCED && para && y < window.innerHeight * 1.3) {
        para.style.transform = `translate3d(0,${(y * 0.22).toFixed(1)}px,0)`
        para.style.opacity = Math.max(0, 1 - y / (window.innerHeight * 0.85)).toFixed(3)
      }
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      document.removeEventListener('click', onClick)
      io.disconnect()
      if (lenis) lenis.destroy()
      lenis = null
    }
  }, [on])
}
