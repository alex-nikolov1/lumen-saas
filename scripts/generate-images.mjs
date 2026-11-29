// Generates the placeholder raster images (blog covers, avatars, OG card) from SVG.
// Run once with `node scripts/generate-images.mjs`; outputs are committed to /public.
// Sources are raster JPG/PNG so @nuxt/image (IPX) can transcode them to WebP.
import { mkdir } from 'node:fs/promises'
import sharp from 'sharp'
import { fileURLToPath } from 'node:url'
const p = u => fileURLToPath(u)

const out = new URL('../public/images/', import.meta.url)

const glow = (cx, cy, r, color, o = 0.6) =>
  `<radialGradient id="g${(cx + cy).replace(/%/g, "")}" cx="${cx}" cy="${cy}" r="${r}"><stop offset="0" stop-color="${color}" stop-opacity="${o}"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient>`

function cover(variant) {
  const W = 1600, H = 900
  let art = ''
  if (variant === 'attribution') {
    const hs = [38, 62, 48, 84, 56, 70, 44]
    art = hs.map((h, i) => {
      const bh = (h / 100) * 520, x = 260 + i * 160
      return `<rect x="${x}" y="${740 - bh}" width="110" height="${bh}" rx="18" fill="url(#bar)"/>`
    }).join('')
  } else if (variant === 'report') {
    for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++)
      art += `<rect x="${200 + c * 310}" y="${150 + r * 210}" width="270" height="170" rx="22" fill="#ffffff" fill-opacity="${0.04 + ((r + c) % 3) * 0.03}" stroke="#A78BFA" stroke-opacity=".35"/>`
    art += `<path d="M230 300 C300 280 340 250 400 262" stroke="#C4B5FD" stroke-width="6" fill="none"/>`
  } else {
    art = `<path d="M120 640 C260 610 330 560 450 575 S640 500 760 520 S860 170 900 160 S980 470 1080 450 S1300 380 1480 330" stroke="#A78BFA" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="900" cy="160" r="26" fill="#fff"/><circle cx="900" cy="160" r="60" fill="#8B5CF6" fill-opacity=".35"/>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<defs>${glow('20%', '10%', '70%', '#6366F1', 0.7)}${glow('85%', '90%', '60%', '#8B5CF6', 0.55)}
<linearGradient id="bar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8B5CF6"/><stop offset="1" stop-color="#6366F1" stop-opacity=".25"/></linearGradient></defs>
<rect width="100%" height="100%" fill="#0D0D17"/>
<rect width="100%" height="100%" fill="url(#g2010)"/><rect width="100%" height="100%" fill="url(#g8590)"/>
${art}</svg>`
}

function avatar(initials, a, b) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240"><defs><linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="240" height="240" fill="url(#a)"/><text x="120" y="142" font-family="Arial, Helvetica, sans-serif" font-size="84" font-weight="700" fill="#fff" text-anchor="middle">${initials}</text></svg>`
}

function og() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><defs>${glow('50%', '0%', '80%', '#6366F1', 0.8)}<linearGradient id="t" x1="0" x2="1"><stop offset="0" stop-color="#A5B4FC"/><stop offset="1" stop-color="#E9D5FF"/></linearGradient><linearGradient id="l" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6366F1"/><stop offset="1" stop-color="#8B5CF6"/></linearGradient></defs>
<rect width="1200" height="630" fill="#07070D"/><rect width="1200" height="630" fill="url(#g500)"/>
<rect x="80" y="80" width="64" height="64" rx="18" fill="url(#l)"/><circle cx="112" cy="112" r="12" fill="#fff"/>
<text x="164" y="126" font-family="Arial, Helvetica, sans-serif" font-size="40" font-weight="700" fill="#fff">Lumen</text>
<text x="80" y="330" font-family="Arial, Helvetica, sans-serif" font-size="84" font-weight="800" fill="#F4F4F8" letter-spacing="-3">Marketing analytics</text>
<text x="80" y="430" font-family="Arial, Helvetica, sans-serif" font-size="84" font-weight="800" fill="url(#t)" letter-spacing="-3">that explains itself.</text>
<text x="80" y="520" font-family="Arial, Helvetica, sans-serif" font-size="30" fill="#A1A1B5">AI analytics for marketing teams</text></svg>`
}

await mkdir(new URL('blog/', out), { recursive: true })
await mkdir(new URL('avatars/', out), { recursive: true })

for (const v of ['attribution', 'report', 'anomaly'])
  await sharp(Buffer.from(cover(v))).jpeg({ quality: 82, mozjpeg: true }).toFile(p(new URL(`blog/${v}.jpg`, out)))

for (const [file, ini, a, b] of [['aq', 'AQ', '#6366F1', '#C084FC'], ['jm', 'JM', '#4F46E5', '#8B5CF6'], ['do', 'DO', '#7C3AED', '#EC4899']])
  await sharp(Buffer.from(avatar(ini, a, b))).jpeg({ quality: 85 }).toFile(p(new URL(`avatars/${file}.jpg`, out)))

await sharp(Buffer.from(og())).png().toFile(p(new URL('../public/og.png', import.meta.url)))
console.log('images generated')
