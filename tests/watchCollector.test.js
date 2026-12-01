import test from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
import { watchSources, sourceLink, watchTopic } from '../src/lib/watchSources.js';
import { extractUpdates, refreshSource, scheduledSource } from '../src/lib/watchCollector.js';

const source = id => watchSources.find(s => s.id === id);
test('every listed account is scheduled once each cycle', () => {
  assert.equal(new Set(Array.from({length:19},(_,i)=>scheduledSource(i*180000).id)).size,19);
  assert.equal(watchSources.length,19);
});
test('RSS and Atom retain canonical post, searchable description and publication date', () => {
  const xml = '<feed><entry><title>New video</title><link rel="self" href="self"/><link rel="alternate" href="https://www.youtube.com/watch?v=abc"/><published>2026-12-01</published><media:group><media:description>Door knocking Saturday</media:description></media:group></entry></feed>';
  const [entry] = extractUpdates(source('youtube'),xml);
  assert.equal(entry.url,'https://www.youtube.com/watch?v=abc');
  assert.equal(entry.published,'2026-12-01');
  assert.equal(watchTopic(entry.body),'Voter outreach');
  assert.equal(sourceLink(source('youtube'),'https://other.com/watch?v=abc'),null);
  assert.throws(()=>extractUpdates(source('youtube'),'<html>Sign in</html>'));
});
test('account scrapers ignore unrelated links and script text', () => {
  const input = '<a href="/elsewhere/status/123">Someone else</a><a href="/FreeStateNH/status/456">New candidate</a>';
  assert.equal(extractUpdates(source('x-fsp'),input).length,1);
  assert.deepEqual(extractUpdates(source('instagram'),'<html>Sign in</html>'),[]);
  const telegram = '<div data-post="FreeStateNH/456"><div class="tgme_widget_message_text">Canvass <b>Tuesday</b></div></div>';
  assert.equal(extractUpdates(source('telegram'),telegram)[0].body,'Canvass Tuesday');
});
test('repeated checks deduplicate, edits update and a failed source preserves saved entries',async () => {
  const sqlite = new DatabaseSync(':memory:');
  sqlite.exec(readFileSync(new URL('../migrations/0055_source_watch.sql',import.meta.url),'utf8'));
  const db = {prepare:query=>({bind:(...args)=>()=>sqlite.prepare(query).run(...args)}), batch:ops=>ops.forEach(run=>run())};
  const collect = text=>refreshSource(db,source('community'),async()=>'<rss><channel><item><title>Update</title><link>https://community.fsp.org/news</link><description><![CDATA[<p>'+text+'</p>]]></description></item></channel></rss>');
  await collect('Candidate forum');
  await collect('Candidate forum');
  await collect('New endorsement');
  await refreshSource(db,source('community'),async()=>{throw Error('HTTP 403')});
  const items = sqlite.prepare('SELECT * FROM source_watch_items').all();
  assert.equal(items.length,1);
  assert.equal(items[0].topic,'Endorsements');
  assert.equal(items[0].excerpt,'New endorsement');
  assert.equal(sqlite.prepare('SELECT status FROM source_watch_checks').get().status,'HTTP 403');
  sqlite.close();
});
test('endorsement changes surface the affected candidates',async () => {
  const sqlite = new DatabaseSync(':memory:');
  sqlite.exec(readFileSync(new URL('../migrations/0055_source_watch.sql',import.meta.url),'utf8'));
  const db = {
    prepare:query=>({bind:(...args)=>{
      const run = ()=>sqlite.prepare(query).run(...args);
      run.first = ()=>sqlite.prepare(query).get(...args);
      return run;
    }}),
    batch:ops=>ops.forEach(run=>run())
  };
  const collect = name => refreshSource(db,source('nhla'),async () =>
    '<table><tr><td>'+name+'</td><td>State Representative</td></tr></table>');
  await collect('First candidate');
  await collect('Second candidate');
  await collect('Second candidate');
  const {excerpt} = sqlite.prepare('SELECT excerpt FROM source_watch_items').get();
  assert.match(excerpt,/Added or revised: Second candidate/);
  assert.match(excerpt,/Removed or replaced: First candidate/);
  sqlite.close();
});
test('calendar reads public event metadata when the event feed is unavailable', async () => {
  const ops = [];
  const db = {prepare:query=>({bind:(...args)=>({query,args})}),batch:statements=>ops.push(...statements)};
  await refreshSource(db,source('events'),async s=>s.endpoint.includes('feed=') ? '<html>Missing feed</html>' :
    '<script type="application/ld+json">{"@graph":[{"@type":"Event","name":"Canvassing launch","url":"/events/launch","startDate":"2026-12-05"}]}</script>');
  assert.equal(ops[0].args[1],'https://community.fsp.org/events/launch');
  assert.equal(ops[0].args[4],'Voter outreach');
});
