import type { CardSource } from "../../../types/album";

// Criminales: el orden de este listado determina el orden dentro de la sección.
export const criminalsCards = [
    {
        id: "black-baron",
        name: "Barón Negro",
        rarity: "epic",
        background: "dungeon",
        description: "Misteriosa figura de reputación sombría entre los personajes del reino.",
    },
    {
        id: "poacher",
        name: "Cazador furtivo",
        rarity: "common",
        background: "forest",
        description: "Caza en territorios protegidos desafiando las leyes de sus señores.",
    },
    {
        id: "bounty-hunter",
        name: "Cazarrecompensas",
        rarity: "rare",
        background: "tavern",
        description: "Persigue fugitivos a cambio de las recompensas ofrecidas por su captura.",
    },
    {
        id: "smuggler",
        name: "Contrabandista",
        rarity: "common",
        background: "harbor",
        description: "Mueve mercancías por rutas ocultas para eludir los controles.",
    },
    {
        id: "swindler",
        name: "Estafador",
        rarity: "common",
        background: "medieval-market",
        description: "Se sirve del engaño y de las promesas para sacar provecho de otros.",
    },
    {
        id: "thief",
        name: "Ladrón",
        rarity: "common",
        background: "dungeon",
        description: "Ha quebrantado la ley y debe afrontar el juicio de la Corona.",
    },
    {
        id: "mercenary",
        name: "Mercenario",
        rarity: "common",
        background: "military-camp",
        description: "Ofrece sus servicios como combatiente a cambio de una paga.",
    },
] as const satisfies readonly CardSource[];
