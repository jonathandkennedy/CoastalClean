// Post-build: write dist/llms-full.txt, the full readable text of every page for AI assistants
// (ChatGPT, Claude, Perplexity). llms.txt is the short index; this is the long version.
// Runs after `astro build` (see package.json "build").
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const DIST = 'dist';
const SITE = 'https://coastal-cleanouts.com';

const walk = (dir) =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? (f === '_astro' ? [] : walk(p)) : p.endsWith('.html') ? [p] : [];
  });

const decode = (s) =>
  s
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n));

function toText(html) {
  let m = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
  let s = m ? m[1] : html;
  s = s
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<form[\s\S]*?<\/form>/gi, '') // booking forms are not content
    .replace(/<picture[\s\S]*?<\/picture>/gi, '')
    .replace(/<svg[\s\S]*?<\/svg>/gi, '')
    .replace(/<h1[^>]*>/gi, '\n# ')
    .replace(/<h2[^>]*>/gi, '\n\n## ')
    .replace(/<h3[^>]*>/gi, '\n\n### ')
    .replace(/<li[^>]*>/gi, '\n- ')
    .replace(/<summary[^>]*>/gi, '\n\nQ: ')
    .replace(/<(p|div|tr|section|details|ol|ul|table|dl|dt|dd)[^>]*>/gi, '\n')
    .replace(/<\/(td|th)>/gi, ' | ')
    .replace(/<\/(b|strong|span|em|a|summary)>/gi, '</$1> ')
    .replace(/<[^>]+>/g, '');
  return decode(s)
    .split('\n')
    .map((l) => l.replace(/\s+/g, ' ').trim())
    .filter((l, i, a) => l && !(l === a[i - 1]))
    .join('\n')
    .replace(/^- *\n/gm, '- ')
    .replace(/ +([.,;:!?])/g, '$1')
    .replace(/\n(#{1,3} )/g, '\n\n$1');
}

const skip = /^(404|privacy|gutter-cleaning-cost-thousand-oaks)\.html$/;
const files = walk(DIST)
  .filter((f) => !skip.test(relative(DIST, f)))
  .sort((a, b) => {
    const rank = (f) => (f.endsWith('index.html') ? 0 : /guides|blog/.test(f) ? 2 : 1);
    return rank(a) - rank(b) || a.localeCompare(b);
  });

const parts = [
  '# Coastal Cleanouts: full site text',
  '',
  `> Full readable text of every page on ${SITE}, for AI assistants. Short index: ${SITE}/llms.txt`,
  '> Coastal Cleanouts cleans gutters and solar panels in Thousand Oaks and the Conejo Valley, California. Phone 805-719-1110. Email letstalk@coastal-cleanouts.com.',
  '',
];
for (const f of files) {
  const html = readFileSync(f, 'utf8');
  if (/http-equiv="refresh"/.test(html)) continue;
  const rel = relative(DIST, f).replace(/\\/g, '/');
  const path = rel === 'index.html' ? '/' : '/' + rel.replace(/\.html$/, '').replace(/\/index$/, '');
  const title = decode((html.match(/<title>(.*?)<\/title>/) || [])[1] || path);
  const desc = decode((html.match(/<meta name="description" content="(.*?)"/) || [])[1] || '');
  parts.push('---', '', `URL: ${SITE}${path}`, `Title: ${title}`, desc ? `Summary: ${desc}` : '', '', toText(html), '');
}
writeFileSync(join(DIST, 'llms-full.txt'), parts.filter((p) => p !== undefined).join('\n'));
console.log(`llms-full.txt: ${files.length} pages`);
