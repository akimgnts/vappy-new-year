import { useEffect, useState } from 'react'
import { EXTRAS, TIERS, money } from './data.js'
import { TopEnvelope } from './Bits.jsx'
import { usePick } from './Lifted.jsx'

/* le billet sorti de l'enveloppe : toutes les infos d'un coup, prêt à être pris */
function TicketChoice({ tier, next, onTake }) {
  const [qty, setQty] = useState(1)
  return (
    <div className="ticket-full">
      <div className="tf-main">
        <span className="small dark">Palier en cours</span>
        <h3>{tier.name}</h3>
        <p>{tier.desc}</p>
        {next && <p className="quiet">Le palier suivant passera à {money(next.price)}.</p>}
      </div>
      <div className="tf-side">
        <span className="tf-price">{money(tier.price)}</span>
        <span className="qty">
          <button type="button" aria-label="Une place de moins" onClick={() => setQty((q) => Math.max(1, q - 1))}>
            −
          </button>
          <output>{qty}</output>
          <button type="button" aria-label="Une place de plus" onClick={() => setQty((q) => Math.min(10, q + 1))}>
            +
          </button>
        </span>
        <button type="button" className="tf-go" onClick={() => onTake(qty)}>
          Prendre
        </button>
      </div>
    </div>
  )
}

export function Billets({ onAdd }) {
  const { pick, close } = usePick()
  const openIdx = TIERS.findIndex((t) => t.state === 'open')
  return (
    <section className="blk" id="billets">
      <div className="head rv">
        <span className="small">Billets</span>
        <h2 className="gt-text">Choisis ton chapitre</h2>
        <p>Un seul palier ouvert à la fois. Quand il est plein, le suivant s'ouvre.</p>
      </div>
      <div className="floor">
        {TIERS.map((t, i) => {
          const open = t.state === 'open'
          const label = t.state === 'sold' ? 'complet' : open ? 'en vente' : 'bientôt'
          const env = (
            <TopEnvelope open={open} stamp={t.state === 'sold' ? 'COMPLET' : t.state === 'soon' ? 'BIENTÔT' : null}>
              {open && (
                <div className="slot slot-gold">
                  <div className="gold-slip" />
                </div>
              )}
            </TopEnvelope>
          )
          return (
            <div key={t.id} className="rv" style={{ '--d': `${i * 0.1}s`, marginTop: open ? 40 : 0 }}>
              {open ? (
                <button
                  type="button"
                  className="obj"
                  style={{ '--r': '2deg' }}
                  aria-label={`Choisir ${t.name}, ${money(t.price)}`}
                  onClick={(e) =>
                    pick(e.currentTarget, {
                      kind: 'ticket',
                      front: (
                        <TicketChoice
                          tier={t}
                          next={TIERS[openIdx + 1]}
                          onTake={(qty) => {
                            close()
                            setTimeout(() => onAdd(t, qty), 500)
                          }}
                        />
                      ),
                    })
                  }
                >
                  {env}
                </button>
              ) : (
                <div className="obj static" style={{ '--r': `${i === 0 ? -5 : 6}deg` }}>
                  {env}
                </div>
              )}
              <div className="lab">
                <b className="gt-text">{t.name}</b>
                <span>
                  {money(t.price)} · {label}
                </span>
              </div>
            </div>
          )
        })}
      </div>
      <p className="hint small">Touche l'enveloppe ouverte</p>
    </section>
  )
}

/* le panier glisse en bas ; les extras arrivent un par un, discrètement */
export function Bag({ order, onExtra }) {
  const [u, setU] = useState(0)
  const [shown, setShown] = useState(false)
  useEffect(() => {
    if (!order || u >= EXTRAS.length) return
    const id = setTimeout(() => setShown(true), 700)
    return () => clearTimeout(id)
  }, [order, u])
  if (!order) return <div className="bag" aria-live="polite" />
  const total = order.tier.price * order.qty + order.extras.reduce((s, e) => s + e.price, 0)
  const answer = (yes) => {
    if (yes) onExtra(EXTRAS[u])
    setShown(false)
    setTimeout(() => setU((x) => x + 1), 400)
  }
  return (
    <div className="bag on" aria-live="polite">
      <div className="slip">
        <small>Ton panier</small>
        <span>
          {order.qty} × {order.tier.name}
          {order.extras.length ? ` + ${order.extras.length} extra${order.extras.length > 1 ? 's' : ''}` : ''}, {money(total)}
        </span>
        <a className="pay" href="#billets" onClick={(e) => e.preventDefault()}>
          Payer
        </a>
      </div>
      {u < EXTRAS.length && (
        <div className={`slip upsell ${shown ? 'on' : ''}`}>
          <small>Pour ta nuit</small>
          <span>
            {EXTRAS[u].ask} +{money(EXTRAS[u].price)}
          </span>
          <div className="up-a">
            <button type="button" onClick={() => answer(true)}>
              Ajouter
            </button>
            <button type="button" onClick={() => answer(false)}>
              Non merci
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
