import { defineConfig } from 'vite';
import { sveltekit, type Config } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import adapterStatic from '@sveltejs/adapter-static';

const kitConfig: Config = {
  adapter: adapterStatic({ pages: 'dist', strict: true }),
  paths: { base: '/md-to-html' },
  compilerOptions: {
    runes: (o) =>
      o.filename.split(/[/\\]/).includes('node_modules') ? undefined : true,
    experimental: { async: true },
  },
  experimental: { remoteFunctions: true },
};

// https://vite.dev/config/
export default defineConfig(async (_env) => {
  return {
    plugins: [sveltekit(kitConfig), tailwindcss()],
    server: { port: 8000 },
    preview: { port: 8000 },
  };
});
