# @seemeplease/inclusive-images

Inclusive illustrations, icons and pictograms by See Me Please. Every image
carries its alt text, so it is accessible the moment you use it.

372 images. Plain SVG files, plus components for React, Vue and Angular,
and a renderer for plain HTML. No runtime dependencies.

> **Licence status: holding licence, version 0.1 of 5 December 2026.** Read the artwork terms in
> `LICENSE-ASSETS.md` before you use the artwork.

## Install

```sh
npm install @seemeplease/inclusive-images
```

Also works with `pnpm add`, `yarn add` and `bun add`.

## What each image can do

| Kind | Images | Options |
| --- | --- | --- |
| Ink icon | 214 | `size`, `color` |
| Fixed-colour icon | 50 | `size` |
| Line icon | 30 | `size`, `strokeWidth` |
| Illustration | 78 | `width` or `height` |

An option an image cannot honour is a type error, and throws if you pass it
from plain JavaScript. It is never silently ignored.

- **`color`** sets the one ink of an ink icon. By default an ink icon uses the
  text colour around it, so it follows your dark mode. Set `--illo-ink` to
  colour every ink icon at once.
- **Colours that represent people are fixed.** Skin, hair, clothing and
  mobility aids are drawn as the artist intended and cannot be changed by any
  option.
- **`strokeWidth`** is the line thickness in screen pixels, for images drawn
  with lines. Leave it out to keep the artist's line weight.
- **`size`** sets the width and height of a square icon (default 24).
  Illustrations take `width` or `height` and keep their shape (default: full
  width).

## Accessibility

Without options, an image is announced by screen readers with its alt text
(`role="img"`, with a `<title>` and, for complex scenes, a `<desc>`).

- **Decorative:** `decorative` hides an image from assistive technology. Use
  it when nearby text already says the same thing, such as an icon in a
  labelled button.
- **Your context:** `label` replaces the accessible name, and `description`
  the longer description, when your page needs different words.
- Ids are unique on every render, so the same image can appear many times on
  one page.

## React

```jsx
import { ThreeXArrowsOneAboveTargetLineFill, AfricanAmericanManAtLaptop } from '@seemeplease/inclusive-images/react'

<ThreeXArrowsOneAboveTargetLineFill size={32} color="#3e9392" />
<button><ThreeXArrowsOneAboveTargetLineFill decorative size={20} /> Accessibility settings</button>
<AfricanAmericanManAtLaptop width={480} label="Our team working from home" />
```

## Vue

```vue
<script setup>
import { ThreePeopleInAMeeting } from '@seemeplease/inclusive-images/vue'
</script>

<template>
  <ThreePeopleInAMeeting :size="48" :stroke-width="1.5" />
</template>
```

## Angular

```ts
import { Component } from '@angular/core'
import { threeXArrowsOneAboveTargetLineFill } from '@seemeplease/inclusive-images'
import { SmpInkIconComponent } from '@seemeplease/inclusive-images/angular'

@Component({
  selector: 'app-example',
  imports: [SmpInkIconComponent],
  template: `<smp-ink-icon [asset]="icon" [size]="32" />`,
})
export class ExampleComponent {
  icon = threeXArrowsOneAboveTargetLineFill
}
```

There is one component per kind: `smp-ink-icon`, `smp-fixed-icon`,
`smp-line-icon` and `smp-illustration`. Passing an image of the wrong kind is
a template type error.

## Plain HTML

Use a file directly:

```html
<img src="https://cdn.jsdelivr.net/npm/@seemeplease/inclusive-images@0.1.0/assets/3x-arrows-one-above-target-line-fill.svg"
     alt="(the alt text from meta/3x-arrows-one-above-target-line-fill.json)" width="48" height="48">
```

Or inline the markup, accessible by default:

```js
import { threeXArrowsOneAboveTargetLineFill } from '@seemeplease/inclusive-images'
import { toSvg } from '@seemeplease/inclusive-images/html'

document.querySelector('#slot').innerHTML = toSvg(threeXArrowsOneAboveTargetLineFill, { size: 48 })
```

## Metadata

- `index.json` lists every image with its alt text, licence, series and files.
- `meta/<slug>.json` holds the same record for one image, so a copied file
  keeps its metadata.
- Each SVG file carries its title and identifier inside it.

Only import what you use: each image is its own module.

## Attribution and licence

- Software (components, types, scripts): MIT, see `LICENSE`.
- Artwork: see `LICENSE-ASSETS.md`. The MIT licence does not apply to the
  artwork.
- Names and marks: see `NOTICE`.

Browse every image at [assets.seemeplease.com](https://assets.seemeplease.com).
Questions and requests: [github.com/seemeplease/design-system/issues](https://github.com/seemeplease/design-system/issues).
