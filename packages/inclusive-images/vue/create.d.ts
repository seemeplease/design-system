import type { DefineComponent } from 'vue'
import type { InclusiveImage, Length } from '../types.js'

interface A11yProps {
  /** Hide from assistive technology (the image adds nothing to nearby text). */
  decorative?: boolean
  /** Accessible name for this context. Default: the asset's alt text. */
  label?: string
  /** Longer description, or null for none. Default: the asset's long description. */
  description?: string | null
}

export interface InkIconProps extends A11yProps {
  size?: Length
  color?: string
  strokeWidth?: never
  width?: never
  height?: never
}
export interface FixedIconProps extends A11yProps {
  size?: Length
  color?: never
  strokeWidth?: never
  width?: never
  height?: never
}
export interface LineIconProps extends A11yProps {
  size?: Length
  /** Line thickness in screen pixels. */
  strokeWidth?: number
  color?: never
  width?: never
  height?: never
}
export interface IllustrationProps extends A11yProps {
  /** Set width or height, not both. */
  width?: Length
  height?: Length
  size?: never
  color?: never
  strokeWidth?: never
}

export type InkIconComponent = DefineComponent<InkIconProps>
export type FixedIconComponent = DefineComponent<FixedIconProps>
export type LineIconComponent = DefineComponent<LineIconProps>
export type IllustrationComponent = DefineComponent<IllustrationProps>

export declare function createComponent(
  asset: InclusiveImage
): DefineComponent<Record<string, unknown>>
