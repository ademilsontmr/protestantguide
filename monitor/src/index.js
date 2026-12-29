// Painel do Protestant Guide. Visitors of the site never reach this Worker; if it stops, the site stays online.
import { run } from './core.js';
import { panel } from './panel.js';

const HEAD = { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex', 'x-frame-options': 'DENY', 'x-content-type-options': 'nosniff', 'referrer-policy': 'same-origin', 'content-security-policy': "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'" };
const digest = async (s) => new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)));

const USER = 'admin'; // phones may type it as "Admin "
/** Basic authentication: the user admin with the password in ADMIN_PASSWORD. */
export async function allowed(request, password) {
  const h = request.headers.get('authorization') ?? '';
  if (!password || password.length < 12 || !h.startsWith('Basic ')) return false;
  let given;
  try { given = new TextDecoder().decode(Uint8Array.from(atob(h.slice(6)), (c) => c.charCodeAt(0))); } catch { return false; }
  const colon = given.indexOf(':'), user = given.slice(0, Math.max(0, colon)).trim().toLowerCase();
  const [a, b] = await Promise.all([digest(`${user}:${given.slice(colon + 1)}`), digest(`${USER}:${password}`)]);
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a[i] ^ b[i];
  return d === 0;
}

export default {
  async scheduled(event, env) {
    const { log } = await run({ kv: env.KV, site: env.SITE, hook: env.DEPLOY_HOOK_URL, t: event.scheduledTime });
    console.log(JSON.stringify(log));
  },
  async fetch(request, env) {
    const url = new URL(request.url);
    if (!['/', '/run'].includes(url.pathname)) return new Response('Not found', { status: 404 });
    if (!env.ADMIN_PASSWORD || env.ADMIN_PASSWORD.length < 12) return new Response('Defina o segredo ADMIN_PASSWORD com pelo menos 12 caracteres.', { status: 503 });
    if (!(await allowed(request, env.ADMIN_PASSWORD))) return new Response('Acesso restrito', { status: 401, headers: { 'www-authenticate': 'Basic realm="Painel do Protestant Guide", charset="UTF-8"', 'cache-control': 'no-store' } });
    if (url.pathname === '/run') {
      if (request.method !== 'POST') return new Response('Use POST', { status: 405 });
      if (request.headers.get('origin') !== url.origin) return new Response('Origem recusada', { status: 403 });
      const build = (await request.formData()).get('build') === '1';
      const { log } = await run({ kv: env.KV, site: env.SITE, hook: env.DEPLOY_HOOK_URL, kind: 'manual', build });
      return new Response(null, { status: 303, headers: { location: `/?m=${encodeURIComponent(log.action)}` } });
    }
    const read = async () => { const r = await fetch(`${env.SITE}/status.json?t=${Date.now()}`, { cf: { cacheTtl: 0 } }); if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.json(); };
    // The weekly comparison with the publisher of the Bible text (.github/workflows/bible.yml).
    const official = async () => { const r = await fetch(`https://raw.githubusercontent.com/${env.REPO}/bible-status/status.json`, { cf: { cacheTtl: 60 } }); if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.json(); };
    const [S, site, bible] = await Promise.all([env.KV.get('state', 'json'), read().then((status) => ({ status }), (e) => ({ status: null, error: e.message })), official().catch((e) => ({ unread: e.message }))]);
    return new Response(panel({ S: S ?? { runs: [], pending: null }, ...site, bible, t: Date.now(), msg: url.searchParams.get('m')?.slice(0, 200), ready: Boolean(env.DEPLOY_HOOK_URL), site: env.SITE }), { headers: HEAD });
  },
};
