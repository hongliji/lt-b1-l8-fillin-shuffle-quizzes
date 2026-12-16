import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  output: 'static',
  base: '/lt-b1-l8-fillin-shuffle-quizzes',
  vite: {
    plugins: [tailwindcss()],
  },
});
