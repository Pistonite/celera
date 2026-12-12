import { Link, Title1, tokens } from "@fluentui/react-components";
import { DarkToggle, galeStyles, GitHubLink, type GaleLocalKey } from "@pistonite/celera";

import { Section } from "./section.tsx";
import { toSectionId } from "./section_id.ts";
import { useStyleEngine } from "./style.ts";
import { Buttons } from "./sections/buttons.tsx";
import { Collections } from "./sections/collections.tsx";
import { Colors } from "./sections/colors.tsx";
import { Feedback } from "./sections/feedback.tsx";
import { Fields } from "./sections/fields.tsx";
import { Identity } from "./sections/identity.tsx";
import { Navigation } from "./sections/navigation.tsx";
import { Overlays } from "./sections/overlays.tsx";
import { Selection } from "./sections/selection.tsx";
import { Typography } from "./sections/typography.tsx";

const SECTIONS: [string, React.FC][] = [
    ["Colors", Colors],
    ["Typography", Typography],
    ["Buttons", Buttons],
    ["Field Validation", Fields],
    ["Selection", Selection],
    ["Navigation", Navigation],
    ["Collections", Collections],
    ["Feedback", Feedback],
    ["Badges and Identity", Identity],
    ["Menus and Overlays", Overlays],
];

const styles = galeStyles({
    page: {
        minHeight: "100vh",
    },
    header: {
        position: "sticky",
        top: 0,
        zIndex: 10,
        borderBottom: `1px solid ${tokens.colorNeutralStroke2}`,
    },
});
type K = {} & GaleLocalKey<keyof typeof styles>;
const useStyles = useStyleEngine.extend<K>(styles);

export const App: React.FC = () => {
    const m = useStyles();
    return (
        <div className={m("c-page bg-base")}>
            <header className={m("flex-row flex-wrap flex-centera gap-16 pad-8 bg-base c-header")}>
                <Title1>{"Test Page"}</Title1>
                <nav className={m("flex-row flex-wrap gap-16 flex-1")}>
                    {SECTIONS.map(([title]) => (
                        <Link key={title} href={`#${toSectionId(title)}`}>
                            {title}
                        </Link>
                    ))}
                </nav>
                <DarkToggle />
                <GitHubLink href="https://github.com/Pistonite/celera" />
            </header>
            <main className={m("flex-col gap-32 pad-32")}>
                {SECTIONS.map(([title, Content]) => (
                    <Section key={title} title={title}>
                        <Content />
                    </Section>
                ))}
            </main>
        </div>
    );
};
