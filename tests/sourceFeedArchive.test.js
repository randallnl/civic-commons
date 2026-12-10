import test from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
import { listFeedItems, setSourceArchived } from '../src/lib/sourceFeedArchive.js';
import { refreshSource } from '../src/lib/watchCollector.js';
import { watchSources, sourceLink } from '../src/lib/watchSources.js';

test('archive survives reimport, edits, alternate source links and manual resubmission', async () => {
  const sqlite = new DatabaseSync(':memory:');
  const migrate = file => sqlite.exec(readFileSync(new URL('../migrations/'+file,import.meta.url),'utf8'));
  migrate('0055_source_watch.sql');
  const db = {
    prepare(sql) {
      const stmt = sqlite.prepare(sql);
      return {bind:(...args)=>({
        run:()=>stmt.run(...args), all:async()=>({results:stmt.all(...args)})
      })};
    },
    batch:ops=>ops.forEach(op=>op.run())
  };
  const source = watchSources.find(s=>s.id==='community');
  const url = source.url+'post/';
  const collect = title=>refreshSource(db,source,async()=>`<rss><channel><item><title>${title}</title><link>${url}</link></item></channel></rss>`);
  await collect('Candidate forum');
  migrate('0059_source_feed_archive.sql');
  const list = async view=>(await listFeedItems(db,view,null,1)).map(i=>i.id);
  const [id] = await list('flagged');
  await setSourceArchived(db,id,true);
  await setSourceArchived(db,id,true);
  await collect('Candidate forum');
  await collect('Candidate forum, time updated');
  const insert = sqlite.prepare(`INSERT INTO source_watch_items(source,url,title,excerpt,topic,fingerprint)
    VALUES(?,?,'Candidate forum','','Volunteer flag','manual') ON CONFLICT(source,url) DO NOTHING`);
  assert.equal(insert.run('community',sourceLink(source,url+'?utm_source=copy#share')).changes,0);
  insert.run('events','https://www.community.fsp.org/post');
  assert.deepEqual(await list('all'),[]);
  assert.deepEqual(await list('flagged'),[]);
  assert.equal((await list('archive')).length,2);
  insert.run('community',source.url+'new-post');
  assert.equal((await list('all')).length,1);
  await setSourceArchived(db,id,false);
  assert.deepEqual(await list('archive'),[]);
  assert.ok((await list('flagged')).includes(id));
  sqlite.close();
});
