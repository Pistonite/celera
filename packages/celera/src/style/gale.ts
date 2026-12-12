import { type GriffelStyle, makeStyles, mergeClasses } from "@fluentui/react-components";

import { log } from "#util";

/**
 * Tailwind-like style engine, but uses `griffel`
 *
 * the benefit with griffel is we don't get duplicate CSS rules
 * from griffel and tailwind, and LTR/RTL works (which is one of the
 * main reasons we use griffel in the first place).
 *
 * The {@link galeStyles} wrapper validates the griffel style objects and allows
 * IDE to give type hints. Projects should also define the `StyleKey` helper
 * and use the intersection hack (`{} &`) to force TypeScript to display the type
 * name instead of displaying all style keys, in inlay hints and everywhere else.
 *
 * There are 3 places to define styles in this architecture:
 * - Built-in style names - these should be spreaded-in to the `gale` call.
 *     ```typescript
 *     import { gale, galeStyles, galeFlexStyles, galeWhStyles } from "@pistonite/celera";
 *
 *     const projectStyles = galeStyles({
 *         ...galeFlexStyles,
 *         ...galeWhStyles(100),
 *     });
 *     export type K = {} & keyof typeof projectStyles;
 *     export const useStyleEngine = gale<K>(projectStyles);
 *     ```
 * - Project-level styles defined with `gale` function directly. For example:
 *     ```typescript
 *     import { gale, galeStyles, galeFlexStyles, type GaleLocalKey } from "@pistonite/celera";
 *
 *     const projectStyles = galeStyles({
 *         ...galeFlexStyles,
 *         "pad-my": {
 *             padding: 8
 *         }
 *     });
 *     export type K = {} & keyof typeof projectStyles;
 *     export const useStyleEngine = gale<K>(projectStyles);
 *     ```
 * - Lastly, component-level styles defined with `useStyleEngine` exported from above.
 *   This is similar to `makeStyles` from `griffel`. Naming the styles
 *   is optional if the styles list is short.
 *     ```typescript
 *     import { galeStyles, GaleLocalKey } from "@pistonite/celera";
 *     import { useStyleEngine } from "./path/to/my_style.ts";
 *
 *     const styles = galeStyles({
 *         "my-container": {
 *             width: 500
 *         }
 *     });
 *     type K = {} & GaleLocalKey<keyof typeof styles>;
 *     const useStyles = useStyleEngine.extend<K>(styles);
 *     ```
 *
 * To use the style engine in a component, either invoke the project-level hook `useStyleEngine()`,
 * or the component-level hook `useStyles()`. **The style string passed to `m` is type-checked by TypeScript**
 * to be a space-separated list of style classes.
 *
 * ```typescript
 * import { makeStyles } from "@fluentui/react-components";
 *
 * export const MyComponent = () => {
 *     const m = useStyleEngine(); // project-level style idents
 *     return <div className={m("wh-100 padding-0")}>my component</div>;
 * };
 *
 * const useStyles = useStyleEngine.extend({
 *     container: {
 *         // not shown
 *     }
 * });
 *
 * export const MyComponent2 = () => {
 *     const m = useStyles(); // component-level style idents
 *     // note component-level styles are c- prefixed
 *     return <div className={m("h-100 c-my-container")}>my component</div>;
 * };
 *
 * const useExtraStyles = makeStyles({
 *     extra: {
 *         overflow: "hidden"
 *     }
 * });
 * ```
 *
 */
export const gale = <TKEYS extends string>(
    projectStyles: Record<TKEYS, GriffelStyle>,
): GaleEngine<TKEYS> => {
    // projectStyles -> componentStyles -> names
    const cache = new Map<
        Record<TKEYS, string>,
        Map<Record<string, string>, Map<string, string>>
    >();
    const useProjectLevelGriffelStyles = makeStyles({
        ...projectStyles,
    });
    const STUB_COMPONENT_STYLES_KEY = {}; // stable reference
    // this is the implementation when components call useStyleEngine or useStyles
    const useStyleEngine = (): GaleFn<TKEYS> => {
        // griffel makeStyles hook return cached stable reference
        const projectStyles = useProjectLevelGriffelStyles();
        let componentStylesToGaleStringCache = cache.get(projectStyles);
        if (!componentStylesToGaleStringCache) {
            const c = new Map<Record<string, string>, Map<string, string>>();
            cache.set(projectStyles, c);
            componentStylesToGaleStringCache = c;
        }
        let galeStringCache = componentStylesToGaleStringCache.get(STUB_COMPONENT_STYLES_KEY);
        if (!galeStringCache) {
            const c = new Map<string, string>();
            componentStylesToGaleStringCache.set(STUB_COMPONENT_STYLES_KEY, c);
            galeStringCache = c;
        }
        const mFunction = (...classes: string[]): string => {
            return computeClassesWithCache(
                projectStyles,
                STUB_COMPONENT_STYLES_KEY,
                galeStringCache,
                classes,
            );
        };
        return mFunction as GaleFn<TKEYS>;
    };
    const makeComponentLevelStyleEngine = <K extends string>(
        componentStyles: GaleLocalRecord<K>,
    ): GaleHook<K | TKEYS> => {
        const mappedComponentStyles = Object.fromEntries(
            Object.entries(componentStyles).map(([k, v]) => ["c-" + k, v]),
        ) as Record<K, GriffelStyle>;
        const useComponentStyles = makeStyles(mappedComponentStyles);
        const useStyles = (): GaleFn<K | TKEYS> => {
            // griffel makeStyles hook return cached stable reference
            const projectStyles = useProjectLevelGriffelStyles();
            let componentStylesToGaleStringCache = cache.get(projectStyles);
            if (!componentStylesToGaleStringCache) {
                const c = new Map<Record<TKEYS, string>, Map<string, string>>();
                cache.set(projectStyles, c);
                componentStylesToGaleStringCache = c;
            }
            const componentStyles = useComponentStyles();
            let galeStringCache = componentStylesToGaleStringCache.get(componentStyles);
            if (!galeStringCache) {
                const c = new Map<string, string>();
                componentStylesToGaleStringCache.set(componentStyles, c);
                galeStringCache = c;
            }
            const mFunction = (...classes: string[]): string => {
                return computeClassesWithCache(
                    projectStyles,
                    componentStyles,
                    galeStringCache,
                    classes,
                );
            };
            return mFunction as GaleFn<K | TKEYS>;
        };
        return useStyles;
    };
    const computeClassesWithCache = (
        projectStyles: Record<string, string>,
        componentStyles: Record<string, string>,
        cache: Map<string, string>,
        classes: (string | undefined | null | false)[],
    ): string => {
        const classesConcatenated = classes.filter(Boolean).join(" ");
        const cached = cache.get(classesConcatenated);
        if (cached !== undefined) {
            return cached;
        }
        const parsed: string[] = [];
        for (const p of classesConcatenated.split(" ")) {
            const slotName = p.trim();
            if (!slotName) {
                continue;
            }
            // try component style first, fallback to project style
            const className: string | undefined =
                componentStyles[slotName] || projectStyles[slotName];
            if (!className) {
                log.error(`${slotName} not found in project or component styles`);
                continue;
            }
            parsed.push(className);
        }

        const result = mergeClasses(...parsed);
        cache.set(classesConcatenated, result);
        return result;
    };

    return Object.assign(useStyleEngine, { extend: makeComponentLevelStyleEngine });
};

/**
 * Engine function created by {@link gale}
 *
 * Can either be used as a hook to get the `m` function, or use `.extend()`
 * to extend the styles for component-specific hook.
 */
export interface GaleEngine<T extends string> extends GaleHook<T> {
    /** Extend the styles to get a component-specific hook */
    extend: <K extends string>(componentStyles: GaleLocalRecord<K>) => GaleHook<K | T>;
}
/** Hook to be called inside a component to get the `m` function. See {@link gale} */
export type GaleHook<T extends string> = () => GaleFn<T>;
/** The `m` function that turns a style string into class names */
export type GaleFn<T extends string> = <K extends string>(
    ...classes: (GaleString<K, T, []> | undefined | null | false)[]
) => string;
/** Local style keys, prefixed `c-` */
export type GaleLocalKey<K extends string> = `c-${K}`;
export type GaleLocalRecord<K extends string> = K extends `c-${infer K2}`
    ? Record<K2, GriffelStyle>
    : never;

/** Type-safe, space-separated style idents */
export type GaleString<K extends string, T extends string, S extends string[]> = K extends S[number]
    ? { DuplicateStyleIdent: K }
    : K extends T
      ? K
      : K extends `${infer U} ${infer N}`
        ? U extends S[number]
            ? { DuplicateStyleIdent: U }
            : U extends T
              ? GaleString<N, T, [...S, U]> extends N
                  ? `${U} ${GaleString<N, T, [...S, U]>}`
                  : Prettify<ExtendAfter<GaleString<N, T, [...S, U]>, U>>
              : { InvalidStyleIdent: U }
        : { InvalidStyleIdent: K };
type ExtendAfter<T, U> = T extends { After: string } ? T : T & { After: U };
type Prettify<T> = {
    [K in keyof T]: T[K];
} & {};

if (import.meta.vitest) {
    const { test, expectTypeOf } = import.meta.vitest;
    type Validate<K extends string> = GaleString<K, "foo" | "bar" | `long-${number}`, []>;
    test("GaleString", () => {
        expectTypeOf<Validate<"bar">>().toExtend<string>();
        expectTypeOf<Validate<"foo">>().toExtend<string>();
        expectTypeOf<Validate<"biz">>().toEqualTypeOf<{ InvalidStyleIdent: "biz" }>();

        expectTypeOf<Validate<"foo bar">>().toExtend<string>();
        expectTypeOf<Validate<"foo foo">>().toEqualTypeOf<{
            DuplicateStyleIdent: "foo";
            After: "foo";
        }>();
        expectTypeOf<Validate<"foo biz">>().toEqualTypeOf<{
            InvalidStyleIdent: "biz";
            After: "foo";
        }>();
        expectTypeOf<Validate<"biz foo">>().toEqualTypeOf<{ InvalidStyleIdent: "biz" }>();
        expectTypeOf<Validate<"foo bar biz">>().toEqualTypeOf<{
            InvalidStyleIdent: "biz";
            After: "bar";
        }>();
        expectTypeOf<Validate<"foo biz biz">>().toEqualTypeOf<{
            InvalidStyleIdent: "biz";
            After: "foo";
        }>();
        expectTypeOf<Validate<"foo biz bar">>().toEqualTypeOf<{
            InvalidStyleIdent: "biz";
            After: "foo";
        }>();
        expectTypeOf<Validate<"biz biz bar">>().toEqualTypeOf<{ InvalidStyleIdent: "biz" }>();
        expectTypeOf<Validate<"biz biz">>().toEqualTypeOf<{ InvalidStyleIdent: "biz" }>();
        expectTypeOf<
            Validate<"foo bar long-1 long-2 long-3 long-4 long-5 big long-6 long-7 long-8 long-9">
        >().toEqualTypeOf<{ InvalidStyleIdent: "big"; After: "long-5" }>();
    });
}

/** Wrapper for defining the styles to get type hints */
export const galeStyles = <T extends string>(t: Record<T, GriffelStyle>): Record<T, GriffelStyle> =>
    t;

/** Pre-defined flex styles */
export const galeFlexStyles = {
    flex: { display: "flex" },
    "flex-inline": { display: "inline-flex" },
    "flex-col": { display: "flex", flexDirection: "column" },
    "flex-row": { display: "flex", flexDirection: "row" },
    "flex-1": { flex: 1 },
    "flex-grow": { flexGrow: 1 },
    "flex-noshrink": { flexShrink: 0 },
    "flex-centera": { alignItems: "center" },
    "flex-centerj": { justifyContent: "center" },
    "flex-center": { alignItems: "center", justifyContent: "center" },
    "flex-end": { justifyContent: "flex-end" },
    "flex-wrap": { flexWrap: "wrap" },
} as const satisfies Record<"flex" | `flex-${string}`, GriffelStyle>;

/** Pre-defined layout styles */
export const galeLayoutStyles = {
    "wh-100v": { width: "100vw", height: "100vh" },
    "wh-100": { width: "100%", height: "100%" },
    "h-100": { height: "100%" },
    "w-100": { width: "100%" },
    "min-h-0": { minHeight: 0 },
    "min-w-0": { minWidth: 0 },
    "max-h-0": { maxHeight: 0 },
    "max-w-0": { maxWidth: 0 },
    "pos-rel": { position: "relative" },
    "pos-abs": { position: "absolute" },
    "all-0": { top: 0, left: 0, right: 0, bottom: 0 },
    "border-box": { boxSizing: "border-box" },
    "margin-0": { margin: 0, },
} as const;

/** Pre-defined display styles */
export const galeDStyles = {
    "d-block": { display: "block" },
    "d-none": { display: "none" },
    "d-inline": { display: "inline" },
    "d-contents": { display: "contents" },
    "d-inline-block": { display: "inline-block" },
} as const satisfies Record<string, GriffelStyle>;

/** Pre-defined overflow styles */
export const galeOStyles = {
    "o-auto": { overflow: "auto" },
    "o-auto-x": { overflowX: "auto" },
    "o-auto-y": { overflowY: "auto" },
    "o-hidden": { overflow: "hidden" },
    "o-hidden-x": { overflowX: "hidden" },
    "o-hidden-y": { overflowY: "hidden" },
    "o-visible": { overflow: "visible" },
    "o-visible-x": { overflowX: "visible" },
    "o-visible-y": { overflowY: "visible" },
} as const satisfies Record<string, GriffelStyle>;

export const galePadStyles = <TVALUES extends number, TNAMES extends string>(
    values: TVALUES[],
    names: Record<TNAMES, number>,
): Record<`pad${"" | "-l" | "-r" | "-t" | "-b"}-${TNAMES | TVALUES}`, GriffelStyle> => {
    const out: Record<string, GriffelStyle> = {};
    for (const v of values) {
        out[`pad-${v}`] = { padding: `${v}px` };
        out[`pad-l-${v}`] = { paddingLeft: `${v}px` };
        out[`pad-r-${v}`] = { paddingRight: `${v}px` };
        out[`pad-t-${v}`] = { paddingTop: `${v}px` };
        out[`pad-b-${v}`] = { paddingBottom: `${v}px` };
    }
    for (const n in names) {
        const v = names[n];
        out[`pad-${n}`] = { padding: `${v}px` };
        out[`pad-l-${n}`] = { paddingLeft: `${v}px` };
        out[`pad-r-${n}`] = { paddingRight: `${v}px` };
        out[`pad-t-${n}`] = { paddingTop: `${v}px` };
        out[`pad-b-${n}`] = { paddingBottom: `${v}px` };
    }
    return out;
};

export const galeZStyles = <TVALUES extends number, TNAMES extends string>(
    values: TVALUES[],
    names: Record<TNAMES, number>,
): Record<`z-${TNAMES | TVALUES}`, GriffelStyle> => {
    const out: Record<string, GriffelStyle> = {};
    for (const v of values) {
        out[`z-${v}`] = { zIndex: v };
    }
    for (const n in names) {
        const v = names[n];
        out[`z-${n}`] = { zIndex: v };
    }
    return out;
};

export const galeGapStyles = <TVALUES extends number, TNAMES extends string>(
    values: TVALUES[],
    names: Record<TNAMES, number>,
): Record<`gap-${TNAMES | TVALUES}`, GriffelStyle> => {
    const out: Record<string, GriffelStyle> = {};
    for (const v of values) {
        out[`gap-${v}`] = { gap: `${v}px` };
    }
    for (const n in names) {
        const v = names[n];
        out[`gap-${n}`] = { gap: `${v}px` };
    }
    return out;
};

export const galeColorStyles = <TNAMES extends string>(
    names: Record<TNAMES, string>,
): Record<`${"fg" | "bg" | "border" | "outline" | "fill" | "stroke"}-${TNAMES}`, GriffelStyle> => {
    const out: Record<string, GriffelStyle> = {};
    for (const n in names) {
        const v = names[n];
        out[`fg-${n}`] = { color: v };
        out[`bg-${n}`] = { backgroundColor: v };
        out[`border-${n}`] = { 
            borderTopColor: v,
            borderBottomColor: v,
            borderLeftColor: v,
            borderRightColor: v,
        };
        out[`outline-${n}`] = { outlineColor: v };
        out[`fill-${n}`] = { fillColor: v };
        out[`stroke-${n}`] = { strokeColor: v };
    }
    return out;
};

/** Pre-defined other styles */
export const galeMiscStyles = {
    "scrollbar-thin": {
        scrollbarWidth: "thin",
    },
    "cursor-pointer": {
        cursor: "pointer",
    },
} as const satisfies Record<string, GriffelStyle>;
