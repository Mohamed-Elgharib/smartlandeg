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
   * paste the endpoint from whichever service you use — Formspree
   * (https://formspree.io/f/xxxxxxx), Web3Forms, or your host's form handler.
   *
   * Until this is set, the form still works: it opens the visitor's mail client
   * with everything they typed already filled in, addressed to `email` above.
   */
  formEndpoint: '',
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
