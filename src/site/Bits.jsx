/* Petites pièces réutilisées partout. */
const asset = (name) => `${import.meta.env.BASE_URL}assets/${name}`

/* information manquante, bien visible tant qu'elle n'est pas remplie */
export const Todo = ({ children }) => <span className="todo">{children}</span>

/* le bouton principal : un talon de billet */
export function Stub({ children, tag = '31.12', type = 'button', onClick, href }) {
  const inner = (
    <>
      <span className="stub-m">{children}</span>
      <span className="stub-s">{tag}</span>
    </>
  )
  if (href)
    return (
      <a className="stub" href={href} onClick={onClick}>
        {inner}
      </a>
    )
  return (
    <button className="stub" type={type} onClick={onClick}>
      {inner}
    </button>
  )
}

/* enveloppe vue de dessus. Ouverte : le rabat extérieur retourné à plat au-dessus de la charnière. */
export function TopEnvelope({ open, children, stamp }) {
  return (
    <div className={`tenv ${open ? 'open' : 'off'}`}>
      {open && <img className="l up" src={asset('env-rabat.webp')} alt="" />}
      <img className="l" src={asset('env-fond.webp')} alt="" />
      {children}
      <img className="l poche" src={asset('env-poche.webp')} alt="" />
      {!open && <img className="l shut" src={asset('env-rabat.webp')} alt="" />}
      {stamp && <span className="stamp">{stamp}</span>}
    </div>
  )
}

/* photo de DJ (silhouette tant qu'il n'y a pas de photo) */
export function DjPhoto({ photo }) {
  return (
    <div className="dj">
      {photo ? <img src={asset(photo)} alt="" /> : <div className="ph" />}
    </div>
  )
}

export { asset }
