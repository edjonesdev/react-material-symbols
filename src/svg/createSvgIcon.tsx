import { forwardRef } from 'react';
import type { SVGProps } from 'react';
import { combineClasses } from '../utils';

export const SvgIconVariantArray = ['outlined', 'rounded', 'sharp'] as const;
export type SvgIconVariant = (typeof SvgIconVariantArray)[number];

export type SvgIconPaths = Record<SvgIconVariant, { default: string; filled: string }>;

export type SvgIconProps = Omit<SVGProps<SVGSVGElement>, 'fill'> & {
	/** Render the filled version of the icon. Defaults to `false`. */
	filled?: boolean;
	/** The Material Symbols design family. Defaults to `'outlined'`. */
	variant?: SvgIconVariant;
	/** Icon width and height in pixels. Defaults to `24`. */
	size?: number;
	/** Accessible title rendered as the SVG's `<title>` child. */
	title?: string;
};

/**
 * Internal factory used by the generated per-icon modules.
 * Keeping this out of the public exports lets consumers include only the icons they import.
 */
export function createSvgIcon(displayName: string, paths: SvgIconPaths) {
	const SvgIcon = forwardRef<SVGSVGElement, SvgIconProps>(function SvgIcon(
		{
			filled = false,
			variant = 'outlined',
			size = 24,
			color,
			className,
			style,
			title,
			children,
			...props
		},
		ref
	) {
		const accessible = Boolean(title || props['aria-label'] || props['aria-labelledby']);
		const path = filled ? paths[variant].filled : paths[variant].default;

		return (
			<svg
				xmlns='http://www.w3.org/2000/svg'
				viewBox='0 -960 960 960'
				width={size}
				height={size}
				fill='currentColor'
				color={color}
				className={combineClasses('material-symbol', className)}
				style={style}
				aria-hidden={accessible ? undefined : true}
				role={accessible ? 'img' : undefined}
				focusable='false'
				{...props}
				ref={ref}
			>
				{title ? <title>{title}</title> : null}
				<path d={path} />
				{children}
			</svg>
		);
	});

	SvgIcon.displayName = displayName;
	return SvgIcon;
}
