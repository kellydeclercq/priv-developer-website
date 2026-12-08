/**
 * Lists or adds the domains allowed to use Firebase sign-in ("authorized domains").
 *
 *   yarn auth:domains                     → list them
 *   yarn auth:domains add example.com     → add one (without https://)
 *
 * Uses the same service account key as the seed script (GOOGLE_APPLICATION_CREDENTIALS).
 */
import { applicationDefault } from 'firebase-admin/app'

function fail(message: string): never {
  console.error(`\n✖ ${message}\n`)
  process.exit(1)
}

const projectId = process.env.VITE_FIREBASE_PROJECT_ID
if (!projectId) fail('VITE_FIREBASE_PROJECT_ID is not set. Add it to .env.local.')
if (!process.env.GOOGLE_APPLICATION_CREDENTIALS) {
  fail('GOOGLE_APPLICATION_CREDENTIALS is not set. See the seed instructions in the README.')
}

const [command, rawDomain] = process.argv.slice(2)
const url = `https://identitytoolkit.googleapis.com/admin/v2/projects/${projectId}/config`
const { access_token } = await applicationDefault().getAccessToken()
const headers = { Authorization: `Bearer ${access_token}`, 'Content-Type': 'application/json' }

async function request(method: string, target: string, body?: unknown) {
  const res = await fetch(target, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  })
  const json = (await res.json()) as {
    authorizedDomains?: string[]
    error?: { message?: string }
  }
  if (!res.ok) fail(`Firebase answered ${res.status}: ${json.error?.message ?? 'unknown error'}`)
  return json as { authorizedDomains: string[] }
}

const { authorizedDomains } = await request('GET', url)

if (!command) {
  console.log(`Authorized domains for "${projectId}":\n  ${authorizedDomains.join('\n  ')}`)
} else if (command === 'add' && rawDomain) {
  // Accept a pasted URL too: keep only the host name.
  const domain = rawDomain
    .replace(/^https?:\/\//, '')
    .replace(/\/.*$/, '')
    .toLowerCase()
  if (authorizedDomains.includes(domain)) {
    console.log(`✔ ${domain} is already authorized.`)
  } else {
    const updated = await request('PATCH', `${url}?updateMask=authorizedDomains`, {
      authorizedDomains: [...authorizedDomains, domain],
    })
    console.log(
      `✔ Added ${domain}. Authorized domains now:\n  ${updated.authorizedDomains.join('\n  ')}`,
    )
  }
} else {
  fail('Usage: yarn auth:domains [add <domain>]')
}
