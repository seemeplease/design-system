// Angular adapter: four standalone components, one per kind of asset, so an
// option the asset cannot honour is a template compile error.
//
//   import { SmpInkIconComponent } from '@seemeplease/inclusive-images/angular'
//   import { accessibilityManFill } from '@seemeplease/inclusive-images'
//   <smp-ink-icon [asset]="accessibilityManFill" [size]="32" color="#3e9392" />
//
// The SVG is drawn with Renderer2 (no innerHTML, no sanitiser bypass), so it
// works the same in the browser and with server rendering.
import { booleanAttribute, ChangeDetectionStrategy, Component, Directive, ElementRef, Input, inject, Renderer2, ViewEncapsulation, } from '@angular/core';
import { buildSvg, styleText } from '../core/render.js';
import * as i0 from "@angular/core";
const SVG_NS = 'http://www.w3.org/2000/svg';
let counter = 0;
function create(r, node) {
    if (node.text !== undefined)
        return r.createText(node.text);
    const el = r.createElement(node.tag, SVG_NS);
    for (const [k, v] of Object.entries(node.attrs ?? {})) {
        if (k === 'xmlns')
            continue;
        r.setAttribute(el, k, v);
    }
    const style = styleText(node.style ?? {});
    if (style)
        r.setAttribute(el, 'style', style);
    for (const c of node.children ?? [])
        r.appendChild(el, create(r, c));
    return el;
}
class Base {
    constructor() {
        this.decorative = undefined;
        this.label = undefined;
        this.description = undefined;
        this.host = inject(ElementRef);
        this.renderer = inject(Renderer2);
        this.uid = `smp-ii-ng-${++counter}`;
        this.drawn = null;
    }
    ngOnChanges() {
        const options = {
            decorative: this.decorative,
            label: this.label,
            description: this.description,
            ...this.options(),
        };
        for (const k of Object.keys(options))
            if (options[k] === undefined)
                delete options[k];
        const svg = create(this.renderer, buildSvg(this.asset, options, this.uid));
        const host = this.host.nativeElement;
        if (this.drawn)
            this.renderer.removeChild(host, this.drawn);
        this.renderer.appendChild(host, svg);
        this.drawn = svg;
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.25", ngImport: i0, type: Base, deps: [], target: i0.ɵɵFactoryTarget.Directive }); }
    static { this.ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "16.1.0", version: "21.2.25", type: Base, isStandalone: true, inputs: { decorative: ["decorative", "decorative", booleanAttribute], label: "label", description: "description" }, usesOnChanges: true, ngImport: i0 }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.25", ngImport: i0, type: Base, decorators: [{
            type: Directive
        }], propDecorators: { decorative: [{
                type: Input,
                args: [{ transform: booleanAttribute }]
            }], label: [{
                type: Input
            }], description: [{
                type: Input
            }] } });
// Angular reads decorator metadata statically, so each component spells it out.
/** A single-ink icon: `size` and `color`. */
export class SmpInkIconComponent extends Base {
    constructor() {
        super(...arguments);
        this.size = undefined;
        this.color = undefined;
    }
    options() {
        return { size: this.size, color: this.color };
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.25", ngImport: i0, type: SmpInkIconComponent, deps: null, target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "14.0.0", version: "21.2.25", type: SmpInkIconComponent, isStandalone: true, selector: "smp-ink-icon", inputs: { asset: "asset", size: "size", color: "color" }, host: { attributes: { "ngSkipHydration": "true" }, styleAttribute: "display:inline-flex;line-height:0;vertical-align:middle" }, usesInheritance: true, ngImport: i0, template: '', isInline: true, changeDetection: i0.ChangeDetectionStrategy.OnPush, encapsulation: i0.ViewEncapsulation.None }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.25", ngImport: i0, type: SmpInkIconComponent, decorators: [{
            type: Component,
            args: [{
                    selector: 'smp-ink-icon',
                    standalone: true,
                    template: '',
                    changeDetection: ChangeDetectionStrategy.OnPush,
                    encapsulation: ViewEncapsulation.None,
                    host: {
                        ngSkipHydration: 'true',
                        style: 'display:inline-flex;line-height:0;vertical-align:middle',
                    },
                }]
        }], propDecorators: { asset: [{
                type: Input,
                args: [{ required: true }]
            }], size: [{
                type: Input
            }], color: [{
                type: Input
            }] } });
/** A fixed-colour icon: `size` only. Its colours cannot change. */
export class SmpFixedIconComponent extends Base {
    constructor() {
        super(...arguments);
        this.size = undefined;
    }
    options() {
        return { size: this.size };
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.25", ngImport: i0, type: SmpFixedIconComponent, deps: null, target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "14.0.0", version: "21.2.25", type: SmpFixedIconComponent, isStandalone: true, selector: "smp-fixed-icon", inputs: { asset: "asset", size: "size" }, host: { attributes: { "ngSkipHydration": "true" }, styleAttribute: "display:inline-flex;line-height:0;vertical-align:middle" }, usesInheritance: true, ngImport: i0, template: '', isInline: true, changeDetection: i0.ChangeDetectionStrategy.OnPush, encapsulation: i0.ViewEncapsulation.None }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.25", ngImport: i0, type: SmpFixedIconComponent, decorators: [{
            type: Component,
            args: [{
                    selector: 'smp-fixed-icon',
                    standalone: true,
                    template: '',
                    changeDetection: ChangeDetectionStrategy.OnPush,
                    encapsulation: ViewEncapsulation.None,
                    host: {
                        ngSkipHydration: 'true',
                        style: 'display:inline-flex;line-height:0;vertical-align:middle',
                    },
                }]
        }], propDecorators: { asset: [{
                type: Input,
                args: [{ required: true }]
            }], size: [{
                type: Input
            }] } });
/** A line-drawn icon: `size` and `strokeWidth` (screen pixels). Its colours cannot change. */
export class SmpLineIconComponent extends Base {
    constructor() {
        super(...arguments);
        this.size = undefined;
        this.strokeWidth = undefined;
    }
    options() {
        return { size: this.size, strokeWidth: this.strokeWidth };
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.25", ngImport: i0, type: SmpLineIconComponent, deps: null, target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "14.0.0", version: "21.2.25", type: SmpLineIconComponent, isStandalone: true, selector: "smp-line-icon", inputs: { asset: "asset", size: "size", strokeWidth: "strokeWidth" }, host: { attributes: { "ngSkipHydration": "true" }, styleAttribute: "display:inline-flex;line-height:0;vertical-align:middle" }, usesInheritance: true, ngImport: i0, template: '', isInline: true, changeDetection: i0.ChangeDetectionStrategy.OnPush, encapsulation: i0.ViewEncapsulation.None }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.25", ngImport: i0, type: SmpLineIconComponent, decorators: [{
            type: Component,
            args: [{
                    selector: 'smp-line-icon',
                    standalone: true,
                    template: '',
                    changeDetection: ChangeDetectionStrategy.OnPush,
                    encapsulation: ViewEncapsulation.None,
                    host: {
                        ngSkipHydration: 'true',
                        style: 'display:inline-flex;line-height:0;vertical-align:middle',
                    },
                }]
        }], propDecorators: { asset: [{
                type: Input,
                args: [{ required: true }]
            }], size: [{
                type: Input
            }], strokeWidth: [{
                type: Input
            }] } });
/** An illustration: `width` or `height`, never both; it keeps its shape. Its colours cannot change. */
export class SmpIllustrationComponent extends Base {
    constructor() {
        super(...arguments);
        this.width = undefined;
        this.height = undefined;
    }
    options() {
        return { width: this.width, height: this.height };
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.25", ngImport: i0, type: SmpIllustrationComponent, deps: null, target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "14.0.0", version: "21.2.25", type: SmpIllustrationComponent, isStandalone: true, selector: "smp-illustration", inputs: { asset: "asset", width: "width", height: "height" }, host: { attributes: { "ngSkipHydration": "true" }, styleAttribute: "display:block;line-height:0" }, usesInheritance: true, ngImport: i0, template: '', isInline: true, changeDetection: i0.ChangeDetectionStrategy.OnPush, encapsulation: i0.ViewEncapsulation.None }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.25", ngImport: i0, type: SmpIllustrationComponent, decorators: [{
            type: Component,
            args: [{
                    selector: 'smp-illustration',
                    standalone: true,
                    template: '',
                    changeDetection: ChangeDetectionStrategy.OnPush,
                    encapsulation: ViewEncapsulation.None,
                    host: { ngSkipHydration: 'true', style: 'display:block;line-height:0' },
                }]
        }], propDecorators: { asset: [{
                type: Input,
                args: [{ required: true }]
            }], width: [{
                type: Input
            }], height: [{
                type: Input
            }] } });
export const INCLUSIVE_IMAGES = [
    SmpInkIconComponent,
    SmpFixedIconComponent,
    SmpLineIconComponent,
    SmpIllustrationComponent,
];
