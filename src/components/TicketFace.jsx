import { LOGO_HEIGHT, LOGO_WIDTH } from './logoPaths.js'

/**
 * Le recto du billet. Il est dessiné une fois par tranche de papier (voir SoftTicket) :
 * toutes les tailles sont en `--u` (1 % de la largeur du billet) pour rester identiques d'une tranche à l'autre.
 * Le logo vient de <LogoSprite /> (défini une fois dans App).
 */
export default function TicketFace({ name }) {
  return (
    <>
      <div className="tk-frame" />
      <div className="tk-main">
        <span className="tk-kicker">Golden Ticket</span>
        <svg className="tk-logo" viewBox={`0 0 ${LOGO_WIDTH} ${LOGO_HEIGHT}`}>
          <use href="#vny-logo" />
        </svg>
        <span className="tk-line">The Final Chapter, 31.12.2026</span>
        <span className={name ? 'tk-name is-set' : 'tk-name'}>{name || 'Ton nom sera gravé ici'}</span>
      </div>
      <div className="tk-stub">
        <span className="tk-seal">A</span>
        <span className="tk-bars" />
        <span className="tk-kicker">Admit one</span>
      </div>
    </>
  )
}
