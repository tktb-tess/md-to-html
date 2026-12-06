import { defineConfig, type UserConfig } from 'vite';
import { sveltekit, type Config } from '@sveltejs/kit/vite';
import cloudflare from '@sveltejs/adapter-cloudflare';
import tailwindcss from '@tailwindcss/vite';

const kitConfig: Config = {
  adapter: cloudflare(),
  compilerOptions: {
    runes: (o) =>
      o.filename.split(/[/\\]/).includes('node_modules') ? undefined : true,
    experimental: { async: true },
  },
  experimental: { remoteFunctions: true },
};

export default defineConfig(async (_env): Promise<UserConfig> => {
  return {
    plugins: [sveltekit(kitConfig), tailwindcss()],
    server: { port: 8000 },
    preview: { port: 8000 },
    build: { minify: 'oxc' },
  };
});
