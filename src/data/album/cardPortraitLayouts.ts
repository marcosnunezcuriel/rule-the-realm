import type { CardId } from "./cardDefinitions";

// Ajustes individuales del retrato dentro de la ventana del cromo.
// Los desplazamientos se expresan como porcentajes de la imagen.
type CardPortraitLayout = {
    readonly scale?: number;
    readonly x?: number;
    readonly y?: number;
};

// Añadir excepciones únicamente cuando una ilustración lo necesite.
const portraitLayouts: Partial<Record<CardId, CardPortraitLayout>> = {};

export function getCardPortraitLayout(id: CardId) {
    const layout = portraitLayouts[id];

    return {
        scale: layout?.scale ?? 0.95,
        x: layout?.x ?? 0,
        y: layout?.y ?? 0,
    };
}
