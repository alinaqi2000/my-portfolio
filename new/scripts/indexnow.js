/**
 * IndexNow — instantly notifies Bing, Yandex, and other participating search
 * engines about new/updated URLs. Runs after `next-sitemap` in postbuild.
 *
 * Skips silently when NEXT_PUBLIC_SITE_URL is still a localhost URL
 * (no point pinging search engines about local dev builds).
 */

const fs = require('fs')
const path = require('path')

// Minimal .env loader — plain node scripts don't get Next.js env injection.
try {
  const envFile = fs.readFileSync(path.join(__dirname, '..', '.env'), 'utf8')
  for (const line of envFile.split('\n')) {
    const match = line.match(/^([A-Z_]+)=(.*)$/)
    if (match && !process.env[match[1]]) process.env[match[1]] = match[2].trim()
  }
} catch {}

const INDEXNOW_KEY = '96020a5e334de6c99f7dd92f1b53f500'
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

async function main() {
  const url = new URL(SITE_URL)

  if (['localhost', '127.0.0.1'].includes(url.hostname)) {
    console.log('[indexnow] localhost build — skipping ping')
    return
  }

  // Parse the generated sitemap for all URLs — with generateIndexSitemap:false
  // everything lands in sitemap.xml; fall back to sitemap-0.xml just in case.
  const candidates = ['sitemap.xml', 'sitemap-0.xml'].map((f) =>
    path.join(__dirname, '..', 'public', f)
  )
  const sitemapPath = candidates.find((p) => fs.existsSync(p))
  if (!sitemapPath) {
    console.log('[indexnow] no sitemap found — skipping')
    return
  }

  const xml = fs.readFileSync(sitemapPath, 'utf8')
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])

  if (!urls.length) {
    console.log('[indexnow] no URLs in sitemap — skipping')
    return
  }

  const payload = {
    host: url.hostname,
    key: INDEXNOW_KEY,
    keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`,
    urlList: urls,
  }

  const endpoints = [
    'https://api.indexnow.org/indexnow',
    'https://www.bing.com/indexnow',
  ]

  for (const endpoint of endpoints) {
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify(payload),
      })
      console.log(`[indexnow] ${endpoint} → ${res.status} (${urls.length} URLs)`)
    } catch (err) {
      console.warn(`[indexnow] ${endpoint} failed: ${err.message}`)
    }
  }
}

main().catch((err) => {
  console.warn(`[indexnow] error: ${err.message}`)
  // Never fail the build over a notification ping
  process.exit(0)
})
