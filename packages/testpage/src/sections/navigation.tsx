import { useState } from "react";
import {
    Accordion,
    AccordionHeader,
    AccordionItem,
    AccordionPanel,
    Breadcrumb,
    BreadcrumbButton,
    BreadcrumbDivider,
    BreadcrumbItem,
    Tab,
    TabList,
    type TabListProps,
    Tree,
    TreeItem,
    TreeItemLayout,
    type TreeProps,
    type TreeSelectionValue,
    type TreeItemValue,
} from "@fluentui/react-components";
import { Document20Regular, Folder20Regular, Home20Regular } from "@fluentui/react-icons";

import { Row } from "../section.tsx";

const Tabs: React.FC<TabListProps> = (props) => (
    <TabList defaultSelectedValue="a" {...props}>
        <Tab value="a" icon={<Home20Regular />}>
            {"Selected"}
        </Tab>
        <Tab value="b">{"Tab"}</Tab>
        <Tab value="c" disabled>
            {"Disabled"}
        </Tab>
    </TabList>
);

const ExampleTree: React.FC<Pick<TreeProps, "appearance">> = ({ appearance }) => {
    // nested Tree does not track the checked items itself
    const [checked, setChecked] = useState<ReadonlyMap<TreeItemValue, TreeSelectionValue>>(
        new Map([["checked", true]]),
    );
    return (
        <Tree
            appearance={appearance}
            aria-label={appearance}
            selectionMode="multiselect"
            defaultOpenItems={["folder"]}
            checkedItems={checked}
            onCheckedChange={(_, { value, checked }) =>
                setChecked((previous) => new Map(previous).set(value, checked))
            }
        >
            <TreeItem itemType="branch" value="folder">
                <TreeItemLayout iconBefore={<Folder20Regular />}>{appearance}</TreeItemLayout>
                <Tree>
                    <TreeItem itemType="leaf" value="checked">
                        <TreeItemLayout iconBefore={<Document20Regular />}>
                            {"Checked"}
                        </TreeItemLayout>
                    </TreeItem>
                    <TreeItem itemType="leaf" value="unchecked">
                        <TreeItemLayout iconBefore={<Document20Regular />}>
                            {"Unchecked"}
                        </TreeItemLayout>
                    </TreeItem>
                </Tree>
            </TreeItem>
        </Tree>
    );
};

export const Navigation: React.FC = () => (
    <>
        <Row label="TabList">
            <Tabs />
            <Tabs appearance="subtle" />
            <Tabs appearance="subtle-circular" />
            <Tabs appearance="filled-circular" />
        </Row>
        <Row label="TabList (other)">
            <Tabs vertical />
            <Tabs disabled />
        </Row>
        <Row label="Breadcrumb">
            <Breadcrumb aria-label="Example breadcrumb">
                <BreadcrumbItem>
                    <BreadcrumbButton icon={<Home20Regular />}>{"Home"}</BreadcrumbButton>
                </BreadcrumbItem>
                <BreadcrumbDivider />
                <BreadcrumbItem>
                    <BreadcrumbButton disabled>{"Disabled"}</BreadcrumbButton>
                </BreadcrumbItem>
                <BreadcrumbDivider />
                <BreadcrumbItem>
                    <BreadcrumbButton current>{"Current"}</BreadcrumbButton>
                </BreadcrumbItem>
            </Breadcrumb>
        </Row>
        <Row label="Accordion">
            <Accordion collapsible defaultOpenItems="a">
                <AccordionItem value="a">
                    <AccordionHeader>{"Open"}</AccordionHeader>
                    <AccordionPanel>{"Panel content"}</AccordionPanel>
                </AccordionItem>
                <AccordionItem value="b">
                    <AccordionHeader icon={<Folder20Regular />}>
                        {"Closed with icon"}
                    </AccordionHeader>
                    <AccordionPanel>{"Panel content"}</AccordionPanel>
                </AccordionItem>
                <AccordionItem value="c" disabled>
                    <AccordionHeader>{"Disabled"}</AccordionHeader>
                    <AccordionPanel>{"Panel content"}</AccordionPanel>
                </AccordionItem>
            </Accordion>
        </Row>
        <Row label="Tree">
            <ExampleTree appearance="subtle" />
            <ExampleTree appearance="subtle-alpha" />
            <ExampleTree appearance="transparent" />
        </Row>
    </>
);
