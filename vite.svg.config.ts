import { defineConfig } from 'vite';
import { resolve } from 'path';
import react from '@vitejs/plugin-react';

const format = process.env.SVG_FORMAT === 'cjs' ? 'cjs' : 'es';

// Build the generated per-icon modules separately from the legacy font bundle.
// preserveModules is what makes direct per-icon imports and consumer tree-shaking work.
export default defineConfig({
	plugins: [react()],
	build: {
		outDir: 'dist',
		emptyOutDir: false,
		target: 'es2020',
		lib: {
			entry: resolve(import.meta.dirname, 'src/svg/index.ts'),
			formats: [format],
		},
		rollupOptions: {
			external: ['react', 'react-dom', 'react/jsx-runtime'],
			output: {
				exports: 'named',
				preserveModules: true,
				preserveModulesRoot: 'src',
				entryFileNames: format === 'cjs' ? '[name].cjs' : '[name].js',
			},
		},
	},
});
