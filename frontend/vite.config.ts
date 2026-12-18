import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

function getSiteUrl(): string {
  const explicit = process.env.SITE_URL?.trim();
  if (explicit) {
    const normalized = explicit.startsWith('http') ? explicit : `https://${explicit}`;
    return normalized.replace(/\/+$/, '');
  }
  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProd) {
    return `https://${vercelProd}`.replace(/\/+$/, '');
  }
  return 'http://localhost:5173';
}

function isIndexingAllowed(): boolean {
  const vercelEnv = process.env.VERCEL_ENV?.trim();
  return !vercelEnv || vercelEnv === 'production';
}

function portfolioSeoPlugin(): Plugin {
  const siteUrl = getSiteUrl();
  const allowIndex = isIndexingAllowed();

  const title =
    'Mohammad Muntasir Haque — CSE | Lecturer/Contractual Lecturer/RA/TA Candidate | Software Developer';
  const description =
    'Academic and software engineering portfolio of Mohammad Muntasir Haque. B.Sc. CSE (BRAC University, CGPA 3.95/4.00), M.Sc. CSE (MIST), CSE110 Student Tutor, ML research, and full-stack software development.';
  const ogImageUrl = `${siteUrl}/og-image.png`;
  const canonicalUrl = `${siteUrl}/`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Mohammad Muntasir Haque',
    url: siteUrl,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Dhaka',
      addressCountry: 'Bangladesh',
    },
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'BRAC University',
    },
    knowsAbout: [
      'Computer Science and Engineering',
      'Deep Reinforcement Learning',
      'Graph Neural Networks',
      'Natural Language Processing',
      'Software Engineering',
      'Python',
      'Django',
      'React',
      'TypeScript',
    ],
    sameAs: [
      'https://www.linkedin.com/in/muntasir2727',
      'https://github.com/mdmuntasir27',
    ],
  };

  return {
    name: 'portfolio-seo',
    transformIndexHtml() {
      const tags = [
        { tag: 'title', children: title, injectTo: 'head' as const },
        {
          tag: 'meta',
          attrs: { name: 'description', content: description },
          injectTo: 'head' as const,
        },
        {
          tag: 'link',
          attrs: { rel: 'canonical', href: canonicalUrl },
          injectTo: 'head' as const,
        },
        ...(allowIndex
          ? []
          : [
              {
                tag: 'meta',
                attrs: { name: 'robots', content: 'noindex' },
                injectTo: 'head' as const,
              },
            ]),
        {
          tag: 'meta',
          attrs: { property: 'og:type', content: 'website' },
          injectTo: 'head' as const,
        },
        {
          tag: 'meta',
          attrs: { property: 'og:title', content: 'Mohammad Muntasir Haque' },
          injectTo: 'head' as const,
        },
        {
          tag: 'meta',
          attrs: { property: 'og:description', content: description },
          injectTo: 'head' as const,
        },
        {
          tag: 'meta',
          attrs: { property: 'og:url', content: canonicalUrl },
          injectTo: 'head' as const,
        },
        {
          tag: 'meta',
          attrs: { property: 'og:image', content: ogImageUrl },
          injectTo: 'head' as const,
        },
        {
          tag: 'meta',
          attrs: { property: 'og:image:width', content: '1200' },
          injectTo: 'head' as const,
        },
        {
          tag: 'meta',
          attrs: { property: 'og:image:height', content: '630' },
          injectTo: 'head' as const,
        },
        {
          tag: 'meta',
          attrs: {
            property: 'og:image:alt',
            content:
              'Mohammad Muntasir Haque — Computer Science & Engineering | Lecturer/Contractual Lecturer/RA/TA Candidate | Software Developer',
          },
          injectTo: 'head' as const,
        },
        {
          tag: 'meta',
          attrs: { property: 'og:site_name', content: 'Mohammad Muntasir Haque' },
          injectTo: 'head' as const,
        },
        {
          tag: 'meta',
          attrs: { name: 'twitter:card', content: 'summary_large_image' },
          injectTo: 'head' as const,
        },
        {
          tag: 'meta',
          attrs: { name: 'twitter:title', content: 'Mohammad Muntasir Haque' },
          injectTo: 'head' as const,
        },
        {
          tag: 'meta',
          attrs: { name: 'twitter:description', content: description },
          injectTo: 'head' as const,
        },
        {
          tag: 'meta',
          attrs: { name: 'twitter:image', content: ogImageUrl },
          injectTo: 'head' as const,
        },
        {
          tag: 'script',
          attrs: { type: 'application/ld+json' },
          children: JSON.stringify(jsonLd),
          injectTo: 'head' as const,
        },
      ];
      return tags;
    },
    generateBundle() {
      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${canonicalUrl}</loc>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`;
      const robots = allowIndex
        ? `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${siteUrl}/sitemap.xml\n`
        : `User-agent: *\nDisallow: /\nDisallow: /api/\n`;

      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: sitemap,
      });
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: robots,
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), portfolioSeoPlugin()],
  server: {
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true,
      },
    },
  },
});
