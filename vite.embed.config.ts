import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';

// WordPress sayfa içi yükleyici derlemesi: dist-embed/tabirly-astro.js
export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: { 'process.env.NODE_ENV': JSON.stringify('production') },
  build: {
    outDir: 'dist-embed',
    emptyOutDir: true,
    cssCodeSplit: false,
    minify: true,
    lib: {
      entry: path.resolve(__dirname, 'src/embed.tsx'),
      formats: ['es'],
      fileName: () => 'tabirly-astro.js',
    },
    rollupOptions: { output: { minify: true, chunkFileNames: 'chunks/[name]-[hash].js' } },
  },
});
