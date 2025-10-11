import { defineConfig, loadEnv, type Plugin, type ViteDevServer } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import tailwindcss from '@tailwindcss/vite';
import type { IncomingMessage, ServerResponse } from 'http';
import { visualizer } from 'rollup-plugin-visualizer';

// Plugin to set correct MIME type for webmanifest
const webmanifestPlugin = (): Plugin => ({
  name: 'webmanifest-mime',
  configureServer(server: ViteDevServer) {
    server.middlewares.use((req: IncomingMessage, res: ServerResponse, next: () => void) => {
      if (req.url?.endsWith('.webmanifest')) {
        res.setHeader('Content-Type', 'application/manifest+json');
      }
      next();
    });
  },
});

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [
      react(),
      tailwindcss(),
      webmanifestPlugin(),
      visualizer({
        filename: 'dist/stats.yml',
        template: 'list', // 👉 genera un archivo yml en lugar de HTML
        brotliSize: true, // incluye tamaños Brotli
        gzipSize: true, // incluye tamaños Gzip
      }),
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
    server: {
      open: true,
      port: parseInt(env.VITE_PORT || '5173'),
    },
    build: {
      rollupOptions: {
        output: {
          assetFileNames: assetInfo => {
            if (assetInfo.name?.endsWith('.webmanifest')) {
              return '[name][extname]';
            }
            return 'assets/[name]-[hash][extname]';
          },
          manualChunks: {
            // Core React (smaller chunk)
            'react-vendor': ['react', 'react-dom'],

            // Heavy animation libraries
            'animation-vendor': ['gsap', '@gsap/react', 'motion'],

            // UI libraries
            'ui-vendor': ['@headlessui/react', '@heroicons/react', 'prism-react-renderer'],

            // Form handling
            'form-vendor': ['@formity/react', '@hookform/resolvers', 'react-hook-form'],

            // Validation
            'validation-vendor': ['zod'],

            // Styling utilities
            'style-vendor': ['clsx', 'tailwind-merge', 'tailwind-variants'],
          },
        },
      },
    },
  };
});
