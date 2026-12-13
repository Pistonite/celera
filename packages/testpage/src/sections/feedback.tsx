import {
    Button,
    Link,
    MessageBar,
    MessageBarActions,
    MessageBarBody,
    MessageBarTitle,
    ProgressBar,
    Skeleton,
    SkeletonItem,
    Spinner,
    Toast,
    ToastBody,
    Toaster,
    ToastFooter,
    ToastTitle,
    tokens,
    useId,
    useToastController,
} from "@fluentui/react-components";
import { Dismiss20Regular } from "@fluentui/react-icons";
import { galeStyles, type GaleLocalKey } from "@pistonite/celera";

import { Row } from "../section.tsx";
import { useStyleEngine } from "../style.ts";

const INTENTS = ["info", "success", "warning", "error"] as const;
const TOAST_APPEARANCES = [undefined, "inverted"] as const;

const styles = galeStyles({
    bar: { width: "200px" },
    brand: {
        padding: "8px",
        backgroundColor: tokens.colorBrandBackground,
    },
});
const useStyles = useStyleEngine.extend<GaleLocalKey<keyof typeof styles>>(styles);

export const Feedback: React.FC = () => {
    const m = useStyles();
    const toasterId = useId("toaster");
    const { dispatchToast } = useToastController(toasterId);
    return (
        <>
            {INTENTS.map((intent) => (
                <Row key={intent} label={`MessageBar (${intent})`}>
                    <MessageBar intent={intent} className={m("flex-1")}>
                        <MessageBarBody>
                            <MessageBarTitle>{"Title"}</MessageBarTitle>
                            {"Message with a "}
                            <Link href="#feedback">{"link"}</Link>
                        </MessageBarBody>
                        <MessageBarActions
                            containerAction={
                                <Button
                                    appearance="transparent"
                                    aria-label="Dismiss"
                                    icon={<Dismiss20Regular />}
                                />
                            }
                        >
                            <Button>{"Action"}</Button>
                        </MessageBarActions>
                    </MessageBar>
                </Row>
            ))}
            {TOAST_APPEARANCES.map((appearance) => (
                <Row key={appearance ?? "default"} label={`Toast (${appearance ?? "default"})`}>
                    {INTENTS.map((intent) => (
                        <Button
                            key={intent}
                            onClick={() =>
                                dispatchToast(
                                    <Toast appearance={appearance}>
                                        <ToastTitle>{`Toast: ${intent}`}</ToastTitle>
                                        <ToastBody subtitle="Subtitle">{"Toast body"}</ToastBody>
                                        <ToastFooter>
                                            <Link>{"Action"}</Link>
                                        </ToastFooter>
                                    </Toast>,
                                    { intent },
                                )
                            }
                        >
                            {intent}
                        </Button>
                    ))}
                </Row>
            ))}
            <Toaster toasterId={toasterId} />
            <Row label="Spinner">
                <Spinner label="Primary" />
                <Spinner size="tiny" label="Tiny" />
                <div className={m("c-brand")}>
                    <Spinner appearance="inverted" label="Inverted" />
                </div>
            </Row>
            <Row label="ProgressBar">
                {(["brand", "success", "warning", "error"] as const).map((color) => (
                    <ProgressBar
                        key={color}
                        className={m("c-bar")}
                        aria-label={color}
                        color={color}
                        value={0.6}
                    />
                ))}
                <ProgressBar className={m("c-bar")} aria-label="Indeterminate" />
            </Row>
            <Row label="Skeleton">
                <Skeleton className={m("c-bar")} aria-label="Opaque skeleton">
                    <SkeletonItem />
                </Skeleton>
                <Skeleton
                    className={m("c-bar")}
                    appearance="translucent"
                    aria-label="Translucent skeleton"
                >
                    <SkeletonItem />
                </Skeleton>
            </Row>
        </>
    );
};
