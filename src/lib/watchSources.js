const sources = [
  ['nhla', 'NH Liberty Alliance endorsements', 'https://www.nhliberty.org/2026-candidate-endorsements/', 'endorsements'],
  ['events', 'Free State Project events', 'https://community.fsp.org/calendar/', 'feed', 'https://community.fsp.org/?feed=rss2&post_type=ajde_events'],
  ['porcfest', 'PorcFest', 'https://porcfest.com/', 'page', 'https://community.fsp.org/porcfest/'],
  ['forum', 'NH Liberty Forum', 'https://nhlibertyforum.com/', 'feed'],
  ['community', 'FSP Community', 'https://community.fsp.org/', 'feed'],
  ['telegram', 'Telegram · FreeStateNH', 'https://t.me/freestatenh', 'telegram', 'https://t.me/s/freestatenh'],
  ['x-fsp', 'X · FreeStateNH', 'https://x.com/freestatenh'],
  ['youtube', 'YouTube · FreeStateProjectNH', 'https://www.youtube.com/@FreeStateProjectNH', 'feed', 'https://www.youtube.com/feeds/videos.xml?channel_id=UCGpPjaE3IwGOE8DpDrJtMvg'],
  ['odysee', 'Odysee · FreeStateProject', 'https://odysee.com/@FreeStateProject:7', 'feed', 'https://odysee.com/$/rss/@FreeStateProject:7'],
  ['facebook', 'Facebook · FreeStateProject.org', 'https://www.facebook.com/FreeStateProject.org'],
  ['reddit', 'Reddit · Libertyinourlifetime', 'https://www.reddit.com/r/Libertyinourlifetime/', 'feed', 'https://www.reddit.com/r/Libertyinourlifetime/new/.rss'],
  ['instagram', 'Instagram · freestatenh', 'https://www.instagram.com/freestatenh/'],
  ['minds', 'Minds · freestateproject', 'https://www.minds.com/freestateproject'],
  ['parler', 'Parler · freestateproject', 'https://app.parler.com/freestateproject'],
  ['x-porcfest', 'X · PorcFest', 'https://x.com/porcfest'],
  ['rumble', 'Rumble · FreeStateProject', 'https://rumble.com/user/FreeStateProject', 'rumble'],
  ['facebook-group', 'Facebook group · TheFreeStateProject', 'https://www.facebook.com/groups/TheFreeStateProject'],
  ['linkedin', 'LinkedIn · Free State Project', 'https://www.linkedin.com/company/free-state-project/'],
  ['tiktok', 'TikTok · freestateprojectnh', 'https://www.tiktok.com/@freestateprojectnh'],
];

// Look only for post permalinks on each account's public page. Some platforms
// return a login or script shell, in which case the source needs manual review.
const postPaths = {
  'x-fsp': /^\/freestatenh\/status\/\d+/i,
  'x-porcfest': /^\/porcfest\/status\/\d+/i,
  facebook: /^\/FreeStateProject\.org\/(?:posts|videos)\//i,
  'facebook-group': /^\/groups\/TheFreeStateProject\/(?:posts|permalink)\//i,
  instagram: /^\/(?:freestatenh\/)?(?:p|reel)\/[\w-]+/i,
  minds: /^\/newsfeed\/\d+/,
  parler: /^\/(?:post|feed)\/[\w-]+/,
  linkedin: /^\/posts\/free-state-project[_-]/i,
  tiktok: /^\/@freestateprojectnh\/video\/\d+/i,
};

export const watchSources = sources.map(([id, name, url, kind = 'posts', endpoint]) => ({
  id, name, url, kind, postPath:postPaths[id], endpoint: endpoint || (kind === 'feed' ? new URL('feed/', url).href : url),
}));

export function sourceLink(source, value) {
  try {
    const url = new URL(value, source.url);
    const host = hostname => hostname.toLowerCase().replace(/^www\./, '');
    if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password ||
        host(url.hostname) !== host(new URL(source.url).hostname) || url.port) return null;
    url.protocol = 'https:';
    url.hash = '';
    for (const key of [...url.searchParams.keys()]) {
      if (/^(utm_|fbclid$)/i.test(key)) url.searchParams.delete(key);
    }
    return url.href;
  } catch { return null; }
}

export function watchTopic(text) {
  if (/\bendors(?:e|es|ed|ing|ements?)\b/i.test(text)) return 'Endorsements';
  if (/\b(?:canvass\w*|door[ -](?:to[ -]door|knock\w*)|phone[ -]?bank\w*)\b/i.test(text)) return 'Voter outreach';
  if (/\b(?:candidat\w*|election\w*|campaign\w*|ballot\w*|running for|runs for|run for)\b/i.test(text)) return 'Candidates and elections';
  return '';
}
