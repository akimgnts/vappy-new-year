import { useState } from 'react'
import { VIP_BOTTLES, VIP_TABLES, money, send } from './data.js'
import { Stub } from './Bits.jsx'

/* Réservation d'une table VIP : formule, bouteilles, coordonnées, consentement. */
export default function Vip() {
  const [table, setTable] = useState('gold')
  const [bottles, setBottles] = useState(VIP_BOTTLES.slice(0, 4))
  const [done, setDone] = useState(null)
  const t = VIP_TABLES.find((x) => x.id === table)

  const submit = async (e) => {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.target))
    const data = { ...f, table: t.id, prix: t.price, bouteilles: bottles.slice(0, t.bottles) }
    await send('vip', data)
    setDone(`${f.prenom}, ta demande de table ${t.name} (${money(t.price)}) pour ${f.personnes} personnes est bien partie. On te répond sur WhatsApp sous 24 h.`)
  }

  return (
    <section className="blk" id="vip">
      <div className="head rv">
        <span className="small">Tables VIP</span>
        <h2 className="gt-text">Ta table pour la nuit</h2>
        <p>Cinq tables par formule. Chaque demande est confirmée à la main.</p>
      </div>
      <div className={`vip rv ${done ? 'done' : ''}`}>
        {done ? (
          <div className="sent">
            <h3>Demande reçue</h3>
            <p className="lead">{done}</p>
          </div>
        ) : (
          <form onSubmit={submit}>
            <h3>Demande de réservation</h3>
            <p className="lead">Choisis ta formule et tes bouteilles, on te confirme sur WhatsApp sous 24 h.</p>

            <p className="step">1 · La formule</p>
            <div className="tables" role="radiogroup" aria-label="Formule">
              {VIP_TABLES.map((x) => (
                <label key={x.id}>
                  <input type="radio" name="formule" value={x.id} checked={table === x.id} onChange={() => setTable(x.id)} />
                  <span className="t">
                    <b>{x.name}</b>
                    <span>{x.bottles} bouteilles</span>
                    <span className="p">{money(x.price)}</span>
                  </span>
                </label>
              ))}
            </div>

            <p className="step">2 · Tes bouteilles</p>
            <div className="bottles">
              {Array.from({ length: t.bottles }, (_, i) => (
                <label className="f" key={i}>
                  Bouteille {i + 1}
                  <select
                    value={bottles[i]}
                    onChange={(e) => setBottles((b) => Object.assign([...b], { [i]: e.target.value }))}
                  >
                    {VIP_BOTTLES.map((b) => (
                      <option key={b}>{b}</option>
                    ))}
                  </select>
                </label>
              ))}
            </div>

            <p className="step">3 · Toi</p>
            <div className="fields">
              <label className="f">
                Prénom
                <input type="text" name="prenom" required autoComplete="given-name" />
              </label>
              <label className="f">
                Nom
                <input type="text" name="nom" required autoComplete="family-name" />
              </label>
              <label className="f">
                WhatsApp
                <input type="tel" name="whatsapp" required autoComplete="tel" />
              </label>
              <label className="f">
                E-mail
                <input type="email" name="email" required autoComplete="email" />
              </label>
              <label className="f">
                Nombre de personnes
                <input type="number" name="personnes" min="2" max="20" defaultValue="6" required />
              </label>
              <label className="f">
                Une occasion ?
                <select name="occasion" defaultValue="Aucune en particulier">
                  <option>Aucune en particulier</option>
                  <option>Anniversaire</option>
                  <option>Entre amis</option>
                  <option>Entreprise</option>
                </select>
              </label>
              <label className="f full">
                Un mot pour nous
                <textarea name="message" rows="2" placeholder="Facultatif" />
              </label>
            </div>

            <label className="consent">
              <input type="checkbox" required />
              J'accepte que VAP utilise ces informations pour traiter ma demande et me recontacter.
            </label>

            <div className="send">
              <span className="sum">
                Ta formule
                <b>
                  {t.name} · {money(t.price)}
                </b>
              </span>
              <Stub type="submit" tag="VIP">
                Envoyer ma demande
              </Stub>
            </div>
          </form>
        )}
      </div>
    </section>
  )
}
