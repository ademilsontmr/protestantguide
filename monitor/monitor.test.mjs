// node --test monitor/monitor.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { day, start, today, nextRun, run } from './src/core.js';
import { panel } from './src/panel.js';
import worker, { allowed } from './src/index.js';

const T = (s) => Date.parse(s);
const article = (t, tipo = 'novo') => ({ path: '/prayers/a/', title: '<b>A & B</b>', tipo, date: day(T(t)), t });
const status = (o = {}) => ({ built: '2026-12-28T11:00:00Z', pages: 2, sections: { artigos: 1, anuais: 7, biblia: 1256 }, events: [{ t: '2026-12-28T10:40:00Z', new: true, n: 42, pages: [['/prayers/a/', '<b>A</b>']] }], diario: [], ...o });
const memory = (state = null) => { const kv = { state, get: async () => kv.state, put: async (_, v) => { kv.state = JSON.parse(v); } }; return kv; };
const site = (o = {}, seen = []) => async (u, init) => { seen.push([String(u), init?.method ?? 'GET']); if (o.down) return new Response('x', { status: 500 }); if (u.includes('status.json')) return Response.json(status(o)); return new Response(u.endsWith('.xml') ? '<urlset>' : 'Protestant Guide'); };

test('the day and the hour are of Brasília', () => {
  assert.equal(day(T('2026-12-28T02:30:00Z')), '2026-12-27');
  assert.equal(start(T('2026-12-28T02:30:00Z')), T('2026-12-27T10:00:00Z'));
  assert.equal(start(T('2027-07-01T15:00:00Z')), T('2027-07-01T09:00:00Z')); // daylight saving time in New York
});
test('state of the two articles', () => {
  const s = (t, d = []) => today(d, T(t)).map((x) => x.state).join();
  assert.equal(s('2026-12-28T09:00:00Z'), 'waiting,waiting');
  assert.equal(s('2026-12-28T10:30:00Z'), 'writing,writing');
  assert.equal(s('2026-12-28T12:30:00Z'), 'late,late');
  assert.equal(s('2026-12-28T12:30:00Z', [article('2026-12-28T10:40:00Z'), article('2026-12-28T10:40:00Z', 'melhorado')]), 'published,published');
  assert.equal(s('2026-12-28T12:30:00Z', [article('2026-12-28T10:40:00Z', 'melhorado')]), 'none,published');
  assert.equal(s('2026-12-28T12:30:00Z', [article('2026-12-27T10:40:00Z')]), 'late,late');
  assert.equal(nextRun(T('2026-12-28T09:00:00Z')), T('2026-12-28T10:00:00Z'));
  assert.equal(nextRun(T('2026-12-28T12:00:00Z')), T('2026-12-29T10:00:00Z'));
  assert.equal(nextRun(T('2026-12-28T09:45:00Z'), [article('2026-12-28T09:30:00Z')]), T('2026-12-29T10:00:00Z'));
});
test('a check records errors, and a build ends as published or failed', async () => {
  const kv = memory(), base = { kv, site: 'https://x.test' };
  assert.ok((await run({ ...base, fetcher: site({ down: true }) })).log.errors.length >= 3);
  const seen = [], t = T('2026-12-28T12:00:00Z');
  await run({ ...base, t, hook: 'https://hook.test', build: true, fetcher: site({}, seen) });
  assert.ok(seen.some(([u, m]) => u === 'https://hook.test' && m === 'POST'));
  assert.equal(kv.state.pending, t);
  await run({ ...base, t: t + 6e5, fetcher: site({ built: new Date(t + 3e5).toISOString() }) });
  assert.equal(kv.state.pending, null);
  assert.equal(kv.state.runs[1].result, 'ok');
});
test('the panel escapes titles and works without data', () => {
  const now = T('2026-12-28T12:30:00Z'), base = { t: now, site: 'https://x.test', ready: true };
  const html = panel({ ...base, S: { runs: [{ t: now - 6e5, kind: 'hora', errors: [], action: 'Site no ar' }], pending: null }, status: status({ diario: [article('2026-12-28T10:40:00Z'), article('2026-12-28T10:40:00Z', 'melhorado')] }) });
  assert.ok(!html.includes('<b>A<') && !html.includes('<b>A &') && html.includes('Tudo em dia') && html.includes('e mais 41') && html.includes('2 de 2') && html.includes('07:40'));
  assert.ok(panel({ ...base, S: { runs: [], pending: null }, status: null, error: 'HTTP 500' }).includes('Não consegui ler o site'));
});
test('the panel warns when the Bible text differs or was not checked', () => {
  const now = T('2027-01-04T12:30:00Z'), b = { t: '2027-01-04T11:55:00Z', verses: 31098, changed: 0, examples: [], live: 66, liveBad: [], quotes: [], errors: [] };
  const html = (bible) => panel({ t: now, site: 'https://x.test', ready: true, S: { runs: [{ t: now, kind: 'hora', errors: [], action: 'Site no ar' }], pending: null }, status: status({ diario: [article('2027-01-04T10:40:00Z'), article('2027-01-04T10:40:00Z', 'melhorado')] }), bible });
  assert.ok(html(b).includes('Tudo em dia') && html(b).includes('Todos iguais'));
  const bad = html({ ...b, changed: 1, examples: [{ ref: 'John 3:16', ours: '<b>a</b>', official: 'b' }] });
  assert.ok(bad.includes('1 versículo difere do texto oficial') && bad.includes('John 3:16') && !bad.includes('<b>a</b>'));
  for (const [o, text] of [[{ liveBad: ['john/3'] }, 'capítulo no ar difere'], [{ quotes: ['x'] }, 'citação da Bíblia não bate'], [{ errors: ['HTTP 503'] }, 'não terminou'], [{ t: '2026-12-20T11:55:00Z' }, 'não é conferido desde']]) assert.ok(html({ ...b, ...o }).includes(text), text);
  assert.ok(html({ unread: 'HTTP 404' }).includes('Não consegui ler a conferência'));
});
test('only the user admin with the password opens it', async () => {
  const ask = (p, user = 'admin') => new Request('https://p.test/', p ? { headers: { authorization: `Basic ${btoa(`${user}:${p}`)}` } } : {});
  assert.equal(await allowed(ask('twelve-chars-ok'), 'twelve-chars-ok'), true);
  assert.equal(await allowed(ask('twelve-chars-ok', 'Admin '), 'twelve-chars-ok'), true);
  for (const user of ['', 'x', 'root']) assert.equal(await allowed(ask('twelve-chars-ok', user), 'twelve-chars-ok'), false);
  assert.equal(await allowed(ask('wrong'), 'twelve-chars-ok'), false);
  assert.equal(await allowed(ask('short'), 'short'), false);
  assert.equal((await worker.fetch(ask(), { ADMIN_PASSWORD: 'twelve-chars-ok' })).status, 401);
  assert.equal((await worker.fetch(ask(), {})).status, 503);
});
