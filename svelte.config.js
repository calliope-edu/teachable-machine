import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	// Consult https://svelte.dev/docs/kit/integrations
	// for more information about preprocessors
	preprocess: vitePreprocess(),
	kit: {
		// No `fallback` page: every route is prerendered, and Cloudflare Pages
		// answers a path without a file with `index.html`, which is the same SPA
		// shell as any page (`ssr = false`); the client router takes it from there.
		adapter: adapter(),
		// Absolute asset paths (`/_app/…`) in every page, not `./_app/…`. Cloudflare
		// Pages answers a path without a file with `index.html` (the build has no
		// top-level 404.html); with relative paths that page then loads its scripts
		// from below the requested path and stays blank (`/a/b` → `/a/_app/…`).
		// The site only ever runs at the root of its domain.
		paths: { relative: false }
	},
	vitePlugin: {
		inspector: {
			toggleKeyCombo: 'control-y'
		}
	}
};

export default config;
