import type { ForwardRefExoticComponent, RefAttributes, SVGAttributes } from 'react'
import type {
  FixedIconOptions,
  IllustrationOptions,
  InclusiveImage,
  InkIconOptions,
  LineIconOptions,
  OptionsFor,
} from '../types.js'

/** SVG attributes the component sets itself from the asset's data. */
type Reserved =
  | 'children'
  | 'dangerouslySetInnerHTML'
  | 'color'
  | 'fill'
  | 'stroke'
  | 'strokeWidth'
  | 'width'
  | 'height'
  | 'viewBox'
  | 'role'
  | 'aria-hidden'
  | 'aria-label'
  | 'aria-labelledby'
  | 'aria-describedby'

type Svg = Omit<SVGAttributes<SVGSVGElement>, Reserved> & RefAttributes<SVGSVGElement>

export type InkIconProps = Svg & InkIconOptions
export type FixedIconProps = Svg & FixedIconOptions
export type LineIconProps = Svg & LineIconOptions
export type IllustrationProps = Svg & IllustrationOptions

export type InkIconComponent = ForwardRefExoticComponent<InkIconProps>
export type FixedIconComponent = ForwardRefExoticComponent<FixedIconProps>
export type LineIconComponent = ForwardRefExoticComponent<LineIconProps>
export type IllustrationComponent = ForwardRefExoticComponent<IllustrationProps>

export declare function createComponent<A extends InclusiveImage>(
  asset: A
): ForwardRefExoticComponent<Svg & OptionsFor<A>>
