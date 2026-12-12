export {
    DarkToggle,
    GitHubLink,
    InlineLink,
    LanguagePicker,
    MenuSwitch,
    ResizeLayout,
    type DarkToggleProps,
    type GitHubLinkProps,
    type MenuSwitchProps,
    type ResizeLayoutProps,
    type ResizeLayoutOwnProps,
} from "#components";
export { useSwappedWheelScrollDirection } from "#hooks";

export {
    useLocale,
    clearPersistedLocalePreference,
    getLocale,
    getDefaultLocale,
    setLocale,
    convertToSupportedLocale,
    convertToSupportedLocaleIn,
    convertToSupportedLocaleOrDefault,
    addLocaleSubscriber,
    getSupportedLocales,
    getPreferredLocale,
    getLocalizedLanguageName,
    i18next,
    useTranslation,
    translate,
    initLocale,
    registerTranslationLoader,
    type LocaleOptions,
    type LoadLanguageFn,
    type TranslatorFn,
    type UseTranslationOptions,
} from "#i18n";

export {
    prefersDarkMode,
    useDark,
    initDark,
    clearPersistedDarkPerference,
    isDark,
    setDark,
    addDarkSubscriber,
    type ColorScheme,
    type DarkOptions,
    isMobile,
    useDisplayMode,
    initDisplayMode,
    addDisplayModeSubscriber,
    getDisplayMode,
    type DisplayModeOptions,
} from "#pref";

export {
    gale,
    galeStyles,
    galeFlexStyles,
    galeLayoutStyles,
    galeDStyles,
    galeOStyles,
    galePadStyles,
    galeGapStyles,
    galeColorStyles,
    injectStyle,
    ThemeProvider,
    type GaleEngine,
    type GaleLocalKey,
    type GaleHook,
    type GaleFn,
    type GaleString,
} from "#style";

import { log } from "#util";
export { log as celeraLogger };
