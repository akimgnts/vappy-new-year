import { useEffect, useState } from 'react'
import { Stub } from './Bits.jsx'

/*
 * Le bouton « Prendre ma place » qui flotte en bas à droite.
 * Il prend le relais pendant que le bouton de l'accueil s'efface (dès qu'on a défilé d'un tiers d'écran),
 * et se retire quand on est déjà devant les billets ou quand le panier est ouvert.
 */
export default function FloatCta({ on, hidden }) {
  const [past, setPast] = useState(false)
  const [atTickets, setAtTickets] = useState(false)

  useEffect(() => {
    if (!on) return
    const onScroll = () => setPast(window.scrollY > window.innerHeight * 0.32)
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    const billets = document.getElementById('billets')
    const io = new IntersectionObserver((es) => setAtTickets(es[0].isIntersecting), { threshold: 0.2 })
    if (billets) io.observe(billets)
    return () => {
      removeEventListener('scroll', onScroll)
      io.disconnect()
    }
  }, [on])

  const show = on && past && !atTickets && !hidden
  return (
    <div className={`float-cta ${show ? 'on' : ''}`} inert={show ? undefined : ''}>
      <Stub href="#billets">Prendre ma place</Stub>
    </div>
  )
}
