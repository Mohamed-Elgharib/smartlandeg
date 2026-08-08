/**
 * Single source of truth for company facts that appear in more than one place.
 *
 * NOTE FOR SMART LAND: the legacy site published two different addresses and
 * two different phone numbers, and the contact page's email was missing its
 * `.eg`. Both locations are listed below — please confirm which is the postal
 * address and which is the factory, and delete whichever is wrong.
 */

export const site = {
  name: 'Smart Land',
  legalName: 'Smart Land for Agricultural Development',
  tagline: 'From earth to sky, we care with safety',
  founded: 2018,
  url: 'https://smartland.com.eg',

  email: 'info@smartland.com.eg',

  phones: [
    { label: 'Sales', number: '+20 10 3000 4334', href: 'tel:+201030004334' },
    { label: 'Office', number: '+20 10 6462 4215', href: 'tel:+201064624215' },
  ],

  locations: [
    {
      label: 'Factory',
      lines: ['Factory No. 152, Industrial Area', '6th of October City, Giza', 'Egypt'],
      linesAr: ['مصنع رقم ١٥٢، المنطقة الصناعية', 'مدينة السادس من أكتوبر، الجيزة', 'مصر'],
    },
    {
      label: 'Office',
      lines: ['Second District', '6th of October City, Giza', 'Egypt'],
      linesAr: ['الحي الثاني', 'مدينة السادس من أكتوبر، الجيزة', 'مصر'],
    },
  ],

  social: [
    { label: 'Facebook', href: 'https://www.facebook.com/smart.land.agricultural.development/' },
  ],

  /**
   * Where the contact form posts. A static site cannot send mail on its own, so
   * delivery is handed to one of three things, in this order:
   *
   * 1. `formEndpoint` — a third-party handler, if you ever move off Netlify.
   *    Paste the URL from Formspree (https://formspree.io/f/xxxxxxx), Web3Forms
   *    or your host. Takes precedence over `netlifyForm` when both are set.
   *
   * 2. `netlifyForm` — the name of a Netlify Forms form. Netlify's build bot
   *    scans the deployed HTML for `<form data-netlify="true">` and provisions
   *    the handler itself, so there is nothing to sign up for while the site is
   *    hosted there. Submissions appear in the Netlify dashboard; the email
   *    notification to info@smartland.com.eg is configured in the UI, not here.
   *
   * 3. Neither — the form opens the visitor's mail client with everything they
   *    typed, addressed to `email` above. Never a dead end.
   */
  formEndpoint: '',
  netlifyForm: 'contact',
} as const;

/** Figures quoted on the legacy site. Update here, not in the page markup. */
export const facts = {
  yearsExperience: 18,
  researchers: 13,
  laboratories: 4,
  salesGrowthTarget: '100% every five years',
} as const;

export const nav = [
  { key: 'products', href: '/products/' },
  { key: 'research', href: '/research/' },
  { key: 'services', href: '/services/' },
  { key: 'about', href: '/about/' },
  { key: 'blog', href: '/blog/' },
  { key: 'careers', href: '/careers/' },
] as const;
