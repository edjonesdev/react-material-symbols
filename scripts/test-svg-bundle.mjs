import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'vite';

const root = resolve(fileURLToPath(new URL('../', import.meta.url)));

for (const [name, importStatement] of [
	[
		'barrel',
		`import { FolderIcon } from '${pathToFileURL(join(root, 'dist/svg/index.js')).href}';`,
	],
	[
		'direct',
		`import { FolderIcon } from '${pathToFileURL(join(root, 'dist/svg/icons/folder.js')).href}';`,
	],
]) {
	const directory = await mkdtemp(join(tmpdir(), 'react-material-symbols-svg-'));
	try {
		const entry = join(directory, 'entry.js');
		await writeFile(entry, `${importStatement}\nconsole.log(FolderIcon);\n`);
		await build({
			configFile: false,
			logLevel: 'silent',
			build: {
				outDir: join(directory, 'output'),
				lib: { entry, formats: ['es'], fileName: () => 'bundle.js' },
				rollupOptions: { external: ['react', 'react-dom', 'react/jsx-runtime'] },
			},
		});

		const bundle = await readFile(join(directory, 'output/bundle.js'), 'utf8');
		if (
			!bundle.includes('FolderIcon') ||
			bundle.includes('ShoppingCartIcon') ||
			bundle.includes('HomeIcon')
		) {
			throw new Error(`${name} import included unexpected icons`);
		}
		if (Buffer.byteLength(bundle) > 10_000) {
			throw new Error(
				`${name} import bundle is unexpectedly large: ${Buffer.byteLength(bundle)} bytes`
			);
		}
		console.log(`${name} SVG import: ${Buffer.byteLength(bundle)} bytes, only FolderIcon included`);
	} finally {
		await rm(directory, { recursive: true, force: true });
	}
}
