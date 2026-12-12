import {
    Button,
    CompoundButton,
    Menu,
    MenuButton,
    type MenuButtonProps,
    MenuItem,
    MenuList,
    MenuPopover,
    MenuTrigger,
    SplitButton,
    ToggleButton,
    Toolbar,
    ToolbarButton,
    ToolbarDivider,
    ToolbarRadioButton,
    ToolbarRadioGroup,
    ToolbarToggleButton,
} from "@fluentui/react-components";
import {
    Add20Regular,
    TextAlignCenter20Regular,
    TextAlignLeft20Regular,
    TextBold20Regular,
    TextItalic20Regular,
} from "@fluentui/react-icons";

import { Row } from "../section.tsx";

const APPEARANCES = ["secondary", "primary", "outline", "subtle", "transparent"] as const;

const $Popover = (
    <MenuPopover>
        <MenuList>
            <MenuItem>{"Item A"}</MenuItem>
            <MenuItem>{"Item B"}</MenuItem>
        </MenuList>
    </MenuPopover>
);

export const Buttons: React.FC = () => (
    <>
        <Row label="Button">
            {APPEARANCES.map((appearance) => (
                <Button key={appearance} appearance={appearance}>
                    {appearance}
                </Button>
            ))}
        </Row>
        <Row label="Button (icon)">
            {APPEARANCES.map((appearance) => (
                <Button key={appearance} appearance={appearance} icon={<Add20Regular />}>
                    {appearance}
                </Button>
            ))}
            <Button icon={<Add20Regular />} aria-label="Add" />
        </Row>
        <Row label="Button (disabled)">
            {APPEARANCES.map((appearance) => (
                <Button key={appearance} appearance={appearance} disabled>
                    {appearance}
                </Button>
            ))}
            <Button disabledFocusable>{"disabledFocusable"}</Button>
        </Row>
        <Row label="Size and shape">
            <Button size="small">{"Small"}</Button>
            <Button size="medium">{"Medium"}</Button>
            <Button size="large">{"Large"}</Button>
            <Button shape="circular">{"Circular"}</Button>
            <Button shape="square">{"Square"}</Button>
        </Row>
        <Row label="ToggleButton (off)">
            {APPEARANCES.map((appearance) => (
                <ToggleButton key={appearance} appearance={appearance}>
                    {appearance}
                </ToggleButton>
            ))}
        </Row>
        <Row label="ToggleButton (on)">
            {APPEARANCES.map((appearance) => (
                <ToggleButton key={appearance} appearance={appearance} defaultChecked>
                    {appearance}
                </ToggleButton>
            ))}
            <ToggleButton defaultChecked disabled>
                {"disabled"}
            </ToggleButton>
        </Row>
        <Row label="CompoundButton">
            {APPEARANCES.map((appearance) => (
                <CompoundButton
                    key={appearance}
                    appearance={appearance}
                    secondaryContent="Secondary content"
                >
                    {appearance}
                </CompoundButton>
            ))}
            <CompoundButton disabled secondaryContent="Secondary content">
                {"disabled"}
            </CompoundButton>
        </Row>
        <Row label="MenuButton">
            {APPEARANCES.map((appearance) => (
                <Menu key={appearance}>
                    <MenuTrigger disableButtonEnhancement>
                        <MenuButton appearance={appearance}>{appearance}</MenuButton>
                    </MenuTrigger>
                    {$Popover}
                </Menu>
            ))}
            <MenuButton disabled>{"disabled"}</MenuButton>
        </Row>
        <Row label="SplitButton">
            {APPEARANCES.map((appearance) => (
                <Menu key={appearance} positioning="below-end">
                    <MenuTrigger disableButtonEnhancement>
                        {(triggerProps: MenuButtonProps) => (
                            <SplitButton
                                appearance={appearance}
                                menuButton={{ ...triggerProps, "aria-label": "More options" }}
                            >
                                {appearance}
                            </SplitButton>
                        )}
                    </MenuTrigger>
                    {$Popover}
                </Menu>
            ))}
            <SplitButton disabled>{"disabled"}</SplitButton>
        </Row>
        <Row label="Toolbar">
            <Toolbar
                aria-label="Example toolbar"
                defaultCheckedValues={{ format: ["bold"], align: ["left"] }}
            >
                <ToolbarButton appearance="primary" icon={<Add20Regular />}>
                    {"New"}
                </ToolbarButton>
                <ToolbarButton disabled>{"Disabled"}</ToolbarButton>
                <ToolbarDivider />
                <ToolbarToggleButton
                    name="format"
                    value="bold"
                    aria-label="Bold"
                    icon={<TextBold20Regular />}
                />
                <ToolbarToggleButton
                    name="format"
                    value="italic"
                    aria-label="Italic"
                    icon={<TextItalic20Regular />}
                />
                <ToolbarDivider />
                <ToolbarRadioGroup>
                    <ToolbarRadioButton
                        name="align"
                        value="left"
                        aria-label="Align left"
                        icon={<TextAlignLeft20Regular />}
                    />
                    <ToolbarRadioButton
                        name="align"
                        value="center"
                        aria-label="Align center"
                        icon={<TextAlignCenter20Regular />}
                    />
                </ToolbarRadioGroup>
            </Toolbar>
        </Row>
    </>
);
