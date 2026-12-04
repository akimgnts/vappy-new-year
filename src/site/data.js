/* Contenu du site. Tout ce qui est marqué TODO est à remplir avec les vraies informations. */

/* Adresse qui reçoit les formulaires (Formspree, Google Apps Script…).
   Vide = les données restent seulement dans ce navigateur. */
export const CONFIG = { endpoint: '', midnight: '2027-01-01T00:00:00' }

export const REDUCED =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const store = {
  get(k) {
    try {
      return JSON.parse(localStorage.getItem(k))
    } catch (e) {
      return null
    }
  },
  set(k, v) {
    try {
      localStorage.setItem(k, JSON.stringify(v))
    } catch (e) {}
  },
}

export async function send(type, data) {
  const rec = { type, data, at: new Date().toISOString() }
  const all = store.get('vny_submissions') || []
  all.push(rec)
  store.set('vny_submissions', all)
  if (CONFIG.endpoint) {
    try {
      await fetch(CONFIG.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(rec) })
    } catch (e) {}
  }
}

export const money = (n) => n.toLocaleString('fr-FR') + ' €'
export const pad = (n) => String(n).padStart(2, '0')

/* l'organisateur : TODO compte Instagram, e-mail de contact */
export const VAP = { name: 'VAP', instagram: '', email: '' }

/* le club */
export const VENUE = {
  name: 'Victoria Club & Lounge',
  street: "88 rue de l'Aviateur Guérin",
  city: '76600 Le Havre',
  hint: 'Quartier Saint-Nicolas, à deux pas des Docks Vauban.',
  lat: 49.4882981,
  lon: 0.1336113,
  instagram: 'victoriaclublh',
  photos: ['victoria-10.jpg', 'victoria-11.jpg', 'victoria-07.jpg', 'victoria-05.jpg', 'victoria-12.jpg'],
}

/* line-up : TODO noms, photos, styles, horaires */
export const DJS = [
  { id: 'dj1', name: 'DJ 01', who: null, time: null, photo: null },
  { id: 'dj2', name: 'DJ 02', who: null, time: null, photo: null },
  { id: 'dj3', name: 'DJ 03', who: null, time: null, photo: null },
]

/* paliers de billets : TODO à définir (prix, quotas, contenu). state : 'sold' | 'open' | 'soon' */
export const TIERS = [
  { id: 'early', name: 'Early Chapter', price: 25, state: 'sold' },
  { id: 'chapter', name: 'Chapter', price: 35, state: 'open', desc: "Entrée jusqu'à 1 h. Accès à toutes les salles. Cotillons de minuit." },
  { id: 'last', name: 'Last Chapter', price: 50, state: 'soon' },
]

/* extras proposés un par un après l'ajout au panier : TODO à confirmer */
export const EXTRAS = [
  { id: 'coat', ask: 'Le vestiaire pour ton manteau ?', price: 5 },
  { id: 'cups', ask: 'Deux coupes servies à minuit, sans passer par le bar ?', price: 18 },
  { id: 'after', ask: "L'after de 4 h à 6 h ?", price: 15 },
]

/* tables VIP (budget VAPPY NEW YEAR 2026) : TODO capacité, acompte, contact */
export const VIP_TABLES = [
  { id: 'silver', name: 'Silver', bottles: 2, price: 700 },
  { id: 'gold', name: 'Gold', bottles: 3, price: 850 },
  { id: 'platine', name: 'Platine', bottles: 4, price: 1000 },
]
export const VIP_BOTTLES = ['Ruinart (champagne)', 'Hennessy', 'Cîroc (vodka)', 'Diplomatico (rhum)', 'Gin', 'Vin blanc', 'Rosé']

/* infos pratiques : le verso de chaque carte */
export const INFOS = [
  { id: 'acces', k: 'Accès', front: 'Adresse et transports' },
  { id: 'entree', k: 'Entrée', front: "18 ans et plus, pièce d'identité" },
  { id: 'rembourse', k: 'Billets', front: 'Échange et remboursement' },
]
