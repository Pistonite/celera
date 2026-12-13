import type { PropsWithChildren } from "react";
import { Caption1, Divider, Title3, tokens } from "@fluentui/react-components";
import { galeStyles, type GaleLocalKey } from "@pistonite/celera";

import { useStyleEngine } from "./style.ts";
import { toSectionId } from "./section_id.ts";

const styles = galeStyles({
    section: {
        // keep the title visible below the sticky header when jumping to the section
        scrollMarginTop: "64px",
    },
    label: {
        width: "140px",
        color: tokens.colorNeutralForeground3,
    },
});
const useStyles = useStyleEngine.extend<GaleLocalKey<keyof typeof styles>>(styles);

export type SectionProps = PropsWithChildren<{ title: string }>;

/** A titled group of component rows */
export const Section: React.FC<SectionProps> = (props) => {
    const { title, children } = props;
    const m = useStyles();
    return (
        <section id={toSectionId(title)} className={m("flex-col gap-16 c-section")}>
            <Title3 as="h2" className={m("margin-0")}>
                {title}
            </Title3>
            <Divider className={m("flex-noshrink")} />
            {children}
        </section>
    );
};

export type RowProps = PropsWithChildren<{ label: string }>;

/** One labeled row of variants of the same component */
export const Row: React.FC<RowProps> = (props) => {
    const { label, children } = props;
    const m = useStyles();
    return (
        <div className={m("flex-row gap-16 flex-centera")}>
            <Caption1 className={m("c-label flex-noshrink")}>{label}</Caption1>
            <div className={m("flex-row flex-wrap flex-centera gap-16 flex-1 min-w-0")}>
                {children}
            </div>
        </div>
    );
};
