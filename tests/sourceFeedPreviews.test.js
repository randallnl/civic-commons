import test from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {readFileSync} from 'node:fs';
import {sourcePreview,previewImageUrl,feedMetadata,feedDate} from '../src/lib/sourceFeedPreviewDisplay.js';
import {loadSourcePreview,sourcePreviewHandler} from '../src/lib/sourceFeedPreviews.js';

function fixture(t){const sql=new DatabaseSync(':memory:');t.after(()=>sql.close());sql.exec(readFileSync(new URL('../migrations/0055_source_watch.sql',import.meta.url),'utf8'));sql.exec(`CREATE TABLE link_previews(url TEXT PRIMARY KEY,preview_title TEXT,preview_description TEXT,preview_image_url TEXT,preview_fetched_at TEXT);INSERT INTO source_watch_items(id,source,url,title,excerpt,topic,fingerprint) VALUES(1,'community','https://community.fsp.org/news','Collected title','Collected excerpt','Candidates and elections','original');`);const db={prepare(query){let args=[];return {bind(...v){args=v;return this},async first(){return sql.prepare(query).get(...args)||null},async run(){return sql.prepare(query).run(...args)}}}};return {sql,db};}
const missing=async()=>new Map();

test('preview presentation normalizes metadata and rejects script, local, and credential-bearing image URLs',()=>{
 const p=sourcePreview({title:'  A useful\n title ',description:'Public description',imageUrl:'https://images.example.org/photo.jpg',extra:'ignored'});
 assert.deepEqual(p,{title:'A useful title',description:'Public description',imageUrl:'https://images.example.org/photo.jpg'});
 for(const url of ['javascript:alert(1)','data:image/svg+xml,xx','http://images.example.org/a','https://127.0.0.1/a','https://[::1]/a','https://internal/a','https://server.local/a','https://user:pass@images.example.org/a','https://images.example.org:8443/a'])assert.equal(previewImageUrl(url),'');
 assert.equal(sourcePreview({title:'Sign in to continue',description:'Log in to view'}),null);
 assert.equal(sourcePreview({}),null);
 assert.equal(sourcePreview({title:'A'.repeat(400)}).title.length,300);
});

test('feed metadata keeps publication and collection dates distinct and formats UTC database timestamps consistently',()=>{
 assert.equal(feedMetadata({source:'youtube',url:'https://www.youtube.com/watch?v=x'}).kind,'Video');
 assert.equal(feedMetadata({source:'telegram',url:'https://t.me/freestatenh/1'}).kind,'Public post');
 assert.equal(feedMetadata({source:'community',url:'https://community.fsp.org/news'}).host,'community.fsp.org');
 assert.equal(feedDate('2026-12-01 17:30:00').iso,'2026-12-01T17:30:00.000Z');
 assert.match(feedDate('2026-12-01T17:30:00Z').label,/12:30/);
 assert.equal(feedDate('not-a-date'),null);assert.equal(feedDate(null),null);
});

test('existing shared cached metadata avoids a preview service request',async t=>{
 const {db}=fixture(t);let calls=0;
 const preview=await loadSourcePreview(db,1,{getCachedPreviews:async urls=>new Map([[urls[0],{title:'Cached metadata'}]]),getPreview:async()=>{calls++;throw Error('Should not fetch')}});
 assert.equal(preview.title,'Cached metadata');assert.equal(calls,0);
});

test('preview requests use only a saved approved source URL and never alter collected records',async t=>{
 const {db,sql}=fixture(t),before=sql.prepare('SELECT * FROM source_watch_items').get();let requested;
 const preview=await loadSourcePreview(db,1,{getCachedPreviews:missing,getPreview:async url=>{requested=url;return {title:'Page title',description:'Page description'}}});
 assert.equal(requested,before.url);assert.equal(preview.title,'Page title');assert.deepEqual(sql.prepare('SELECT * FROM source_watch_items').get(),before);
 sql.prepare('UPDATE source_watch_items SET url=? WHERE id=1').run('http://127.0.0.1/private');
 await assert.rejects(loadSourcePreview(db,1,{getCachedPreviews:missing,getPreview:async()=>{throw Error('Must not fetch')}}),{status:400});
 await assert.rejects(loadSourcePreview(db,999,{getCachedPreviews:missing,getPreview:async()=>null}),{status:404});
 await assert.rejects(loadSourcePreview(db,-1,{getCachedPreviews:missing,getPreview:async()=>null}),{status:400});
});

test('unavailable previews have a shared retry cooldown and retain good metadata saved concurrently',async t=>{
 const {db,sql}=fixture(t);let calls=0;
 const deps={getCachedPreviews:missing,getPreview:async()=>{calls++;return null;}};
 assert.equal(await loadSourcePreview(db,1,deps),null);
 assert.equal(await loadSourcePreview(db,1,deps),null);assert.equal(calls,1);
 sql.exec("UPDATE link_previews SET preview_fetched_at='2000-01-01 00:00:00'");
 await loadSourcePreview(db,1,{getCachedPreviews:missing,getPreview:async()=>{sql.exec("UPDATE link_previews SET preview_title='Another request succeeded',preview_fetched_at=CURRENT_TIMESTAMP");return null;}});
 assert.equal(sql.prepare('SELECT preview_title FROM link_previews').get().preview_title,'Another request succeeded');
});

test('preview endpoint requires existing sign-in and returns private responses and graceful service failures',async t=>{
 const {db}=fixture(t);let reads=0;
 const unauthorized=sourcePreviewHandler({getSession:async()=>null,getDb:()=>{reads++;return db;},getCachedPreviews:missing,getPreview:async()=>null});
 assert.equal((await unauthorized({request:new Request('https://site.test'),params:{id:'1'}})).status,401);assert.equal(reads,0);
 const handler=sourcePreviewHandler({getSession:async()=>({email:'volunteer@example.test',role:'volunteer'}),getDb:()=>db,getCachedPreviews:missing,getPreview:async()=>{throw Error('Service timeout')}});
 const response=await handler({request:new Request('https://site.test'),params:{id:'1'}});
 assert.equal(response.status,200);assert.equal(response.headers.get('Cache-Control'),'private, no-store');assert.deepEqual(await response.json(),{preview:null});
 assert.equal((await handler({request:new Request('https://site.test'),params:{id:'999'}})).status,404);
});
