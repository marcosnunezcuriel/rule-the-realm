// Punto de entrada de la galería de desarrollo.
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "@fontsource/almendra/latin-400.css";
import "@fontsource/almendra/latin-700.css";
import "@fontsource/eb-garamond/latin-400.css";
import "@fontsource/eb-garamond/latin-600.css";
import "@fontsource/eb-garamond/latin-700.css";

import "../styles/tokens/colours.css";
import "../styles/tokens/fonts.css";
import "../styles/tokens/spacing.css";
import "../styles/tokens/sizes.css";
import "../styles/tokens/effects.css";
import "../styles/base/global.css";
import "../styles/shared/Buttons.css";
import "../styles/shared/Panels.css";

import AlbumCardPreview from "./AlbumCardPreview";

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <AlbumCardPreview />
    </StrictMode>
);
