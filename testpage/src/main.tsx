import { createRoot } from "react-dom/client";
import { StrictMode } from "react";
import { initDark, initLocale, ThemeProvider } from "@pistonite/celera";

import { App } from "./app.tsx";

initDark();
await initLocale({
    supported: ["en"],
    default: "en",
});

createRoot(document.getElementById("-root-") as HTMLDivElement).render(
    <StrictMode>
        <ThemeProvider>
            <App />
        </ThemeProvider>
    </StrictMode>,
);
