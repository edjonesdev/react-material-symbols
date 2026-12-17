import { createRequire } from 'node:module';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

const require = createRequire(import.meta.url);
const { MaterialSymbol: EsmMaterialSymbol } = await import('react-material-symbols');
const { MaterialSymbol: CjsMaterialSymbol } = require('react-material-symbols');

for (const [format, MaterialSymbol] of [
	['ESM', EsmMaterialSymbol],
	['CommonJS', CjsMaterialSymbol],
]) {
	const html = renderToStaticMarkup(React.createElement(MaterialSymbol, { icon: 'folder' }));
	if (!html.includes('material-symbols') || !html.includes('folder')) {
		throw new Error(`${format} package export rendered unexpected output: ${html}`);
	}
	console.log(`${format} export: OK`);
}

for (const format of ['ESM', 'CommonJS']) {
	const { FolderIcon } =
		format === 'ESM'
			? await import('react-material-symbols/svg/folder')
			: require('react-material-symbols/svg/folder');
	const html = renderToStaticMarkup(
		React.createElement(FolderIcon, { filled: true, variant: 'rounded', size: 32 })
	);
	if (!html.includes('<svg') || !html.includes('width="32"') || !html.includes('aria-hidden')) {
		throw new Error(`${format} SVG export rendered unexpected output: ${html}`);
	}
	console.log(`${format} SVG export: OK`);
}
