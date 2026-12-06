// React adapter. Each generated component is createComponent(asset).
import { createElement, forwardRef, useId } from 'react'
import { buildSvg, checkPassThrough, splitOptions } from '../core/render.js'

const camel = (k) => (k.startsWith('--') ? k : k.replace(/-([a-z])/g, (_, c) => c.toUpperCase()))

function styleObject(style) {
  const out = {}
  for (const k of Object.keys(style)) out[camel(k)] = style[k]
  return out
}

function toElement(node, key) {
  if ('text' in node) return node.text
  const props = { ...node.attrs, key }
  if (Object.keys(node.style).length) props.style = styleObject(node.style)
  return createElement(node.tag, props, ...node.children.map((c, i) => toElement(c, i)))
}

export function createComponent(asset) {
  const Component = forwardRef(function InclusiveImage(props, ref) {
    const uid = useId()
    const { options, rest } = splitOptions(props)
    checkPassThrough(asset, rest)
    const tree = buildSvg(asset, options, `smp${uid}`)
    const { style: userStyle, ...passThrough } = rest
    const root = { ...passThrough, ...tree.attrs, ref }
    const style = { ...(userStyle || {}), ...styleObject(tree.style) }
    if (Object.keys(style).length) root.style = style
    return createElement('svg', root, ...tree.children.map((c, i) => toElement(c, i)))
  })
  Component.displayName = asset.name
  return Component
}
