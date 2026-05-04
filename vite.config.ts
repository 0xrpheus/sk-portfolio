import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, type Plugin } from 'vite';
import { readdirSync, readFileSync, writeFileSync, statSync } from 'fs';
import { join } from 'path';

// Workaround: @tailwindcss/oxide Scanner doesn't recurse into subdirectories,
// so .svelte files in src/routes/** are never scanned. This plugin walks all
// Svelte files, extracts class names, and writes them to src/tw-classes.html
// where the Scanner can reach them (it finds files in the same directory as
// app.css without issues).
function collectSvelteClasses(): Plugin {
	const srcDir = join(process.cwd(), 'src');
	const outFile = join(srcDir, 'tw-classes.html');

	function collect() {
		const walk = (dir: string): string[] =>
			readdirSync(dir).flatMap((f) => {
				const full = join(dir, f);
				return statSync(full).isDirectory() ? walk(full) : [full];
			});

		const classes = new Set<string>();
		walk(srcDir)
			.filter((f) => f.endsWith('.svelte'))
			.forEach((file) => {
				const src = readFileSync(file, 'utf8');
				for (const m of src.matchAll(/class="([^"]+)"/g))
					m[1]
						.split(/\s+/)
						.filter(Boolean)
						.forEach((c) => classes.add(c));
			});

		writeFileSync(outFile, `<div class="${[...classes].join(' ')}"></div>\n`);
	}

	return {
		name: 'collect-svelte-classes',
		enforce: 'pre',
		buildStart: collect,
		configureServer(server) {
			server.watcher.on('change', (path) => {
				if (path.endsWith('.svelte')) collect();
			});
		}
	};
}

export default defineConfig({
	plugins: [collectSvelteClasses(), sveltekit(), tailwindcss()]
});
