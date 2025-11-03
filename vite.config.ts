import { fileURLToPath, URL } from 'node:url';

import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import vueDevTools from 'vite-plugin-vue-devtools';
import { resolve } from 'path';
import { copyFileSync } from 'fs';

// https://vite.dev/config/
export default defineConfig({
	plugins: [
		vue(),
		vueDevTools(),
		{
			name: 'copy-manifest',
			closeBundle() {
				copyFileSync('manifest.json', 'dist/manifest.json');
			}
		}
	],
	resolve: {
		alias: {
			'@': fileURLToPath(new URL('./src', import.meta.url))
		},
	},
	build: {
		outDir: 'dist',
		rollupOptions: {
			input: {
				index: resolve(__dirname, 'index.html')
			}
		},
		copyPublicDir: true
	}
});
