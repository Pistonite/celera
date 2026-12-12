import {
    Checkbox,
    ColorSwatch,
    Radio,
    RadioGroup,
    Rating,
    RatingDisplay,
    Slider,
    SwatchPicker,
    Switch,
} from "@fluentui/react-components";

import { Row } from "../section.tsx";

const SWATCHES = [
    ["red", "#d20f39"],
    ["green", "#40a02b"],
    ["blue", "#1e66f5"],
] as const;

export const Selection: React.FC = () => (
    <>
        <Row label="Checkbox">
            <Checkbox label="Unchecked" />
            <Checkbox label="Checked" defaultChecked />
            <Checkbox label="Mixed" defaultChecked="mixed" />
            <Checkbox label="Circular" shape="circular" defaultChecked />
            <Checkbox label="Large" size="large" defaultChecked />
            <Checkbox label="Required" required />
        </Row>
        <Row label="Checkbox (disabled)">
            <Checkbox label="Unchecked" disabled />
            <Checkbox label="Checked" disabled defaultChecked />
            <Checkbox label="Mixed" disabled defaultChecked="mixed" />
        </Row>
        <Row label="Radio">
            <RadioGroup layout="horizontal" defaultValue="a" aria-label="Enabled radios">
                <Radio value="a" label="Selected" />
                <Radio value="b" label="Unselected" />
                <Radio value="c" label="Disabled" disabled />
            </RadioGroup>
            <RadioGroup layout="horizontal" defaultValue="a" disabled aria-label="Disabled radios">
                <Radio value="a" label="Disabled selected" />
                <Radio value="b" label="Disabled unselected" />
            </RadioGroup>
        </Row>
        <Row label="Switch">
            <Switch label="Off" />
            <Switch label="On" defaultChecked />
            <Switch label="Disabled off" disabled />
            <Switch label="Disabled on" disabled defaultChecked />
        </Row>
        <Row label="Slider">
            <Slider aria-label="Default" defaultValue={40} />
            <Slider aria-label="Stepped" defaultValue={40} step={20} />
            <Slider aria-label="Small" size="small" defaultValue={40} />
            <Slider aria-label="Disabled" disabled defaultValue={40} />
        </Row>
        <Row label="Rating">
            <Rating aria-label="Neutral" defaultValue={3} />
            <Rating aria-label="Brand" color="brand" defaultValue={3} />
            <Rating aria-label="Marigold" color="marigold" defaultValue={3} />
            <RatingDisplay value={3.5} count={1234} />
        </Row>
        <Row label="SwatchPicker">
            <SwatchPicker aria-label="Colors" defaultSelectedValue="blue">
                {SWATCHES.map(([name, color]) => (
                    <ColorSwatch key={name} value={name} color={color} aria-label={name} />
                ))}
                <ColorSwatch disabled value="disabled" color="#7c7f93" aria-label="disabled" />
            </SwatchPicker>
        </Row>
    </>
);
