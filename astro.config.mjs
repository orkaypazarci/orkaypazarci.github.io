import { defineConfig } from 'astro/config';

// orkaypazarci.com — static site, built to plain .html files
export default defineConfig({
  site: 'https://orkaypazarci.com',
  build: {
    format: 'file',            // works.astro -> works.html (keeps the old URLs)
    inlineStylesheets: 'never',
  },
  compressHTML: false,
});
