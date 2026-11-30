import { LOGO_HEIGHT, LOGO_PATHS, LOGO_WIDTH } from './logoPaths.js'

/**
 * Le logo Happy New Year, défini une seule fois dans la page.
 * On l'affiche ensuite avec <svg viewBox="..."><use href="#vny-logo" /></svg>, dans la couleur du texte (currentColor).
 * Ça évite de répéter les tracés dans chacune des 20 tranches du billet.
 */
export default function LogoSprite() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <symbol id="vny-logo" viewBox={`0 0 ${LOGO_WIDTH} ${LOGO_HEIGHT}`}>
        {LOGO_PATHS.map((p) => (
          <path key={p.name} d={p.d} fillRule={p.rule} fill="currentColor" />
        ))}
      </symbol>
    </svg>
  )
}
