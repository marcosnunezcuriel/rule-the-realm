import type { CardSource } from "../../../types/album";

// Mascotas: el orden de este listado determina el orden dentro de la sección.
export const petsCards = [
    {
        id: "dragon",
        name: "Pequeño dragón",
        rarity: "epic",
        background: "cave",
        description: "Cría de dragón que reúne el encanto de una mascota y la magia de las grandes bestias.",
    },
    {
        id: "fenix",
        name: "Pequeño fénix",
        rarity: "epic",
        background: "mythical-sanctuary",
        description: "Ave mágica vinculada al fuego y a la leyenda del renacimiento.",
    },
    {
        id: "celestial-deer",
        name: "Ciervo celestial",
        rarity: "legendary",
        background: "enchanted-forest",
        description: "Criatura de apariencia celestial que evoca la magia de los bosques.",
    },
    {
        id: "kitsune",
        name: "Kitsune",
        rarity: "rare",
        background: "enchanted-forest",
        description: "Pequeño zorro mágico inspirado en las leyendas orientales.",
    },
    {
        id: "kraken",
        name: "Pequeño kraken",
        rarity: "rare",
        background: "harbor",
        description: "Cría de la fabulosa criatura marina de las leyendas.",
    },
] as const satisfies readonly CardSource[];
