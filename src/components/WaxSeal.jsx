/** Sceau de cire doré, repris à l'identique de l'enveloppe d'origine (relief et reflets en filtres SVG). */
export default function WaxSeal() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300" aria-hidden="true">
      <defs>
        <filter id="sOrg" x="-15%" y="-15%" width="130%" height="130%">
          <feTurbulence type="fractalNoise" baseFrequency=".011" numOctaves="2" seed="9" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="38" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <radialGradient id="sGold" cx="40%" cy="34%" r="75%">
          <stop offset="0" stopColor="#fbe3a0" />
          <stop offset=".3" stopColor="#e2ad45" />
          <stop offset=".7" stopColor="#b87b1c" />
          <stop offset="1" stopColor="#7c4c0c" />
        </radialGradient>
        <filter id="sShade" x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
          <feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1 0 0 0 0" result="hm" />
          <feGaussianBlur in="hm" stdDeviation="1.6" result="h" />
          <feDiffuseLighting in="h" surfaceScale="9" diffuseConstant="1.15" lightingColor="#fff" result="d">
            <feDistantLight azimuth="230" elevation="42" />
          </feDiffuseLighting>
          <feComposite in="d" in2="SourceAlpha" operator="in" />
        </filter>
        <filter id="sSpec" x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
          <feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1 0 0 0 0" result="hm" />
          <feGaussianBlur in="hm" stdDeviation="1.3" result="h" />
          <feSpecularLighting in="h" surfaceScale="9" specularConstant="1.3" specularExponent="28" lightingColor="#fff4d0" result="s">
            <feDistantLight azimuth="230" elevation="40" />
          </feSpecularLighting>
          <feComposite in="s" in2="SourceAlpha" operator="in" />
        </filter>
        <filter id="sBlur6">
          <feGaussianBlur stdDeviation="7" />
        </filter>
        {/* carte de hauteur : blanc = en relief */}
        <g id="sHeight">
          <g filter="url(#sOrg)">
            <circle cx="150" cy="150" r="124" fill="#5a5a5a" />
          </g>
          <circle cx="150" cy="150" r="114" fill="#9a9a9a" filter="url(#sBlur6)" />
          <circle cx="150" cy="150" r="96" fill="#d8d8d8" />
          <circle cx="150" cy="150" r="92" fill="#4a4a4a" />
          <circle cx="150" cy="150" r="80" fill="none" stroke="#7a7a7a" strokeWidth="2" strokeDasharray="2 5" />
          <path d="M150 86 L154.5 100.5 L169 105 L154.5 109.5 L150 124 L145.5 109.5 L131 105 L145.5 100.5 Z" fill="#cfcfcf" />
          <text x="150" y="184" textAnchor="middle" fontFamily="'Bodoni Moda', 'Times New Roman', serif" fontWeight="700" fontSize="50" letterSpacing="3" fill="#d4d4d4">
            VAP
          </text>
          <rect x="108" y="198" width="84" height="2.4" fill="#c8c8c8" />
        </g>
      </defs>
      <g filter="url(#sOrg)">
        <circle cx="150" cy="150" r="124" fill="url(#sGold)" />
      </g>
      <g style={{ mixBlendMode: 'soft-light' }} filter="url(#sShade)">
        <use href="#sHeight" />
      </g>
      <g style={{ mixBlendMode: 'multiply', opacity: 0.55 }} filter="url(#sShade)">
        <use href="#sHeight" />
      </g>
      <g style={{ mixBlendMode: 'screen' }} filter="url(#sSpec)">
        <use href="#sHeight" />
      </g>
    </svg>
  )
}
