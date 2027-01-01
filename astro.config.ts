import { defineConfig, fontProviders } from 'astro/config';

// Addresses from the previous site. They stay alive because other pages link to them.
const oldProjects = [
  'activity-scheduler', 'alfa-pos', 'asset-management', 'cluster-residence',
  'facility-reservation', 'handovers-and-filing', 'idm-schedule-generator',
  'inventory-eureka', 'inventory-jr', 'monogram-ai', 'pesawaran-tax-checker',
  'wedding-invitation',
];

export default defineConfig({
  site: 'https://aldes.dev',
  redirects: Object.fromEntries(oldProjects.map((slug) => [`/work/${slug}`, '/#earlier'])),
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Funnel',
      cssVariable: '--font-funnel',
      fallbacks: ['system-ui', 'sans-serif'],
      options: {
        variants: [
          {
            src: ['./src/assets/funnel-display-latin-wght-normal.woff2'],
            weight: '300 800',
            style: 'normal',
          },
        ],
      },
    },
  ],
});
