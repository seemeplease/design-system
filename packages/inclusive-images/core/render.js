// The one place that decides what an Inclusive Images SVG looks like and says.
// React, Vue, Angular and the plain HTML renderer all call buildSvg(), so they
// cannot disagree about names, sizes, colours or accessibility.
//
// Protected colours: only an ink icon has a colour that can change, and only
// through the `color` option. Every other paint in every asset is fixed in the
// asset data and nothing here writes to it.

const SVG_NS = 'http://www.w3.org/2000/svg'

/** Options each kind of asset accepts. Anything else is refused. */
export const OPTIONS_BY_KIND = {
  'ink-icon': ['size', 'color'],
  'fixed-icon': ['size'],
  'line-icon': ['size', 'strokeWidth'],
  illustration: ['width', 'height'],
}
const COMMON = ['decorative', 'label', 'description']

/** Attributes a consumer may never pass straight through to the <svg>. */
export const RESERVED_ATTRIBUTES = [
  'fill',
  'stroke',
  'stroke-width',
  'strokeWidth',
  'color',
  'role',
  'viewBox',
  'aria-hidden',
  'aria-label',
  'aria-labelledby',
  'aria-describedby',
  'ariaHidden',
  'ariaLabel',
  'ariaLabelledby',
  'ariaDescribedby',
  'children',
  'dangerouslySetInnerHTML',
  'innerHTML',
]

const LENGTH = /^(\d+(\.\d+)?|\.\d+)(px|em|rem|%|vw|vh|vmin|vmax|ch|ex|cm|mm|in|pt|pc)?$/

function fail(asset, message) {
  throw new TypeError(`${asset?.name ? asset.name : 'Inclusive image'}: ${message}`)
}

function length(asset, key, value) {
  if (typeof value === 'number') {
    if (!Number.isFinite(value) || value <= 0) fail(asset, `${key} must be a positive number`)
    return String(value)
  }
  if (typeof value === 'string' && LENGTH.test(value.trim())) return value.trim()
  return fail(asset, `${key} must be a positive number or a CSS length such as "2rem"`)
}

/** A safe, unique id prefix from whatever the framework gives (React useId, Vue useId, a counter). */
export function cleanId(raw) {
  const s = String(raw).replace(/[^A-Za-z0-9_-]/g, '')
  return /^[A-Za-z]/.test(s) ? s : `smp${s}`
}

/**
 * Check options against what this asset supports. Throws a TypeError naming
 * the option, so an unsupported prop is never silently ignored.
 */
export function checkOptions(asset, options) {
  if (
    !asset ||
    typeof asset !== 'object' ||
    !Array.isArray(asset.nodes) ||
    !OPTIONS_BY_KIND[asset.kind]
  )
    throw new TypeError(
      'Inclusive image: `asset` must be an asset from @seemeplease/inclusive-images'
    )
  const allowed = new Set([...OPTIONS_BY_KIND[asset.kind], ...COMMON])
  for (const key of Object.keys(options)) {
    if (options[key] === undefined) continue
    if (allowed.has(key)) continue
    if ((key === 'fill' || key === 'stroke') && asset.kind === 'ink-icon')
      fail(asset, `set its colour with \`color\`, not \`${key}\``)
    if (key === 'color' || key === 'fill' || key === 'stroke')
      fail(
        asset,
        `its colours are fixed to protect what the artwork represents, so it does not take \`${key}\``
      )
    if (key === 'strokeWidth')
      fail(asset, 'it is not drawn with lines, so it does not take `strokeWidth`')
    if (key === 'size')
      fail(asset, 'it is not square: set `width` or `height` and the other follows')
    if (key === 'width' || key === 'height')
      fail(asset, `it is square: set \`size\` instead of \`${key}\``)
    fail(asset, `unknown option \`${key}\``)
  }
  if (options.width !== undefined && options.height !== undefined)
    fail(asset, 'set `width` or `height`, not both, so the picture keeps its shape')
  if (options.decorative !== undefined && typeof options.decorative !== 'boolean')
    fail(asset, '`decorative` must be true or false')
  if (
    options.decorative === true &&
    (options.label !== undefined || options.description !== undefined)
  )
    fail(asset, 'a decorative image has no name or description: remove `label` and `description`')
  if (options.label !== undefined && (typeof options.label !== 'string' || !options.label.trim()))
    fail(
      asset,
      '`label` must be non-empty text. For an image with no meaning, set `decorative` instead'
    )
  if (
    options.description !== undefined &&
    options.description !== null &&
    typeof options.description !== 'string'
  )
    fail(asset, '`description` must be text, or null for none')
  if (
    options.color !== undefined &&
    (typeof options.color !== 'string' || !options.color.trim() || /[;{}<>"]/.test(options.color))
  )
    fail(asset, '`color` must be one CSS colour, such as "#3e9392" or "var(--brand)"')
  if (
    options.strokeWidth !== undefined &&
    (typeof options.strokeWidth !== 'number' ||
      !Number.isFinite(options.strokeWidth) ||
      options.strokeWidth <= 0)
  )
    fail(asset, '`strokeWidth` must be a positive number of pixels')
}

function rewriteRefs(value, uid) {
  return value.replace(/url\(#([^)]+)\)/g, (_, id) => `url(#${uid}-${id})`)
}

function expand(node, uid, strokeWidth) {
  const [tag, attrs = {}, style = {}, children = []] = node
  const outAttrs = {}
  for (const k of Object.keys(attrs)) {
    outAttrs[k] = k === 'id' ? `${uid}-${attrs[k]}` : rewriteRefs(attrs[k], uid)
  }
  const outStyle = {}
  for (const k of Object.keys(style)) outStyle[k] = rewriteRefs(style[k], uid)
  if (strokeWidth !== undefined && outStyle.stroke && outStyle.stroke !== 'none') {
    outStyle['stroke-width'] = `${strokeWidth}px`
    outStyle['vector-effect'] = 'non-scaling-stroke'
  }
  return {
    tag,
    attrs: outAttrs,
    style: outStyle,
    children: children.map((c) => expand(c, uid, strokeWidth)),
  }
}

/**
 * The complete element tree for one rendering.
 *
 * @returns {{ tag: 'svg', attrs: Record<string,string>, style: Record<string,string>, children: Array<object> }}
 *   Children are element nodes `{ tag, attrs, style, children }` or text nodes `{ text }`.
 */
export function buildSvg(asset, options = {}, rawUid = 'smp-ii') {
  checkOptions(asset, options)
  const uid = cleanId(rawUid)
  const decorative = options.decorative ?? asset.decorative === true
  const attrs = {
    xmlns: SVG_NS,
    viewBox: asset.viewBox,
    focusable: 'false',
    'data-smp-asset': asset.slug,
    'data-smp-version': String(asset.version),
  }
  const style = {}
  if (asset.kind === 'illustration') {
    if (options.height !== undefined) attrs.height = length(asset, 'height', options.height)
    else attrs.width = options.width === undefined ? '100%' : length(asset, 'width', options.width)
  } else {
    const size = options.size === undefined ? '24' : length(asset, 'size', options.size)
    attrs.width = size
    attrs.height = size
  }
  if (asset.kind === 'ink-icon')
    style.color = options.color ? options.color.trim() : 'var(--illo-ink, currentColor)'

  const children = []
  if (decorative) {
    attrs['aria-hidden'] = 'true'
  } else {
    const label = options.label !== undefined ? options.label.trim() : asset.label
    const description = options.description !== undefined ? options.description : asset.description
    attrs.role = 'img'
    attrs['aria-labelledby'] = `${uid}-title`
    children.push({
      tag: 'title',
      attrs: { id: `${uid}-title` },
      style: {},
      children: [{ text: label }],
    })
    if (description) {
      attrs['aria-describedby'] = `${uid}-desc`
      children.push({
        tag: 'desc',
        attrs: { id: `${uid}-desc` },
        style: {},
        children: [{ text: description }],
      })
    }
  }
  const strokeWidth = asset.kind === 'line-icon' ? options.strokeWidth : undefined
  for (const n of asset.nodes) children.push(expand(n, uid, strokeWidth))
  return { tag: 'svg', attrs, style, children }
}

/** "fill:#fff;stroke:none" from a declarations object. */
export function styleText(style) {
  return Object.keys(style)
    .map((k) => `${k}:${style[k]}`)
    .join(';')
}

/** Pull the component options out of a props or inputs object. */
export function splitOptions(props) {
  const options = {}
  const rest = {}
  for (const key of Object.keys(props)) {
    if (props[key] === undefined) continue
    if (
      [
        'size',
        'width',
        'height',
        'color',
        'strokeWidth',
        'decorative',
        'label',
        'description',
        'fill',
        'stroke',
      ].includes(key)
    )
      options[key] = props[key]
    else rest[key] = props[key]
  }
  return { options, rest }
}

/** Throws if a consumer tries to pass a reserved attribute straight to the <svg>. */
export function checkPassThrough(asset, rest) {
  for (const key of Object.keys(rest)) {
    if (RESERVED_ATTRIBUTES.includes(key))
      fail(
        asset,
        `\`${key}\` is set by the component from the asset's own data and cannot be passed in`
      )
  }
}
