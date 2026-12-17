import type { Meta, StoryObj } from '@storybook/react-vite';

import { FolderIcon } from '../svg/icons/folder';

export default {
	title: 'SVG',
	component: FolderIcon,
	tags: ['autodocs'],
	argTypes: {
		variant: { control: 'select', options: ['outlined', 'rounded', 'sharp'] },
		filled: { control: 'boolean' },
		size: { control: { type: 'range', min: 16, max: 96, step: 4 } },
		color: { control: 'color' },
	},
} satisfies Meta<typeof FolderIcon>;

export const Example: StoryObj<typeof FolderIcon> = {
	args: {
		filled: false,
		variant: 'outlined',
		size: 48,
	},
};
