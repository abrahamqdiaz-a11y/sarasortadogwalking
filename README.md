# sarasotadogwalking.com

A plain HTML site built by one small script. There are no packages to install.

- `site.config.mjs` holds the partner's name, phone, prices and confirmed areas.
- `npm run build` makes the live site in `dist/`, then checks it.
- `npm run preview` makes `dist-preview/`, which also shows area pages that aren't confirmed. Never publish that folder.

## Putting it live on Netlify

The forms only work on Netlify. Another host would need a different form handler.

1. In Netlify, import this GitHub repository. `netlify.toml` already has the build settings.
2. Open **Forms** and turn on **form detection**. Then deploy again, because detection only applies to new deploys.
3. In the form notification settings, add an email notification for the form **`request`**, sent to the partner's address. This is the only place that address goes.
4. Add another for the form **`question`**, sent to **you**, not the partner. It carries privacy requests and questions about the site.
5. Add `sarasotadogwalking.com` as the primary domain.
6. If you own `sarasotapetcare.com`, redirect it to the new domain.
7. Send a test request from your phone. Check that it shows up under Forms and that the email arrives.
8. Submit `https://sarasotadogwalking.com/sitemap.xml` in Google Search Console.

## Counting leads

Look under **Forms** in Netlify:

- `request`: one entry per care request. `page` shows which page it came from.
- `phone-click`: one entry per tap on a phone link. It only exists once `phone` is set. A tap isn't proof that a call was made.

Spam is filtered by Netlify's own check plus a hidden trap field. Look in the spam list now and then, because a real request can land there.

## Area pages

Set an area to `true` in `site.config.mjs` once the partner confirms they serve it. The text is in `src/areas.mjs`.

Local facts came from search results in December 2026. The official pages couldn't be opened directly, so check these before publishing an area:

| Fact | Source |
|---|---|
| Glebe, Culverhouse and Potter parks: leashed dogs, addresses, trail type | sarasotacountyparks.com |
| No dogs on Siesta Key beaches; dog beach at Brohard Paw Park | yourobserver.com (2024), visitsarasota.com |
| Legacy Trail: six-foot leash, keep dog on the right | friendsofthelegacytrail.org |
| Legacy Trail access at 7905 McIntosh Road | sarasotacountyparks.com |
| Lakewood Ranch: 150+ miles of trails, dog park membership | lakewoodranch.com |
| The Bay: leashed dogs, waste stations | thebaysarasota.org |
| City parks: leash required outside fenced dog areas | yourobserver.com (2017) |
| Gillespie Park fenced paw park | sarasotamagazine.com |
