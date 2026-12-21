import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/*
 * base './' damit der Katalog in jedem Unterordner des Webspace läuft,
 * zum Beispiel viandar-consulting.ch/katalog/. Die Seiten laufen über
 * einen HashRouter, der Server braucht darum keine Umleitungsregeln.
 */
export default defineConfig({
  plugins: [react()],
  base: './',
  build: { outDir: 'dist', chunkSizeWarningLimit: 2000 },
});
