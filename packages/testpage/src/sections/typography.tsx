import {
    Body1,
    Body1Strong,
    Caption1,
    Display,
    Divider,
    Label,
    LargeTitle,
    Link,
    Subtitle1,
    Subtitle2,
    Text,
    Title1,
    Title2,
    Title3,
    tokens,
} from "@fluentui/react-components";
import { InlineLink } from "@pistonite/celera";

import { Row } from "../section.tsx";

const FOREGROUNDS = [
    "colorNeutralForeground1",
    "colorNeutralForeground2",
    "colorNeutralForeground3",
    "colorNeutralForeground4",
    "colorNeutralForegroundDisabled",
    "colorBrandForeground1",
    "colorBrandForeground2",
    "colorStatusSuccessForeground1",
    "colorStatusWarningForeground1",
    "colorStatusDangerForeground1",
] as const;

export const Typography: React.FC = () => (
    <>
        <Row label="Headings">
            <Display>{"Display"}</Display>
            <LargeTitle>{"LargeTitle"}</LargeTitle>
            <Title1>{"Title1"}</Title1>
            <Title2>{"Title2"}</Title2>
            <Title3>{"Title3"}</Title3>
            <Subtitle1>{"Subtitle1"}</Subtitle1>
            <Subtitle2>{"Subtitle2"}</Subtitle2>
        </Row>
        <Row label="Body">
            <Body1>{"Body1"}</Body1>
            <Body1Strong>{"Body1Strong"}</Body1Strong>
            <Caption1>{"Caption1"}</Caption1>
            <Text italic>{"Italic"}</Text>
            <Text underline>{"Underline"}</Text>
            <Text strikethrough>{"Strikethrough"}</Text>
            <Text font="monospace">{"Monospace"}</Text>
        </Row>
        <Row label="Foreground colors">
            {FOREGROUNDS.map((token) => (
                <Text key={token} style={{ color: tokens[token] }}>
                    {token.replace(/^color/, "")}
                </Text>
            ))}
        </Row>
        <Row label="Link">
            <Link href="#typography">{"Default"}</Link>
            <Link href="#typography" appearance="subtle">
                {"Subtle"}
            </Link>
            <Link disabled>{"Disabled"}</Link>
            <Text>
                {"Text with an "}
                <InlineLink href="https://github.com/Pistonite/celera">{"InlineLink"}</InlineLink>
                {" inside"}
            </Text>
        </Row>
        <Row label="Label">
            <Label>{"Default"}</Label>
            <Label required>{"Required"}</Label>
            <Label disabled>{"Disabled"}</Label>
        </Row>
        <Row label="Divider">
            <Divider>{"Default"}</Divider>
            <Divider appearance="subtle">{"Subtle"}</Divider>
            <Divider appearance="strong">{"Strong"}</Divider>
            <Divider appearance="brand">{"Brand"}</Divider>
        </Row>
    </>
);
