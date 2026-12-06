// Plain HTML: render an asset to an SVG string, with no framework.
import { buildSvg, styleText } from '../core/render.js'

let counter = 0

function escapeText(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}
function escapeAttr(s) {
  return escapeText(s).replace(/"/g, '&quot;')
}

function serialise(node) {
  if ('text' in node) return escapeText(node.text)
  let out = `<${node.tag}`
  for (const k of Object.keys(node.attrs)) out += ` ${k}="${escapeAttr(node.attrs[k])}"`
  const style = styleText(node.style)
  if (style) out += ` style="${escapeAttr(style)}"`
  if (!node.children.length) return `${out}/>`
  return `${out}>${node.children.map(serialise).join('')}</${node.tag}>`
}

/**
 * The SVG markup for one asset.
 *
 *   import { accessibilityManFill } from '@seemeplease/inclusive-images'
 *   import { toSvg } from '@seemeplease/inclusive-images/html'
 *   button.insertAdjacentHTML('afterbegin', toSvg(accessibilityManFill, { decorative: true, size: 20 }))
 *
 * `className` and `id` are the only extra attributes; everything else comes
 * from the asset data. `idPrefix` keeps title and description ids unique when
 * you render on a server; by default a counter is used.
 */
export function toSvg(asset, options = {}) {
  const { className, id, idPrefix, ...rest } = options
  const tree = buildSvg(asset, rest, idPrefix ?? `smp-ii-${++counter}`)
  if (className !== undefined) tree.attrs.class = String(className)
  if (id !== undefined) tree.attrs.id = String(id)
  return serialise(tree)
}

/**
 * Attributes for an <img> that points at the package's own SVG file, for
 * when you would rather not inline the markup.
 *
 *   const a = imgAttributes(accessibilityManFill)
 *   `<img src="${cdn}/assets/${a.file}" alt="${a.alt}">`
 */
export function imgAttributes(asset, options = {}) {
  const decorative = options.decorative ?? asset.decorative === true
  return { file: `${asset.slug}.svg`, alt: decorative ? '' : (options.label ?? asset.label) }
}
