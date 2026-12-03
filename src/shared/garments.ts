/**
 * Flat "product shot" illustrations used for demo inventory where we
 * don't have real photos yet. Each returns an SVG data URL on a warm
 * studio-paper background so it sits next to real enhanced photos.
 */
export type Kind =
  | 'coat'
  | 'shirt'
  | 'dress'
  | 'bag'
  | 'shoes'
  | 'scarf'
  | 'pants'
  | 'sweater'
  | 'blazer'
  | 'skirt'
  | 'tee'
  | 'boots'
  | 'hat'
  | 'vest';

const BG = '#efe7da';

const shapes: Record<Kind, (c: string, a: string) => string> = {
  skirt: (c, a) => `
    <path d="M138 110 L262 110 L304 340 Q200 360 96 340 Z" fill="${c}"/>
    <rect x="136" y="96" width="128" height="20" fill="${a}"/>
    <path d="M150 140 L130 340 M176 140 L168 346 M200 140 L200 350 M224 140 L232 346 M250 140 L270 340" stroke="${a}" stroke-width="3" opacity=".35"/>`,
  tee: (c, a) => `
    <path d="M160 90 L110 104 L70 160 L108 184 L126 160 L128 340 L272 340 L274 160 L292 184 L330 160 L290 104 L240 90 C232 112 168 112 160 90 Z" fill="${c}"/>
    <path d="M160 90 C168 112 232 112 240 90" stroke="${a}" stroke-width="7" fill="none" opacity=".6"/>
    <rect x="160" y="190" width="80" height="44" rx="6" fill="${a}" opacity=".35"/>`,
  boots: (c, a) => `
    <path d="M110 80 L170 80 L172 270 C200 280 230 286 246 300 L246 330 L100 330 L104 270 Z" fill="${c}"/>
    <path d="M220 90 L280 90 L282 270 C310 280 340 286 352 300 L352 330 L210 330 L214 270 Z" fill="${c}" opacity=".85"/>
    <rect x="100" y="330" width="146" height="12" fill="${a}"/><rect x="210" y="330" width="142" height="12" fill="${a}"/>
    <rect x="110" y="80" width="60" height="14" fill="${a}" opacity=".5"/><rect x="220" y="90" width="60" height="14" fill="${a}" opacity=".5"/>`,
  hat: (c, a) => `
    <ellipse cx="200" cy="270" rx="160" ry="44" fill="${c}"/>
    <path d="M124 262 C124 150 150 120 200 120 C250 120 276 150 276 262 Z" fill="${c}"/>
    <path d="M128 226 C170 240 230 240 272 226 L274 250 C230 264 170 264 126 250 Z" fill="${a}"/>
    <path d="M170 130 Q200 150 230 130" stroke="${a}" stroke-width="3" fill="none" opacity=".4"/>`,
  vest: (c, a) => `
    <path d="M150 80 L124 96 L120 180 L132 340 L268 340 L280 180 L276 96 L250 80 L222 160 L200 210 L178 160 Z" fill="${c}"/>
    <path d="M150 80 L178 160 L200 210 L200 340" stroke="${a}" stroke-width="3" fill="none"/>
    <circle cx="210" cy="240" r="5" fill="${a}"/><circle cx="210" cy="276" r="5" fill="${a}"/><circle cx="210" cy="312" r="5" fill="${a}"/>
    <path d="M140 280 L176 280 M224 280 L260 280" stroke="${a}" stroke-width="4"/>`,
  coat: (c, a) => `
    <path d="M150 70 L120 78 L78 110 L62 330 L92 336 L104 190 L108 380 L292 380 L296 190 L308 336 L338 330 L322 110 L280 78 L250 70 L200 120 Z" fill="${c}"/>
    <path d="M150 70 L200 120 L250 70 L236 66 L200 104 L164 66 Z" fill="${a}"/>
    <path d="M200 120 L200 380" stroke="${a}" stroke-width="3"/>
    <circle cx="214" cy="170" r="6" fill="${a}"/><circle cx="214" cy="230" r="6" fill="${a}"/><circle cx="214" cy="290" r="6" fill="${a}"/>
    <rect x="124" y="270" width="48" height="8" rx="3" fill="${a}" opacity=".5"/><rect x="228" y="270" width="48" height="8" rx="3" fill="${a}" opacity=".5"/>`,
  blazer: (c, a) => `
    <path d="M150 80 L118 90 L80 120 L68 320 L96 324 L108 200 L112 330 L288 330 L292 200 L304 324 L332 320 L320 120 L282 90 L250 80 L200 190 Z" fill="${c}"/>
    <path d="M150 80 L200 190 L176 120 L188 96 Z M250 80 L200 190 L224 120 L212 96 Z" fill="${a}" opacity=".55"/>
    <circle cx="200" cy="232" r="6" fill="${a}"/><circle cx="200" cy="268" r="6" fill="${a}"/>`,
  shirt: (c, a) => `
    <path d="M160 80 L120 92 L72 150 L102 176 L124 150 L126 330 L274 330 L276 150 L298 176 L328 150 L280 92 L240 80 L200 110 Z" fill="${c}"/>
    <path d="M160 80 L200 110 L182 128 L150 96 Z M240 80 L200 110 L218 128 L250 96 Z" fill="${a}"/>
    <path d="M200 112 L200 330" stroke="${a}" stroke-width="2"/>
    <circle cx="208" cy="150" r="4" fill="${a}"/><circle cx="208" cy="200" r="4" fill="${a}"/><circle cx="208" cy="250" r="4" fill="${a}"/><circle cx="208" cy="300" r="4" fill="${a}"/>`,
  dress: (c, a) => `
    <path d="M166 70 L150 74 L150 150 L162 176 L96 380 L304 380 L238 176 L250 150 L250 74 L234 70 C226 100 174 100 166 70 Z" fill="${c}"/>
    <path d="M158 172 L242 172 L240 186 L160 186 Z" fill="${a}"/>
    <path d="M130 300 Q200 316 270 300 M118 340 Q200 358 282 340" stroke="${a}" stroke-width="2" fill="none" opacity=".5"/>`,
  bag: (c, a) => `
    <path d="M150 170 C150 90 250 90 250 170" stroke="${a}" stroke-width="12" fill="none"/>
    <rect x="104" y="160" width="192" height="170" rx="22" fill="${c}"/>
    <path d="M104 200 L296 200 L296 230 Q200 270 104 230 Z" fill="${a}" opacity=".35"/>
    <rect x="186" y="228" width="28" height="22" rx="4" fill="${a}"/>`,
  shoes: (c, a) => `
    <path d="M70 250 L90 200 L150 200 C170 230 210 240 260 240 C300 240 322 256 322 280 L322 292 L70 292 Z" fill="${c}"/>
    <rect x="70" y="292" width="252" height="14" rx="4" fill="${a}"/>
    <path d="M150 204 C170 230 200 236 226 238" stroke="${a}" stroke-width="5" fill="none"/>
    <rect x="70" y="292" width="40" height="34" fill="${a}"/>`,
  scarf: (c, a) => `
    <path d="M120 90 L280 90 L280 250 L120 250 Z" fill="${c}" transform="rotate(-8 200 170)"/>
    <path d="M150 120 L250 120 M150 160 L250 160 M150 200 L250 200 M170 100 L170 240 M230 100 L230 240" stroke="${a}" stroke-width="6" transform="rotate(-8 200 170)"/>
    <path d="M160 250 L150 360 L196 356 L210 250 Z" fill="${c}"/>
    <path d="M150 360 L148 376 M162 359 L160 375 M174 358 L172 374 M186 357 L184 373" stroke="${a}" stroke-width="3"/>`,
  pants: (c, a) => `
    <path d="M128 70 L272 70 L292 380 L222 380 L200 160 L178 380 L108 380 Z" fill="${c}"/>
    <rect x="128" y="70" width="144" height="18" fill="${a}" opacity=".5"/>
    <path d="M150 90 Q160 120 190 120 M250 90 Q240 120 210 120" stroke="${a}" stroke-width="3" fill="none"/>`,
  sweater: (c, a) => `
    <path d="M160 76 L116 90 L76 150 L68 320 L100 324 L118 170 L122 330 L278 330 L282 170 L300 324 L332 320 L324 150 L284 90 L240 76 C230 96 170 96 160 76 Z" fill="${c}"/>
    <path d="M122 308 L278 308 L278 330 L122 330 Z M68 300 L100 304 L100 324 L68 320 Z M300 304 L332 300 L332 320 L300 324 Z" fill="${a}" opacity=".45"/>
    <path d="M160 76 C170 96 230 96 240 76" stroke="${a}" stroke-width="8" fill="none" opacity=".6"/>
    <path d="M170 130 L170 290 M200 130 L200 290 M230 130 L230 290" stroke="${a}" stroke-width="4" stroke-dasharray="10 8" opacity=".5"/>`,
};

/**
 * A flat-lay "closet cover": three pieces from the closet arranged on a
 * backdrop, used as the closet's first photo when there's no outfit shot.
 */
export function flatlay(backdrop: string, pieces: [Kind, string, string][]): string {
  const spots = [
    'translate(10 40) scale(.62) rotate(-8 200 225)',
    'translate(170 20) scale(.62) rotate(7 200 225)',
    'translate(90 230) scale(.62) rotate(-3 200 225)',
  ];
  const body = pieces
    .slice(0, 3)
    .map(([k, c, a], i) => `<g transform="${spots[i]}">${shapes[k](c, a)}</g>`)
    .join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 525"><rect width="420" height="525" fill="${backdrop}"/>${body}</svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export function garment(kind: Kind, color: string, accent = '#3a2a1e'): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 450"><rect width="400" height="450" fill="${BG}"/><ellipse cx="200" cy="400" rx="140" ry="12" fill="#000" opacity=".06"/>${shapes[kind](
    color,
    accent,
  )}</svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
