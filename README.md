# React Material Symbols ![NodeJS CI](https://github.com/edjonesdev/react-material-symbols/actions/workflows/ci.yml/badge.svg) ![Publish](https://github.com/edjonesdev/react-material-symbols/actions/workflows/publish.yml/badge.svg) ![Release](https://github.com/edjonesdev/react-material-symbols/actions/workflows/release.yml/badge.svg)

A simple package for adding [Material Symbols](https://fonts.google.com/icons?icon.set=Material+Symbols) to any React project.

![foo](/preview.png "icons preview")

## Authors

- [@edjonesdev](https://www.github.com/edjonesdev)

## Installation

Install with npm

```bash
  npm i react-material-symbols
```

Requires React 18.2 or React 19 (`react` and `react-dom` are peer dependencies).

## SVG icons

Use per-icon SVG components when you only want the icons you import included in your application
bundle. No font download or CSS import is required.

```tsx
import { FolderIcon } from 'react-material-symbols/svg/folder';

export default function App() {
	return <FolderIcon variant='rounded' filled size={24} color='red' />;
}
```

The direct path above guarantees that only `FolderIcon` is loaded. You can also use named imports
from `react-material-symbols/svg`; bundlers with ES module tree-shaking will remove unused icons.
Every icon in `SymbolCodepoints` is available in all three design families and both fill states.

| Prop      | Type                                  | Description                                                        |
| :-------- | :------------------------------------ | :----------------------------------------------------------------- |
| `variant` | `'outlined' \| 'rounded' \| 'sharp'` | **Default `'outlined'`**. Selects the design family.               |
| `filled`  | `boolean \| undefined`                | **Default `false`**. Selects the filled SVG instead of the outline. |
| `size`    | `number \| undefined`                 | **Default `24`**. Sets SVG width and height in pixels.             |
| `color`   | `string \| undefined`                 | **Default `currentColor`**. Sets the color used by the SVG.        |

Other standard SVG attributes, event handlers, `className`, `style`, `title`, and `ref` are also
supported. SVG icons use weight 400, grade 0, and optical size 48. Use the font API below for
arbitrary `weight`, `grade`, and optical-size customization.

## Font icons and variable axes

#### `type MaterialSymbolProps`

| Prop     | Type                                                     | Description                                                                                                                                                                                |
| :------- | :------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `icon`   | `'10k' \| '10mp' \| ... 4302 more ... \| 'zoom_out_map'` | **Required**. The name of the icon to render.                                                                                                                                              |
| `fill`   | `boolean \| undefined`                                   | **Default `false`**. Fill gives you the ability to modify the default icon style. A single icon can render both unfilled and filled states.                                                |
| `weight` | `100 \| 200 \| ... 6 more ... \| 900 \| undefined`       | **Default `inherit`**. Weight defines the symbol’s stroke weight, with a range of weights between thin (100) and heavy (900). Weight can also affect the overall size of the symbol.       |
| `grade`  | `number \| undefined`                                    | **Default `inherit`**. Weight and grade affect a symbol’s thickness. Adjustments to grade are more granular than adjustments to weight and have a small impact on the size of the symbol.  |
| `size`   | `number \| undefined`                                    | **Default `inherit`**. Size defines the icon width and height in pixels. For the image to look the same at different sizes, the stroke weight (thickness) changes as the icon size scales. |
| `color`  | `string \| undefined`                                    | **Default `inherit`**. Color accepts key values (`'red'`, `'blue'`, `'indigo'`, etc.), `<hex-color>`, `<rgb()>`, `<hsl()>` and `<hwb()>` values.                                           |
| `as`     | `React.ElementType \| undefined`                         | **Default `'span'`**. Set the HTML Element for the icon.                                                                                                                                   |

## Examples

```TSX
import { MaterialSymbol } from 'react-material-symbols';
import 'react-material-symbols/rounded'; // Place in your root app file. There are also `sharp` and `outlined` variants.

export default function App() {
  return (
    <MaterialSymbol icon="folder" size={24} fill grade={-25} color='red' />
  )
}

```

## Demo

<https://react-material-symbols.vercel.app/>

## Development

Use the Node version in `.nvmrc`, then install and verify the project:

```bash
npm ci
npm test
npm run typecheck
npm run build
npm run test:package
npm run test:svg-bundle
npm run build-storybook
```

### Updating Material Symbols

The fonts, icon-name union, and per-icon SVG modules are generated from Google's official
[`material-design-icons`](https://github.com/google/material-design-icons) repository. Run
`npm run generate:svg` after updating the fonts or checkout:

```bash
npm run update:icons
```

This downloads the latest `master` versions of all three variable fonts and their shared
codepoint list. To reproduce an exact set, pass an upstream commit SHA:

```bash
npm run update:icons -- 10ecc14790612ca8fd164e3f4ffe9c16fc50d5b7
```

Review the generated changes, then run the checks above. The generator validates all downloads
before replacing any files and reports icons added or removed upstream.

## Releasing

Release Please opens a release PR after changes land on `main`. Merging that PR creates a GitHub
release, which triggers the npm publish workflow. The repository needs `PERSONAL_ACCESS_TOKEN`
(for Release Please and downstream workflow triggering) and `NPM_TOKEN` (for npm publishing).
`CHROMATIC_PROJECT_TOKEN` is optional; Chromatic is skipped when it is not set.

## License

Material Symbols are created by [Google](https://github.com/google/material-design-icons#license).

> We have made these icons available for you to incorporate into your products under the [Apache License Version 2.0](https://www.apache.org/licenses/LICENSE-2.0.txt). Feel free to remix and re-share these icons and documentation in your products. We'd love attribution in your app's about screen, but it's not required.
