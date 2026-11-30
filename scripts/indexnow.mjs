// Submit every URL in the built sitemap to IndexNow (Bing, Yandex, Seznam, Naver; Bing shares with others).
// Usage: npm run build && npm run indexnow            (all URLs)
//        node scripts/indexnow.mjs /book /guides       (specific paths)
import { readFileSync, readdirSync } from 'node:fs';
const HOST = 'coastal-cleanouts.com';
const keyFile = readdirSync('public').find((f) => /^[a-f0-9]{32}\.txt$/.test(f));
const key = process.env.INDEXNOW_KEY || (keyFile && readFileSync(`public/${keyFile}`, 'utf8').trim());
if (!key) throw new Error('No IndexNow key: add public/<key>.txt or set INDEXNOW_KEY');
let urls = process.argv.slice(2).map((p) => `https://${HOST}${p.startsWith('/') ? p : '/' + p}`);
if (!urls.length) {
  const xml = readFileSync('dist/sitemap-0.xml', 'utf8');
  urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key, keyLocation: `https://${HOST}/${key}.txt`, urlList: urls }),
});
console.log(`IndexNow: ${res.status} ${res.statusText} for ${urls.length} URLs`);
