import type { CardSource } from "../../../types/album";

// Corte: el orden de este listado determina el orden dentro de la sección.
export const courtiersCards = [
    {
        id: "royal-advisor",
        name: "Consejera Real",
        rarity: "epic",
        background: "palace-interior",
        description: "Acompaña al monarca durante su reinado y le aconseja en los asuntos de la Corona.",
    },
    {
        id: "butler",
        name: "Mayordomo",
        rarity: "epic",
        background: "palace-interior",
        description: "Organiza la servidumbre y vela por el buen funcionamiento de los aposentos reales.",
    },
    {
        id: "royal-herald",
        name: "Heraldo Real",
        rarity: "common",
        background: "castle-courtyard",
        description: "Anuncia los decretos y transmite las noticias de la Corona.",
    },
    {
        id: "tax-collector",
        name: "Recaudador de impuestos",
        rarity: "common",
        background: "medieval-market",
        description: "Recauda los tributos que sostienen las arcas del reino.",
    },
    {
        id: "court-painter",
        name: "Pintor de la corte",
        rarity: "common",
        background: "palace-interior",
        description: "Inmortaliza a los monarcas y sus hazañas mediante sus pinceles.",
    },
    {
        id: "court-musician",
        name: "Músico de la corte",
        rarity: "rare",
        background: "palace-interior",
        description: "Compone melodías para la Corona y aspira a dar a Astaria su propio himno.",
    },
    {
        id: "court-sommelier",
        name: "Sumiller de la corte",
        rarity: "common",
        background: "palace-interior",
        description: "Custodia los vinos de palacio y conoce el valor de cada barrica.",
    },
    {
        id: "jester",
        name: "Bufón",
        rarity: "common",
        background: "palace-interior",
        description: "Entretiene a la corte con chanzas, ocurrencias y un entusiasmo difícil de contener.",
    },
    {
        id: "nursemaid",
        name: "Nodriza",
        rarity: "common",
        background: "palace-interior",
        description: "Cuida de los más pequeños y atiende las necesidades de la familia real.",
    },
    {
        id: "warden",
        name: "Carcelero",
        rarity: "common",
        background: "dungeon",
        description: "Custodia los calabozos y vigila a quienes cumplen condena.",
    },
    {
        id: "torturer",
        name: "Torturador",
        rarity: "common",
        background: "dungeon",
        description: "Figura temida de las mazmorras, al servicio de la justicia de la Corona.",
    },
] as const satisfies readonly CardSource[];
