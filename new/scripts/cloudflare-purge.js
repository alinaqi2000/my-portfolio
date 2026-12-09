/**
 * Cloudflare cache purge — run after deploying fresh content so edge nodes
 * stop serving stale HTML. Supports both auth styles:
 *   - API token  → Authorization: Bearer <token>   (CF_GLOBAL_KEY starting with cfk_ or any scoped token)
 *   - Global key → X-Auth-Key / X-Auth-Email headers
 *
 * Usage: node scripts/cloudflare-purge.js
 * Requires CF_ZONE_ID in .env — find it on the zone's overview page in the
 * Cloudflare dashboard (right sidebar, "Zone ID").
 */

// Minimal .env loader — avoids a dotenv dependency for one script.
const fs = require('fs')
const path = require('path')
try {
  const envFile = fs.readFileSync(path.join(__dirname, '..', '.env'), 'utf8')
  for (const line of envFile.split('\n')) {
    const match = line.match(/^([A-Z_]+)=(.*)$/)
    if (match && !process.env[match[1]]) process.env[match[1]] = match[2].trim()
  }
} catch {}

const ZONE_ID = process.env.CF_ZONE_ID
const KEY = process.env.CF_GLOBAL_KEY
const EMAIL = process.env.CF_EMAIL

async function main() {
  if (!ZONE_ID || !KEY) {
    console.log('[cf-purge] CF_ZONE_ID or CF_GLOBAL_KEY missing — skipping')
    return
  }

  const isToken = KEY.startsWith('cfk_') || KEY.length < 37
  const headers = isToken
    ? { Authorization: `Bearer ${KEY}`, 'Content-Type': 'application/json' }
    : {
        'X-Auth-Key': KEY,
        'X-Auth-Email': EMAIL,
        'Content-Type': 'application/json',
      }

  const res = await fetch(
    `https://api.cloudflare.com/client/v4/zones/${ZONE_ID}/purge_cache`,
    {
      method: 'POST',
      headers,
      body: JSON.stringify({ purge_everything: true }),
    }
  )

  const data = await res.json()
  if (data.success) {
    console.log('[cf-purge] cache purged')
  } else {
    console.warn('[cf-purge] failed:', JSON.stringify(data.errors))
  }
}

main().catch((err) => {
  console.warn(`[cf-purge] error: ${err.message}`)
  process.exit(0)
})
