import { readFile, writeFile } from 'node:fs/promises'

const output = new URL('../dist/', import.meta.url)
const siteUrl = process.env.PORTFOLIO_SITE_URL || process.env.CF_PAGES_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`)

if (siteUrl) {
  const url = new URL(siteUrl)
  if (!['https:', 'http:'].includes(url.protocol)) throw new Error('Use an HTTP(S) portfolio URL')
  const base = url.origin
  const page = new URL('index.html', output)
  const html = await readFile(page, 'utf8')
  await writeFile(page, html.replace('</head>', `<link rel="canonical" href="${base}/" />
  <meta property="og:url" content="${base}/" />
  <meta property="og:image" content="${base}/social.png" />
</head>`))
  await writeFile(new URL('sitemap.xml', output), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${base}/</loc></url></urlset>\n`)
  await writeFile(new URL('robots.txt', output), `User-agent: *\nAllow: /\nSitemap: ${base}/sitemap.xml\n`)
} else {
  await writeFile(new URL('robots.txt', output), 'User-agent: *\nAllow: /\n')
  await writeFile(new URL('sitemap.xml', output), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"/>\n')
}

