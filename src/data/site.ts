// ─────────────────────────────────────────────
// Site-wide information: change it here once and
// every page (side menu, footer…) updates.
// ─────────────────────────────────────────────

export const site = {
  name: 'Orkay Pazarcı',
  about: 'Istanbul-Based Composer',
  education: ['Istanbul Topkapi University', 'BA in Composition (2026)'],
  email: 'info@orkaypazarci.com',
  social: {
    soundcloud: 'https://soundcloud.com/orkaypazarci',
    youtube: 'https://www.youtube.com/@orkaypazarci',
    instagram: 'https://www.instagram.com/orkaypazarci/',
  },
};

// © year in the page footers — always the year the site was last built
export const year = new Date().getFullYear();

// Main menu (order = order on the site)
export const menu = [
  { page: 'index', label: 'Home' },
  { page: 'biography', label: 'Biography' },
  { page: 'works', label: 'Works' },
  { page: 'events', label: 'Events' },
  { page: 'gallery', label: 'Gallery' },
  { page: 'contact', label: 'Contact' },
];
