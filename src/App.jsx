import Envelope from './components/Envelope.jsx'
import LogoSprite from './components/LogoSprite.jsx'

export default function App() {
  return (
    <main className="page">
      <LogoSprite />
      <div className="bg" aria-hidden="true" />
      <Envelope />
    </main>
  )
}
