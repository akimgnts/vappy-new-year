import { LOGO_HEIGHT, LOGO_WIDTH } from './logoPaths.js'

/**
 * Le recto du billet. Il est dessiné une fois par tranche de papier (voir SoftTicket) :
 * toutes les tailles sont en `--u` (1 % de la largeur du billet) pour rester identiques d'une tranche à l'autre.
 * Le logo vient de <LogoSprite /> (défini une fois dans App). Le talon reste vide pour l'instant.
 */
export default function TicketFace() {
  return (
    <>
      <div className="tk-frame" />
      <div className="tk-main">
        <svg className="tk-logo" viewBox={`0 0 ${LOGO_WIDTH} ${LOGO_HEIGHT}`}>
          <use href="#vny-logo" />
        </svg>
        <span className="tk-line">The Final Chapter, 31.12.2026</span>
      </div>
      <div className="tk-stub" />
    </>
  )
}
