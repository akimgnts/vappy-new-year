import { useCallback, useEffect, useState } from 'react'
import Envelope from './components/Envelope.jsx'
import LogoSprite from './components/LogoSprite.jsx'
import HeroAfter from './site/HeroAfter.jsx'
import { CartBar, Nav, SoundButton } from './site/Chrome.jsx'
import { Addition, Billets, Extras, Footer, Guestlist, Marquee, Soiree, Vip } from './site/Sections.jsx'
import { EXTRAS, TICKETS, send, store } from './site/data.js'
import { sfx } from './site/sound.js'
import { scrollToTarget, useSiteMotion } from './site/useSiteMotion.js'

const ITEMS = [...TICKETS, ...EXTRAS]

/*
 * 1. L'enveloppe s'ouvre et le billet sort (fond beige).
 * 2. Quelques secondes plus tard, le fond passe au bordeaux et le billet se place en haut de la page d'accueil.
 * 3. Le reste du site apparaît et la page se déverrouille.
 */
export default function App() {
  const [site, setSite] = useState(false)
  const [guest, setGuest] = useState(() => store.get('fc_guest'))
  const [pulse, setPulse] = useState(0)
  const [cart, setCart] = useState({})

  useSiteMotion(site)
  const onSite = useCallback(() => setSite(true), [])

  const joinGuest = async (d) => {
    store.set('fc_guest', d)
    setGuest(d)
    sfx.chime()
    setPulse((p) => p + 1)
    setTimeout(() => scrollToTarget(0), 350)
    await send('guestlist', d)
  }

  const onQty = (item, d) => {
    const prev = cart[item.id] || 0
    const q = Math.max(0, prev + d)
    if (q === prev) return
    if (d > 0) sfx.add()
    else sfx.remove()
    setCart({ ...cart, [item.id]: q })
  }

  const rows = ITEMS.filter((it) => cart[it.id] > 0).map((item) => ({ item, q: cart[item.id] }))
  const total = rows.reduce((s, r) => s + r.q * r.item.price, 0)
  const count = rows.reduce((s, r) => s + r.q, 0)

  useEffect(() => {
    document.body.classList.toggle('hascart', count > 0)
  }, [count])

  return (
    <div className={`page ${site ? 'is-site' : ''}`}>
      <LogoSprite />
      <div className="bg" aria-hidden="true" />
      <div className="bg-red" aria-hidden="true" />
      <Nav on={site} />
      <main>
        <Envelope onSite={onSite} name={guest ? `${guest.prenom} ${guest.nom}` : ''} pulse={pulse}>
          <HeroAfter guest={guest} />
        </Envelope>
        <div className="site-body" inert={site ? undefined : ''}>
          <Marquee />
          <Guestlist guest={guest} onJoin={joinGuest} />
          <Soiree />
          <Billets cart={cart} onQty={onQty} />
          <Extras cart={cart} onQty={onQty} />
          <Addition rows={rows} total={total} />
          <Vip />
          <Footer />
        </div>
      </main>
      <CartBar count={count} total={total} />
      <SoundButton on={site} />
    </div>
  )
}
