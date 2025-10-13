import { defineConfig, loadEnv, type Plugin, type ViteDevServer } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import tailwindcss from '@tailwindcss/vite';
import type { IncomingMessage, ServerResponse } from 'http';
import { visualizer } from 'rollup-plugin-visualizer';
import viteCompression from 'vite-plugin-compression';

// función para generar dinámicamente el nombre del archivo stats
const getTimestampedFilename = () => {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');

  const year = now.getFullYear();
  const month = pad(now.getMonth() + 1);
  const day = pad(now.getDate());
  const hour = pad(now.getHours());
  const minute = pad(now.getMinutes());
  const second = pad(now.getSeconds());

  return `stats_${year}_${month}_${day}_${hour}_${minute}_${second}.yml`;
};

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
        filename: `stats/${getTimestampedFilename()}`,
        template: 'list', // 👉 genera un archivo yml en lugar de HTML, raw-data para ver las dependencias entre paquetes en formato json
        brotliSize: true, // incluye tamaños Brotli
        gzipSize: true, // incluye tamaños Gzip
      }),
      // Generar gzip
      viteCompression({
        verbose: true, // Muestra info en consola
        disable: false, // Activado
        threshold: 10240, // Solo archivos mayores a 10KB
        algorithm: 'gzip', // gzip
        ext: '.gz',
      }),

      // Generar Brotli
      viteCompression({
        verbose: true,
        disable: false,
        threshold: 10240,
        algorithm: 'brotliCompress', // Brotli
        ext: '.br',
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
      outDir: 'dist',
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
