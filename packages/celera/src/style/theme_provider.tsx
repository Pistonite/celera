import type { PropsWithChildren } from "react";
import { FluentProvider, webDarkTheme, webLightTheme } from "@fluentui/react-components";

import { useDark } from "#pref";
import { catppuccinDarkThemes, catppuccinLightThemes, type CatppuccinBrand } from "./catppuccin.ts";

export interface ThemeProviderProps {
    /** Use catppuccin theme */
    catppuccin?: boolean;
    /** Brand color of the catppuccin theme. Default is "blue" */
    brand?: CatppuccinBrand;
}

/**
 * React component to provide Fluent UI theme to the app
 *
 * @class
 */
export const ThemeProvider: React.FC<PropsWithChildren<ThemeProviderProps>> = (props) => {
    const { catppuccin, brand = "blue", children } = props;
    const dark = useDark();
    const theme = catppuccin
        ? dark
            ? catppuccinDarkThemes[brand]
            : catppuccinLightThemes[brand]
        : dark
          ? webDarkTheme
          : webLightTheme;
    return <FluentProvider theme={theme}>{children}</FluentProvider>;
};
