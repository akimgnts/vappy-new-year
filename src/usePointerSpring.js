import { useEffect, useRef } from 'react'

/**
 * Suit le pointeur avec un ressort : x et y vont de -0.5 à 0.5, vx et vy sont les vitesses.
 * Retourne une ref (pas un état) pour que l'animation ne redessine pas React à chaque image.
 */
export function usePointerSpring() {
  const spring = useRef({ tx: 0, ty: 0, x: 0, y: 0, vx: 0, vy: 0 })

  useEffect(() => {
    const s = spring.current
    const move = (e) => {
      s.tx = e.clientX / window.innerWidth - 0.5
      s.ty = e.clientY / window.innerHeight - 0.5
    }
    const leave = () => {
      s.tx = 0
      s.ty = 0
    }
    window.addEventListener('pointermove', move)
    document.addEventListener('pointerleave', leave)

    let raf
    const loop = () => {
      s.vx = (s.vx + (s.tx - s.x) * 0.055) * 0.84
      s.vy = (s.vy + (s.ty - s.y) * 0.055) * 0.84
      s.x += s.vx
      s.y += s.vy
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    return () => {
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', leave)
      cancelAnimationFrame(raf)
    }
  }, [])

  return spring
}
