import { Caption1, tokens } from "@fluentui/react-components";
import { galeStyles, type GaleLocalKey } from "@pistonite/celera";

import { Row } from "../section.tsx";
import { useStyleEngine } from "../style.ts";

type Token = keyof typeof tokens;

const BACKGROUNDS: [string, Token[]][] = [
    [
        "Neutral",
        [
            "colorNeutralBackground1",
            "colorNeutralBackground2",
            "colorNeutralBackground3",
            "colorNeutralBackground4",
            "colorNeutralBackground5",
            "colorNeutralBackground6",
            "colorNeutralBackgroundInverted",
            "colorNeutralBackgroundDisabled",
        ],
    ],
    [
        "Neutral states",
        [
            "colorNeutralBackground1Hover",
            "colorNeutralBackground1Pressed",
            "colorNeutralBackground1Selected",
            "colorSubtleBackgroundHover",
            "colorSubtleBackgroundPressed",
            "colorSubtleBackgroundSelected",
        ],
    ],
    [
        "Brand",
        [
            "colorBrandBackground",
            "colorBrandBackgroundHover",
            "colorBrandBackgroundPressed",
            "colorBrandBackgroundSelected",
            "colorBrandBackground2",
            "colorCompoundBrandBackground",
        ],
    ],
    [
        "Status",
        [
            "colorStatusSuccessBackground1",
            "colorStatusSuccessBackground3",
            "colorStatusWarningBackground1",
            "colorStatusWarningBackground3",
            "colorStatusDangerBackground1",
            "colorStatusDangerBackground3",
        ],
    ],
    [
        "Stroke",
        [
            "colorNeutralStroke1",
            "colorNeutralStroke2",
            "colorNeutralStroke3",
            "colorNeutralStrokeAccessible",
            "colorNeutralStrokeDisabled",
            "colorBrandStroke1",
            "colorBrandStroke2",
        ],
    ],
];

const SHADOWS: Token[] = ["shadow2", "shadow4", "shadow8", "shadow16", "shadow28", "shadow64"];

const styles = galeStyles({
    item: {
        width: "180px",
        wordBreak: "break-word",
    },
    swatch: {
        height: "40px",
        border: `1px solid ${tokens.colorNeutralStroke1}`,
        borderRadius: tokens.borderRadiusMedium,
    },
});
const useStyles = useStyleEngine.extend<GaleLocalKey<keyof typeof styles>>(styles);

const Swatch: React.FC<{ token: Token; kind: "backgroundColor" | "boxShadow" }> = ({
    token,
    kind,
}) => {
    const m = useStyles();
    return (
        <div className={m("flex-col gap-4 c-item")}>
            <div className={m("c-swatch")} style={{ [kind]: tokens[token] }} />
            <Caption1>{token.replace(/^color/, "")}</Caption1>
        </div>
    );
};

export const Colors: React.FC = () => (
    <>
        {BACKGROUNDS.map(([label, names]) => (
            <Row key={label} label={label}>
                {names.map((token) => (
                    <Swatch key={token} token={token} kind="backgroundColor" />
                ))}
            </Row>
        ))}
        <Row label="Shadow">
            {SHADOWS.map((token) => (
                <Swatch key={token} token={token} kind="boxShadow" />
            ))}
        </Row>
    </>
);
