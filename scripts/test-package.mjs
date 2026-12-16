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
