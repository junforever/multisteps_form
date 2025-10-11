import { defineConfig, loadEnv, type Plugin, type ViteDevServer } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import tailwindcss from '@tailwindcss/vite';
import type { IncomingMessage, ServerResponse } from 'http';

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
    plugins: [react(), tailwindcss(), webmanifestPlugin()],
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
            // React ecosystem
            'react-vendor': ['react', 'react-dom'],
            // Form libraries
            'form-vendor': ['@formity/react', '@hookform/resolvers', 'react-hook-form'],
            // Validation libraries
            'validation-vendor': ['zod'],
            // UI utilities
            'ui-vendor': ['clsx', 'tailwind-merge'],
          },
        },
      },
    },
  };
});
