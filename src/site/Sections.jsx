import { useState } from 'react'
import { EXTRAS, TICKETS, VIPS, money, pad, send } from './data.js'
import { sfx } from './sound.js'
import { Kin } from './Kin.jsx'

export function Marquee() {
  const unit = ['The Final Chapter', '31.12.2026', 'Victoria', '[VAPP] New Year']
  return (
    <div className="marquee" aria-hidden="true">
      <div className="mq-track">
        {[0, 1, 2, 3].map((k) =>
          unit.map((t) => (
            <span className="mq-unit" key={`${k}-${t}`}>
              <span>{t}</span>
              <i />
            </span>
          )),
        )}
      </div>
    </div>
  )
}

export function Guestlist({ guest, onJoin }) {
  const submit = (e) => {
    e.preventDefault()
    onJoin(Object.fromEntries(new FormData(e.target)))
  }
  return (
    <section id="guestlist" className="blk">
      <div className="wrap narrow">
        <div className="rv">
          <p className="label">
            <i>01</i>Guestlist
          </p>
          <h2>Ton nom sur la liste</h2>
          <p className="how">
            <b>Comment ça marche.</b> Tu laisses ton nom et un moyen de te joindre. On t'écrit en premier quand les billets ouvrent et quand le
            line-up est annoncé. L'inscription ne garantit pas l'entrée, elle te donne la priorité sur l'achat des places.
          </p>
          {guest ? (
            <div className="done">
              <h3>{guest.prenom}, tu es sur la guestlist.</h3>
              <p>Ton nom est gravé. Tu seras prévenu(e) dès l'ouverture des billets, et tu peux déjà réserver ta place plus bas.</p>
            </div>
          ) : (
            <form onSubmit={submit} autoComplete="on">
              <div className="two">
                <div className="f">
                  <label htmlFor="gp">Prénom</label>
                  <input id="gp" name="prenom" required />
                </div>
                <div className="f">
                  <label htmlFor="gn">Nom</label>
                  <input id="gn" name="nom" required />
                </div>
              </div>
              <div className="f">
                <label htmlFor="gc">WhatsApp ou e-mail</label>
                <input id="gc" name="contact" required />
              </div>
              <div className="f">
                <label htmlFor="gg">Vous venez à combien ?</label>
                <select id="gg" name="groupe">
                  <option>Juste moi</option>
                  <option>À 2</option>
                  <option>De 3 à 5</option>
                  <option>Plus de 5</option>
                </select>
              </div>
              <button className="btn" type="submit">
                Graver mon ticket
              </button>
              <p className="fine">Tes informations servent uniquement à cette soirée.</p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

export function Soiree() {
  const facts = [
    ['Date', 'Jeudi 31 décembre 2026'],
    ['Lieu', 'Le Victoria, adresse à confirmer'],
    ['Horaires', 'De 22h00 à 6h00, minuit à 00h00'],
    ['Dress code', 'Bordeaux, noir et or'],
  ]
  return (
    <section id="soiree" className="blk">
      <div className="wrap">
        <p className="label rv">La soirée</p>
        <Kin text="Les fins qui ressemblent à des débuts" />
        <Kin
          as="p"
          lead
          text="Alors que l'année se referme, The Final Chapter t'invite dans un monde de mystère et de velours. Dernière page d'un beau livre, remplie de choix audacieux, de magie discrète et de moments inoubliables."
        />
        <div className="facts">
          {facts.map(([k, v], i) => (
            <div className="rv" key={k} style={{ '--d': `${i * 0.08}s` }}>
              <span>{k}</span>
              <b>{v}</b>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function LineItem({ item, q, onQty, i }) {
  return (
    <article className="line-item rv" style={{ '--d': `${i * 0.08}s` }}>
      <div>
        <h3>
          {item.name}
          {item.tag && <span className="tagline">{item.tag}</span>}
        </h3>
        <p>{item.desc}</p>
        {item.list && (
          <ul>
            {item.list.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        )}
      </div>
      <div className="side">
        <div className="price">{item.price} €</div>
        <div className="qty">
          <button type="button" aria-label={`Retirer ${item.name}`} onClick={() => onQty(item, -1)}>
            −
          </button>
          <output key={q} className={q ? 'pop' : ''}>
            {q}
          </output>
          <button type="button" aria-label={`Ajouter ${item.name}`} onClick={() => onQty(item, 1)}>
            +
          </button>
        </div>
      </div>
    </article>
  )
}

export function Billets({ cart, onQty }) {
  return (
    <section id="billets" className="blk">
      <div className="wrap">
        <p className="label hd rv">
          <span>
            <i>02</i>Les places
          </span>
          <span className="cnt">{pad(TICKETS.length)}</span>
        </p>
        <Kin text="Choisis ton chapitre" />
        <p className="intro rv">Plus tu prends tôt, moins tu paies. Chaque palier a un nombre de places limité : quand il est plein, on passe au suivant.</p>
        <p className="how rv">
          <b>Comment ça marche.</b> Choisis ton billet et la quantité, ajoute des extras si tu veux, puis valide ton addition plus bas. Tu reçois
          ton QR code par e-mail, à présenter à l'entrée avec une pièce d'identité.
        </p>
        {TICKETS.map((t, i) => (
          <LineItem key={t.id} item={t} q={cart[t.id] || 0} onQty={onQty} i={i} />
        ))}
      </div>
    </section>
  )
}

export function Extras({ cart, onQty }) {
  return (
    <section id="extras" className="blk">
      <div className="wrap">
        <p className="label hd rv">
          <span>
            <i>03</i>Ventes additionnelles
          </span>
          <span className="cnt">{pad(EXTRAS.length)}</span>
        </p>
        <Kin text="Pour une nuit plus simple" />
        <p className="intro rv">Réserve à l'avance pour éviter la file et le bar bondé. Tout ce que tu ajoutes va dans ton addition.</p>
        <p className="how rv">
          <b>Comment ça marche.</b> Les extras sont liés à ton billet. Tu les retires à l'entrée en montrant ton QR code, sans repayer sur place.
        </p>
        {EXTRAS.map((t, i) => (
          <LineItem key={t.id} item={t} q={cart[t.id] || 0} onQty={onQty} i={i} />
        ))}
      </div>
    </section>
  )
}

export function Addition({ rows, total }) {
  const [done, setDone] = useState(null)
  const submit = async (e) => {
    e.preventDefault()
    if (!rows.some((r) => TICKETS.some((t) => t.id === r.item.id))) {
      alert('Ajoute au moins un billet avant de valider.')
      document.getElementById('billets').scrollIntoView({ behavior: 'smooth' })
      return
    }
    const f = Object.fromEntries(new FormData(e.target))
    const data = { client: f, lignes: rows.map((r) => ({ id: r.item.id, qte: r.q, prix: r.item.price })), total }
    await send('commande', data)
    sfx.chime()
    setDone(`${f.prenom}, ta commande de ${money(total)} est enregistrée. Ton QR code sera envoyé à ${f.email}.`)
  }
  return (
    <section id="addition" className="blk">
      <div className="wrap">
        <p className="label rv">
          <i>04</i>Ton addition
        </p>
        <Kin text="Récapitulatif et paiement" />
        <p className="intro rv">Vérifie ta commande, puis indique à qui envoyer les billets.</p>
        <div className="bill rv">
          <h3>L'addition</h3>
          <ul>
            {rows.length ? (
              rows.map((r) => (
                <li key={r.item.id}>
                  <span>
                    {r.q} × {r.item.name}
                  </span>
                  <span>{money(r.q * r.item.price)}</span>
                </li>
              ))
            ) : (
              <li className="empty">Ton addition est vide pour le moment.</li>
            )}
          </ul>
          <div className="total">
            <span>Total</span>
            <span>{money(total)}</span>
          </div>
          {done ? (
            <div className="done">
              <h3>Merci</h3>
              <p>{done}</p>
            </div>
          ) : (
            <form onSubmit={submit}>
              <div className="two">
                <div className="f">
                  <label htmlFor="op">Prénom</label>
                  <input id="op" name="prenom" required />
                </div>
                <div className="f">
                  <label htmlFor="on">Nom</label>
                  <input id="on" name="nom" required />
                </div>
              </div>
              <div className="f">
                <label htmlFor="oe">E-mail pour recevoir le QR code</label>
                <input id="oe" name="email" type="email" required />
              </div>
              <div className="f">
                <label htmlFor="ot">Téléphone</label>
                <input id="ot" name="tel" type="tel" required />
              </div>
              <button className="btn" type="submit">
                Valider mon addition
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

export function Vip() {
  const [choice, setChoice] = useState(VIPS[0].id)
  const [done, setDone] = useState(null)
  const submit = async (e) => {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.target))
    await send('vip', data)
    sfx.chime()
    setDone(`${data.prenom}, on te répond sur WhatsApp sous 24 h pour confirmer ton carré.`)
  }
  return (
    <section id="vip" className="blk">
      <div className="wrap">
        <p className="label hd rv">
          <span>
            <i>05</i>Carrés VIP
          </span>
          <span className="cnt">{pad(VIPS.length)}</span>
        </p>
        <Kin text="Ton propre carré" />
        <p className="intro rv">
          Un espace réservé pour ton groupe, avec service à la table. Sur demande uniquement : les places sont limitées et chaque carré est validé à
          la main.
        </p>
        <p className="how rv">
          <b>Comment ça marche.</b> 1. Tu envoies ta demande. 2. On te répond sur WhatsApp sous 24 h pour confirmer la disponibilité. 3. Un acompte
          de 30 % bloque ton carré, le reste se règle sur place en consommation.
        </p>
        <div className="vip-list">
          {VIPS.map((v, i) => (
            <article className="line-item rv" key={v.id} style={{ '--d': `${i * 0.08}s` }}>
              <div>
                <h3>
                  {v.name}
                  <span className="tagline">{v.cap}</span>
                </h3>
                <ul>
                  {v.list.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              </div>
              <div className="side">
                <div>
                  <div className="price">{money(v.min)}</div>
                  <p className="sub">conso minimum</p>
                </div>
                <a
                  className="btn line"
                  href="#vipbox"
                  onClick={() => {
                    setChoice(v.id)
                    sfx.open()
                  }}
                >
                  Demander
                </a>
              </div>
            </article>
          ))}
        </div>
        <div className="bill rv wide" id="vipbox">
          <h3>Demande de réservation</h3>
          <p className="how">
            <b>Conso minimum :</b> tu t'engages à consommer au moins ce montant (bouteilles, softs…). Ce n'est pas un supplément, tout est déduit de ta
            note finale.
          </p>
          {done ? (
            <div className="done">
              <h3>Demande reçue</h3>
              <p>{done}</p>
            </div>
          ) : (
            <form onSubmit={submit}>
              <div className="f">
                <label htmlFor="vc">Carré souhaité</label>
                <select id="vc" name="carre" value={choice} onChange={(e) => setChoice(e.target.value)} required>
                  {VIPS.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.name}, {money(v.min)} min.
                    </option>
                  ))}
                </select>
              </div>
              <div className="two">
                <div className="f">
                  <label htmlFor="vp">Prénom</label>
                  <input id="vp" name="prenom" required />
                </div>
                <div className="f">
                  <label htmlFor="vn">Nom</label>
                  <input id="vn" name="nom" required />
                </div>
              </div>
              <div className="two">
                <div className="f">
                  <label htmlFor="vt">WhatsApp</label>
                  <input id="vt" name="whatsapp" type="tel" required />
                </div>
                <div className="f">
                  <label htmlFor="vg">Personnes</label>
                  <input id="vg" name="personnes" type="number" min="2" max="20" defaultValue="6" required />
                </div>
              </div>
              <div className="f">
                <label htmlFor="ve">E-mail</label>
                <input id="ve" name="email" type="email" required />
              </div>
              <div className="f">
                <label htmlFor="vm">Occasion ou demande spéciale</label>
                <textarea id="vm" name="message" rows="2" />
              </div>
              <button className="btn" type="submit">
                Envoyer ma demande
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="foot">
      <p className="script">
        <span className="foil">The Final Chapter</span>
      </p>
      <p>[VAPP] au Victoria, 31.12.2026. 18 ans et plus, pièce d'identité obligatoire. L'abus d'alcool est dangereux pour la santé.</p>
    </footer>
  )
}
