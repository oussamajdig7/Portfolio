import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Inlines the small critical CSS bundle into index.html to eliminate
 * render-blocking stylesheet requests and preloads the responsive LCP hero image.
 */
function optimizeCriticalDelivery() {
  return {
    name: 'optimize-critical-delivery',
    apply: 'build',
    enforce: 'post',
    generateBundle(_, bundle) {
      const htmlAsset = bundle['index.html'];
      if (!htmlAsset || typeof htmlAsset.source !== 'string') return;

      let html = htmlAsset.source;

      // Collect and inline emitted CSS stylesheets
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

      // Discover hashed hero profile WebP assets and inject preload hint for LCP
      const profile400 = Object.keys(bundle).find((f) => /assets\/profile-400-.*\.webp$/.test(f));
      const profile800 = Object.keys(bundle).find((f) => /assets\/profile-800-.*\.webp$/.test(f));
      if (profile400) {
        const srcSet = profile800
          ? `/${profile400} 400w, /${profile800} 800w`
          : `/${profile400} 400w`;
        const preloadTag = `<link rel="preload" as="image" type="image/webp" href="/${profile400}" imagesrcset="${srcSet}" imagesizes="(max-width: 640px) calc(100vw - 3rem), 384px" fetchpriority="high" />`;
        html = html.replace('</head>', `    ${preloadTag}\n  </head>`);
      }

      htmlAsset.source = html;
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
    optimizeCriticalDelivery(),
  ],
}));
