import { describe, expect, it } from 'vitest';
import { createRef } from 'react';
import { render } from '@testing-library/react';

import { createSvgIcon } from './createSvgIcon';
import { FolderIcon } from './icons/folder';

const paths = {
	outlined: { default: 'M0 0h10v10H0z', filled: 'M0 0h20v20H0z' },
	rounded: { default: 'M0 0h30v30H0z', filled: 'M0 0h40v40H0z' },
	sharp: { default: 'M0 0h50v50H0z', filled: 'M0 0h60v60H0z' },
};
const TestIcon = createSvgIcon('TestIcon', paths);

describe('createSvgIcon', () => {
	it('renders an outlined, unfilled icon by default', () => {
		const { container } = render(<TestIcon />);
		const svg = container.querySelector('svg')!;
		expect(svg.getAttribute('width')).toBe('24');
		expect(svg.getAttribute('height')).toBe('24');
		expect(svg.getAttribute('viewBox')).toBe('0 -960 960 960');
		expect(svg.getAttribute('aria-hidden')).toBe('true');
		expect(svg.querySelector('path')?.getAttribute('d')).toBe(paths.outlined.default);
	});

	it('supports fill state, variants, size, color, accessibility, and refs', () => {
		const ref = createRef<SVGSVGElement>();
		const { container } = render(
			<TestIcon
				filled
				variant='rounded'
				size={32}
				color='red'
				className='example'
				title='Example icon'
				ref={ref}
			/>
		);
		const svg = container.querySelector('svg')!;
		expect(svg.getAttribute('width')).toBe('32');
		expect(svg.getAttribute('height')).toBe('32');
		expect(svg.getAttribute('color')).toBe('red');
		expect(svg.getAttribute('aria-hidden')).toBeNull();
		expect(svg.getAttribute('role')).toBe('img');
		expect(svg.classList.contains('example')).toBe(true);
		expect(svg.querySelector('title')?.textContent).toBe('Example icon');
		expect(svg.querySelector('path')?.getAttribute('d')).toBe(paths.rounded.filled);
		expect(ref.current).toBe(svg);
	});

	it('provides generated icons with every current icon name', () => {
		const { container } = render(<FolderIcon filled variant='sharp' />);
		expect(FolderIcon.displayName).toBe('FolderIcon');
		expect(container.querySelector('path')?.getAttribute('d')).toBe(
			'M80 -160L80 -800L421 -800L481 -740L880 -740L880 -160Z'
		);
	});
});
