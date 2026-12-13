import { tokens } from "@fluentui/react-components";
import {
    gale,
    galeColorStyles,
    galeFlexStyles,
    galeGapStyles,
    galeLayoutStyles,
    galeOStyles,
    galePadStyles,
    galeStyles,
} from "@pistonite/celera";

const styles = galeStyles({
    ...galeFlexStyles,
    ...galeLayoutStyles,
    ...galeOStyles,
    ...galeGapStyles([4, 8, 16, 32], {}),
    ...galePadStyles([8, 16, 32], {}),
    ...galeColorStyles({
        base: tokens.colorNeutralBackground1,
        dim: tokens.colorNeutralForeground3,
    }),
});
export type K = {} & keyof typeof styles;
export const useStyleEngine = gale<K>(styles);
