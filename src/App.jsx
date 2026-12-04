import { useCallback, useState } from 'react'
import Envelope from './components/Envelope.jsx'
import LogoSprite from './components/LogoSprite.jsx'
import HeroAfter from './site/HeroAfter.jsx'
import Nav from './site/Nav.jsx'
import FloatCta from './site/FloatCta.jsx'
import { PickProvider } from './site/Lifted.jsx'
import { Footer, Infos, LineUp, Lieu, Soiree } from './site/Sections.jsx'
import { Bag, Billets } from './site/Billets.jsx'
import Vip from './site/Vip.jsx'
import { Cgv, Confidentialite, Contact, Mentions } from './site/Pages.jsx'
import { useRoute } from './site/router.js'
import { useSiteMotion } from './site/useSiteMotion.js'

const PAGE = { '/contact': Contact, '/mentions-legales': Mentions, '/confidentialite': Confidentialite, '/conditions-de-vente': Cgv }

/* l'enveloppe n'est jouée qu'une fois par visite : en revenant d'une autre page, on arrive sur la moquette */
const opened = {
  get: () => {
    try {
      return sessionStorage.getItem('vny_opened') === '1'
    } catch (e) {
      return false
    }
  },
  set: () => {
    try {
      sessionStorage.setItem('vny_opened', '1')
    } catch (e) {}
  },
}

/*
 * 1. L'enveloppe s'ouvre et le billet sort (fond beige).
 * 2. Quelques secondes plus tard, la moquette de velours remplace le beige et le billet se place dans l'accueil.
 * 3. Le reste du site apparaît : soirée, line-up, lieu, billets, VIP, infos pratiques.
 * Les autres pages (contact, mentions…) s'ouvrent en #/… et arrivent directement sur la moquette.
 */
export default function App() {
  const route = useRoute()
  const Page = PAGE[route]
  const [site, setSite] = useState(false)
  const [order, setOrder] = useState(null) // { tier, qty, extras }
  const on = site || Boolean(Page)
  useSiteMotion(on, route)
  const onSite = useCallback(() => {
    opened.set()
    setSite(true)
  }, [])

  return (
    <PickProvider>
      <div className={`page ${on ? 'is-site' : ''}`}>
        <LogoSprite />
        <div className="bg" aria-hidden="true" />
        <div className="carpet" aria-hidden="true" />
        <Nav on={on} />
        {Page ? (
          <main className="site-body">
            <Page />
            <Footer />
          </main>
        ) : (
          <main>
            <Envelope onSite={onSite} startOpen={opened.get()}>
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
        )}
        <FloatCta on={site && !Page} hidden={Boolean(order)} />
        {!Page && <Bag order={order} onExtra={(x) => setOrder((o) => ({ ...o, extras: [...o.extras, x] }))} />}
      </div>
    </PickProvider>
  )
}
