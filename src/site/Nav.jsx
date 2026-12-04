import { useEffect, useState } from 'react'

/* Le menu : juste le logo Vappy New Year, centré. Dès qu'on défile, il rétrécit et se range en haut à gauche. */
export default function Nav({ on }) {
  const [small, setSmall] = useState(false)
  useEffect(() => {
    const onScroll = () => setSmall(window.scrollY > 60)
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [])
  return (
    <header className={`nav ${small ? 'small' : ''}`} inert={on ? undefined : ''}>
      <a className="nav-logo" href="#" aria-label="Vappy New Year, retour en haut" />
    </header>
  )
}
