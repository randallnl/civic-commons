import sax from 'sax';
import { parseFragment } from 'parse5';
import { sourceLink, watchSources, watchTopic } from './watchSources.js';

const compact = value => value.replace(/\s+/g, ' ').trim();
const attr = (node, name) => node.attrs?.find(a => a.name === name)?.value || '';
function nodes(root, test) {
  const found = [];
  function visit(node) {
    if (test(node)) found.push(node);
    for (const child of node.childNodes || []) visit(child);
  }
  visit(root);
  return found;
}
function visibleText(node) {
  if (['script','style','nav','footer','noscript'].includes(node.tagName)) return '';
  return node.value || (node.childNodes || []).map(visibleText).join(' ');
}
const plain = html => compact(visibleText(parseFragment(html)));

function feedEntries(xml) {
  const parser = sax.parser(true, { lowercase: false });
  const path = [], entries = [];
  let item, field, buffer, root;
  parser.onopentag = ({name, attributes}) => {
    name = name.toLowerCase();
    root ||= name;
    path.push(name);
    if (!item && ['entry','item'].includes(name)) item = { depth: path.length };
    else if (item && !field && (path.length === item.depth + 1 || name === 'media:description')) {
      if (name === 'link' && attributes.href && (!attributes.rel || attributes.rel === 'alternate')) item.url = attributes.href;
      field = {name, depth: path.length};
      buffer = '';
    } else if (item && name === 'media:description') {
      field = {name, depth: path.length};
      buffer = '';
    }
  };
  parser.ontext = parser.oncdata = value => { if (field) buffer += value; };
  parser.onclosetag = () => {
    if (field?.depth === path.length) {
      item[field.name] = buffer;
      field = null;
    }
    if (item?.depth === path.length) {
      entries.push({ title: plain(item.title || ''), url: item.url || item.link,
        body: plain(item['content:encoded'] || item.content || item['media:description'] || item.description || item.summary || ''),
        published: item.published || item.pubdate || item.updated });
      item = null;
    }
    path.pop();
  };
  parser.write(xml).close();
  if (!['rss','feed','rdf:rdf'].includes(root)) throw Error('Expected an RSS or Atom feed');
  return entries;
}

function calendarEntries(html, source) {
  const doc = parseFragment(html);
  const entries = [];
  function readEvent(value) {
    if (!value || typeof value !== 'object') return;
    if (Array.isArray(value)) return value.forEach(readEvent);
    if ([value['@type']].flat().some(type => typeof type === 'string' && type.endsWith('Event')) && value.url && value.name) {
      entries.push({url:value.url,title:String(value.name),
        body:compact([value.startDate,plain(String(value.description || ''))].filter(Boolean).join(' · '))});
    }
    for (const child of Object.values(value)) if (typeof child === 'object') readEvent(child);
  }
  for (const script of nodes(doc,n=>n.tagName === 'script' && attr(n,'type') === 'application/ld+json')) {
    try { readEvent(JSON.parse(script.childNodes.map(n=>n.value).join(''))); } catch { /* Ignore unrelated malformed metadata. */ }
  }
  for (const link of nodes(doc,n=>n.tagName === 'a' && attr(n,'href'))) {
    const url = sourceLink(source,attr(link,'href'));
    if (!url || !/\/(?:events?|calendar)\/[^/?]+/i.test(new URL(url).pathname)) continue;
    const title = compact(visibleText(link));
    if (title && !/^(?:map|dashboard|submit|agenda|calendar|add an event)/i.test(title)) {
      entries.push({url,title,body:''});
    }
  }
  return entries;
}

export function extractUpdates(source, input) {
  if (source.kind === 'feed') return feedEntries(input);
  const doc = parseFragment(input);
  if (source.kind === 'endorsements') {
    const tables = nodes(doc, n => n.tagName === 'table');
    const rows = tables.flatMap(t => nodes(t, n => n.tagName === 'tr')
      .filter(row => row.childNodes.some(cell => cell.tagName === 'td'))
      .map(row => compact(visibleText(row))).filter(Boolean));
    if (!rows.some(r => /state (senat|representative)/i.test(r))) throw Error('Endorsement table unavailable');
    return [{url:source.url, title:'NHLA candidate endorsement list', body:rows.length+' entries in the published endorsement table.', content:rows.join('\n'), rows, topic:'Endorsements'}];
  }
  if (source.kind === 'page') {
    const main = nodes(doc, n => n.tagName === 'main' || n.tagName === 'article' || attr(n,'class').split(/\s+/).includes('entry-content'))[0];
    const body = main && compact(visibleText(main));
    if (!body || body.length < 100 || !/porcfest/i.test(body)) throw Error('Event page unavailable');
    return [{url:source.url, title:'PorcFest event page', body, content:body}];
  }
  if (source.kind === 'telegram') {
    return nodes(doc, n => /^freestatenh\/\d+$/i.test(attr(n,'data-post'))).map(post => {
      const message = nodes(post, n => attr(n,'class').split(' ').includes('tgme_widget_message_text'))[0];
      const body = message ? compact(visibleText(message)) : '';
      return {url:'https://t.me/'+attr(post,'data-post'), title:body.slice(0,140) || 'Telegram media post', body,
        published:attr(nodes(post,n=>n.tagName==='time')[0] || {}, 'datetime')};
    });
  }
  if (source.kind === 'posts') {
    return nodes(doc, n => n.tagName === 'a' && attr(n,'href')).flatMap(anchor => {
      const url = sourceLink(source, attr(anchor,'href'));
      if (!url || !source.postPath.test(new URL(url).pathname)) return [];
      const img = nodes(anchor, n=>n.tagName === 'img')[0];
      const title = compact(visibleText(anchor)) || attr(anchor,'aria-label') || attr(img || {},'alt');
      return [{url, title:title || 'New public post on '+source.name, body:title}];
    });
  }
  return nodes(doc,n=>n.tagName==='a' && /^\/?v[a-z0-9]+-/i.test(attr(n,'href')))
    .map(a=>({url:attr(a,'href'),title:compact(visibleText(a)) || attr(a,'aria-label'),body:''}));
}

async function readPublicSource(source) {
  const response = await fetch(source.endpoint, {signal:AbortSignal.timeout(20000), headers:{'User-Agent':'NHDeservesBetter-SourceFeed/1.0 (+https://nhdeservesbetter.com)'}});
  if (!response.ok) throw Error('HTTP '+response.status);
  const reader = response.body.getReader(), decoder = new TextDecoder();
  let input = '', bytes = 0;
  while (true) {
    const {value, done} = await reader.read();
    if (done) break;
    bytes += value.length;
    if (bytes > 4_000_000) { await reader.cancel(); throw Error('Response exceeds size limit'); }
    input += decoder.decode(value,{stream:true});
  }
  return input + decoder.decode();
}

export async function refreshSource(db, source, read = readPublicSource) {
  let statements = [], status;
  try {
    let entries;
    if (source.id === 'events') {
      // Some calendar installations publish an agenda but disable their RSS endpoint.
      try { entries = extractUpdates(source, await read(source)); } catch { entries = []; }
      if (!entries.length) entries = calendarEntries(await read({...source,endpoint:'https://community.fsp.org/calendar/cal-agenda/'}),source);
    } else {
      entries = extractUpdates(source, await read(source));
    }
    const seen = new Set();
    for (const entry of entries) {
      const url = entry.url && sourceLink(source, entry.url);
      if (!url || !entry.title || seen.has(url)) continue;
      seen.add(url);
      const content = entry.content || entry.body;
      const fingerprint = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',
        new TextEncoder().encode(entry.title+'\n'+content))), b=>b.toString(16).padStart(2,'0')).join('');
      let excerpt = entry.body;
      if (entry.rows) {
        const previous = await db.prepare('SELECT snapshot FROM source_watch_items WHERE source=? AND url=?')
          .bind(source.id,url).first();
        if (previous?.snapshot) {
          const oldRows = new Set(previous.snapshot.split('\n'));
          const newRows = new Set(entry.rows);
          const added = entry.rows.filter(row=>!oldRows.has(row));
          const removed = [...oldRows].filter(row=>!newRows.has(row));
          excerpt = [added.length && 'Added or revised: '+added.join(' · '),
            removed.length && 'Removed or replaced: '+removed.join(' · ')].filter(Boolean).join(' / ') || entry.body;
        }
      }
      const published = Date.parse(entry.published);
      statements.push(db.prepare(`INSERT INTO source_watch_items
        (source,url,title,excerpt,topic,fingerprint,published,snapshot) VALUES(?,?,?,?,?,?,?,?)
        ON CONFLICT(source,url) DO UPDATE SET title=excluded.title, excerpt=excluded.excerpt,
        topic=excluded.topic, fingerprint=excluded.fingerprint, published=excluded.published, snapshot=excluded.snapshot,
        detected=CURRENT_TIMESTAMP WHERE fingerprint <> excluded.fingerprint`)
        .bind(source.id,url,entry.title.slice(0,240),excerpt.slice(0,540),
          entry.topic || watchTopic(entry.title+' '+content),fingerprint,Number.isFinite(published)?new Date(published).toISOString():null,entry.rows ? content : null));
    }
    status = seen.size ? 'Checked' : 'No readable entries · review source manually';
  } catch (error) {
    console.warn('Source collection failed',source.id,error.message);
    statements = [];
    status = /^HTTP \d{3}$/.test(error.message) ? error.message : 'Source unavailable or format changed';
  }
  statements.push(db.prepare(`INSERT INTO source_watch_checks(source,checked,status) VALUES(?,CURRENT_TIMESTAMP,?)
    ON CONFLICT(source) DO UPDATE SET checked=excluded.checked,status=excluded.status`).bind(source.id,status));
  await db.batch(statements);
}

export function scheduledSource(time) {
  return watchSources[Math.floor(time / 180000) % watchSources.length];
}
