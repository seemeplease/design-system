import { type OnChanges } from '@angular/core';
import type { FixedIcon, Illustration, InclusiveImage, InkIcon, LineIcon } from '../index.js';
import * as i0 from "@angular/core";
declare abstract class Base implements OnChanges {
    abstract asset: InclusiveImage;
    decorative: boolean | undefined;
    label: string | undefined;
    description: string | null | undefined;
    private readonly host;
    private readonly renderer;
    private readonly uid;
    private drawn;
    protected abstract options(): Record<string, unknown>;
    ngOnChanges(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<Base, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<Base, never, never, { "decorative": { "alias": "decorative"; "required": false; }; "label": { "alias": "label"; "required": false; }; "description": { "alias": "description"; "required": false; }; }, {}, never, never, true, never>;
    static ngAcceptInputType_decorative: unknown;
}
/** A single-ink icon: `size` and `color`. */
export declare class SmpInkIconComponent extends Base {
    asset: InkIcon;
    size: number | string | undefined;
    color: string | undefined;
    protected options(): {
        size: string | number | undefined;
        color: string | undefined;
    };
    static ɵfac: i0.ɵɵFactoryDeclaration<SmpInkIconComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<SmpInkIconComponent, "smp-ink-icon", never, { "asset": { "alias": "asset"; "required": true; }; "size": { "alias": "size"; "required": false; }; "color": { "alias": "color"; "required": false; }; }, {}, never, never, true, never>;
}
/** A fixed-colour icon: `size` only. Its colours cannot change. */
export declare class SmpFixedIconComponent extends Base {
    asset: FixedIcon;
    size: number | string | undefined;
    protected options(): {
        size: string | number | undefined;
    };
    static ɵfac: i0.ɵɵFactoryDeclaration<SmpFixedIconComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<SmpFixedIconComponent, "smp-fixed-icon", never, { "asset": { "alias": "asset"; "required": true; }; "size": { "alias": "size"; "required": false; }; }, {}, never, never, true, never>;
}
/** A line-drawn icon: `size` and `strokeWidth` (screen pixels). Its colours cannot change. */
export declare class SmpLineIconComponent extends Base {
    asset: LineIcon;
    size: number | string | undefined;
    strokeWidth: number | undefined;
    protected options(): {
        size: string | number | undefined;
        strokeWidth: number | undefined;
    };
    static ɵfac: i0.ɵɵFactoryDeclaration<SmpLineIconComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<SmpLineIconComponent, "smp-line-icon", never, { "asset": { "alias": "asset"; "required": true; }; "size": { "alias": "size"; "required": false; }; "strokeWidth": { "alias": "strokeWidth"; "required": false; }; }, {}, never, never, true, never>;
}
/** An illustration: `width` or `height`, never both; it keeps its shape. Its colours cannot change. */
export declare class SmpIllustrationComponent extends Base {
    asset: Illustration;
    width: number | string | undefined;
    height: number | string | undefined;
    protected options(): {
        width: string | number | undefined;
        height: string | number | undefined;
    };
    static ɵfac: i0.ɵɵFactoryDeclaration<SmpIllustrationComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<SmpIllustrationComponent, "smp-illustration", never, { "asset": { "alias": "asset"; "required": true; }; "width": { "alias": "width"; "required": false; }; "height": { "alias": "height"; "required": false; }; }, {}, never, never, true, never>;
}
export declare const INCLUSIVE_IMAGES: readonly [typeof SmpInkIconComponent, typeof SmpFixedIconComponent, typeof SmpLineIconComponent, typeof SmpIllustrationComponent];
export {};
