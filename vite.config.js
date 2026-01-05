import { defineConfig } from 'vite';
import { resolve } from 'path';
import { renameSync, existsSync, rmSync, readFileSync, writeFileSync } from 'fs';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        popup: resolve(__dirname, 'src/popup/popup.html'),
        background: resolve(__dirname, 'src/background/background.js'),
        content: resolve(__dirname, 'src/content/content.js'),
      },
      output: {
        entryFileNames: '[name].js',
        chunkFileNames: '[name].js',
        assetFileNames: '[name][extname]',
      },
    },
  },
  publicDir: 'public',
  plugins: [
    vue(),
    {
      name: 'fix-extension-paths',
      closeBundle() {
        const srcPath = 'dist/src/popup/popup.html';
        const destPath = 'dist/popup.html';
        
        if (existsSync(srcPath)) {
          let html = readFileSync(srcPath, 'utf-8');
          // Fix paths - make them relative without leading slash
          html = html.replace(/(src|href)="[^"]*\/([^"\/]+)"/g, '$1="./$2"');
          writeFileSync(destPath, html);
          rmSync('dist/src', { recursive: true, force: true });
        }
      },
    },
  ],
});
