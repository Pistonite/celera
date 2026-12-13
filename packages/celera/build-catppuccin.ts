/**
 * Generates src/style/catppuccin.ts. Run with `node build-catppuccin.ts` in this directory
 */
// @ts-expect-error node types are not installed
import { writeFileSync } from "node:fs";
import type { Theme } from "@fluentui/react-components";

/** Catppuccin Mocha palette */
const mocha = {
    rosewater: "#f5e0dc",
    flamingo: "#f2cdcd",
    pink: "#f5c2e7",
    mauve: "#cba6f7",
    red: "#f38ba8",
    maroon: "#eba0ac",
    peach: "#fab387",
    yellow: "#f9e2af",
    green: "#a6e3a1",
    teal: "#94e2d5",
    sky: "#89dceb",
    sapphire: "#74c7ec",
    blue: "#89b4fa",
    lavender: "#b4befe",
    text: "#cdd6f4",
    subtext1: "#bac2de",
    subtext0: "#a6adc8",
    overlay2: "#9399b2",
    overlay1: "#7f849c",
    overlay0: "#6c7086",
    surface2: "#585b70",
    surface1: "#45475a",
    surface0: "#313244",
    base: "#1e1e2e",
    mantle: "#181825",
    crust: "#11111b",
};

type Palette = Record<keyof typeof mocha, string>;

/** Catppuccin Latte palette */
const latte: Palette = {
    rosewater: "#dc8a78",
    flamingo: "#dd7878",
    pink: "#ea76cb",
    mauve: "#8839ef",
    red: "#d20f39",
    maroon: "#e64553",
    peach: "#fe640b",
    yellow: "#df8e1d",
    green: "#40a02b",
    teal: "#179299",
    sky: "#04a5e5",
    sapphire: "#209fb5",
    blue: "#1e66f5",
    lavender: "#7287fd",
    text: "#4c4f69",
    subtext1: "#5c5f77",
    subtext0: "#6c6f85",
    overlay2: "#7c7f93",
    overlay1: "#8c8fa1",
    overlay0: "#9ca0b0",
    surface2: "#acb0be",
    surface1: "#bcc0cc",
    surface0: "#ccd0da",
    base: "#eff1f5",
    mantle: "#e6e9ef",
    crust: "#dce0e8",
};

/** Mix 2 `#rrggbb` colors. `amount` is how much of `color` is in the result, from 0 to 1 */
const mix = (color: string, other: string, amount: number): string => {
    const channel = (start: number): string => {
        const a = Number.parseInt(color.slice(start, start + 2), 16);
        const b = Number.parseInt(other.slice(start, start + 2), 16);
        return Math.round(a * amount + b * (1 - amount))
            .toString(16)
            .padStart(2, "0");
    };
    return `#${channel(1)}${channel(3)}${channel(5)}`;
};

/** Add opacity (0 to 1) to a `#rrggbb` color */
const alpha = (color: string, opacity: number): string =>
    color +
    Math.round(opacity * 255)
        .toString(16)
        .padStart(2, "0");

/** WCAG contrast ratio between 2 `#rrggbb` colors, from 1 to 21 */
const contrast = (a: string, b: string): number => {
    const luminance = (color: string): number => {
        const [red, green, blue] = [1, 3, 5].map((start) => {
            const x = Number.parseInt(color.slice(start, start + 2), 16) / 255;
            return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
        });
        return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
    };
    const x = luminance(a);
    const y = luminance(b);
    return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
};

/** Palette colors that can be used as the brand color. The first one is the default */
const BRANDS = ["blue", "mauve", "maroon", "sapphire"] as const;

/** Shades derived from a brand or status color */
interface Shades {
    normal: string;
    hover: string;
    pressed: string;
    selected: string;
    /** for text and icons on the normal background */
    text: string;
    textHover: string;
    textPressed: string;
    /** for text on inverted backgrounds */
    onInverted: string;
    onInvertedHover: string;
    onInvertedPressed: string;
    /** for text on backgrounds that are light in both light and dark mode */
    onLight: string;
    onLightHover: string;
    onLightPressed: string;
    /** for tinted backgrounds */
    tint: string;
    tintHover: string;
    tintPressed: string;
    tintStrong: string;
    tintStatus: string;
    /** for subdued borders */
    stroke: string;
    strokeStrong: string;
}

/** Everything that is different between light and dark mode */
interface Flavor {
    palette: Palette;
    makeShades: (color: string) => Shades;
    /** Shadow color. Strength is relative to the normal ambient shadow */
    shadow: (strength: number) => string;
    /** Neutral tokens that are not simply the same palette role in both modes */
    neutrals: Partial<Theme>;
}

/** Interactions make things lighter. Accent colors are light, so they work as text as-is */
const dark: Flavor = {
    palette: mocha,
    makeShades: (color) => {
        const toBase = (amount: number) => mix(color, mocha.base, amount);
        const hover = mix(color, mocha.text, 0.65);
        const pressed = toBase(0.8);
        const onInverted = toBase(0.35);
        const onInvertedHover = toBase(0.28);
        const onInvertedPressed = toBase(0.2);
        return {
            normal: color,
            hover,
            pressed,
            selected: toBase(0.88),
            text: color,
            textHover: hover,
            textPressed: pressed,
            onInverted,
            onInvertedHover,
            onInvertedPressed,
            onLight: onInverted,
            onLightHover: onInvertedHover,
            onLightPressed: onInvertedPressed,
            tint: toBase(0.18),
            tintHover: toBase(0.26),
            tintPressed: toBase(0.12),
            tintStrong: toBase(0.3),
            tintStatus: toBase(0.15),
            stroke: toBase(0.4),
            strokeStrong: toBase(0.5),
        };
    },
    shadow: (strength) => alpha(mocha.crust, 0.5 * strength),
    neutrals: {
        colorNeutralForeground4: mocha.overlay2,
        colorNeutralBackground1: mocha.base,
        colorNeutralBackground1Hover: mocha.surface0,
        colorNeutralBackground1Pressed: mocha.mantle,
        colorNeutralBackground1Selected: mocha.surface1,
        colorNeutralBackground2: mocha.mantle,
        colorNeutralBackground2Hover: mocha.surface0,
        colorNeutralBackground2Pressed: mocha.crust,
        colorNeutralBackground2Selected: mocha.surface1,
        colorNeutralBackground3: mocha.crust,
        colorNeutralBackground3Hover: mocha.surface0,
        colorNeutralBackground3Pressed: mocha.mantle,
        colorNeutralBackground3Selected: mocha.surface1,
        colorNeutralBackground4: mocha.crust,
        colorNeutralBackground4Hover: mocha.surface0,
        colorNeutralBackground4Pressed: mocha.mantle,
        colorNeutralBackground4Selected: mocha.surface0,
        colorNeutralBackground5: mocha.surface0,
        colorNeutralBackground5Hover: mocha.surface1,
        colorNeutralBackground5Pressed: mocha.base,
        colorNeutralBackground5Selected: mocha.surface1,
        colorNeutralBackground6: mocha.surface1,
        colorNeutralBackground7: "transparent",
        colorNeutralBackground7Hover: mocha.surface0,
        colorNeutralBackground7Pressed: mocha.mantle,
        colorNeutralBackground7Selected: "transparent",
        colorNeutralBackground8: mocha.base,
        colorNeutralCardBackground: mocha.surface0,
        colorNeutralCardBackgroundHover: mocha.surface1,
        colorNeutralCardBackgroundPressed: mocha.base,
        colorNeutralCardBackgroundSelected: mocha.surface1,
        colorNeutralCardBackgroundDisabled: mocha.mantle,
        colorSubtleBackgroundHover: mocha.surface0,
        colorSubtleBackgroundPressed: mocha.surface1,
        colorSubtleBackgroundSelected: mocha.surface0,
        colorSubtleBackgroundLightAlphaHover: alpha(mocha.surface0, 0.8),
        colorSubtleBackgroundLightAlphaPressed: alpha(mocha.surface0, 0.5),
        colorNeutralStencil1: mocha.surface1,
        colorNeutralStencil2: mocha.surface0,
        colorBackgroundOverlay: alpha(mocha.crust, 0.7),
        colorNeutralStrokeAccessiblePressed: mocha.overlay1,
        colorNeutralStroke1: mocha.surface2,
        colorNeutralStroke1Hover: mocha.overlay0,
        colorNeutralStroke1Pressed: mocha.surface2,
        colorNeutralStroke1Selected: mocha.overlay0,
        colorNeutralStroke2: mocha.surface1,
        colorNeutralStroke3: mocha.surface0,
        colorNeutralStrokeDisabled: mocha.surface1,
        colorNeutralStrokeDisabled2: mocha.surface0,
        colorNeutralStrokeAlpha2: alpha(mocha.text, 0.2),
    },
};

/** Interactions make things darker. Accent colors are darkened to be readable as text */
const light: Flavor = {
    palette: latte,
    makeShades: (color) => {
        const toBase = (amount: number) => mix(color, latte.base, amount);
        const toBlack = (from: string, amount: number) => mix(from, "#000000", amount);
        let text = color;
        for (let amount = 0.98; contrast(text, latte.base) < 4.5; amount -= 0.02) {
            text = toBlack(color, amount);
        }
        const textHover = toBlack(text, 0.88);
        const textPressed = toBlack(text, 0.75);
        return {
            normal: color,
            hover: toBlack(color, 0.9),
            pressed: toBlack(color, 0.75),
            selected: toBlack(color, 0.82),
            text,
            textHover,
            textPressed,
            onInverted: toBase(0.35),
            onInvertedHover: toBase(0.28),
            onInvertedPressed: toBase(0.2),
            onLight: text,
            onLightHover: textHover,
            onLightPressed: textPressed,
            tint: toBase(0.12),
            tintHover: toBase(0.2),
            tintPressed: toBase(0.3),
            tintStrong: toBase(0.3),
            tintStatus: toBase(0.15),
            stroke: toBase(0.4),
            strokeStrong: toBase(0.5),
        };
    },
    shadow: (strength) => alpha(latte.text, 0.16 * strength),
    neutrals: {
        colorNeutralForeground4: latte.subtext0,
        colorNeutralBackground1: latte.base,
        colorNeutralBackground1Hover: latte.mantle,
        colorNeutralBackground1Pressed: latte.surface0,
        colorNeutralBackground1Selected: latte.crust,
        colorNeutralBackground2: latte.mantle,
        colorNeutralBackground2Hover: latte.crust,
        colorNeutralBackground2Pressed: latte.surface1,
        colorNeutralBackground2Selected: latte.surface0,
        colorNeutralBackground3: latte.crust,
        colorNeutralBackground3Hover: latte.surface0,
        colorNeutralBackground3Pressed: latte.surface1,
        colorNeutralBackground3Selected: latte.surface0,
        colorNeutralBackground4: latte.crust,
        colorNeutralBackground4Hover: latte.mantle,
        colorNeutralBackground4Pressed: latte.surface0,
        colorNeutralBackground4Selected: latte.base,
        colorNeutralBackground5: latte.surface0,
        colorNeutralBackground5Hover: latte.crust,
        colorNeutralBackground5Pressed: latte.surface1,
        colorNeutralBackground5Selected: latte.crust,
        colorNeutralBackground6: latte.surface0,
        colorNeutralBackground7: "transparent",
        colorNeutralBackground7Hover: latte.mantle,
        colorNeutralBackground7Pressed: latte.surface0,
        colorNeutralBackground7Selected: "transparent",
        colorNeutralBackground8: latte.base,
        colorNeutralCardBackground: latte.mantle,
        colorNeutralCardBackgroundHover: latte.crust,
        colorNeutralCardBackgroundPressed: latte.surface0,
        colorNeutralCardBackgroundSelected: latte.surface0,
        colorNeutralCardBackgroundDisabled: latte.mantle,
        colorSubtleBackgroundHover: latte.mantle,
        colorSubtleBackgroundPressed: latte.surface0,
        colorSubtleBackgroundSelected: latte.crust,
        colorSubtleBackgroundLightAlphaHover: alpha(latte.surface0, 0.5),
        colorSubtleBackgroundLightAlphaPressed: alpha(latte.surface0, 0.8),
        colorNeutralStencil1: latte.surface0,
        colorNeutralStencil2: latte.mantle,
        colorBackgroundOverlay: alpha(latte.text, 0.4),
        colorNeutralStrokeAccessiblePressed: latte.subtext1,
        colorNeutralStroke1: latte.surface1,
        colorNeutralStroke1Hover: latte.surface2,
        colorNeutralStroke1Pressed: latte.overlay0,
        colorNeutralStroke1Selected: latte.surface2,
        colorNeutralStroke2: latte.surface0,
        colorNeutralStroke3: latte.crust,
        colorNeutralStrokeDisabled: latte.surface0,
        colorNeutralStrokeDisabled2: latte.crust,
        colorNeutralStrokeAlpha2: alpha(latte.base, 0.2),
    },
};

/** Tokens to override in the builtin theme */
const makeTokens = (flavor: Flavor, brandName: (typeof BRANDS)[number]): Partial<Theme> => {
    const { palette: p, makeShades, shadow, neutrals } = flavor;
    // anything displayed on top of an accent color uses base
    const brand = makeShades(p[brandName]);
    const success = makeShades(p.green);
    const warning = makeShades(p.peach);
    const danger = makeShades(p.red);
    // not a status, used by rating stars and the "away" presence
    const marigold = makeShades(p.yellow);
    const makeShadow = (ambientBlur: number, y: number, blur: number): string =>
        `0 0 ${ambientBlur}px ${shadow(1)}, 0 ${y}px ${blur}px ${shadow(1.2)}`;

    return {
        ...neutrals,

        // neutral foreground
        colorNeutralForeground1: p.text,
        colorNeutralForeground1Hover: p.text,
        colorNeutralForeground1Pressed: p.text,
        colorNeutralForeground1Selected: p.text,
        colorNeutralForeground2: p.subtext1,
        colorNeutralForeground2Hover: p.text,
        colorNeutralForeground2Pressed: p.text,
        colorNeutralForeground2Selected: p.text,
        colorNeutralForeground2BrandHover: brand.text,
        colorNeutralForeground2BrandPressed: brand.textPressed,
        colorNeutralForeground2BrandSelected: brand.text,
        colorNeutralForeground3: p.subtext0,
        colorNeutralForeground3Hover: p.subtext1,
        colorNeutralForeground3Pressed: p.subtext1,
        colorNeutralForeground3Selected: p.subtext1,
        colorNeutralForeground3BrandHover: brand.text,
        colorNeutralForeground3BrandPressed: brand.textPressed,
        colorNeutralForeground3BrandSelected: brand.text,
        colorNeutralForeground5: p.subtext0,
        colorNeutralForeground5Hover: p.text,
        colorNeutralForeground5Pressed: p.text,
        colorNeutralForeground5Selected: p.text,
        colorNeutralForegroundDisabled: p.overlay0,
        colorNeutralForeground2Link: p.subtext1,
        colorNeutralForeground2LinkHover: p.text,
        colorNeutralForeground2LinkPressed: p.text,
        colorNeutralForeground2LinkSelected: p.text,

        // foreground on inverted or brand backgrounds
        colorNeutralForeground1Static: p.base,
        colorNeutralForegroundStaticInverted: p.base,
        colorNeutralForegroundInverted: p.base,
        colorNeutralForegroundInvertedHover: p.base,
        colorNeutralForegroundInvertedPressed: p.base,
        colorNeutralForegroundInvertedSelected: p.base,
        colorNeutralForegroundInverted2: p.base,
        colorNeutralForegroundOnBrand: p.base,
        colorNeutralForegroundInvertedLink: p.base,
        colorNeutralForegroundInvertedLinkHover: p.base,
        colorNeutralForegroundInvertedLinkPressed: p.base,
        colorNeutralForegroundInvertedLinkSelected: p.base,
        colorNeutralForegroundInvertedDisabled: alpha(p.base, 0.4),

        // brand foreground
        colorBrandForegroundLink: brand.text,
        colorBrandForegroundLinkHover: brand.textHover,
        colorBrandForegroundLinkPressed: brand.textPressed,
        colorBrandForegroundLinkSelected: brand.text,
        colorCompoundBrandForeground1: brand.text,
        colorCompoundBrandForeground1Hover: brand.textHover,
        colorCompoundBrandForeground1Pressed: brand.textPressed,
        colorBrandForeground1: brand.text,
        colorBrandForeground2: brand.text,
        colorBrandForeground2Hover: brand.textHover,
        colorBrandForeground2Pressed: brand.textPressed,
        colorBrandForegroundOnLight: brand.onLight,
        colorBrandForegroundOnLightHover: brand.onLightHover,
        colorBrandForegroundOnLightPressed: brand.onLightPressed,
        colorBrandForegroundOnLightSelected: brand.onLightHover,
        colorBrandForegroundInverted: brand.onInverted,
        colorBrandForegroundInvertedHover: brand.onInvertedHover,
        colorBrandForegroundInvertedPressed: brand.onInvertedPressed,

        // neutral background
        colorNeutralBackgroundInverted: p.text,
        colorNeutralBackgroundInvertedHover: p.subtext1,
        colorNeutralBackgroundInvertedPressed: p.subtext0,
        colorNeutralBackgroundInvertedSelected: p.subtext1,
        colorNeutralBackgroundStatic: p.text,
        colorNeutralBackgroundAlpha: alpha(p.base, 0.5),
        colorNeutralBackgroundAlpha2: alpha(p.base, 0.7),
        colorNeutralBackgroundDisabled: p.mantle,
        colorNeutralBackgroundDisabled2: p.base,
        colorNeutralBackgroundInvertedDisabled: alpha(p.text, 0.1),

        // subtle and transparent background
        colorSubtleBackground: "transparent",
        colorSubtleBackgroundLightAlphaSelected: "transparent",
        colorSubtleBackgroundInverted: "transparent",
        colorSubtleBackgroundInvertedHover: alpha(p.crust, 0.1),
        colorSubtleBackgroundInvertedPressed: alpha(p.crust, 0.3),
        colorSubtleBackgroundInvertedSelected: alpha(p.crust, 0.2),
        colorTransparentBackground: "transparent",
        colorTransparentBackgroundHover: "transparent",
        colorTransparentBackgroundPressed: "transparent",
        colorTransparentBackgroundSelected: "transparent",

        // skeleton, backdrop and scrollbar
        colorNeutralStencil1Alpha: alpha(p.text, 0.1),
        colorNeutralStencil2Alpha: alpha(p.text, 0.05),
        colorScrollbarOverlay: alpha(p.overlay2, 0.6),

        // brand background
        colorBrandBackground: brand.normal,
        colorBrandBackgroundHover: brand.hover,
        colorBrandBackgroundPressed: brand.pressed,
        colorBrandBackgroundSelected: brand.selected,
        colorCompoundBrandBackground: brand.normal,
        colorCompoundBrandBackgroundHover: brand.hover,
        colorCompoundBrandBackgroundPressed: brand.pressed,
        colorBrandBackgroundStatic: brand.normal,
        colorBrandBackground2: brand.tint,
        colorBrandBackground2Hover: brand.tintHover,
        colorBrandBackground2Pressed: brand.tintPressed,
        colorBrandBackground3Static: brand.selected,
        colorBrandBackground4Static: brand.pressed,
        colorBrandBackgroundInverted: p.text,
        colorBrandBackgroundInvertedHover: p.subtext1,
        colorBrandBackgroundInvertedPressed: p.subtext0,
        colorBrandBackgroundInvertedSelected: p.subtext1,

        // neutral stroke
        colorNeutralStrokeAccessible: p.overlay2,
        colorNeutralStrokeAccessibleHover: p.subtext0,
        colorNeutralStrokeAccessibleSelected: brand.normal,
        colorNeutralStroke4: p.surface0,
        colorNeutralStroke4Hover: p.surface1,
        colorNeutralStroke4Pressed: p.surface0,
        colorNeutralStroke4Selected: p.surface0,
        colorNeutralStrokeSubtle: p.crust,
        colorNeutralStrokeOnBrand: p.base,
        colorNeutralStrokeOnBrand2: p.base,
        colorNeutralStrokeOnBrand2Hover: p.base,
        colorNeutralStrokeOnBrand2Pressed: p.base,
        colorNeutralStrokeOnBrand2Selected: p.base,
        colorNeutralStrokeInvertedDisabled: alpha(p.base, 0.4),
        colorNeutralStrokeAlpha: alpha(p.text, 0.1),
        colorTransparentStroke: "transparent",
        colorTransparentStrokeInteractive: "transparent",
        colorTransparentStrokeDisabled: "transparent",
        colorStrokeFocus1: p.crust,
        colorStrokeFocus2: p.text,

        // brand stroke
        colorBrandStroke1: brand.normal,
        colorBrandStroke2: brand.stroke,
        colorBrandStroke2Hover: brand.stroke,
        colorBrandStroke2Pressed: brand.tintHover,
        colorBrandStroke2Contrast: brand.stroke,
        colorCompoundBrandStroke: brand.normal,
        colorCompoundBrandStrokeHover: brand.hover,
        colorCompoundBrandStrokePressed: brand.pressed,

        // success
        colorStatusSuccessBackground1: success.tintStatus,
        colorStatusSuccessBackground2: success.tintStrong,
        colorStatusSuccessBackground3: success.normal,
        colorStatusSuccessForeground1: success.text,
        colorStatusSuccessForeground2: success.text,
        colorStatusSuccessForeground3: success.text,
        colorStatusSuccessForegroundInverted: success.tintStrong,
        colorStatusSuccessBorderActive: success.normal,
        colorStatusSuccessBorder1: success.strokeStrong,
        colorStatusSuccessBorder2: success.normal,
        colorPaletteGreenBackground1: success.tintStatus,
        colorPaletteGreenBackground2: success.tintStrong,
        colorPaletteGreenBackground3: success.normal,
        colorPaletteGreenForeground1: success.text,
        colorPaletteGreenForeground2: success.text,
        colorPaletteGreenForeground3: success.text,
        colorPaletteGreenForegroundInverted: success.tintStrong,
        colorPaletteGreenBorderActive: success.normal,
        colorPaletteGreenBorder1: success.strokeStrong,
        colorPaletteGreenBorder2: success.normal,
        colorPaletteLightGreenBackground1: success.tintStatus,
        colorPaletteLightGreenBackground2: success.tintStrong,
        colorPaletteLightGreenBackground3: success.normal,
        colorPaletteLightGreenForeground1: success.text,
        colorPaletteLightGreenForeground2: success.text,
        colorPaletteLightGreenForeground3: success.text,
        colorPaletteLightGreenBorderActive: success.normal,
        colorPaletteLightGreenBorder1: success.strokeStrong,
        colorPaletteLightGreenBorder2: success.normal,

        // warning. Field and ProgressBar use DarkOrange for this
        colorStatusWarningBackground1: warning.tintStatus,
        colorStatusWarningBackground2: warning.tintStrong,
        colorStatusWarningBackground3: warning.normal,
        colorStatusWarningForeground1: warning.text,
        colorStatusWarningForeground2: warning.text,
        colorStatusWarningForeground3: warning.text,
        colorStatusWarningForegroundInverted: warning.tintStrong,
        colorStatusWarningBorderActive: warning.normal,
        colorStatusWarningBorder1: warning.strokeStrong,
        colorStatusWarningBorder2: warning.normal,
        colorPaletteYellowBackground1: warning.tintStatus,
        colorPaletteYellowBackground2: warning.tintStrong,
        colorPaletteYellowBackground3: warning.normal,
        colorPaletteYellowForeground1: warning.text,
        colorPaletteYellowForeground2: warning.text,
        colorPaletteYellowForeground3: warning.text,
        colorPaletteYellowForegroundInverted: warning.tintStrong,
        colorPaletteYellowBorderActive: warning.normal,
        colorPaletteYellowBorder1: warning.strokeStrong,
        colorPaletteYellowBorder2: warning.normal,
        colorPaletteDarkOrangeBackground1: warning.tintStatus,
        colorPaletteDarkOrangeBackground2: warning.tintStrong,
        colorPaletteDarkOrangeBackground3: warning.normal,
        colorPaletteDarkOrangeForeground1: warning.text,
        colorPaletteDarkOrangeForeground2: warning.text,
        colorPaletteDarkOrangeForeground3: warning.text,
        colorPaletteDarkOrangeBorderActive: warning.normal,
        colorPaletteDarkOrangeBorder1: warning.strokeStrong,
        colorPaletteDarkOrangeBorder2: warning.normal,
        colorPaletteMarigoldBackground1: marigold.tintStatus,
        colorPaletteMarigoldBackground2: marigold.tintStrong,
        colorPaletteMarigoldBackground3: marigold.normal,
        colorPaletteMarigoldForeground1: marigold.text,
        colorPaletteMarigoldForeground2: marigold.text,
        colorPaletteMarigoldForeground3: marigold.text,
        colorPaletteMarigoldBorderActive: marigold.normal,
        colorPaletteMarigoldBorder1: marigold.strokeStrong,
        colorPaletteMarigoldBorder2: marigold.normal,

        // danger
        colorStatusDangerBackground1: danger.tintStatus,
        colorStatusDangerBackground2: danger.tintStrong,
        colorStatusDangerBackground3: danger.normal,
        colorStatusDangerForeground1: danger.text,
        colorStatusDangerForeground2: danger.text,
        colorStatusDangerForeground3: danger.text,
        colorStatusDangerForegroundInverted: danger.tintStrong,
        colorStatusDangerBorderActive: danger.normal,
        colorStatusDangerBorder1: danger.strokeStrong,
        colorStatusDangerBorder2: danger.normal,
        colorPaletteRedBackground1: danger.tintStatus,
        colorPaletteRedBackground2: danger.tintStrong,
        colorPaletteRedBackground3: danger.normal,
        colorPaletteRedForeground1: danger.text,
        colorPaletteRedForeground2: danger.text,
        colorPaletteRedForeground3: danger.text,
        colorPaletteRedForegroundInverted: danger.tintStrong,
        colorPaletteRedBorderActive: danger.normal,
        colorPaletteRedBorder1: danger.strokeStrong,
        colorPaletteRedBorder2: danger.normal,

        colorStatusDangerBackground3Hover: danger.selected,
        colorStatusDangerBackground3Pressed: danger.pressed,

        // shadow
        colorNeutralShadowAmbient: shadow(1),
        colorNeutralShadowKey: shadow(1.2),
        colorNeutralShadowAmbientLighter: shadow(0.5),
        colorNeutralShadowKeyLighter: shadow(0.6),
        colorNeutralShadowAmbientDarker: shadow(1.4),
        colorNeutralShadowKeyDarker: shadow(1.6),
        colorBrandShadowAmbient: shadow(1),
        colorBrandShadowKey: shadow(1.2),
        shadow2: makeShadow(2, 1, 2),
        shadow4: makeShadow(2, 2, 4),
        shadow8: makeShadow(2, 4, 8),
        shadow16: makeShadow(2, 8, 16),
        shadow28: makeShadow(8, 14, 28),
        shadow64: makeShadow(8, 32, 64),
        shadow2Brand: makeShadow(2, 1, 2),
        shadow4Brand: makeShadow(2, 2, 4),
        shadow8Brand: makeShadow(2, 4, 8),
        shadow16Brand: makeShadow(2, 8, 16),
        shadow28Brand: makeShadow(8, 14, 28),
        shadow64Brand: makeShadow(8, 32, 64),
    };
};

const toLines = (tokens: [string, unknown][], indent: string): string =>
    tokens.map(([name, value]) => `${indent}${name}: ${JSON.stringify(value)},`).join("\n");

/** Generate the code for the themes in one flavor, keyed by brand color */
const generateThemes = (flavor: Flavor, exportName: string, baseTheme: string): string => {
    const themes = BRANDS.map(
        (brand) => [brand, Object.entries(makeTokens(flavor, brand))] as const,
    );
    const defaultTokens = makeTokens(flavor, BRANDS[0]);
    /** Names of the tokens that are not the same for every brand */
    const brandTokenNames = new Set(
        themes.flatMap(([_, tokens]) =>
            tokens
                .filter(([name, value]) => defaultTokens[name as keyof Theme] !== value)
                .map(([name]) => name),
        ),
    );
    const sharedName = `${exportName}Shared`;
    const sharedLines = toLines(
        Object.entries(defaultTokens).filter(([name]) => !brandTokenNames.has(name)),
        "    ",
    );
    const themeLines = themes
        .map(([brand, tokens]) => {
            const lines = toLines(
                tokens.filter(([name]) => brandTokenNames.has(name)),
                "        ",
            );
            return `    ${brand}: {\n        ...${sharedName},\n${lines}\n    },`;
        })
        .join("\n");
    return `/** Tokens that don't depend on the brand color */
const ${sharedName}: Theme = {
    // non-color tokens, and decorative palettes (e.g. for colorful avatars)
    ...${baseTheme},

${sharedLines}
};

export const ${exportName}: Record<CatppuccinBrand, Theme> = {
${themeLines}
};
`;
};

const output = `// Generated by build-catppuccin.ts, do not edit manually
import { type Theme, webDarkTheme, webLightTheme } from "@fluentui/react-components";

/** Available brand colors for the catppuccin theme */
export const catppuccinBrands = [${BRANDS.map((x) => JSON.stringify(x)).join(", ")}] as const;
/** Brand color for the catppuccin theme */
export type CatppuccinBrand = (typeof catppuccinBrands)[number];

// ===== Mocha =====

${generateThemes(dark, "catppuccinDarkThemes", "webDarkTheme")}
// ===== Latte =====

${generateThemes(light, "catppuccinLightThemes", "webLightTheme")}`;

writeFileSync("src/style/catppuccin.ts", output);
