import { useState } from "react";
import {
    Body1,
    Button,
    Caption1,
    Card,
    type CardProps,
    CardFooter,
    CardHeader,
    createTableColumn,
    DataGrid,
    DataGridBody,
    DataGridCell,
    DataGridHeader,
    DataGridHeaderCell,
    DataGridRow,
    List,
    ListItem,
    type TableColumnDefinition,
} from "@fluentui/react-components";

import { Row } from "../section.tsx";
import { useStyleEngine } from "../style.ts";

interface Item {
    name: string;
    size: number;
}

const ITEMS: Item[] = [
    { name: "Alpha", size: 30 },
    { name: "Beta", size: 10 },
    { name: "Gamma", size: 20 },
];

const COLUMNS: TableColumnDefinition<Item>[] = [
    createTableColumn<Item>({
        columnId: "name",
        compare: (a, b) => a.name.localeCompare(b.name),
        renderHeaderCell: () => "Name",
        renderCell: (item) => item.name,
    }),
    createTableColumn<Item>({
        columnId: "size",
        compare: (a, b) => a.size - b.size,
        renderHeaderCell: () => "Size",
        renderCell: (item) => item.size,
    }),
];

const APPEARANCES = ["filled", "filled-alternative", "outline", "subtle"] as const;

const ExampleCard: React.FC<CardProps & { name: string }> = ({ name, ...props }) => (
    <Card {...props}>
        <CardHeader
            header={<Body1>{name}</Body1>}
            description={<Caption1>{"Description"}</Caption1>}
        />
    </Card>
);

const SelectableCard: React.FC<CardProps & { name: string }> = ({ defaultSelected, ...props }) => {
    const [selected, setSelected] = useState(!!defaultSelected);
    return (
        <ExampleCard
            {...props}
            selected={selected}
            onSelectionChange={(_, data) => setSelected(data.selected)}
        />
    );
};

const SELECTION_APPEARANCES = ["brand", "neutral"] as const;

export const Collections: React.FC = () => {
    const m = useStyleEngine();
    return (
        <>
            <Row label="Card">
                {APPEARANCES.map((appearance) => (
                    <ExampleCard key={appearance} appearance={appearance} name={appearance} />
                ))}
                <Card>
                    <Body1>{"With footer"}</Body1>
                    <CardFooter>
                        <Button appearance="primary">{"Action"}</Button>
                        <Button>{"Other"}</Button>
                    </CardFooter>
                </Card>
            </Row>
            <Row label="Card (interactive)">
                {APPEARANCES.map((appearance) => (
                    <ExampleCard
                        key={appearance}
                        appearance={appearance}
                        name={appearance}
                        onClick={() => {}}
                    />
                ))}
            </Row>
            <Row label="Card (selected)">
                {APPEARANCES.map((appearance) => (
                    <SelectableCard
                        key={appearance}
                        appearance={appearance}
                        name={appearance}
                        defaultSelected
                    />
                ))}
                <SelectableCard name="unselected" />
                <SelectableCard name="disabled" disabled defaultSelected />
            </Row>
            {SELECTION_APPEARANCES.map((appearance) => (
                <Row key={appearance} label={`DataGrid (${appearance})`}>
                    <DataGrid
                        className={m("flex-1")}
                        items={ITEMS}
                        columns={COLUMNS}
                        sortable
                        defaultSortState={{ sortColumn: "name", sortDirection: "ascending" }}
                        selectionMode="multiselect"
                        selectionAppearance={appearance}
                        defaultSelectedItems={["Beta"]}
                        getRowId={(item: Item) => item.name}
                    >
                        <DataGridHeader>
                            <DataGridRow
                                selectionCell={{
                                    checkboxIndicator: { "aria-label": "Select all" },
                                }}
                            >
                                {({ renderHeaderCell }) => (
                                    <DataGridHeaderCell>{renderHeaderCell()}</DataGridHeaderCell>
                                )}
                            </DataGridRow>
                        </DataGridHeader>
                        <DataGridBody<Item>>
                            {({ item, rowId }) => (
                                <DataGridRow<Item>
                                    key={rowId}
                                    selectionCell={{
                                        checkboxIndicator: { "aria-label": "Select row" },
                                    }}
                                >
                                    {({ renderCell }) => (
                                        <DataGridCell>{renderCell(item)}</DataGridCell>
                                    )}
                                </DataGridRow>
                            )}
                        </DataGridBody>
                    </DataGrid>
                </Row>
            ))}
            <Row label="List">
                <List
                    selectionMode="multiselect"
                    defaultSelectedItems={["Alpha"]}
                    aria-label="List"
                >
                    {ITEMS.map(({ name }) => (
                        <ListItem key={name} value={name} checkmark={{ "aria-label": name }}>
                            {name}
                        </ListItem>
                    ))}
                </List>
            </Row>
        </>
    );
};
