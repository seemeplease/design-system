import type { AssetKind, InclusiveImage } from '../types.js'

export interface SvgElementNode {
  tag: string
  attrs: Record<string, string>
  style: Record<string, string>
  children: SvgNode[]
}
export interface SvgTextNode {
  text: string
}
export type SvgNode = SvgElementNode | SvgTextNode

export declare const OPTIONS_BY_KIND: Readonly<Record<AssetKind, readonly string[]>>
export declare const RESERVED_ATTRIBUTES: readonly string[]
export declare function cleanId(raw: string): string
export declare function checkOptions(asset: InclusiveImage, options: Record<string, unknown>): void
export declare function buildSvg(
  asset: InclusiveImage,
  options?: Record<string, unknown>,
  uid?: string
): SvgElementNode & { tag: 'svg' }
export declare function styleText(style: Record<string, string>): string
export declare function splitOptions(props: Record<string, unknown>): {
  options: Record<string, unknown>
  rest: Record<string, unknown>
}
export declare function checkPassThrough(asset: InclusiveImage, rest: Record<string, unknown>): void
