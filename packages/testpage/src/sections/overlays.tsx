import { useState } from "react";
import {
    Button,
    Dialog,
    DialogActions,
    DialogBody,
    DialogContent,
    DialogSurface,
    DialogTitle,
    DialogTrigger,
    Drawer,
    DrawerBody,
    DrawerHeader,
    DrawerHeaderTitle,
    InfoLabel,
    Listbox,
    MenuDivider,
    MenuGroup,
    MenuGroupHeader,
    MenuItem,
    MenuItemCheckbox,
    MenuItemRadio,
    MenuList,
    Option,
    OptionGroup,
    Popover,
    PopoverSurface,
    PopoverTrigger,
    tokens,
    Tooltip,
} from "@fluentui/react-components";
import { Cut20Regular, Dismiss20Regular } from "@fluentui/react-icons";
import { DarkToggle, galeStyles, LanguagePicker, type GaleLocalKey } from "@pistonite/celera";

import { Row } from "../section.tsx";
import { useStyleEngine } from "../style.ts";

const APPEARANCES = [undefined, "brand", "inverted"] as const;

const styles = galeStyles({
    // same surface as the one used by popovers, so lists can be displayed without opening them
    surface: {
        width: "240px",
        padding: "4px",
        borderRadius: tokens.borderRadiusMedium,
        backgroundColor: tokens.colorNeutralBackground1,
        boxShadow: tokens.shadow16,
    },
});
const useStyles = useStyleEngine.extend<GaleLocalKey<keyof typeof styles>>(styles);

export const Overlays: React.FC = () => {
    const m = useStyles();
    const [drawerOpen, setDrawerOpen] = useState(false);
    return (
        <>
            <Row label="MenuList">
                <div className={m("c-surface")}>
                    <MenuList
                        defaultCheckedValues={{ check: ["checked"], radio: ["selected"] }}
                        aria-label="Example menu"
                    >
                        <MenuItem icon={<Cut20Regular />} secondaryContent="Ctrl+X">
                            {"Item"}
                        </MenuItem>
                        <MenuItem disabled icon={<Cut20Regular />}>
                            {"Disabled"}
                        </MenuItem>
                        <MenuDivider />
                        <MenuGroup>
                            <MenuGroupHeader>{"Checkbox"}</MenuGroupHeader>
                            <MenuItemCheckbox name="check" value="checked">
                                {"Checked"}
                            </MenuItemCheckbox>
                            <MenuItemCheckbox name="check" value="unchecked">
                                {"Unchecked"}
                            </MenuItemCheckbox>
                        </MenuGroup>
                        <MenuDivider />
                        <MenuGroup>
                            <MenuGroupHeader>{"Radio"}</MenuGroupHeader>
                            <MenuItemRadio name="radio" value="selected">
                                {"Selected"}
                            </MenuItemRadio>
                            <MenuItemRadio name="radio" value="unselected">
                                {"Unselected"}
                            </MenuItemRadio>
                        </MenuGroup>
                        <MenuDivider />
                        <DarkToggle as="submenu" />
                        <LanguagePicker as="submenu" />
                    </MenuList>
                </div>
            </Row>
            <Row label="Listbox">
                {[false, true].map((multiselect) => (
                    <div key={`${multiselect}`} className={m("c-surface")}>
                        <Listbox
                            multiselect={multiselect}
                            defaultSelectedOptions={["Selected"]}
                            aria-label="Example listbox"
                        >
                            <OptionGroup label={multiselect ? "Multiselect" : "Single select"}>
                                <Option>{"Selected"}</Option>
                                <Option>{"Unselected"}</Option>
                                <Option disabled>{"Disabled"}</Option>
                            </OptionGroup>
                        </Listbox>
                    </div>
                ))}
            </Row>
            <Row label="Tooltip">
                <Tooltip content="Tooltip content" relationship="description" withArrow>
                    <Button>{"default"}</Button>
                </Tooltip>
                <Tooltip
                    content="Tooltip content"
                    relationship="description"
                    appearance="inverted"
                    withArrow
                >
                    <Button>{"inverted"}</Button>
                </Tooltip>
                <InfoLabel info="Information">{"InfoLabel"}</InfoLabel>
            </Row>
            <Row label="Popover">
                {APPEARANCES.map((appearance) => (
                    <Popover key={appearance ?? "default"} appearance={appearance} withArrow>
                        <PopoverTrigger disableButtonEnhancement>
                            <Button>{appearance ?? "default"}</Button>
                        </PopoverTrigger>
                        <PopoverSurface>{"Popover content"}</PopoverSurface>
                    </Popover>
                ))}
            </Row>
            <Row label="Dialog and Drawer">
                <Dialog>
                    <DialogTrigger disableButtonEnhancement>
                        <Button>{"Open dialog"}</Button>
                    </DialogTrigger>
                    <DialogSurface>
                        <DialogBody>
                            <DialogTitle>{"Dialog title"}</DialogTitle>
                            <DialogContent>{"Dialog content"}</DialogContent>
                            <DialogActions>
                                <DialogTrigger disableButtonEnhancement>
                                    <Button>{"Close"}</Button>
                                </DialogTrigger>
                                <Button appearance="primary">{"Primary"}</Button>
                            </DialogActions>
                        </DialogBody>
                    </DialogSurface>
                </Dialog>
                <Button onClick={() => setDrawerOpen(true)}>{"Open drawer"}</Button>
                <Drawer
                    type="overlay"
                    position="end"
                    open={drawerOpen}
                    onOpenChange={(_, { open }) => setDrawerOpen(open)}
                >
                    <DrawerHeader>
                        <DrawerHeaderTitle
                            action={
                                <Button
                                    appearance="subtle"
                                    aria-label="Close"
                                    icon={<Dismiss20Regular />}
                                    onClick={() => setDrawerOpen(false)}
                                />
                            }
                        >
                            {"Drawer title"}
                        </DrawerHeaderTitle>
                    </DrawerHeader>
                    <DrawerBody>{"Drawer content"}</DrawerBody>
                </Drawer>
            </Row>
        </>
    );
};
