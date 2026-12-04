import { useCallback, useState } from 'react'
import Envelope from './components/Envelope.jsx'
import LogoSprite from './components/LogoSprite.jsx'
import HeroAfter from './site/HeroAfter.jsx'
import Nav from './site/Nav.jsx'
import { PickProvider } from './site/Lifted.jsx'
import { Footer, Infos, LineUp, Lieu, Soiree } from './site/Sections.jsx'
import { Bag, Billets } from './site/Billets.jsx'
import Vip from './site/Vip.jsx'
import { useSiteMotion } from './site/useSiteMotion.js'

/*
 * 1. L'enveloppe s'ouvre et le billet sort (fond beige).
 * 2. Quelques secondes plus tard, la moquette de velours remplace le beige et le billet se place dans l'accueil.
 * 3. Le reste du site apparaît et la page se déverrouille : soirée, line-up, lieu, billets, VIP, infos pratiques.
 */
export default function App() {
  const [site, setSite] = useState(false)
  const [order, setOrder] = useState(null) // { tier, qty, extras }
  useSiteMotion(site)
  const onSite = useCallback(() => setSite(true), [])

  return (
    <PickProvider>
      <div className={`page ${site ? 'is-site' : ''}`}>
        <LogoSprite />
        <div className="bg" aria-hidden="true" />
        <div className="carpet" aria-hidden="true" />
        <Nav on={site} />
        <main>
          <Envelope onSite={onSite}>
            <HeroAfter />
          </Envelope>
          <div className="site-body" inert={site ? undefined : ''}>
            <Soiree />
            <LineUp />
            <Lieu />
            <Billets onAdd={(tier, qty) => setOrder({ tier, qty, extras: [] })} />
            <Vip />
            <Infos />
            <Footer />
          </div>
        </main>
        <Bag order={order} onExtra={(x) => setOrder((o) => ({ ...o, extras: [...o.extras, x] }))} />
      </div>
    </PickProvider>
  )
}
