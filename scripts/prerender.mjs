// Runs after `vite build`. For every route it writes dist/<route>/index.html with
// that page's own <title>, description, canonical, Open Graph tags, JSON-LD and a
// plain-HTML copy of the content, so search engines get full pages without
// running JavaScript (React replaces the fallback content on load).
// Also writes sitemap.xml, robots.txt and 404.html.
//
// Set the live domain at build time:  SITE_URL=https://your-domain.in npm run build
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { BRANCHES, COMPANY, MODELS, getModel } from '../src/lib/siteData.js'
import { FAQS, KEYWORDS, ROUTES, jsonLd, pageMeta } from '../src/lib/seo.js'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const base = (process.env.SITE_URL || process.env.VITE_SITE_URL || '').replace(/\/+$/, '')
if (!base) console.warn('[prerender] SITE_URL not set: canonical tags, og:url and sitemap.xml are skipped.')

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const url = (p) => `${base}${p === '/' ? '/' : p}`

function headFor(path) {
  const m = pageMeta(path)
  const tags = [
    `<title>${esc(m.title)}</title>`,
    `<meta name="description" content="${esc(m.description)}" />`,
    `<meta name="keywords" content="${esc(KEYWORDS)}" />`,
    `<meta property="og:title" content="${esc(m.title)}" />`,
    `<meta property="og:description" content="${esc(m.description)}" />`,
    `<meta name="twitter:title" content="${esc(m.title)}" />`,
    `<meta name="twitter:description" content="${esc(m.description)}" />`,
  ]
  if (base) {
    tags.push(
      `<link rel="canonical" href="${url(path)}" />`,
      `<meta property="og:url" content="${url(path)}" />`,
      `<meta property="og:image" content="${base}${m.image}" />`
    )
  }
  for (const data of jsonLd(path, base)) {
    tags.push(`<script type="application/ld+json" data-seo>${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`)
  }
  return tags.join('\n    ')
}

function bodyFor(path) {
  const m = pageMeta(path)
  const model = path.startsWith('/models/') ? getModel(path.slice('/models/'.length)) : null
  const nav = `<nav><a href="/">होम</a> <a href="/models">मॉडल्स</a> <a href="/about">हमारे बारे में</a> <a href="/dealership">डीलर बनें</a></nav>`
  const modelLinks = `<ul>${MODELS.map((x) => `<li><a href="/models/${x.slug}">${esc(x.name)} (${esc(x.nameHi)}) — ${esc(x.desc)}</a></li>`).join('')}</ul>`
  const branches = `<ul>${BRANCHES.map((b) => `<li>${esc(b.town)}: ${esc(b.address ?? 'पता जानने के लिए कॉल करें')} — <a href="tel:+91${b.phone}">${esc(b.phone)}</a></li>`).join('')}</ul>`

  let main
  if (model) {
    const specs = (model.specs ?? []).map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')
    main = `<h1>${esc(model.name)} (${esc(model.nameHi)}) E-Rickshaw</h1><p>${esc(model.desc)}</p><ul>${model.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>${
      specs ? `<table>${specs}</table>` : ''
    }<img src="${model.img}" alt="${esc(model.name)} e-Rickshaw" width="600" height="600" /><h2>और मॉडल्स</h2>${modelLinks}`
  } else if (path === '/models') {
    main = `<h1>Badshah e-Rickshaw की पूरी रेंज</h1><p>${esc(m.description)}</p>${modelLinks}`
  } else if (path === '/') {
    main = `<h1>उरई में e-Rickshaw डीलर — हिंदुस्तान मोटर्स</h1><p>${esc(m.description)}</p><h2>Badshah के मॉडल</h2>${modelLinks}<h2>हमारे शोरूम</h2>${branches}<h2>अक्सर पूछे जाने वाले सवाल</h2>${FAQS.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('')}`
  } else {
    main = `<h1>${esc(m.title.split('|')[0].trim())}</h1><p>${esc(m.description)}</p><p>${esc(COMPANY.legalName)}, ${esc(COMPANY.hqAddress)}</p>${branches}`
  }
  return `${nav}<main>${main}</main>`
}

const template = readFileSync(join(dist, 'index.html'), 'utf8')
// the dev template's default title/description/robots are replaced by per-page ones
const stripped = template
  .replace(/<title>[\s\S]*?<\/title>\s*/, '')
  .replace(/<meta name="description"[^>]*>\s*/, '')

function render(path) {
  return stripped.replace('<!--seo-head-->', headFor(path)).replace('<!--seo-body-->', bodyFor(path))
}

for (const path of ROUTES) {
  const dir = path === '/' ? dist : join(dist, path)
  mkdirSync(dir, { recursive: true })
  writeFileSync(join(dir, 'index.html'), render(path))
}
// unknown URLs on hosts that serve 404.html: still boot the app, never get indexed
writeFileSync(join(dist, '404.html'), render('/').replace('index, follow, max-image-preview:large', 'noindex'))

if (base) {
  const day = new Date().toISOString().slice(0, 10)
  const urls = ROUTES.map((p) => `  <url><loc>${url(p)}</loc><lastmod>${day}</lastmod><priority>${p === '/' ? '1.0' : p.startsWith('/models/') ? '0.7' : '0.8'}</priority></url>`)
  writeFileSync(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`)
}
writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n${base ? `Sitemap: ${base}/sitemap.xml\n` : ''}`)
console.log(`[prerender] ${ROUTES.length} pages written${base ? ` for ${base}` : ''}`)
