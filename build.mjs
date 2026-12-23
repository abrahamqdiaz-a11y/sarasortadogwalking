import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import site from './site.config.mjs';
import areaPages from './src/areas.mjs';

const drafts = process.argv.includes('--drafts');
const out = drafts ? 'dist-preview' : 'dist';
const read = (f) => readFileSync(new URL(f, import.meta.url), 'utf8');
const css = read('src/styles.css').replace(/\n/g, '');
const srcset = (type) => [480, 800, 1200].map((w) => `/dog-${w}.${type} ${w}w`).join(', ');
const sizes = '(min-width:56rem) 540px, calc(100vw - 2.3rem)';
const photo = `<picture class="photo"><source type="image/avif" srcset="${srcset('avif')}" sizes="${sizes}"><source type="image/webp" srcset="${srcset('webp')}" sizes="${sizes}"><img src="/dog-800.jpg" width="800" height="533" fetchpriority="high" alt="A smiling tan and white dog on a red leash, standing on a shady sidewalk with palm trees behind"></picture>`;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// ---------- facts ----------
const partnerText = site.partnerName || 'a local Sarasota pet care provider';
const partner = esc(partnerText);
const thePartner = site.partnerName ? partner : 'the provider';
const ThePartner = site.partnerName ? partner : 'The provider';
const digits = site.phone ? site.phone.replace(/\D/g, '') : '';
if (site.phone && !/^1?\d{10}$/.test(digits)) throw new Error('phone in site.config.mjs must be a 10-digit US number');
const tel = digits && `tel:+1${digits.slice(-10)}`;
const callLink = (label, cls = 'btn call') => (tel ? `<a class="${cls}" href="${tel}">${label}</a>` : '');
const areas = Object.entries(areaPages).filter(([slug]) => drafts || site.areas[slug] === true);

const services = {
  'dog-walking': {
    name: 'Dog walking',
    title: 'Dog Walking in Sarasota, FL | Request a Walk',
    description: 'Request a dog walk in Sarasota for busy workdays, hot afternoons or regular exercise. Tell us about your dog and a local provider gets your request.',
    blurb: 'For workdays, long shifts, or any dog who needs to get out while you can’t.',
    h1: 'Dog walking in Sarasota',
    lead: 'A walk in the middle of the day can make a long workday easier on your dog. Tell us what you need and we’ll pass it on.',
    body: `<h2>When a walk makes sense</h2>
<ul>
<li>You work away from home and your dog needs a midday break.</li>
<li>You have a puppy who can’t wait all day.</li>
<li>You’re recovering from an injury, or the heat is hard on you.</li>
<li>Your dog has more energy than your schedule allows.</li>
</ul>
<h2>Walking in Sarasota heat</h2>
<p>Pavement gets much hotter than the air. Before a walk, hold the back of your hand on the ground for seven seconds. If you can’t keep it there, it’s too hot for paws.</p>
<p>From late spring to early fall, ask for an early morning or evening walk. If midday is the only option, ask for a short break on shaded grass. Afternoon storms are common in summer too, so agree on what happens when there’s lightning.</p>
<h2>What to put in your request</h2>
<ul>
<li>Your dog’s size, age and breed or mix</li>
<li>How they behave with other dogs, bikes and strangers</li>
<li>Whether they pull, slip collars or chase wildlife</li>
<li>The days and times that suit you</li>
</ul>
<h2>Good questions to ask before you book</h2>
<ul>
<li>How long is each walk, and what does it cost?</li>
<li>Will my dog walk alone or with others?</li>
<li>Will the same person come each time?</li>
<li>Are you insured, and can I see proof?</li>
<li>What do you do if a dog is hurt or gets loose?</li>
</ul>`,
  },
  'pet-sitting': {
    name: 'Pet sitting',
    title: 'Pet Sitting in Sarasota, FL | Request a Visit',
    description: 'Request drop-in pet sitting visits in Sarasota while you’re at work or away. What to share, what to ask, and how to prepare your home.',
    blurb: 'Drop-in visits at your home for food, water, a potty break and some company.',
    h1: 'Pet sitting in Sarasota',
    lead: 'Some pets do best in their own home. Ask for drop-in visits while you’re out for the day or away on a trip.',
    body: `<h2>Visits or overnight care?</h2>
<p>Drop-in visits suit pets who are relaxed on their own between check-ins. If your dog gets upset when left alone, or needs to go out during the night, look at <a href="/overnight-care/">overnight care</a> instead.</p>
<h2>Plan the visits</h2>
<p>Think about how your pet’s normal day runs, then ask for visits around it. In your request, tell us:</p>
<ul>
<li>the dates you’ll be away</li>
<li>how many visits a day you have in mind</li>
<li>feeding times, and any food your pet can’t have</li>
<li>whether your pet needs medicine, so the provider can say if they can give it</li>
<li>any other animals in the home</li>
</ul>
<h2>Get your home ready</h2>
<ul>
<li>Leave the air conditioning on. A closed Florida home heats up fast.</li>
<li>Put food, leashes, bowls and cleaning supplies in one place.</li>
<li>Write down your vet’s number and the nearest emergency vet.</li>
<li>Give a neighbor’s or friend’s number as a backup.</li>
</ul>
<h2>Good questions to ask before you book</h2>
<ul>
<li>How long does each visit last, and what does it cost?</li>
<li>Can we meet before the first visit?</li>
<li>Will you send a message or photo after each visit?</li>
<li>Are you insured, and can I see proof?</li>
<li>Who covers if you’re sick?</li>
</ul>`,
  },
  'overnight-care': {
    name: 'Overnight care',
    title: 'Overnight Dog Care in Sarasota, FL | Request Care',
    description: 'Going away? Request overnight dog care in Sarasota. How to compare in-home stays and boarding, what to pack, and planning for hurricane season.',
    blurb: 'For trips away, late nights, and dogs who don’t like sleeping alone.',
    h1: 'Overnight dog care in Sarasota',
    lead: 'Going out of town? Tell us your dates and what nights are like for your dog, and we’ll pass your request on.',
    body: `<h2>Your home or theirs?</h2>
<p>Overnight care can mean a sitter who stays at your place, or your dog staying somewhere else. Ask which one is on offer. Staying home keeps the routine the same. Staying elsewhere means checking who else will be there, including other dogs.</p>
<h2>Tell the provider about nights</h2>
<ul>
<li>Where your dog sleeps, and whether they use a crate</li>
<li>When they last go out, and when they wake up</li>
<li>Anything that scares them, such as thunder or fireworks</li>
<li>Medicine, and when it’s due</li>
</ul>
<h2>Traveling in hurricane season</h2>
<p>Hurricane season runs from June 1 to November 30. If you’ll be away then, agree on a storm plan before you leave. Decide where your dog would go in an evacuation, who makes that call, and what happens if you can’t get home on time.</p>
<h2>What to have ready</h2>
<ul>
<li>Enough food for the whole stay, plus a couple of extra days</li>
<li>Medicine in its original packaging</li>
<li>Vaccination records and your vet’s contact details</li>
<li>A collar with a current ID tag, and a spare leash</li>
</ul>
<h2>Good questions to ask before you book</h2>
<ul>
<li>What does a night cost, and what hours does it cover?</li>
<li>How long would my dog be alone during the day?</li>
<li>Can we try one night before a longer trip?</li>
<li>Are you insured, and can I see proof?</li>
<li>What is your cancellation policy?</li>
</ul>`,
  },
};
const priceOf = (slug) => esc(site.services[slug].price || 'Ask for a quote');

// ---------- shared pieces ----------
let formCount = 0;
const honeypot = '<p class="hp" aria-hidden="true"><label>Leave this blank <input name="website" tabindex="-1" autocomplete="off"></label></p>';

// Netlify merges the forms named "request", so every copy must have the same fields.
function requestForm({ page, service = '', short = false, id = 'request', heading = 'Request care for your dog' }) {
  const n = ++formCount;
  const options = Object.values(services)
    .map((s) => `<option${s.name === service ? ' selected' : ''}>${s.name}</option>`).join('');
  const extras = `<div class="grid two">
<label>Number of dogs<select name="dogs"><option value="">Choose</option><option>1</option><option>2</option><option>3</option><option>4 or more</option></select></label>
<label>How often?<select name="frequency"><option value="">Choose</option><option>Just once</option><option>Once a week</option><option>A few times a week</option><option>Every weekday</option><option>While I’m away</option><option>Not sure yet</option></select></label>
</div>
<label>Start date<input type="date" name="start_date"></label>
<label>Notes<span class="hint" id="hint${n}">Tell us about your dog and the times that suit you. Please don’t include door codes, alarm codes or where keys are kept.</span><textarea name="notes" maxlength="2000" aria-describedby="hint${n}"></textarea></label>`;
  return `<form class="request" id="${id}" name="request" method="POST" action="/thank-you/" data-netlify="true" netlify-honeypot="website">
<h2>${heading}</h2>
<p class="notice">We don’t walk dogs ourselves. We send your request and contact details to <strong>${partner}</strong>, who can then contact you about it.</p>
<input type="hidden" name="form-name" value="request">
<input type="hidden" name="subject" value="New request from sarasotadogwalking.com">
<input type="hidden" name="page" value="${page}">
${honeypot}
<div class="grid">
<label>Your name<input name="name" autocomplete="name" maxlength="100" required></label>
<div class="grid two">
<label>Phone<input type="tel" name="phone" autocomplete="tel" maxlength="25" required></label>
<label>Email<input type="email" name="email" autocomplete="email" maxlength="150" required></label>
<label>ZIP code<input name="zip" inputmode="numeric" autocomplete="postal-code" pattern="[0-9]{5}" maxlength="5" title="Five-digit ZIP code" required></label>
<label>Service<select name="service" required><option value="">Choose</option>${options}</select></label>
</div>
${short ? `<details><summary>Add dates and dog details (optional)</summary><div class="grid">${extras}</div></details>` : extras}
<button type="submit">Send my request</button>
<p class="hint">Sending a request isn’t a booking. See our <a href="/privacy/">privacy policy</a>.</p>
</div>
</form>`;
}

const howItWorks = `<ol class="steps">
<li><h3>Tell us what you need</h3><p>Fill in the form with your ZIP code, the service you want and how to reach you.</p></li>
<li><h3>We pass it on</h3><p>Your request and contact details go to ${partner}.</p></li>
<li><h3>You talk it over</h3><p>Ask about price, times and experience. Nothing is booked until you and ${thePartner} agree.</p></li>
</ol>`;

const faq = [
  ['Do you walk the dogs yourselves?', `No. This website collects requests and sends them to ${partnerText}. The care itself is arranged between you and them.`],
  ['What does it cost?', Object.values(site.services).some((s) => s.price)
    ? `${Object.entries(site.services).map(([k, s]) => `${services[k].name}: ${s.price || 'ask for a quote'}`).join('. ')}. Confirm the price for your dog before you book.`
    : 'Ask for a quote. The price is set by the provider, and it can depend on your location, number of dogs and dates. Sending a request here is free.'],
  ['Is my walk booked when I send the form?', 'No. The form is only a request. Nothing is booked until you’ve agreed on the details with the provider.'],
  ['Do you cover my neighborhood?', 'Send your ZIP code with your request and the provider can tell you if they cover your address.'],
  ['When is it too hot to walk a dog in Sarasota?', 'Hold the back of your hand on the pavement for seven seconds. If you can’t keep it there, it’s too hot for paws. In summer, early morning and evening walks are usually safer than midday.'],
  ['Can a walker take my dog to the beach?', 'Not on Siesta Key, where dogs aren’t allowed on the public beaches. The county’s dog beach is at Brohard Paw Park in Venice.'],
  ['Should I send my door code or say where my key is?', 'No, please don’t. Arrange access directly with the provider once you’ve decided to go ahead.'],
];

const ld = (data) => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(/</g, '\\u003c')}</script>`;
const org = { '@type': 'Organization', '@id': `${site.url}/#org`, name: site.name, url: `${site.url}/`, logo: `${site.url}/logo.png` };
// This site is the broker, not the provider, so the markup says so.
const serviceLd = (name, path, description, area) => ld({
  '@type': 'Service', name, serviceType: name.split(' in ')[0].split(' on ')[0], description, url: site.url + path, broker: org,
  ...(site.partnerName && { provider: { '@type': 'Organization', name: site.partnerName } }),
  areaServed: { '@type': 'Place', name: area },
});

const pages = [];
function page({ path, title, description, body, head = '', index = true, sticky = '#request' }) {
  const canonical = site.url + path;
  const links = [['/dog-walking/', 'Dog walking'], ['/pet-sitting/', 'Pet sitting'], ['/overnight-care/', 'Overnight care'], ['/about/', 'How it works'], ['/contact/', 'Contact']];
  const anchors = (list) => list.map(([h, t]) => `<a href="${h}"${h === path ? ' aria-current="page"' : ''}>${t}</a>`).join('');
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${index ? `<link rel="canonical" href="${canonical}">` : '<meta name="robots" content="noindex">'}
<meta property="og:type" content="website">
<meta property="og:site_name" content="${site.name}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${site.url}/og.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#c5e3f7">
<link rel="icon" href="/logo.png" type="image/png">
<link rel="preload" href="/gabarito.woff2" as="font" type="font/woff2" crossorigin>
<style>${css}</style>
<script src="/site.js" defer></script>
${head}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header><div class="wrap">
<a class="brand" href="/"><img src="/logo.png" width="54" height="52" alt=""><span>Sarasota<br>Dog Walking</span></a>
${callLink(`Call ${esc(site.phone)}`, 'phone')}
<button class="menu" type="button" aria-expanded="false" aria-controls="nav">Menu</button>
<nav id="nav" aria-label="Main">${anchors(links)}</nav>
</div></header>
<main id="main">
${body}
</main>
<footer><div class="wrap">
<p><strong>${site.name} doesn’t provide pet care.</strong> We don’t walk dogs, sit pets or employ the people who do. We send your request to ${partner}, and any care is arranged between you and them.</p>
<p>The dog photo on this site is an AI-generated image. It doesn’t show a client’s dog.</p>
<nav aria-label="Footer">${anchors([...links, ...areas.map(([s, a]) => [`/${s}/`, a.name]), ['/privacy/', 'Privacy policy']])}</nav>
</div></footer>
${sticky ? `<div class="sticky"><a class="btn" href="${sticky}">Request a walk</a>${callLink('Call')}</div>` : ''}
</body>
</html>
`;
  const file = path.endsWith('/') ? `${path}index.html` : path;
  mkdirSync(`${out}${file.slice(0, file.lastIndexOf('/'))}`, { recursive: true });
  writeFileSync(out + file, html);
  if (index) pages.push(canonical);
}
const hero = (h1, lead, extra = '', { form = '', picture = false } = {}) => `<div class="hero"><div class="wrap${form ? ' with-form' : picture ? ' with-photo' : ''}"><div class="intro"><h1>${h1}</h1><p class="lead">${lead}</p>${extra}</div>${form || picture ? photo : ''}${form}</div></div>`;
const article = (prose, aside) => `<div class="sec"><div class="wrap split"><div class="prose">${prose}</div><div>${aside}</div></div></div>`;

// ---------- pages ----------
rmSync(out, { recursive: true, force: true });
mkdirSync(out);
cpSync('public', out, { recursive: true });
cpSync('src/site.js', `${out}/site.js`);

page({
  path: '/',
  title: 'Dog Walking in Sarasota, FL | Sarasota Dog Walking',
  description: 'Need a dog walker in Sarasota? Send one short request for dog walking, pet sitting or overnight care and we’ll pass it to a local pet care provider.',
  head: ld({ '@type': 'WebSite', name: site.name, url: `${site.url}/`, publisher: org })
    + ld({ '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }),
  body: `${hero('Dog walking in Sarasota, for days you can’t be there', 'Send one short request for a walk, a drop-in visit or an overnight stay. We’ll pass it to a local pet care provider.', callLink(`Call ${esc(site.phone)}`),
    { form: requestForm({ page: '/', short: true, heading: 'Request a walk' }) })}
<section class="sec"><div class="wrap"><h2>What you can request</h2><div class="services">
${Object.entries(services).map(([slug, s]) => `<div class="service"><h3><a href="/${slug}/">${s.name}</a></h3><p>${s.blurb}</p><p class="price">${priceOf(slug)}</p></div>`).join('\n')}
</div></div></section>
<section class="sec tint"><div class="wrap"><h2>How it works</h2>${howItWorks}</div></section>
${areas.length ? `<section class="sec"><div class="wrap"><h2>Areas served</h2><p>Each page has local notes on walking spots, heat and building access.</p><ul class="areas">${areas.map(([slug, a]) => `<li><a href="/${slug}/">${a.name}</a></li>`).join('')}</ul></div></section>` : ''}
<section class="sec${areas.length ? ' tint' : ''}"><div class="wrap split"><div class="faq"><h2>Common questions</h2>
${faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('\n')}
</div>${requestForm({ page: '/', id: 'request-2', heading: 'Ready to ask?' })}</div></section>`,
});

for (const [slug, s] of Object.entries(services)) {
  const path = `/${slug}/`;
  page({
    path, title: s.title, description: s.description,
    head: serviceLd(`${s.name} in Sarasota`, path, s.description, 'Sarasota, Florida'),
    body: hero(s.h1, s.lead, `<p class="price">Price: ${priceOf(slug)}</p>`, { picture: true })
      + article(s.body, requestForm({ page: path, service: s.name, heading: `Request ${s.name.toLowerCase()}` })),
  });
}

for (const [slug, a] of areas) {
  const path = `/${slug}/`;
  page({
    path, title: a.title, description: a.description,
    head: serviceLd(a.h1, path, a.description, `${a.name}, Florida`),
    body: hero(a.h1, a.lead)
      + article(a.body, requestForm({ page: path, service: 'Dog walking', heading: `Request a walk ${a.name === 'Siesta Key' ? 'on' : 'in'} ${a.name.replace('Downtown', 'downtown')}` })),
  });
}

page({
  path: '/about/', sticky: '/#request',
  title: 'How It Works | Sarasota Dog Walking',
  description: 'Sarasota Dog Walking takes your pet care request and sends it to a local provider. See what we do, what we don’t do, and what happens next.',
  body: `${hero('How Sarasota Dog Walking works', 'We’re a request service, not a dog walking company. Here’s what that means for you.', '', { picture: true })}
<section class="sec"><div class="wrap">${howItWorks}</div></section>
<section class="sec tint"><div class="wrap prose">
<h2>What we do</h2>
<p>We run this website and its request form. When you send a request, we pass it to ${partner}.</p>
<h2>What we don’t do</h2>
<p>We don’t walk dogs or look after pets, and we don’t employ anyone who does. We don’t set prices or take payment. We also don’t promise that a request will be accepted.</p>
<h2>What to check yourself</h2>
<p>Before you hand over your dog or your keys, meet the person who’ll be caring for them. Ask about experience, insurance, references, price and what happens in an emergency.</p>
<p><a class="btn" href="/#request">Request a walk</a></p>
</div></section>`,
});

page({
  path: '/contact/',
  title: 'Contact Us | Sarasota Dog Walking',
  description: 'Request dog walking, pet sitting or overnight care in Sarasota, or send us a question about this website or the details you’ve shared.',
  body: `${hero('Contact us', 'Need care for your dog? Use the request form. For anything about this website, use the question form.', callLink(`Call ${esc(site.phone)}`))}
<div class="sec"><div class="wrap split">
${requestForm({ page: '/contact/' })}
<form class="request" id="question" name="question" method="POST" action="/thank-you/" data-netlify="true" netlify-honeypot="website">
<h2>Ask about this website</h2>
<p>Use this for privacy requests, corrections or problems with the site.</p>
<input type="hidden" name="form-name" value="question">
<input type="hidden" name="subject" value="Website question from sarasotadogwalking.com">
${honeypot}
<div class="grid">
<label>Your name<input name="name" autocomplete="name" maxlength="100" required></label>
<label>Email<input type="email" name="email" autocomplete="email" maxlength="150" required></label>
<label>Your question<textarea name="message" maxlength="2000" required></textarea></label>
<button type="submit">Send my question</button>
</div></form>
</div></div>
${tel ? `<form name="phone-click" method="POST" data-netlify="true" netlify-honeypot="website" hidden><input type="hidden" name="form-name" value="phone-click"><input name="page"><input name="website"></form>` : ''}`,
});

page({
  path: '/privacy/', sticky: '/#request',
  title: 'Privacy Policy | Sarasota Dog Walking',
  description: 'What Sarasota Dog Walking collects when you send a request, who receives it, and how to ask us to correct or delete your details.',
  body: `${hero('Privacy policy', `Last updated ${site.privacyUpdated}`)}
<div class="sec"><div class="wrap prose">
<h2>What we collect</h2>
<p>When you send a request, we collect what you type in the form: your name, phone number, email address, ZIP code, the service you want, and any details about your dogs, dates and notes. We also record which page you sent it from.</p>
<p>If you use the question form, we collect your name, email address and message.</p>
<p>Please don’t send door codes, alarm codes or key locations. We don’t need them.</p>
<h2>Who receives it</h2>
<p>We send your care request, including your contact details, to ${partner} so they can contact you about it. Once they have it, they are responsible for how they use it.</p>
<p>Our website host, Netlify, stores form entries and checks them for spam on our behalf. Like most hosts, it also handles technical data such as IP addresses.</p>
<h2>What we use it for</h2>
<p>We use your details to pass on your request, answer your questions, and count how many requests this site sends to our partner.${tel ? ' We also count taps on our phone links. That count records the page and time, not your name or number, though our host may log your IP address.' : ''}</p>
<h2>Cookies and tracking</h2>
<p>We don’t set cookies on this site or use advertising trackers.</p>
<h2>Your choices</h2>
<p>To see, correct or delete the details we hold, send us a message with the <a href="/contact/#question">question form</a>. For details already passed on, you may need to ask ${thePartner} as well.</p>
<h2>Children</h2>
<p>This site is for adults who own or care for a pet. Please don’t send a request if you’re under 18.</p>
</div></div>`,
});

page({
  path: '/thank-you/', index: false, sticky: '',
  title: 'Thank You | Sarasota Dog Walking',
  description: 'Your message has been sent.',
  body: `${hero('Thanks, your message is on its way', `If you asked for pet care, your request and contact details go to ${partner}.`, callLink(`Call ${esc(site.phone)}`))}
<div class="sec"><div class="wrap prose">
<h2>What happens next</h2>
<p>${ThePartner} can contact you by phone or email about your request. Check your spam folder too. Nothing is booked until you’ve agreed on the details together.</p>
<h2>While you wait</h2>
<p>Write down your dog’s routine, your vet’s number and the questions you want to ask. Our <a href="/dog-walking/">dog walking</a>, <a href="/pet-sitting/">pet sitting</a> and <a href="/overnight-care/">overnight care</a> pages each have a list to start from.</p>
</div></div>`,
});

page({
  path: '/404.html', index: false, sticky: '/#request',
  title: 'Page Not Found | Sarasota Dog Walking',
  description: 'That page doesn’t exist.',
  body: hero('We can’t find that page', 'It may have moved, or the link may be wrong.', '<p><a class="btn" href="/">Go to the home page</a></p>'),
});

writeFileSync(`${out}/sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((u) => `<url><loc>${u}</loc></url>`).join('\n')}
</urlset>
`);
writeFileSync(`${out}/robots.txt`, `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);
console.log(`${out}: ${pages.length} indexable pages`);
if (!drafts) {
  const hidden = Object.keys(areaPages).filter((s) => !site.areas[s]);
  if (hidden.length) console.log(`Not published (area not confirmed): ${hidden.join(', ')}`);
}
