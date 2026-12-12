import type { PropsWithChildren } from "react";
import { FluentProvider, webDarkTheme, webLightTheme } from "@fluentui/react-components";

import { useDark } from "#pref";

export interface ThemeProviderProps {
    /** Use catppuccin theme */
    catppuccin?: boolean;
}

/**
 * React component to provide Fluent UI theme to the app
 *
 * @class
 */
export const ThemeProvider: React.FC<PropsWithChildren<ThemeProviderProps>> = (props) => {
    const { catppuccin, children } = props;
    const dark = useDark();
    const theme = dark ? webDarkTheme : webLightTheme;
    return <FluentProvider theme={theme}>{children}</FluentProvider>;
};
