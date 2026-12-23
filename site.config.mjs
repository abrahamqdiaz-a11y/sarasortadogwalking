// Every fact about the business lives here. Leave a value as null if you
// don't have it: the site then leaves that part out.
export default {
  url: 'https://sarasotadogwalking.com',
  name: 'Sarasota Dog Walking',

  // The partner's business name, e.g. 'Happy Tails Pet Care'.
  // null shows "a local Sarasota pet care provider".
  partnerName: null,

  // The partner's phone, e.g. '(941) 555-0100'. null hides every call button.
  phone: null,

  // Date shown on the privacy policy. Change it when the policy changes.
  privacyUpdated: 'December 23, 2026',

  // price: e.g. '$25 for 30 minutes'. null shows "Ask for a quote".
  services: {
    'dog-walking': { price: null },
    'pet-sitting': { price: null },
    'overnight-care': { price: null },
  },

  // Set an area to true ONLY once the partner confirms they serve it.
  // Until then its page is not published, linked or in the sitemap.
  // See the drafts with: npm run preview
  areas: {
    'siesta-key': false,
    'lakewood-ranch': false,
    'palmer-ranch': false,
    'downtown-sarasota': false,
  },
};
