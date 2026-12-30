// The panel: today's articles, pages created or changed, and the health of the site.
import { day, nextRun, today } from './core.js';
import { CSS } from './style.js';

const TZ = 'America/Sao_Paulo', DAY = 864e5;
const ROUTINES = 'https://claude.ai/code/routines', ACTIONS = 'https://github.com/ademilsontmr/protestantguide/actions';
const e = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const link = (u, text) => (/^https:\/\//.test(u ?? '') ? `<a href="${e(u)}" target="_blank" rel="noopener noreferrer">${e(text)}</a>` : e(text));
const format = (o, timeZone = TZ) => { const f = new Intl.DateTimeFormat('pt-BR', { timeZone, ...o }); return (t) => f.format(new Date(t)); };
const clock = format({ hour: '2-digit', minute: '2-digit' }), date = format({ day: '2-digit', month: '2-digit' });
// Days without a time (publishing dates) are read at noon UTC, so no time zone can move them.
const weekday = format({ weekday: 'short' }, 'UTC'), longDay = format({ weekday: 'long', day: 'numeric', month: 'long' }, 'UTC');
const noon = (iso) => Date.parse(`${iso}T12:00:00Z`);
const when = (t) => (t ? `${date(t)}, ${clock(t)}` : 'Nunca');
const n = (v) => (v == null ? '–' : v.toLocaleString('pt-BR'));
const plural = (v, one, many) => `${n(v)} ${v === 1 ? one : many}`;
const counts = (a, b) => [a && plural(a, 'nova', 'novas'), b && plural(b, 'atualizada', 'atualizadas')].filter(Boolean).join(' · ');

/** "há 3 h", "em 40 min". */
function relative(t, now) {
  const m = Math.round(Math.abs(now - t) / 6e4);
  const text = m < 60 ? `${m} min` : m < 48 * 60 ? `${Math.round(m / 60)} h` : `${Math.round(m / 1440)} dias`;
  return t > now ? `em ${text}` : `há ${text}`;
}
const table = (head, rows, empty) =>
  rows.length
    ? `<div class="box scroll"><table><thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map((cells) => `<tr>${cells.map((c, i) => `<td data-label="${head[i]}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
    : `<p class="box empty">${empty}</p>`;
const button = (text, { build, off } = {}) => `<form method="post" action="/run">${build ? '<input type="hidden" name="build" value="1">' : ''}<button${off ? ' disabled' : ''}>${text}</button></form>`;

/** Pages created or updated in the last 7 days, by day. Each event is one publication, with its time. */
function pagesSection({ events, site, now }) {
  const base = noon(day(now));
  const days = Array.from({ length: 7 }, (_, i) => base - (6 - i) * DAY).map((t) => {
    const key = new Date(t).toISOString().slice(0, 10), list = events.filter((x) => day(Date.parse(x.t)) === key);
    const total = (isNew) => list.filter((x) => x.new === isNew).reduce((s, x) => s + x.n, 0);
    return { t, key, list, a: total(true), b: total(false) };
  });
  const most = Math.max(1, ...days.map((d) => d.a + d.b));
  const chart = days.map(({ t, key, a, b }) => {
    const bar = (v, kind) => (v ? `<i class="${kind}" style="height:${Math.max(4, Math.round((v / most) * 72))}px"></i>` : '');
    const label2 = `${key.slice(8)}/${key.slice(5, 7)}`;
    const body = `<b>${n(a + b)}</b><span class="bars">${bar(a, 'new')}${bar(b, 'upd')}</span><small>${e(weekday(t).replace('.', ''))}<br>${label2}</small>`;
    const label = `${label2}: ${plural(a, 'página nova', 'páginas novas')}, ${plural(b, 'atualização', 'atualizações')}`;
    return a + b ? `<a href="#d${key}" aria-label="${label}">${body}</a>` : `<span role="img" aria-label="${label}">${body}</span>`;
  }).join('');
  const publication = (x) => {
    const more = x.n - x.pages.length;
    const pages = `<ul>${x.pages.map(([path, title]) => `<li>${link(site + path, title)}<small>${e(path)}</small></li>`).join('')}${more > 0 ? `<li class="more">e mais ${n(more)}</li>` : ''}</ul>`;
    return `<li class="ev ${x.new ? 'is-new' : 'is-upd'}" style="grid-template-columns:6.4rem minmax(0,1fr)"><span><span class="tag ${x.new ? 'new' : 'upd'}">${x.new ? 'Nova' : 'Atualizada'}</span><br><small>${clock(Date.parse(x.t))}</small></span><div class="pages">${x.n > 5 ? `<details><summary>${n(x.n)} páginas</summary>${pages}</details>` : pages}</div></li>`;
  };
  const list = [...days].reverse().filter((d) => d.list.length).map((d, i) => `<details class="box day" id="d${d.key}"${i ? '' : ' open'}><summary><b>${e(longDay(d.t))}</b><span>${counts(d.a, d.b)}</span></summary><section><ul class="evs">${d.list.map(publication).join('')}</ul></section></details>`).join('');
  const sum = (k) => days.reduce((s, d) => s + d[k], 0);
  return { a: sum('a'), b: sum('b'), html: `<h2 id="paginas">Páginas do robô nos últimos 7 dias</h2><p class="sub">Com a hora de cada publicação. ${plural(sum('a'), 'página nova', 'páginas novas')} e ${plural(sum('b'), 'atualização', 'atualizações')}.</p>
<div class="box"><p class="legend"><i class="new"></i>Novas <i class="upd"></i>Atualizadas</p><div class="chart" style="grid-template-columns:repeat(7,minmax(0,1fr))">${chart}</div></div>
${list ? `<fieldset class="filter"><legend>Mostrar</legend><label><input type="radio" name="f" id="f-all" checked>Todas</label><label><input type="radio" name="f" id="f-new">Novas</label><label><input type="radio" name="f" id="f-upd">Atualizadas</label></fieldset>${list}` : '<p class="box empty">Nenhuma página criada ou atualizada nos últimos 7 dias.</p>'}` };
}

const STATES = { published: ['new', 'Publicado'], writing: ['upd', 'Em produção'], late: ['red', 'Atrasado'], skipped: ['', 'Pulado'], waiting: ['', 'Aguardando'], none: ['', 'Sem publicação hoje'] };

/** The Bible of the site against its publisher, eBible.org (scripts/check-bible.mjs). */
function bibleSection(b) {
  const run = link(`${ACTIONS}/workflows/bible.yml`, 'Ver no GitHub');
  if (!b?.t) return `<h2 id="texto">Texto da Bíblia</h2><p class="box empty">Ainda não há resultado da conferência. ${run}</p>`;
  const rows = b.examples.map((x) => [`<b>${e(x.ref)}</b>`, e(x.ours || '–'), e(x.official || '–')]);
  const more = [b.liveBad.length && `Capítulos diferentes no ar: ${e(b.liveBad.join(', '))}.`, b.quotes.length && `Citações que não batem com o texto: ${e(b.quotes.join(' · '))}.`].filter(Boolean);
  return `<h2 id="texto">Texto da Bíblia</h2><p class="sub">${n(b.verses)} versículos comparados com o editor oficial, eBible.org, toda segunda-feira. ${b.changed ? `${plural(b.changed, 'diferente', 'diferentes')}.` : b.errors.length ? '' : 'Todos iguais.'} Última conferência: ${when(Date.parse(b.t))}. ${run}</p>${more.map((x) => `<p class="sub">${x}</p>`).join('')}${rows.length ? table(['Versículo', 'No site', 'No texto oficial'], rows, '') : ''}`;
}

export function panel({ S, status, error, bible, t: now, msg, ready, site }) {
  const runs = S.runs, last = runs[0], off = Boolean(S.pending);
  const slots = status ? today(status.diario, now, status.pulados) : [], done = slots.filter((s) => s.article).length;
  const pages = status && pagesSection({ events: status.events, site, now });
  const outcome = runs.find((r) => r.result && r.result !== 'publicando');
  const alerts = [
    error && `Não consegui ler o site: ${e(error)}`,
    slots.some((s) => s.state === 'late') && `Os artigos de hoje, previstos para ${clock(slots[0].start)}, não chegaram. ${link(ROUTINES, 'Ver a tarefa')} · ${link(ACTIONS, 'Ver o robô no GitHub')}`,
    !last && 'A primeira verificação ainda não rodou.',
    last && now - last.t > 3 * 36e5 && `A verificação de hora em hora está atrasada. A última foi ${relative(last.t, now)}.`,
    last?.errors.length > 0 && `A última verificação encontrou: ${e(last.errors.join('; '))}`,
    outcome?.result === 'falhou' && `A publicação pedida em ${when(outcome.t)} não chegou ao site. Veja o erro no Cloudflare Pages.`,
    bible?.unread && `Não consegui ler a conferência do texto da Bíblia: ${e(bible.unread)}`,
    bible?.changed > 0 && `${plural(bible.changed, 'versículo difere', 'versículos diferem')} do texto oficial. <a href="#texto">Ver</a>`,
    bible?.liveBad?.length > 0 && `${plural(bible.liveBad.length, 'capítulo no ar difere', 'capítulos no ar diferem')} do texto do projeto. <a href="#texto">Ver</a>`,
    bible?.quotes?.length > 0 && `${plural(bible.quotes.length, 'citação da Bíblia não bate', 'citações da Bíblia não batem')} com o texto. <a href="#texto">Ver</a>`,
    bible?.errors?.length > 0 && `A conferência do texto da Bíblia não terminou: ${e(bible.errors.join('; '))}`,
    bible?.t && now - Date.parse(bible.t) > 9 * DAY && `O texto da Bíblia não é conferido desde ${when(Date.parse(bible.t))}.`,
    !ready && 'O botão "Publicar de novo" não está ligado: falta o segredo DEPLOY_HOOK_URL.',
  ].filter(Boolean);
  const kpi = (label, value, note, bad) => `<div${bad ? ' class="bad"' : ''}><span>${label}</span><b>${value}</b><small>${note}</small></div>`;
  const fold = (title, body) => `<details class="box fold"><summary>${title}</summary>${body}</details>`;
  const next = nextRun(now, status?.diario);
  const sections = status?.sections;
  const content = sections && [['Artigos', sections.artigos, 'Um novo por dia'], ['Páginas que mudam de ano', sections.anuais, 'O robô renova entre outubro e novembro'], ['Bíblia', sections.biblia, 'Conferida toda segunda-feira']];

  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Painel do Protestant Guide</title><style>${CSS}</style></head>
<body><header><div class="in"><div><h1>Painel do Protestant Guide</h1><p>Horários de Brasília</p></div><nav>${button('Verificar agora')}${link(site, 'Abrir o site')}</nav></div></header><main>
${msg ? `<p class="info" role="status">${e(msg)}</p>` : ''}${off ? `<p class="info">Uma publicação está em andamento desde ${when(S.pending)}.</p>` : ''}
<div class="state${alerts.length ? ' bad' : ''}" role="status">${alerts.length ? `Precisa de atenção<ul>${alerts.map((a) => `<li>${a}</li>`).join('')}</ul>` : 'Tudo em dia. Nada precisa da sua revisão.'}</div>
<div class="box kpis">${kpi('Artigos de hoje', status ? `${done} de ${slots.length}` : '–', status ? 'Um novo e um melhorado' : 'Sem dados do site', slots.some((s) => s.state === 'late'))}${kpi('Próxima publicação', relative(next, now), when(next))}${kpi('Mudanças em páginas, 7 dias', pages ? n(pages.a + pages.b) : '–', pages ? counts(pages.a, pages.b) || 'Nenhuma' : 'Sem dados do site')}${kpi('Última verificação', last ? relative(last.t, now) : 'Nunca', last ? `${when(last.t)}, ${e(last.action.toLowerCase())}` : 'Ainda não rodou', last?.errors.length)}</div>
<h2>Artigos de hoje</h2>${table(['Tipo', 'Situação', 'Artigo'], slots.map((s) => { const [kind, text] = STATES[s.state]; return [`<b>${s.name}</b><br><small>${clock(s.start)}</small>`, `<span class="tag ${kind}">${text}</span>`, s.article ? `${link(`${site}${s.article.path}`, s.article.title)}<br><small>${when(Date.parse(s.article.t))}</small>` : s.skip ? `${e(s.skip.assunto)}<br><small>${e(s.skip.motivo)}</small>` : '–']; }), 'Aparece quando o site responder.')}
<p class="sub" style="margin-top:.8rem">${link(ROUTINES, 'Tarefa que escreve')} · ${link(ACTIONS, 'Robô que confere e publica')}</p>
${pages?.html ?? ''}
${bibleSection(bible)}
<h2>Conteúdo do site</h2><p class="sub">${n(status?.pages)} páginas no mapa do site. Última publicação: ${when(status && Date.parse(status.built))}.</p>${table(['Seção', 'Páginas', 'Validade'], (content ?? []).map(([a, b, c]) => [`<b>${a}</b>`, n(b), c]), 'Aparece quando o site responder.')}
<div style="margin-top:.8rem">${button('Publicar de novo', { build: true, off: off || !ready })}</div>
${fold(`Artigos do robô (${status?.diario.length ?? 0})`, table(['Quando', 'Tipo', 'Artigo'], (status?.diario ?? []).map((a) => [when(Date.parse(a.t)), `<span class="tag ${a.tipo === 'novo' ? 'new' : 'upd'}">${a.tipo === 'novo' ? 'Novo' : a.year ? `Renovado para ${a.year}` : 'Melhorado'}</span>`, link(`${site}${a.path}`, a.title)]), 'Nenhum ainda.'))}
${fold(`Pulados pelo robô (${status?.pulados?.length ?? 0})`, table(['Quando', 'Tipo', 'Assunto e motivo'], (status?.pulados ?? []).map((x) => [when(Date.parse(x.t)), x.tipo === 'novo' ? 'Artigo novo' : 'Melhoria', `${e(x.assunto)}<br><small>${e(x.motivo)}</small>`]), 'Nenhum. Quando o robô não consegue confirmar um texto, ele não publica e o motivo aparece aqui.'))}
${fold(`Últimas verificações (${Math.min(runs.length, 25)})`, table(['Quando', 'Tipo', 'Resultado', 'Erros'], runs.slice(0, 25).map((r) => [when(r.t), r.kind === 'manual' ? 'Manual' : 'De hora em hora', `${r.result ? `<span class="tag ${{ ok: 'new', falhou: 'red' }[r.result] ?? 'upd'}">${e(r.result === 'ok' ? 'publicado' : r.result)}</span> ` : ''}${e(r.action)}`, e(r.errors.join('; ') || '–')]), 'Ainda não rodou.'))}
<footer>Verificação automática de hora em hora.</footer></main></body></html>`;
}
