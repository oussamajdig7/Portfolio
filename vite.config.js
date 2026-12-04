import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { fileURLToPath } from 'url';
import { SEO_ROUTES, buildJsonLd } from './src/data/seo.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function replaceMetaContent(html, attrName, attrValue, newContent) {
  const escaped = newContent.replace(/"/g, '&quot;');
  const pattern = new RegExp(
    `(<meta\\s+[^>]*${attrName}=["']${attrValue}["'][^>]*\\bcontent=["'])[^"']*(["'][^>]*>)`,
    'i',
  );
  if (pattern.test(html)) {
    return html.replace(pattern, `$1${escaped}$2`);
  }
  const reversePattern = new RegExp(
    `(<meta\\s+[^>]*\\bcontent=["'])[^"']*(["'][^>]*${attrName}=["']${attrValue}["'][^>]*>)`,
    'i',
  );
  return html.replace(reversePattern, `$1${escaped}$2`);
}

function escapeHtml(text) {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function renderRouteHtml(baseHtml, routePath, routeConfig) {
  let out = baseHtml;
  out = out.replace(/<title>[^<]*<\/title>/i, `<title>${escapeHtml(routeConfig.title)}</title>`);
  out = out.replace(
    /<link\s+rel=["']canonical["']\s+href=["'][^"']*["']\s*\/?>/i,
    `<link rel="canonical" href="${routeConfig.canonical}" />`,
  );
  out = replaceMetaContent(out, 'name', 'description', routeConfig.description);
  out = replaceMetaContent(out, 'property', 'og:title', routeConfig.title);
  out = replaceMetaContent(out, 'property', 'og:description', routeConfig.description);
  out = replaceMetaContent(out, 'property', 'og:url', routeConfig.canonical);
  out = replaceMetaContent(out, 'name', 'twitter:title', routeConfig.title);
  out = replaceMetaContent(out, 'name', 'twitter:description', routeConfig.description);

  const jsonLd = JSON.stringify(buildJsonLd(routePath)).replace(/<\/script/gi, '<\\/script');
  const jsonLdTag = `<script id="structured-data" type="application/ld+json">${jsonLd}</script>`;
  out = out.replace('</head>', `    ${jsonLdTag}\n  </head>`);

  if (routeConfig.noscriptHtml) {
    out = out.replace(
      '<div id="root"></div>',
      `<div id="root"></div>\n    <noscript>${routeConfig.noscriptHtml.trim()}</noscript>`,
    );
  }

  return out;
}

/**
 * Inlines the small critical CSS bundle into index.html, preloads the responsive
 * LCP hero image, and emits static SEO-enriched HTML entry points for every route.
 */
function optimizeCriticalDeliveryAndSeo() {
  return {
    name: 'optimize-critical-delivery-and-seo',
    apply: 'build',
    enforce: 'post',
    generateBundle(_, bundle) {
      const htmlAsset = bundle['index.html'];
      if (!htmlAsset || typeof htmlAsset.source !== 'string') return;

      let html = htmlAsset.source;

      for (const [fileName, chunk] of Object.entries(bundle)) {
        if (fileName.endsWith('.css') && typeof chunk.source === 'string') {
          const escaped = fileName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
          const linkPattern = new RegExp(
            `<link[^>]+rel=["']stylesheet["'][^>]+href=["']/?${escaped}["'][^>]*>\\s*`,
            'g',
          );
          if (linkPattern.test(html)) {
            html = html.replace(linkPattern, `<style>${chunk.source}</style>\n    `);
            delete bundle[fileName];
          }
        }
      }

      const profile400 = Object.keys(bundle).find((f) => /assets\/profile-400-.*\.webp$/.test(f));
      const profile800 = Object.keys(bundle).find((f) => /assets\/profile-800-.*\.webp$/.test(f));
      if (profile400) {
        const srcSet = profile800
          ? `/${profile400} 400w, /${profile800} 800w`
          : `/${profile400} 400w`;
        const preloadTag = `<link rel="preload" as="image" type="image/webp" href="/${profile400}" imagesrcset="${srcSet}" imagesizes="(max-width: 640px) calc(100vw - 3rem), 384px" fetchpriority="high" />`;
        html = html.replace('</head>', `    ${preloadTag}\n  </head>`);
      }

      // Emit per-route static HTML snapshots with route-specific canonical, meta, JSON-LD, and noscript content
      for (const [routePath, routeConfig] of Object.entries(SEO_ROUTES)) {
        if (routePath === '/') continue;
        this.emitFile({
          type: 'asset',
          fileName: `${routeConfig.slug}.html`,
          source: renderRouteHtml(html, routePath, routeConfig),
        });
      }

      htmlAsset.source = renderRouteHtml(html, '/', SEO_ROUTES['/']);
    },
  };
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    sourcemap: 'hidden',
  },
  plugins: [
    react(
      mode === 'development'
        ? {
            babel: {
              plugins: ['react-dev-locator'],
            },
          }
        : undefined,
    ),
    optimizeCriticalDeliveryAndSeo(),
  ],
}));
