import {
    Avatar,
    Badge,
    CounterBadge,
    InteractionTag,
    InteractionTagPrimary,
    InteractionTagSecondary,
    Persona,
    PresenceBadge,
    Tag,
} from "@fluentui/react-components";

import { Row } from "../section.tsx";

const BADGE_APPEARANCES = ["filled", "ghost", "outline", "tint"] as const;
const BADGE_COLORS = [
    "brand",
    "danger",
    "important",
    "informative",
    "severe",
    "subtle",
    "success",
    "warning",
] as const;
const COUNTER_COLORS = ["brand", "danger", "important", "informative"] as const;
const STATUSES = [
    "available",
    "away",
    "busy",
    "do-not-disturb",
    "offline",
    "out-of-office",
    "blocked",
    "unknown",
] as const;
const TAG_APPEARANCES = ["filled", "outline", "brand"] as const;
const NAMES = ["Ada Lovelace", "Alan Turing", "Grace Hopper", "Edsger Dijkstra", "Donald Knuth"];

export const Identity: React.FC = () => (
    <>
        {BADGE_APPEARANCES.map((appearance) => (
            <Row key={appearance} label={`Badge (${appearance})`}>
                {BADGE_COLORS.map((color) => (
                    <Badge key={color} appearance={appearance} color={color}>
                        {color}
                    </Badge>
                ))}
            </Row>
        ))}
        <Row label="CounterBadge">
            {COUNTER_COLORS.map((color) => (
                <CounterBadge key={color} color={color} count={5} />
            ))}
            <CounterBadge count={120} />
            <CounterBadge dot />
        </Row>
        <Row label="PresenceBadge">
            {STATUSES.map((status) => (
                <PresenceBadge key={status} status={status} />
            ))}
        </Row>
        <Row label="Avatar">
            <Avatar name="Neutral" />
            <Avatar name="Brand" color="brand" />
            {NAMES.map((name) => (
                <Avatar key={name} name={name} color="colorful" />
            ))}
            <Avatar name="Active" active="active" activeAppearance="ring-shadow" />
            <Avatar name="Inactive" active="inactive" />
        </Row>
        <Row label="Persona">
            <Persona
                name="Ada Lovelace"
                secondaryText="Available"
                presence={{ status: "available" }}
            />
            <Persona name="Alan Turing" secondaryText="Busy" presence={{ status: "busy" }} />
        </Row>
        <Row label="Tag">
            {TAG_APPEARANCES.map((appearance) => (
                <Tag key={appearance} appearance={appearance} dismissible>
                    {appearance}
                </Tag>
            ))}
            <Tag selected>{"selected"}</Tag>
            <Tag disabled dismissible>
                {"disabled"}
            </Tag>
        </Row>
        <Row label="InteractionTag">
            {TAG_APPEARANCES.map((appearance) => (
                <InteractionTag key={appearance} appearance={appearance}>
                    <InteractionTagPrimary hasSecondaryAction>{appearance}</InteractionTagPrimary>
                    <InteractionTagSecondary aria-label="Remove" />
                </InteractionTag>
            ))}
            <InteractionTag selected>
                <InteractionTagPrimary>{"selected"}</InteractionTagPrimary>
            </InteractionTag>
            <InteractionTag disabled>
                <InteractionTagPrimary>{"disabled"}</InteractionTagPrimary>
            </InteractionTag>
        </Row>
    </>
);
