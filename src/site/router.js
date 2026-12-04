import { useEffect, useState } from 'react'

/*
 * Pages du site, avec des adresses en #/… (fonctionne sur n'importe quel hébergement, sans réglage serveur).
 *   #/            la page de vente (l'enveloppe, puis la moquette)
 *   #/contact     formulaire de contact
 *   #/mentions-legales, #/confidentialite, #/conditions-de-vente
 */
export const PAGES = {
  '/contact': 'Contact',
  '/mentions-legales': 'Mentions légales',
  '/confidentialite': 'Confidentialité',
  '/conditions-de-vente': 'Conditions de vente',
}

const read = () => {
  const h = window.location.hash
  return h.startsWith('#/') ? h.slice(1) : '/'
}

export function useRoute() {
  const [route, setRoute] = useState(read)
  useEffect(() => {
    const on = () => {
      setRoute(read())
      window.scrollTo(0, 0)
    }
    addEventListener('hashchange', on)
    return () => removeEventListener('hashchange', on)
  }, [])
  return PAGES[route] ? route : '/'
}
