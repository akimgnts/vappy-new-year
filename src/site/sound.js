import { store } from './data.js'

/* Petits sons synthétisés (aucun fichier). Coupables avec le bouton en bas à droite. */
let ac = null
let soundOn = store.get('fc_sound') !== false

export const sound = {
  get on() {
    return soundOn
  },
  set(v) {
    soundOn = v
    store.set('fc_sound', v)
  },
}

function actx() {
  if (!ac) {
    try {
      ac = new (window.AudioContext || window.webkitAudioContext)()
    } catch (e) {}
  }
  if (ac && ac.state === 'suspended') ac.resume()
  return ac
}

function tone(f, t0, dur, vol, type) {
  if (!soundOn) return
  const a = actx()
  if (!a) return
  const t = a.currentTime + t0
  const o = a.createOscillator()
  const g = a.createGain()
  o.type = type || 'sine'
  o.frequency.value = f
  g.gain.setValueAtTime(0.0001, t)
  g.gain.exponentialRampToValueAtTime(vol, t + 0.01)
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
  o.connect(g)
  g.connect(a.destination)
  o.start(t)
  o.stop(t + dur + 0.05)
}

export const sfx = {
  tick: () => tone(1400, 0, 0.06, 0.04, 'triangle'),
  add: () => {
    tone(660, 0, 0.14, 0.05)
    tone(990, 0.07, 0.2, 0.04)
  },
  remove: () => tone(480, 0, 0.14, 0.04),
  open: () => {
    tone(520, 0, 0.18, 0.04)
    tone(780, 0.06, 0.25, 0.035)
  },
  chime: () =>
    [784, 1175, 1568, 2093, 2637].forEach((f, i) => {
      tone(f, i * 0.08, 1.4, 0.045)
      tone(f * 2.01, i * 0.08, 0.5, 0.012)
    }),
}
