// Vue 3.5+ adapter. Each generated component is createComponent(asset).
import { defineComponent, h, useId } from 'vue'
import {
  buildSvg,
  checkPassThrough,
  OPTIONS_BY_KIND,
  splitOptions,
  styleText,
} from '../core/render.js'

function toVNode(node) {
  if ('text' in node) return node.text
  const props = { ...node.attrs }
  const style = styleText(node.style)
  if (style) props.style = style
  return h(node.tag, props, node.children.map(toVNode))
}

function propDefinitions(kind) {
  const props = {
    decorative: { type: Boolean, default: undefined },
    label: { type: String, default: undefined },
    description: { type: [String, null], default: undefined },
  }
  for (const key of OPTIONS_BY_KIND[kind]) {
    props[key] =
      key === 'color'
        ? { type: String, default: undefined }
        : key === 'strokeWidth'
          ? { type: Number, default: undefined }
          : { type: [Number, String], default: undefined }
  }
  return props
}

export function createComponent(asset) {
  return defineComponent({
    name: asset.name,
    inheritAttrs: false,
    props: propDefinitions(asset.kind),
    setup(props, { attrs }) {
      const uid = useId()
      return () => {
        const { class: className, style: userStyle, ...other } = attrs
        // Undeclared options (say `color` on an illustration) arrive as attrs;
        // splitOptions picks them up so buildSvg refuses them by name.
        const { options, rest } = splitOptions({ ...other, ...props })
        checkPassThrough(asset, rest)
        const tree = buildSvg(asset, options, `smp${uid}`)
        const root = { ...rest, ...tree.attrs }
        if (className !== undefined) root.class = className
        const own = styleText(tree.style)
        root.style = own ? [userStyle, own] : userStyle
        return h('svg', root, tree.children.map(toVNode))
      }
    },
  })
}
