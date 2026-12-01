// Facebook feed graphics for site updates. All source text is escaped before
// insertion into SVG, and long text is shortened at word boundaries.
function escapeXml(value = '') {
  return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
}

function lines(value, width, maximum) {
  const words = String(value || '').replace(/\s+/g, ' ').trim().split(' ').filter(Boolean);
  const result = [];
  for (const word of words) {
    if (!result.length || (result[result.length - 1] + ' ' + word).length > width) result.push(word);
    else result[result.length - 1] += ' ' + word;
  }
  if (result.length > maximum) {
    result.length = maximum;
    result[maximum - 1] = result[maximum - 1].slice(0, width - 1).trimEnd() + '…';
  }
  return result;
}

export function socialUpdateSvg({ type, headline, body = '' } = {}) {
  const labels = { article: 'IN THE NEWS', comment: 'COMMUNITY INPUT', profile: 'PROFILE UPDATE' };
  if (!labels[type]) throw new Error('Unsupported social update type');
  const title = lines(headline || 'New site update', 28, 4);
  const detail = lines(body, 52, 4);
  const textLines = (items, x, y, gap) => items.map((line, i) =>
    `<text x="${x}" y="${y + i * gap}">${escapeXml(line)}</text>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1200" viewBox="0 0 1200 1200" role="img">
  <rect width="1200" height="1200" fill="#f6f3ed"/><rect width="1200" height="22" fill="#d85a35"/>
  <circle cx="1100" cy="130" r="210" fill="#e7edf2"/><rect x="72" y="72" width="1056" height="1056" rx="28" fill="#fff" stroke="#dbe3e9" stroke-width="3"/>
  <text x="120" y="158" fill="#24445b" font-family="Arial, sans-serif" font-size="28" font-weight="700" letter-spacing="3">NH DESERVES BETTER</text>
  <rect x="120" y="215" width="320" height="52" rx="26" fill="#e9f0f4"/><text x="145" y="249" fill="#315a70" font-family="Arial, sans-serif" font-size="20" font-weight="700" letter-spacing="2">${labels[type]}</text>
  <g fill="#17324d" font-family="Arial, sans-serif" font-size="64" font-weight="700">${textLines(title, 120, 370, 78)}</g>
  <line x1="120" x2="1080" y1="705" y2="705" stroke="#d85a35" stroke-width="5"/>
  <g fill="#425466" font-family="Arial, sans-serif" font-size="31">${textLines(detail, 120, 775, 48)}</g>
  <text x="120" y="1060" fill="#24445b" font-family="Arial, sans-serif" font-size="25" font-weight="700">NHDESERVESBETTER.COM</text>
  </svg>`;
}
