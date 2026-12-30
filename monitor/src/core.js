// Decisions of the monitor, free of Cloudflare specifics so they can be tested anywhere (monitor/monitor.test.mjs).
const MIN = 6e4, H = 60 * MIN;
export const KEEP = 60, BUILD_TIMEOUT = 40 * MIN;
export const HOUR = 5; // New York, as in the scheduled task
export const LATE = 120 * MIN; // writing, checks and publishing take less than this

/** Day in Brasília (UTC-3 all year: Brazil has no daylight saving time). */
export const day = (t) => new Date(t - 3 * H).toISOString().slice(0, 10);
const NY_HOUR = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', hour: 'numeric', hourCycle: 'h23' });
/** HOUR o'clock in New York on a date, in standard or daylight saving time. */
const at = (date) => { const x = Date.parse(`${date}T${String(HOUR + 5).padStart(2, '0')}:00:00Z`); return x - (Number(NY_HOUR.format(x)) - HOUR) * H; };
/** The moment the robot starts on the day of t. */
export const start = (t) => at(day(t));

/** Today's two articles: published, skipped (the robot left it out and said why), waiting, writing (the hour has come), late, or none (the robot found no new subject). */
export function today(diario, t, pulados = []) {
  const done = diario.filter((a) => day(Date.parse(a.t)) === day(t)), s = start(t);
  return [['novo', 'Artigo novo'], ['melhorado', 'Artigo melhorado']].map(([tipo, name]) => {
    const article = done.find((a) => a.tipo === tipo) ?? null;
    const skip = article ? null : pulados.find((x) => x.tipo === tipo && day(Date.parse(x.t)) === day(t)) ?? null;
    const state = article ? 'published' : skip ? 'skipped' : t < s ? 'waiting' : done.length && t > Date.parse(done[0].t) + 30 * MIN ? 'none' : t < s + LATE ? 'writing' : 'late';
    return { tipo, name, start: s, article, skip, state };
  });
}
/** The next time the robot starts; tomorrow when today's articles are already out. */
export function nextRun(t, diario = []) { const s = start(t); return s > t && !diario.some((a) => day(Date.parse(a.t)) === day(t)) ? s : start(s + 24 * H); }

/** One check: is the site online and does its newest article open? Asks for a new build when `build` is true. */
export async function run({ kv, site, hook, t = Date.now(), fetcher = fetch, kind = 'hora', build = false }) {
  const S = (await kv.get('state', 'json')) ?? { runs: [], pending: null };
  const log = { t, kind, errors: [], action: 'Site no ar' };
  let status = null;
  const open = async (path) => { const r = await fetcher(site + path, { cf: { cacheTtl: 0 } }); if (!r.ok) throw new Error(`HTTP ${r.status}`); return r; };
  const attempt = async (name, f) => { try { await f(); } catch (e) { log.errors.push(`${name}: ${e.message}`); } };
  await Promise.all([
    attempt('Página inicial', async () => { if (!(await (await open('/')).text()).includes('Protestant Guide')) throw new Error('conteúdo inesperado'); }),
    attempt('Mapa do site', async () => { if (!(await (await open('/sitemap.xml')).text()).includes('<urlset')) throw new Error('conteúdo inesperado'); }),
    attempt('Dados do site', async () => { status = await (await open(`/status.json?t=${t}`)).json(); }),
  ]);
  const newest = status?.diario.find((a) => a.tipo === 'novo');
  if (newest) await attempt(newest.title, async () => { await (await open(newest.path)).body?.cancel?.(); });
  if (S.pending) {
    const r = S.runs.find((x) => x.t === S.pending), ok = Date.parse(status?.built) > S.pending;
    if (ok || t - S.pending > BUILD_TIMEOUT) { if (r) r.result = ok ? 'ok' : 'falhou'; S.pending = null; }
  }
  if (log.errors.length) log.action = 'Encontrou problemas';
  if (build) {
    if (S.pending) log.action = 'Uma publicação já está em andamento';
    else if (!hook) { log.errors.push('Falta o segredo DEPLOY_HOOK_URL'); log.action = 'Não consegui pedir a publicação'; }
    else try { const r = await fetcher(hook, { method: 'POST' }); if (!r.ok) throw new Error(`HTTP ${r.status}`); S.pending = t; log.result = 'publicando'; log.action = 'Publicação pedida'; } catch (e) { log.errors.push(`Publicação: ${e.message}`); log.action = 'Não consegui pedir a publicação'; }
  }
  S.runs = [log, ...S.runs].slice(0, KEEP); await kv.put('state', JSON.stringify(S));
  return { state: S, log, status };
}
