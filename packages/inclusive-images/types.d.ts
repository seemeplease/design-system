// Shared types for @seemeplease/inclusive-images. Every adapter uses these.

/**
 * What an asset can do, from how it is drawn.
 * - `ink-icon`: one ink colour. Takes `size` and `color`.
 * - `fixed-icon`: fixed colours. Takes `size`.
 * - `line-icon`: drawn with lines, fixed colours. Takes `size` and `strokeWidth`.
 * - `illustration`: a scene, not square, fixed colours. Takes `width` or `height`.
 * Colours that represent people (skin, hair, clothing, aids) are always fixed.
 */
export type AssetKind = 'ink-icon' | 'fixed-icon' | 'line-icon' | 'illustration'

export interface AssetLicence {
  readonly code: string
  readonly displayName: string
  readonly termsUrl: string
  readonly termsVersion: string
  readonly attribution: string
  /** `placeholder` until the final artwork terms are published. */
  readonly status: string
}

interface AssetBase<K extends AssetKind> {
  /** Stable id. Never changes, even if the slug does. */
  readonly id: string
  readonly slug: string
  /** The component name, for example `AccessibilityManFill`. */
  readonly name: string
  readonly kind: K
  readonly version: number
  readonly viewBox: string
  /** Default accessible name: the short alt text. */
  readonly label: string
  /** Longer description for complex scenes, or null. */
  readonly description: string | null
  /** True when the library recommends treating this asset as decorative. */
  readonly decorative: boolean
  readonly series: string
  readonly artStyle: string
  readonly type: string
  readonly canonicalUrl: string
  readonly metadata: string
  readonly licence: AssetLicence
  /** Drawing data. Read it through an adapter, not directly. */
  readonly nodes: readonly unknown[]
}

export interface InkIcon extends AssetBase<'ink-icon'> {}
export interface FixedIcon extends AssetBase<'fixed-icon'> {}
export interface LineIcon extends AssetBase<'line-icon'> {
  /** The artist's line weight, in viewBox units. */
  readonly defaultStrokeWidth: number
}
export interface Illustration extends AssetBase<'illustration'> {}
export type InclusiveImage = InkIcon | FixedIcon | LineIcon | Illustration

/** A CSS length: a number of pixels, or a string such as "2rem" or "100%". */
export type Length = number | string

/**
 * Accessible by default. Without options an image is announced with its alt
 * text (role img). `label` and `description` replace the name and description
 * for your context. `decorative` hides it from assistive technology, for an
 * image beside text that already says the same thing.
 */
export type A11yOptions =
  | { decorative?: false; label?: string; description?: string | null }
  | { decorative: true; label?: never; description?: never }

export type InkIconOptions = A11yOptions & {
  /** Width and height. Default 24. */
  size?: Length
  /** The ink. Default: the text colour around it (`var(--illo-ink, currentColor)`). */
  color?: string
  strokeWidth?: never
  width?: never
  height?: never
}
export type FixedIconOptions = A11yOptions & {
  size?: Length
  color?: never
  strokeWidth?: never
  width?: never
  height?: never
}
export type LineIconOptions = A11yOptions & {
  size?: Length
  /** Line thickness in screen pixels, at any size. Omit to keep the artist's weight. */
  strokeWidth?: number
  color?: never
  width?: never
  height?: never
}
export type IllustrationOptions = A11yOptions &
  ({ width?: Length; height?: never } | { height: Length; width?: never }) & {
    size?: never
    color?: never
    strokeWidth?: never
  }

export type OptionsFor<A extends InclusiveImage> = A extends InkIcon
  ? InkIconOptions
  : A extends LineIcon
    ? LineIconOptions
    : A extends FixedIcon
      ? FixedIconOptions
      : IllustrationOptions
