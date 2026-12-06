import type { InclusiveImage, OptionsFor } from '../types.js'

export type HtmlOptions<A extends InclusiveImage> = OptionsFor<A> & {
  className?: string
  id?: string
  /** Prefix for the title and description ids. Default: a counter. */
  idPrefix?: string
}

/** The SVG markup for one asset, accessible by default. */
export declare function toSvg<A extends InclusiveImage>(asset: A, options?: HtmlOptions<A>): string

/** File name and alt text for an <img> pointing at the package's SVG file. */
export declare function imgAttributes(
  asset: InclusiveImage,
  options?: { decorative?: boolean; label?: string }
): { file: string; alt: string }
