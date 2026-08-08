/**
 * Legacy WordPress URLs -> their home in the new site.
 *
 * Every one of these is already indexed by Google, so they must 301 rather than
 * 404. Product and blog permalinks are derived from the data at build time by
 * scripts/generate-redirects.mjs; only the hand-made pages are listed here.
 *
 * Plain .mjs so astro.config.mjs can import it directly.
 */
export const legacyRedirects = {
  '/about-us-2/': '/about/',
  '/about-us/': '/about/',
  '/our-services-2/': '/services/',
  '/our-services/': '/services/',
  '/our-team-2/': '/research/',
  '/our-team/': '/research/',
  '/research-development/': '/research/',
  '/career/': '/careers/',
  '/contacts/': '/contact/',
  '/contacts-2-2/': '/contact/',
  '/contacts-2/': '/contact/',
  '/shop/': '/products/',
  '/shop-2/': '/products/',
  '/blog-list/': '/blog/',
  '/blog-standard/': '/blog/',
  '/blog-grid-3-columns/': '/blog/',
  '/product-category/fertilizers-en/': '/products/?category=Fertilizers',
  '/product-category/pesticides-en/': '/products/?category=Pesticides',
  '/product-category/fertilizers-en/nbk-en/': '/products/?category=NPK',
  '/product-category/fertilizers-en/suspensions-en/': '/products/?category=Suspensions',
  '/product-category/fertilizers-en/gel-fertilizers-en/': '/products/?category=Gel%20Fertilizers',
  '/product-category/fertilizers-en/super-phosphate-en/': '/products/?category=Super%20Phosphate',
  '/product-category/fertilizers-en/foliar-fertilizers-en/': '/products/?category=Foliar%20Fertilizers',
  '/product-category/fertilizers-en/foliar-fertilizers-en/liquid-fertilizers-en/': '/products/?category=Liquid%20Fertilizers',
  '/product-category/fertilizers-en/foliar-fertilizers-en/powder-fertilizers-en/': '/products/?category=Powder%20Fertilizers',
  // WooCommerce leftovers that should never have been public.
  '/cart-2/': '/products/',
  '/wishlist-page/': '/products/',

  // The Arabic pages used percent-encoded Arabic slugs. These are the ones
  // Google has indexed, so they map onto the new Arabic routes.
  '/ar/%d8%a7%d9%84%d8%b1%d8%a6%d9%8a%d8%b3%d9%8a%d8%a9/': '/ar/',
  '/ar/%d8%b9%d9%86-%d8%a7%d9%84%d8%b4%d8%b1%d9%83%d8%a9/': '/ar/about/',
  '/ar/%d8%ae%d8%af%d9%85%d8%a7%d8%aa%d9%86%d8%a7/': '/ar/services/',
  '/ar/%d8%a7%d9%84%d8%a8%d8%ad%d8%ab-%d9%88%d8%a7%d9%84%d8%aa%d8%b7%d9%88%d9%8a%d8%b1/': '/ar/research/',
  '/ar/%d8%a7%d8%aa%d8%b5%d9%84-%d8%a8%d9%86%d8%a7/': '/ar/contact/',
  '/ar/%d8%a7%d9%84%d9%88%d8%b8%d8%a7%d8%a6%d9%81/': '/ar/careers/',
  '/ar/%d8%a7%d9%84%d9%85%d9%82%d8%a7%d9%84%d8%a7%d8%aa/': '/ar/blog/',
  '/ar/product-category/%d8%a7%d9%84%d8%a7%d8%b3%d9%85%d8%af%d8%a9/': '/ar/products/?category=Fertilizers',
  '/ar/product-category/%d8%a7%d9%84%d9%85%d8%a8%d9%8a%d8%af%d8%a7%d8%aa/': '/ar/products/?category=Pesticides',

  // The legacy site published a real French tree with its own slugs. All eight
  // of these still return 200 on WordPress, so they are indexed and must not
  // 404 once the domain moves. The new French routes reuse the English slugs,
  // so the mapping is by hand rather than derived.
  '/fr/accueil/': '/fr/',
  '/fr/a-propos-de-lentreprise/': '/fr/about/',
  '/fr/nos-services/': '/fr/services/',
  '/fr/recherche-developpement/': '/fr/research/',
  '/fr/offres-demploi/': '/fr/careers/',
  '/fr/contactez-nous/': '/fr/contact/',
  '/fr/product-category/engrais/': '/fr/products/?category=Fertilizers',
  '/fr/product-category/les-insecticides/': '/fr/products/?category=Pesticides',
};
