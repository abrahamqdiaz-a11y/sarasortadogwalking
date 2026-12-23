// Fails the build if a page breaks one of the site's rules.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
const dir = process.argv[2];
const errors = [];
const seen = { title: new Map(), description: new Map() };
const files = readdirSync(dir, { recursive: true }).filter((f) => f.endsWith('.html'));
const html = Object.fromEntries(files.map((f) => [f, readFileSync(`${dir}/${f}`, 'utf8')]));
const sitemap = readFileSync(`${dir}/sitemap.xml`, 'utf8');
const base = 'https://sarasotadogwalking.com';
const fields = 'dogs,email,form-name,frequency,name,notes,page,phone,service,start_date,subject,website,zip';

for (const [f, h] of Object.entries(html)) {
  const bad = (m) => errors.push(`${f}: ${m}`);
  const url = `${base}/${f.replace(/index\.html$/, '')}`;
  for (const [key, re] of [['title', /<title>(.*?)<\/title>/], ['description', /name="description" content="(.*?)"/]]) {
    const v = h.match(re)?.[1];
    if (!v) bad(`no ${key}`);
    if (seen[key].has(v)) bad(`same ${key} as ${seen[key].get(v)}`);
    seen[key].set(v, f);
  }
  if (!h.includes(`og:url" content="${url}"`)) bad('wrong og:url');
  const noindex = h.includes('content="noindex"');
  if (!noindex && !h.includes(`rel="canonical" href="${url}"`)) bad('wrong canonical');
  if (noindex === sitemap.includes(`<loc>${url}</loc>`)) bad('sitemap mismatch');
  if (/sarasotapetcare/i.test(h)) bad('mentions the old domain');
  if (/\b(undefined|null|NaN)\b|\[object/.test(h)) bad('unfilled value');
  if ((h.match(/<h1/g) || []).length !== 1) bad('needs exactly one h1');
  if (!h.includes('doesn’t provide pet care')) bad('footer disclosure missing');
  const ids = [...h.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]);
  if (new Set(ids).size !== ids.length) bad('duplicate id');
  for (const [, json] of h.matchAll(/ld\+json">(.*?)<\/script>/g)) JSON.parse(json);
  for (const [, body] of h.matchAll(/<form [^>]*name="request"(.*?)<\/form>/gs)) {
    const got = [...body.matchAll(/ name="([^"]+)"/g)].map((m) => m[1]).sort().join();
    if (got !== fields) bad(`request form fields differ: ${got}`);
    if (!body.includes('We don’t walk dogs ourselves')) bad('form disclosure missing');
  }
  for (const [, link] of h.matchAll(/(?:href|src|action)="([/#][^"]*)"/g)) {
    const [p, hash] = link.split('#');
    const target = p ? (p.endsWith('/') ? `${p}index.html` : p).slice(1) : f;
    if (!existsSync(`${dir}/${target}`)) bad(`broken link ${link}`);
    else if (hash && target.endsWith('.html') && !html[target].includes(`id="${hash}"`)) bad(`broken anchor ${link}`);
  }
}
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(`Checked ${files.length} pages: all good`);
