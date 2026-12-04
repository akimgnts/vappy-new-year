import { useState } from 'react'
import { VAP, VENUE, send } from './data.js'
import { InstaLink, Stub, Todo } from './Bits.jsx'

/* Une page = une grande feuille ivoire posée sur la moquette. */
function Sheet({ kicker, title, children }) {
  return (
    <section className="blk page-blk">
      <a className="back-link small" href="#/">
        ← Retour à la soirée
      </a>
      <div className="head">
        <span className="small">{kicker}</span>
        <h1 className="gt-text page-title">{title}</h1>
      </div>
      <div className="sheet">{children}</div>
    </section>
  )
}

const SUBJECTS = ['Une question sur la soirée', 'Venir en groupe (plus de 10)', 'Partenariat ou sponsoring', 'Presse', 'Autre']

export function Contact() {
  const [done, setDone] = useState(null)
  const submit = async (e) => {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.target))
    await send('contact', f)
    setDone(`Merci ${f.prenom}, ton message est bien parti. On te répond rapidement.`)
  }
  return (
    <Sheet kicker="Contact" title="Écris-nous">
      {done ? (
        <div className="sent">
          <h3>Message reçu</h3>
          <p className="lead">{done}</p>
        </div>
      ) : (
        <form onSubmit={submit}>
          <h3>Une question, un groupe, un partenariat ?</h3>
          <p className="lead">On lit tout et on répond vite, sur WhatsApp ou par e-mail.</p>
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
              E-mail
              <input type="email" name="email" required autoComplete="email" />
            </label>
            <label className="f">
              Téléphone ou WhatsApp
              <input type="tel" name="telephone" autoComplete="tel" placeholder="Facultatif" />
            </label>
            <label className="f full">
              Sujet
              <select name="sujet" defaultValue={SUBJECTS[0]}>
                {SUBJECTS.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
            <label className="f full">
              Ton message
              <textarea name="message" rows="5" required />
            </label>
          </div>
          <label className="consent">
            <input type="checkbox" required />
            <span>
              J'accepte que VAP utilise ces informations pour me répondre. <a href="#/confidentialite">Confidentialité</a>
            </span>
          </label>
          <div className="send">
            <span className="sum">
              Ou directement
              <InstaLink handle={VAP.instagram} label="VAP" className="dark" />
            </span>
            <Stub type="submit" tag="→">
              Envoyer
            </Stub>
          </div>
        </form>
      )}
    </Sheet>
  )
}

/* Pages légales : la structure est prête, le contenu exact reste à fournir par VAP. */
function Legal({ kicker, title, blocks }) {
  return (
    <Sheet kicker={kicker} title={title}>
      <div className="legal">
        {blocks.map(([h, body]) => (
          <div key={h}>
            <h3>{h}</h3>
            <p>{body}</p>
          </div>
        ))}
      </div>
    </Sheet>
  )
}

export function Mentions() {
  return (
    <Legal
      kicker="Informations"
      title="Mentions légales"
      blocks={[
        ['Éditeur du site', <Todo key="e">Raison sociale de VAP, forme juridique, SIRET, adresse du siège</Todo>],
        ['Directeur de la publication', <Todo key="d">Nom et prénom</Todo>],
        ['Hébergeur', <Todo key="h">Nom, adresse et téléphone de l'hébergeur</Todo>],
        ['Contact', <Todo key="c">E-mail de contact</Todo>],
        ['Lieu de la soirée', `${VENUE.name}, ${VENUE.street}, ${VENUE.city}.`],
        ['Carte', 'Fond de carte © les contributeurs d’OpenStreetMap.'],
      ]}
    />
  )
}

export function Confidentialite() {
  return (
    <Legal
      kicker="Tes données"
      title="Confidentialité"
      blocks={[
        ['Qui est responsable', <Todo key="r">VAP, raison sociale et adresse</Todo>],
        [
          'Ce que nous collectons',
          "Les informations que tu nous donnes dans les formulaires du site : nom, prénom, e-mail, téléphone, et le contenu de ta demande (billets, table VIP, message).",
        ],
        ['Pourquoi', 'Pour traiter ta commande ou ta demande, te recontacter à son sujet et organiser la soirée.'],
        ['Combien de temps', <Todo key="t">Durée de conservation à définir</Todo>],
        ['Tes droits', "Tu peux demander à consulter, corriger ou supprimer tes données à tout moment en nous écrivant."],
        ['Nous écrire', <Todo key="c">E-mail de contact</Todo>],
      ]}
    />
  )
}

export function Cgv() {
  return (
    <Legal
      kicker="Billetterie"
      title="Conditions de vente"
      blocks={[
        ['Billets', <Todo key="b">Paliers, prix, nombre de places, billet nominatif ou non</Todo>],
        ['Paiement', <Todo key="p">Prestataire de paiement et moyens acceptés</Todo>],
        ['Échange et remboursement', <Todo key="r">Conditions</Todo>],
        ['Accès à la soirée', "18 ans et plus, pièce d'identité obligatoire. L'entrée peut être refusée."],
        ['Tables VIP', <Todo key="v">Acompte, minimum de consommation, annulation</Todo>],
      ]}
    />
  )
}
