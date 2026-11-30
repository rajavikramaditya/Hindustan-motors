// SEO copy + structured data for every page. Shared by the React app (updates the
// tab title / meta on navigation) and scripts/prerender.mjs (writes the same tags
// into each page's static HTML at build time, so Google sees them without JS).
// Only facts already on the site are used here — no invented prices or ratings.
import { BRANCHES, COMPANY, MODELS, getModel } from './siteData.js'

export const SITE_NAME = 'Hindustan Motors'

const ORAI = BRANCHES.find((b) => b.town === 'Orai')
const TOWNS = BRANCHES.map((b) => b.town).join(', ')

export const KEYWORDS = [
  'e rickshaw dealer in orai', 'e rickshaw orai', 'electric rickshaw orai', 'battery rickshaw orai',
  'ई रिक्शा उरई', 'ई-रिक्शा डीलर उरई', 'ई रिक्शा ओरई', 'urai e rickshaw',
  'e rickshaw jalaun', 'e rickshaw konch', 'e rickshaw kalpi', 'e rickshaw jhansi', 'e rickshaw madhogarh',
  'ई रिक्शा जालौन', 'ई रिक्शा कोंच', 'ई रिक्शा कालपी', 'ई रिक्शा झांसी',
  'badshah e rickshaw', 'badshah e rickshaw dealer', 'm-power e rickshaw', 'bundelkhand e rickshaw',
  'e rickshaw on emi', 'e rickshaw finance', 'e rickshaw down payment', 'e rickshaw loader',
  'hindustan motors orai', 'हिंदुस्तान मोटर्स उरई',
].join(', ')

export const FAQS = [
  {
    q: 'उरई में e-Rickshaw डीलर कौन सा है?',
    a: `उरई में ${COMPANY.legalName} का शोरूम ${ORAI.address} पर है। हम Badshah व M-Power e-Rickshaw के अधिकृत डीलर हैं। शोरूम से बात करने के लिए ${ORAI.phone} पर कॉल या WhatsApp करें।`,
  },
  {
    q: 'e-Rickshaw की डाउन पेमेंट कितनी है और क्या EMI मिलती है?',
    a: 'डाउन पेमेंट ₹34,999 से शुरू होती है और Affordable EMI पर आसान किस्तों में गाड़ी मिलती है। मॉडल के हिसाब से सटीक कीमत अपने नज़दीकी शोरूम पर कन्फर्म करें।',
  },
  {
    q: 'क्या RTO रजिस्ट्रेशन और सर्विस की सुविधा मिलती है?',
    a: 'जी हाँ। RTO रजिस्ट्रेशन की पूरी प्रक्रिया हमारी टीम करवाती है। खरीद के बाद 3 महीने फ्री सर्विस (ऑयल सहित) और हर गाड़ी पर 1 महीने की गारंटी मिलती है।',
  },
  {
    q: 'Badshah के कौन-कौन से मॉडल उपलब्ध हैं?',
    a: `हमारे पास ${MODELS.map((m) => m.name).join(', ')} उपलब्ध हैं — पैसेंजर से लेकर माल ढुलाई (लोडर) तक। हर मॉडल की लाइव डेमो शोरूम पर देखी जा सकती है।`,
  },
  {
    q: 'आपके शोरूम किन शहरों में हैं?',
    a: `हमारे ${BRANCHES.length} शोरूम बुंदेलखंड में हैं: ${TOWNS}। मुख्यालय कोंच (ज़िला जालौन) में है।`,
  },
  {
    q: 'क्या मैं अपने क्षेत्र में डीलर पॉइंट खोल सकता हूँ?',
    a: `जी हाँ। फाइनेंस और रजिस्ट्रेशन सपोर्ट के साथ आप हमारा डीलर पॉइंट खोल सकते हैं। डीलरशिप के लिए ${COMPANY.customerCareNumber} पर बात करें।`,
  },
]

const HOME_TITLE = 'ई-रिक्शा डीलर उरई (Orai) | Hindustan Motors — Badshah E-Rickshaw'

const PAGES = {
  '/': {
    title: HOME_TITLE,
    description: `उरई, कोंच, कालपी, जालौन व झांसी में Badshah e-Rickshaw के अधिकृत डीलर — Hindustan Motors। ₹34,999 से डाउन पेमेंट, आसान EMI, RTO रजिस्ट्रेशन और 3 महीने फ्री सर्विस। बुंदेलखंड में ${BRANCHES.length} शोरूम।`,
  },
  '/models': {
    title: 'Badshah E-Rickshaw के सभी मॉडल — उरई, जालौन | Hindustan Motors',
    description: `Badshah e-Rickshaw के सभी ${MODELS.length} मॉडल — ${MODELS.map((m) => m.name).join(', ')}। फोटो, फीचर्स व कलर देखें और उरई के शोरूम से डेमो लें।`,
  },
  '/about': {
    title: 'हमारे बारे में | Hindustan Motors, Konch — Badshah अधिकृत डीलर',
    description: `${COMPANY.legalName} — बुंदेलखंड में ${BRANCHES.length} शोरूम के साथ Badshah व M-Power e-Rickshaw के अधिकृत डीलर व डिस्ट्रीब्यूटर। मुख्यालय कोंच, ज़िला जालौन।`,
  },
  '/dealership': {
    title: 'e-Rickshaw डीलरशिप — अपना डीलर पॉइंट खोलें | Hindustan Motors',
    description: 'बुंदेलखंड में 11 शोरूम के भरोसे के साथ अपने क्षेत्र में Badshah e-Rickshaw डीलर पॉइंट खोलें — फाइनेंस, RTO रजिस्ट्रेशन और सर्विस बैकअप के साथ।',
  },
}

export const ROUTES = ['/', '/models', '/about', '/dealership', ...MODELS.map((m) => `/models/${m.slug}`)]

export function pageMeta(path) {
  const model = path.startsWith('/models/') ? getModel(path.slice('/models/'.length)) : null
  if (model) {
    return {
      title: `${model.name} (${model.nameHi}) E-Rickshaw — उरई, जालौन | Hindustan Motors`,
      description: `${model.name} e-Rickshaw — ${model.desc} ${model.highlights.join(', ')}। ₹34,999 से डाउन पेमेंट व आसान EMI। उरई शोरूम पर डेमो लें।`,
      image: model.img,
    }
  }
  return { ...(PAGES[path] ?? PAGES['/']), image: '/models/lineup.jpg' }
}

const abs = (base, p) => (base ? `${base}${p}` : p)
const tel = (n) => `+91${String(n).replace(/\D/g, '').slice(-10)}`

function branchLd(base, b) {
  return {
    '@type': 'AutoDealer',
    '@id': abs(base, `/#showroom-${b.town.toLowerCase()}`),
    name: `${COMPANY.legalName} — ${b.town}`,
    brand: COMPANY.brands.map((name) => ({ '@type': 'Brand', name })),
    telephone: tel(b.phone),
    address: {
      '@type': 'PostalAddress',
      ...(b.address ? { streetAddress: b.address } : {}),
      addressLocality: b.town,
      addressRegion: 'Uttar Pradesh',
      addressCountry: 'IN',
    },
    parentOrganization: { '@id': abs(base, '/#organization') },
  }
}

// base = absolute site origin ('' when unknown, then URLs stay relative)
export function jsonLd(path, base = '') {
  const org = {
    '@type': 'Organization',
    '@id': abs(base, '/#organization'),
    name: COMPANY.legalName,
    url: abs(base, '/'),
    logo: abs(base, '/logo-hm.png'),
    telephone: tel(COMPANY.customerCareNumber),
    taxID: COMPANY.gstin,
    founder: { '@type': 'Person', name: COMPANY.founderName },
    areaServed: BRANCHES.map((b) => b.town),
  }

  if (path === '/') {
    return [
      { '@context': 'https://schema.org', '@graph': [org, ...BRANCHES.map((b) => branchLd(base, b))] },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
    ]
  }

  const model = path.startsWith('/models/') ? getModel(path.slice('/models/'.length)) : null
  if (model) {
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: `${model.name} E-Rickshaw`,
        brand: { '@type': 'Brand', name: model.brand },
        description: model.desc,
        image: model.gallery.map((g) => abs(base, g)),
        category: 'Electric Rickshaw',
        color: model.colors?.map((c) => c.name),
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'होम', item: abs(base, '/') },
          { '@type': 'ListItem', position: 2, name: 'मॉडल्स', item: abs(base, '/models') },
          { '@type': 'ListItem', position: 3, name: model.name, item: abs(base, path) },
        ],
      },
    ]
  }

  return [{ '@context': 'https://schema.org', ...org }]
}
