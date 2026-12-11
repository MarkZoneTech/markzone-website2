// Tells IndexNow (Bing and others, not Google) which pages were added, changed or removed.
// Usage: node scripts/indexnow.mjs <newDist> [oldDist] [--dry-run]
// Without oldDist, every page in the sitemap is sent.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const KEY = 'd0608fa02212b52d9afcbef2128b5bf6'; // must match public/<KEY>.txt
const HOST = 'markzonetech.com';
const dry = process.argv.includes('--dry-run');
const [newDist, oldDist] = process.argv.slice(2).filter((a) => a !== '--dry-run');

const urls = (dist) =>
  readdirSync(dist)
    .filter((f) => /^sitemap-\d+\.xml$/.test(f))
    .flatMap((f) => [...readFileSync(join(dist, f), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));

// What a searcher sees: title, description and main content. Styling and script file names are ignored.
const signature = (dist, url) => {
  const file = join(dist, decodeURIComponent(new URL(url).pathname), 'index.html');
  if (!existsSync(file)) return null;
  const html = readFileSync(file, 'utf8');
  const pick = (re) => html.match(re)?.[0] ?? '';
  return [pick(/<title>[\s\S]*?<\/title>/), pick(/<meta name="description"[^>]*>/), pick(/<main[\s\S]*<\/main>/)]
    .join('\n')
    .replace(/<(style|script)(?![^>]*ld\+json)[\s\S]*?<\/\1>/g, '')
    .replace(/ data-astro-[\w-]+(="[^"]*")?/g, '')
    .replace(/ (uid|component-url|renderer-url|before-hydration-url)="[^"]*"/g, '')
    .replace(/\/_astro\/[^"' )]+/g, '/_astro/');
};

const now = urls(newDist);
if (!now.length) throw new Error('No pages found in the sitemap');
let list = now;
if (oldDist) {
  const before = new Set(urls(oldDist));
  const current = new Set(now);
  list = [
    ...now.filter((u) => !before.has(u) || signature(newDist, u) !== signature(oldDist, u)),
    ...[...before].filter((u) => !current.has(u)),
  ];
}

console.log(`${list.length} of ${now.length} pages to send`);
list.forEach((u) => console.log('  ' + u));
if (dry || !list.length) process.exit(0);

const keyLocation = `https://${HOST}/${KEY}.txt`;
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation, urlList: list }),
});
console.log(`IndexNow answered ${res.status} ${res.statusText}`);
if (res.status !== 200 && res.status !== 202) {
  console.log(await res.text());
  process.exit(1);
}
