import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: '/code_and_chill_poertfolio/',
  plugins: [react(), tailwindcss()],
});
