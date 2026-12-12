import {
    BrandVariants,
    createDarkTheme,
    createLightTheme,
    Theme,
} from "@fluentui/react-components";

const myNewTheme: BrandVariants = {
    10: "#020304",
    20: "#14171C",
    30: "#1F2530",
    40: "#283140",
    50: "#323D52",
    60: "#3B4A64",
    70: "#455776",
    80: "#4F6489",
    90: "#59729C",
    100: "#6380B0",
    110: "#6E8EC5",
    120: "#789DD9",
    130: "#83ACEF",
    140: "#95BBFB",
    150: "#AEC9FC",
    160: "#C5D8FD",
};

export const catppuccinLightTheme: Theme = {
    ...createLightTheme(myNewTheme),
};

export const catppuccinDarkTheme: Theme = {
    ...createDarkTheme(myNewTheme),
};
