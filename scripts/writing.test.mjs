import test from 'node:test';
import assert from 'node:assert/strict';
import { findHabits, languageProblems } from './natural-language.mjs';
import { factProblems, needsProof, tokensOf } from './facts.mjs';

const kinds = (...p) => findHabits(p).map((h) => h.kind);
test('a text made of slogans is refused, and its plain version is not', () => {
  const bad = "Catholics approaching Christmas solemnity and octave home prayer need clarity before sentiment. Stephen's blood follows Bethlehem's song. The Roman Rite already orders the season; home prayer should echo the altar, not compete with it.";
  for (const kind of ['opening', 'slogan', 'maxim', 'empty', 'contrast']) assert.ok(kinds(bad).includes(kind), kind);
  assert.deepEqual(languageProblems(['The day after Christmas the vestments are red, because December 26 is the feast of St. Stephen, the first Christian to be killed for his faith. As he was being stoned he prayed for the men who were killing him (Acts 7), as Jesus had done on the cross.']), []);
});
test('prayers may be short and repeated; sentences about God are not prayers', () => {
  assert.deepEqual(kinds('Lord, heal me. Hold me close. Lead me home. Amen.', 'Heavenly Father, guard us. Lead my family. Keep us safe.'), []);
  assert.deepEqual(kinds('Jesus went up. Peter followed him. John stayed behind. Then all of them came down from the mountain together and went on.'), ['staccato']);
});
test('what needs a proof', () => {
  assert.deepEqual([...tokensOf('Luther wrote in 1520, and Article 9 and Question 45 agree (John 3:16).').keys()].sort(), ['1520', 'Article 9', 'Question 45']);
  for (const s of ['In 2027 Easter is March 28.', 'Read it aloud with your children.', 'See what Baptists believe about it.', 'Ask your pastor.']) assert.ok(!needsProof(s), s);
  for (const s of ['Baptists teach that baptism follows faith.', 'Protestants reject purgatory.', 'About 40 percent agree.', 'Luther wrote many hymns.', 'Year | 1529']) assert.ok(needsProof(s), s);
});

const url = 'https://example.org/confession';
const SOURCE = '<p>Article IX. Of Baptism they teach that it is necessary to salvation, and that children are to be baptized. The Reformation churches, Protestants of 1529, protested at Speyer.</p>';
const check = async (text, facts, o = {}) => {
  const real = globalThis.fetch;
  globalThis.fetch = async (u) => (String(u) === url ? new Response(SOURCE, { headers: { 'content-type': 'text/html' } }) : new Response('no', { status: 403 }));
  try { return (await factProblems({ paragraphs: [text], facts, ...o })).problems.join('\n'); } finally { globalThis.fetch = real; }
};
const augsburg = { source: url, evidence: 'Of Baptism they teach that it is necessary to salvation, and that children are to be baptized', scope: 'one church or confession' };
test('the teaching of one church cannot be told as the teaching of all', async () => {
  const wrong = 'Protestants teach that children are to be baptized.', right = 'Lutherans teach that children are to be baptized (Augsburg Confession, Article 9).', nobody = 'The rule was set in the sixteenth century.';
  assert.match(await check(wrong), /no list of facts/);
  assert.match(await check(wrong, [{ ...augsburg, claim: wrong }]), /scope is "one church or confession"/);
  assert.match(await check(wrong, [{ ...augsburg, claim: wrong, scope: 'Protestants in general' }]), /the evidence does not/);
  assert.match(await check(nobody, [{ ...augsburg, claim: nobody }]), /must say which/);
  assert.equal(await check(right, [{ ...augsburg, claim: right }]), '');
});
test('invented words and quotations, sites of quotations and closed pages prove nothing', async () => {
  const a = 'Lutherans teach that children are to be baptized.', q = 'Luther said: "Here I stand, I can do no other."';
  assert.match(await check(a, [{ ...augsburg, claim: a, evidence: 'baptism is only for adults who believe' }]), /these words are not in/);
  assert.match(await check(q, [{ ...augsburg, claim: q }]), /quotation is not in its source/);
  for (const source of ['https://en.wikipedia.org/wiki/X', 'https://www.goodreads.com/quotes/1']) assert.match(await check(a, [{ ...augsburg, claim: a, source }]), /is not a source/);
  assert.match(await check(a, [{ ...augsburg, claim: a, source: 'https://closed.org/x' }]), /could not be read/);
});
test('our Bible is a source; old sentences and compared Scripture need no proof', async () => {
  const s = 'John says that "God so loved the world" before he speaks of judgment.';
  assert.equal(await check(s, [{ claim: s, source: '/bible/john/3/', evidence: 'For God so loved the world', scope: 'meaning of the text' }]), '');
  assert.equal(await check('Luther died in 1546.', undefined, { before: ['Luther died in 1546.'] }), '');
});
test('the proof must tell the same event', async () => {
  const founded = 'Luther founded the church of 1529.';
  assert.match(await check(founded, [{ ...augsburg, claim: founded, evidence: 'Protestants of 1529, protested at Speyer' }]), /do not tell the foundation/);
});
