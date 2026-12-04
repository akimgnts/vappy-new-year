import { useEffect, useRef, useState } from 'react'
import { DJS, INFOS, VAP, VENUE } from './data.js'
import { DjPhoto, InstaLink, Todo, TopEnvelope, asset } from './Bits.jsx'
import { usePick } from './Lifted.jsx'

function Head({ kicker, title, children }) {
  return (
    <div className="head rv">
      <span className="small">{kicker}</span>
      {title && <h2 className="gt-text">{title}</h2>}
      {children}
    </div>
  )
}

/* La soirée : la carte glisse à gauche et le texte arrive à côté. */
export function Soiree() {
  const [open, setOpen] = useState(false)
  return (
    <section className="blk" id="soiree">
      <Head kicker="La nuit" title="La dernière page de l'année" />
      <div className={`soiree ${open ? 'open' : ''}`}>
        <button className="card soiree-card" type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
          <span className="k">Le Victoria</span>
          <span className="h">Jeudi 31 décembre 2026</span>
          <span className="k">De 22 h à 6 h</span>
        </button>
        <div className="soiree-txt" aria-hidden={!open}>
          <h3 className="gt-text">The Final Chapter</h3>
          <p>Une nuit de velours rouge pour refermer l'année. Champagne à minuit, lustres allumés jusqu'au matin.</p>
          <p>
            <b>Dress code</b> bordeaux, noir et or.
          </p>
          <p>
            <b>Horaires</b> <Todo>à confirmer</Todo>
          </p>
        </div>
      </div>
      <p className="hint small">Touche la carte</p>
    </section>
  )
}

/* Le line-up : une enveloppe ouverte par DJ, la photo dépasse. Au clic, la photo sort et se retourne. */
export function LineUp() {
  const { pick } = usePick()
  return (
    <section className="blk" id="lineup">
      <Head kicker="Line-up" title="Trois noms, une nuit">
        <p>Les noms et les photos arrivent bientôt.</p>
      </Head>
      <div className="floor">
        {DJS.map((dj, i) => (
          <div key={dj.id} className="rv" style={{ '--d': `${i * 0.1}s`, marginTop: i === 1 ? 60 : 0 }}>
            <button
              type="button"
              className="obj"
              style={{ '--r': `${[-6, 3, -2][i]}deg` }}
              aria-label={`Voir ${dj.name}`}
              onClick={(e) =>
                pick(e.currentTarget, {
                  kind: 'dj',
                  front: <DjPhoto photo={dj.photo} />,
                  back: (
                    <div className="back">
                      <h3>{dj.name}</h3>
                      <p>{dj.who || <Todo>Nom et quelques mots sur son style</Todo>}</p>
                      <p>Passage : {dj.time || <Todo>horaire</Todo>}</p>
                    </div>
                  ),
                })
              }
            >
              <TopEnvelope open>
                <div className="slot">
                  <DjPhoto photo={dj.photo} />
                </div>
              </TopEnvelope>
            </button>
            <div className="lab">
              <b className="gt-text">{dj.name}</b>
              <span>{dj.who ? '' : 'Nom à venir'}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

/* carrousel : une photo à la fois, même format, toutes les 3,2 s */
function Carousel() {
  const photos = VENUE.photos
  const [cur, setCur] = useState(0)
  const [cycle, setCycle] = useState(0)
  useEffect(() => {
    const id = setTimeout(() => setCur((c) => (c + 1) % photos.length), 3200)
    return () => clearTimeout(id)
  }, [cur, cycle, photos.length])
  const go = (i) => {
    setCur((i + photos.length) % photos.length)
    setCycle((c) => c + 1)
  }
  return (
    <div className="carousel rv">
      <div className="frame">
        {photos.map((p, i) => (
          <img key={p} src={asset(`lieu/${p}`)} alt={i === cur ? 'Le Victoria Club' : ''} className={i === cur ? 'on' : ''} />
        ))}
      </div>
      <div className="bars">
        {photos.map((p, i) => (
          <button key={p + cycle} type="button" aria-label={`Photo ${i + 1}`} className={i < cur ? 'done' : i === cur ? 'on' : ''} onClick={() => go(i)}>
            <i />
          </button>
        ))}
      </div>
      <div className="arrows">
        <button type="button" aria-label="Photo précédente" onClick={() => go(cur - 1)}>
          ←
        </button>
        <button type="button" aria-label="Photo suivante" onClick={() => go(cur + 1)}>
          →
        </button>
      </div>
    </div>
  )
}

/* la carte du lieu : fond OpenStreetMap enregistré (public/assets/carte), le club au centre exact */
function MapCard() {
  const tilesRef = useRef(null)
  const z = 16
  const n = 2 ** z
  const fx = ((VENUE.lon + 180) / 360) * n
  const latR = (VENUE.lat * Math.PI) / 180
  const fy = ((1 - Math.log(Math.tan(latR) + 1 / Math.cos(latR)) / Math.PI) / 2) * n
  const tx = Math.floor(fx)
  const ty = Math.floor(fy)
  const px = (fx - tx) * 256
  const py = (fy - ty) * 256
  const tiles = []
  for (let dy = -2; dy <= 2; dy++) for (let dx = -3; dx <= 3; dx++) tiles.push([dx, dy])
  const dest = `${VENUE.lat},${VENUE.lon}`
  return (
    <div className="where rv">
      <div className="where-txt">
        <span className="small dark">Où nous trouver</span>
        <h3>{VENUE.name}</h3>
        <p>
          {VENUE.street}
          <br />
          {VENUE.city}
        </p>
        <p className="quiet">{VENUE.hint}</p>
        <div className="go-links">
          <a href={`https://www.google.com/maps/dir/?api=1&destination=${dest}`} target="_blank" rel="noopener noreferrer">
            Itinéraire Google Maps
          </a>
          <a href={`https://waze.com/ul?ll=${dest}&navigate=yes`} target="_blank" rel="noopener noreferrer">
            Waze
          </a>
          <a href={`https://maps.apple.com/?daddr=${dest}`} target="_blank" rel="noopener noreferrer">
            Plans
          </a>
        </div>
        <InstaLink handle={VENUE.instagram} label="Victoria Club" className="dark" />
      </div>
      <a className="map" href={`https://www.google.com/maps/dir/?api=1&destination=${dest}`} target="_blank" rel="noopener noreferrer" aria-label="Ouvrir l'itinéraire vers le Victoria Club">
        <div className="tiles" ref={tilesRef}>
          {tiles.map(([dx, dy]) => (
            <img key={`${dx}${dy}`} alt="" loading="lazy" src={asset(`carte/${tx + dx}-${ty + dy}.png`)} style={{ left: dx * 256 - px, top: dy * 256 - py }} />
          ))}
        </div>
        <span className="pin">
          <i />
        </span>
        <span className="attr">© les contributeurs d'OpenStreetMap</span>
      </a>
    </div>
  )
}

export function Lieu() {
  return (
    <section className="blk" id="lieu">
      <div className="head rv">
        <span className="small">Le lieu</span>
        <h2 className="sr">Le Victoria Club</h2>
        <div className="vic" role="img" aria-label="Victoria Club" />
        <p>Lustres, velours et néons rouges.</p>
      </div>
      <Carousel />
      <MapCard />
    </section>
  )
}

/* Infos pratiques : des cartes qu'on ramasse et qui se retournent seules. */
const INFO_BACK = {
  acces: (
    <>
      <h3>Accès</h3>
      <p>
        {VENUE.street}, {VENUE.city}
      </p>
      <p>
        Transports et parking : <Todo>à remplir</Todo>
      </p>
    </>
  ),
  entree: (
    <>
      <h3>Entrée</h3>
      <p>18 ans et plus, pièce d'identité obligatoire. Dress code : bordeaux, noir et or.</p>
      <p>
        <Todo>Conditions exactes à confirmer</Todo>
      </p>
    </>
  ),
  rembourse: (
    <>
      <h3>Échange et remboursement</h3>
      <p>
        <Todo>Conditions à remplir</Todo>
      </p>
    </>
  ),
}

export function Infos() {
  const { pick } = usePick()
  return (
    <section className="blk short" id="infos">
      <Head kicker="Infos pratiques" title="Avant de venir" />
      <div className="faq">
        {INFOS.map((it, i) => {
          const front = (
            <div className="card">
              <span className="k">{it.k}</span>
              <span className="h">{it.front}</span>
              <span className="k">Voir</span>
            </div>
          )
          return (
            <button
              key={it.id}
              type="button"
              className="obj rv"
              style={{ '--r': `${[-2, 1.5, -1][i]}deg`, '--d': `${i * 0.08}s` }}
              onClick={(e) => pick(e.currentTarget, { kind: 'card', front, back: <div className="back">{INFO_BACK[it.id]}</div> })}
            >
              {front}
            </button>
          )
        })}
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="foot">
      <div className="vic sm" role="img" aria-label="Victoria Club" />
      <p className="small">Une soirée VAP · 31.12.2026</p>
      <div className="foot-insta">
        <InstaLink handle={VAP.instagram} label="VAP" />
        <InstaLink handle={VENUE.instagram} label="Victoria Club" />
      </div>
      <nav className="foot-links" aria-label="Pages">
        <a href="#/contact">Contact</a>
        <a href="#/conditions-de-vente">Conditions de vente</a>
        <a href="#/confidentialite">Confidentialité</a>
        <a href="#/mentions-legales">Mentions légales</a>
      </nav>
    </footer>
  )
}
