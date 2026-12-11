import type { CardRarity } from "../../types/album";

// Probabilidades base, orden y valor de los cromos repetidos.
// La garantía del sobre se aplicará durante su generación.
export const rarityDefinitions = {
    common: {
        name: "Común",
        rank: 1,
        weight: 60,
        duplicatePoints: 1,
        frame: "/assets/album/card-frames/card-frame-common.webp",
    },
    rare: {
        name: "Raro",
        rank: 2,
        weight: 25,
        duplicatePoints: 2,
        frame: "/assets/album/card-frames/card-frame-rare.webp",
    },
    epic: {
        name: "Épico",
        rank: 3,
        weight: 12,
        duplicatePoints: 3,
        frame: "/assets/album/card-frames/card-frame-epic.webp",
    },
    legendary: {
        name: "Legendario",
        rank: 4,
        weight: 3,
        duplicatePoints: 5,
        frame: "/assets/album/card-frames/card-frame-legendary.webp",
    },
} as const satisfies Record<CardRarity, {
    name: string;
    rank: number;
    weight: number;
    duplicatePoints: number;
    frame: string;
}>;
