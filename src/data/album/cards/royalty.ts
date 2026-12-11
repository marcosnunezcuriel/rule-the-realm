import type { CardSource } from "../../../types/album";

// Familia real: el orden de este listado determina el orden dentro de la sección.
export const royaltyCards = [
    {
        id: "king",
        name: "Rey",
        rarity: "legendary",
        background: "throne-room",
        description: "Soberano de Astaria, responsable de las decisiones que marcarán el destino del reino.",
        imageFile: "king-standing.webp",
    },
    {
        id: "queen",
        name: "Reina",
        rarity: "legendary",
        background: "throne-room",
        description: "Soberana de Astaria, en cuyas manos descansan la Corona y el porvenir del pueblo.",
        imageFile: "queen-standing.webp",
    },
    {
        id: "prince",
        name: "Príncipe",
        rarity: "legendary",
        background: "palace-interior",
        description: "Joven heredero de la Corona que sueña con empuñar una espada y entrenar con la Guardia Real.",
    },
    {
        id: "princess",
        name: "Princesa",
        rarity: "legendary",
        background: "palace-interior",
        description: "Hija de la Corona, preocupada por el bienestar de las familias más necesitadas.",
    },
    {
        id: "kings-brother",
        name: "Hermano del monarca",
        rarity: "epic",
        background: "palace-interior",
        description: "Conoce a los nobles desde la infancia y ofrece su mediación en el consejo real.",
    },
] as const satisfies readonly CardSource[];
