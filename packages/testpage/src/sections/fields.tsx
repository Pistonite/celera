import {
    Checkbox,
    Combobox,
    Dropdown,
    Field,
    type FieldProps,
    Input,
    Option,
    ProgressBar,
    Radio,
    RadioGroup,
    SearchBox,
    Select,
    Slider,
    SpinButton,
    Switch,
    Textarea,
} from "@fluentui/react-components";
import { galeStyles, type GaleLocalKey } from "@pistonite/celera";

import { Row } from "../section.tsx";
import { useStyleEngine } from "../style.ts";

const FRUITS = ["Apple", "Banana", "Cherry"];
const $Options = FRUITS.map((fruit) => <Option key={fruit}>{fruit}</Option>);

interface ControlProps {
    disabled?: boolean;
}

/** Controls that are rendered once per validation state, and once disabled */
const CONTROLS: [string, (props: ControlProps) => React.ReactElement][] = [
    ["Input", (props) => <Input {...props} defaultValue="Text" />],
    ["Input (empty)", (props) => <Input {...props} placeholder="Placeholder" />],
    ["Textarea", (props) => <Textarea {...props} defaultValue="Text" />],
    ["SearchBox", (props) => <SearchBox {...props} defaultValue="Text" />],
    ["SpinButton", (props) => <SpinButton {...props} defaultValue={10} />],
    [
        "Select",
        (props) => (
            <Select {...props}>
                {FRUITS.map((fruit) => (
                    <option key={fruit}>{fruit}</option>
                ))}
            </Select>
        ),
    ],
    [
        "Dropdown",
        (props) => (
            <Dropdown {...props} defaultValue="Apple" defaultSelectedOptions={["Apple"]}>
                {$Options}
            </Dropdown>
        ),
    ],
    [
        "Combobox",
        (props) => (
            <Combobox {...props} defaultValue="Apple" defaultSelectedOptions={["Apple"]}>
                {$Options}
            </Combobox>
        ),
    ],
    ["Checkbox", (props) => <Checkbox {...props} defaultChecked label="Checked" />],
    [
        "RadioGroup",
        (props) => (
            <RadioGroup {...props} defaultValue="a" layout="horizontal">
                <Radio value="a" label="A" />
                <Radio value="b" label="B" />
            </RadioGroup>
        ),
    ],
    ["Switch", (props) => <Switch {...props} defaultChecked label="On" />],
    ["Slider", (props) => <Slider {...props} defaultValue={40} />],
];

const STATES: [string, Pick<FieldProps, "validationState" | "validationMessage" | "hint">][] = [
    ["Default", { hint: "Hint text" }],
    ["Error", { validationState: "error", validationMessage: "Error message" }],
    ["Warning", { validationState: "warning", validationMessage: "Warning message" }],
    ["Valid", { validationState: "success", validationMessage: "Success message" }],
    ["Message only", { validationState: "none", validationMessage: "Neutral message" }],
];

const APPEARANCES = ["outline", "underline", "filled-darker", "filled-lighter"] as const;

const styles = galeStyles({
    field: {
        width: "190px",
        // text controls have an intrinsic min width larger than the field
        "& > *": { minWidth: 0 },
        "& input, & textarea": { minWidth: 0 },
    },
});
const useStyles = useStyleEngine.extend<GaleLocalKey<keyof typeof styles>>(styles);

export const Fields: React.FC = () => {
    const m = useStyles();
    return (
        <>
            {CONTROLS.map(([name, render]) => (
                <Row key={name} label={name}>
                    {STATES.map(([state, fieldProps]) => (
                        <Field
                            key={state}
                            className={m("c-field")}
                            label={state}
                            required={state === "Error"}
                            {...fieldProps}
                        >
                            {render({})}
                        </Field>
                    ))}
                    <Field className={m("c-field")} label="Disabled" hint="Hint text">
                        {render({ disabled: true })}
                    </Field>
                </Row>
            ))}
            <Row label="ProgressBar">
                {STATES.map(([state, fieldProps]) => (
                    <Field key={state} className={m("c-field")} label={state} {...fieldProps}>
                        <ProgressBar value={0.6} />
                    </Field>
                ))}
            </Row>
            {APPEARANCES.map((appearance) => (
                <Row key={appearance} label={`Appearance: ${appearance}`}>
                    <Field className={m("c-field")} label="Input">
                        <Input appearance={appearance} defaultValue="Text" />
                    </Field>
                    <Field className={m("c-field")} label="Error" validationState="error">
                        <Input appearance={appearance} defaultValue="Text" />
                    </Field>
                    <Field className={m("c-field")} label="Dropdown">
                        <Dropdown appearance={appearance} placeholder="Pick one">
                            {$Options}
                        </Dropdown>
                    </Field>
                    <Field className={m("c-field")} label="Dropdown error" validationState="error">
                        <Dropdown appearance={appearance} placeholder="Pick one">
                            {$Options}
                        </Dropdown>
                    </Field>
                    <Field className={m("c-field")} label="Read only">
                        <Input appearance={appearance} readOnly value="Read only" />
                    </Field>
                </Row>
            ))}
        </>
    );
};
