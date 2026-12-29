import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// https://vite.dev/config/
export default defineConfig({
  base: '/', // Changed from '/portfolio/'
  plugins: [react()],
})
  build: {
    target: 'esnext',
    cssCodeSplit: true,
    minify: 'esbuild',
    rollupOptions: {
      output: {
        manualChunks(id: string) {
          const normalized = id.replace(/\\/g, '/');
          if (normalized.includes('node_modules/three/')) {
            return 'vendor-three';
          }
          if (normalized.includes('node_modules/@react-three/')) {
            return 'vendor-r3f';
          }
          if (normalized.includes('node_modules/framer-motion/')) {
            return 'vendor-framer';
          }
          if (normalized.includes('node_modules/lucide-react/')) {
            return 'vendor-icons';
          }
        },
      },
    },
  },
});
