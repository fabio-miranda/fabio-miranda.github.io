// Site-wide settings, shared by the config, the data loaders and the checks.
export const SITE = {
  title: 'Fabio Miranda',
  // The browser tab's title: the home page's whole title, and the end of every other page's (owner, 12-12).
  tabTitle: 'fmiranda.me | Fabio Miranda | University of Illinois Chicago',
  description:
    'Fabio Miranda, Assistant Professor of Computer Science at the University of Illinois Chicago: systems and cyberinfrastructure that leverage AI to help make sense of urban data.',
  hostname: 'https://fmiranda.me',
  // Open Graph image for pages that have none of their own.
  image: '/images/fabio-miranda-6-large.jpg',
  // How many items the home page shows before its "all" link.
  papersOnHome: 10,
  grantsOnHome: 5,
  coursesOnHome: 6,
  // The Urban Toolkit wheel: urbantk.org's categories, read at build time, each linking to its filtered papers.
  utk: {
    home: 'https://urbantk.org/',
    center: 'https://urbantk.org/media/brand/utk-circle.webp',
    categoriesUrl: 'https://raw.githubusercontent.com/urban-toolkit/urbantk.org/main/site/data/categories.yaml',
    papersUrl: 'https://urbantk.org/papers/?category=',
    // Arcs clockwise from the left. Unlike urbantk.org's wheel, grammars sit on the right and knowledge bases on
    // the left, so the arcs of the home page's tools (top, right, bottom) face their cards (owner, 12-12).
    // Categories not named here follow, in urbantk.org's order.
    order: ['knowledge', 'dataflow', 'grammars', 'ai'],
  },
  // The two logos in the footer, as on urbantk.org. Both are black, so dark mode shows them inverted.
  institutions: [
    { name: 'Electronic Visualization Laboratory', url: 'https://evl.uic.edu', logo: '/media/institutions/evl.png' },
    { name: 'UIC Computer Science', url: 'https://cs.uic.edu/', logo: '/media/institutions/uic.png' },
  ],
  // Who this site is about, for search engines (schema.org Person on the home page).
  person: {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': 'https://fmiranda.me/',
    name: 'Fabio Miranda',
    givenName: 'Fabio',
    familyName: 'Miranda',
    jobTitle: 'Assistant Professor',
    url: 'https://fmiranda.me/',
    image: 'https://fmiranda.me/images/fabio-miranda-6-large.jpg',
    description: 'Assistant Professor in the Department of Computer Science at the University of Illinois Chicago.',
    sameAs: [
      'https://scholar.google.com/citations?user=9fR0LqAAAAAJ',
      'https://www.wikidata.org/wiki/Q88823353',
      'https://cs.uic.edu/profiles/miranda-fabio/',
      'https://www.linkedin.com/in/fabiomarkusmiranda',
      'https://www.researchgate.net/profile/Fabio_Miranda13',
      'https://dblp.org/pid/146/8277.html',
      'https://github.com/fabio-miranda',
    ],
    worksFor: {
      '@type': 'CollegeOrUniversity',
      name: 'University of Illinois Chicago',
      url: 'https://www.uic.edu/',
      sameAs: 'https://en.wikipedia.org/wiki/University_of_Illinois_Chicago',
    },
    alumniOf: [
      {
        '@type': 'CollegeOrUniversity',
        name: 'New York University',
        url: 'https://www.nyu.edu/',
        sameAs: 'https://en.wikipedia.org/wiki/New_York_University',
      },
      {
        '@type': 'CollegeOrUniversity',
        name: 'Pontifical Catholic University of Rio de Janeiro',
        url: 'https://www.puc-rio.br/english/',
        sameAs: 'https://en.wikipedia.org/wiki/Pontifical_Catholic_University_of_Rio_de_Janeiro',
      },
      {
        '@type': 'CollegeOrUniversity',
        name: 'Federal University of Minas Gerais',
        url: 'https://ufmg.br/international-visitors',
        sameAs: 'https://en.wikipedia.org/wiki/Federal_University_of_Minas_Gerais',
      },
    ],
  },
}
