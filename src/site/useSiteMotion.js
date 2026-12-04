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

/* key : change quand on passe d'une page à l'autre, pour reprendre les éléments de la nouvelle page */
export function useSiteMotion(on, key) {
  useEffect(() => {
    const root = document.documentElement
    if (!on) {
      root.classList.add('locked')
      return
    }
    root.classList.remove('locked')
    root.classList.add('site-on')
    window.scrollTo(0, 0) // nouvelle page (ou arrivée du site) : on repart du haut

    if (!REDUCED) {
      lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true })
      lenis.scrollTo(0, { immediate: true })
    }

    /* liens internes : défilement doux (les liens de pages, en #/…, sont laissés au navigateur) */
    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]')
      if (!a) return
      const id = a.getAttribute('href')
      if (id.startsWith('#/')) return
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

    /* L'accueil s'efface en descendant, avec une courbe douce (lente au début, lente à la fin).
       Le bouton part un peu plus tôt que le billet : le bouton flottant prend le relais. */
    const para = document.querySelector('.para')
    const after = document.querySelector('.after')
    const smooth = (x) => {
      const t = Math.min(1, Math.max(0, x))
      return t * t * (3 - 2 * t)
    }
    let raf
    let lastY = -1
    const frame = (t) => {
      if (lenis) lenis.raf(t)
      const y = window.scrollY
      if (!REDUCED && para && y !== lastY && y < window.innerHeight * 1.4) {
        const H = window.innerHeight
        para.style.transform = `translate3d(0,${(y * 0.18).toFixed(1)}px,0)`
        para.style.opacity = (1 - smooth(y / (H * 0.9))).toFixed(3)
        if (after) {
          after.style.opacity = (1 - smooth(y / (H * 0.4))).toFixed(3)
          after.style.transform = `translate3d(0,${(smooth(y / (H * 0.4)) * 16).toFixed(1)}px,0)`
        }
      }
      lastY = y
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
  }, [on, key])
}
