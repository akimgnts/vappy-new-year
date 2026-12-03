/* Réglages et contenu du site : billets, extras, carrés VIP. */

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
  const all = store.get('fc_submissions') || []
  all.push(rec)
  store.set('fc_submissions', all)
  if (CONFIG.endpoint) {
    try {
      await fetch(CONFIG.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(rec),
      })
    } catch (e) {}
  }
}

export const money = (n) => n.toLocaleString('fr-FR') + ' €'
export const pad = (n) => String(n).padStart(2, '0')

export const TICKETS = [
  { id: 'early', name: 'Early Chapter', tag: 'Dernières places', price: 25, desc: 'Le meilleur tarif, pour ceux qui arrivent tôt.', list: ['Entrée de 22h à 23h30', 'Coupe de bienvenue offerte'] },
  { id: 'std', name: 'Chapter', price: 35, desc: 'Le billet classique pour passer la soirée.', list: ['Entrée avant 1h00', 'Accès à toutes les salles', 'Cotillons de minuit'] },
  { id: 'last', name: 'Last Chapter', tag: 'Le plus choisi', price: 50, desc: 'Pour entrer sans attendre et commencer fort.', list: ['Fast lane, file prioritaire', 'Entrée à toute heure', 'Coupe de champagne à minuit'] },
]

export const EXTRAS = [
  { id: 'fast', name: 'Fast lane', price: 10, desc: 'Coupe la file et entre en moins de 5 minutes. Utile avec un billet Early ou Chapter.' },
  { id: 'coat', name: 'Vestiaire', price: 5, desc: 'Ton manteau et ton sac gardés toute la nuit, récupérés avec ton QR code.' },
  { id: 'cup', name: 'Pack 2 coupes de minuit', price: 18, desc: 'Deux coupes servies à ta place à 23h55, sans passer par le bar.' },
  { id: 'box', name: 'Gold box', price: 12, desc: 'Cotillons, lunettes 2027 et un mot à ouvrir à minuit.' },
  { id: 'after', name: 'After de 4h à 6h', price: 15, desc: "Reste après la fermeture générale : l'after continue dans la salle du bas." },
]

export const VIPS = [
  { id: 'bordeaux', name: 'Carré Bordeaux', cap: "Jusqu'à 6 personnes", min: 600, list: ['Table dédiée près de la piste', '1 bouteille de spiritueux incluse', 'Mixers et softs à volonté'] },
  { id: 'or', name: 'Carré Or', cap: "Jusqu'à 10 personnes", min: 1200, list: ['Table en hauteur avec vue sur le DJ', '2 bouteilles et sparklers à minuit', 'Serveur dédié et entrée VIP'] },
  { id: 'prestige', name: 'Table Prestige', cap: "Jusqu'à 15 personnes", min: 2500, list: ['Le meilleur emplacement de la salle', '4 bouteilles, champagne à minuit', 'Hôte personnel, coupe-file et after privé'] },
]
