/// <reference types="vitest" />
import { defineConfig } from 'vite';
import { resolve } from 'path';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
	plugins: [react()],
	test: {
		environment: 'jsdom',
	},
	build: {
		lib: {
			entry: resolve(import.meta.dirname, 'src/index.tsx'),
			name: 'ReactMaterialSymbols',
			formats: ['es', 'cjs', 'umd'],
			fileName: (format) => (format === 'cjs' ? 'index.cjs' : `index.${format}.js`),
		},
		rollupOptions: {
			// React is a peer dependency and must not be bundled into the library.
			external: ['react', 'react-dom', 'react/jsx-runtime'],
			output: {
				globals: {
					react: 'React',
					'react-dom': 'ReactDOM',
					'react/jsx-runtime': 'jsxRuntime',
				},
			},
		},
	},
});
