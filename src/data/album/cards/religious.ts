import type { CardSource } from "../../../types/album";

// Religión: el orden de este listado determina el orden dentro de la sección.
export const religiousCards = [
    {
        id: "high-priest",
        name: "Sumo Pontífice",
        rarity: "legendary",
        background: "eternal-star-temple",
        description: "Máxima autoridad espiritual de la fe de Astaria.",
    },
    {
        id: "grand-inquisitor",
        name: "Gran Inquisidor",
        rarity: "epic",
        background: "eternal-star-temple",
        description: "Defiende la ortodoxia de la fe e investiga aquello que considera una amenaza espiritual.",
    },
    {
        id: "grand-master-order-eternal-star",
        name: "Gran Maestre de la Orden de la Estrella Eterna",
        rarity: "epic",
        background: "eternal-star-temple",
        description: "Dirige la orden consagrada a la Estrella Eterna.",
    },
    {
        id: "high-abbess",
        name: "Gran abadesa",
        rarity: "rare",
        background: "religious-cloister",
        description: "Guía la vida espiritual de su comunidad religiosa.",
    },
    {
        id: "chamberlain",
        name: "Camarlengo",
        rarity: "common",
        background: "religious-cloister",
        description: "Atiende los asuntos administrativos y ceremoniales de la autoridad religiosa.",
    },
    {
        id: "guard-high-priest",
        name: "Guardia del Sumo Pontífice",
        rarity: "common",
        background: "eternal-star-temple",
        description: "Vela por la seguridad del Sumo Pontífice y de sus recintos sagrados.",
    },
    {
        id: "copyist-monk",
        name: "Monje copista",
        rarity: "common",
        background: "library",
        description: "Conserva y transmite el saber mediante la paciente copia de manuscritos.",
    },
    {
        id: "street-prophet",
        name: "Profeta callejero",
        rarity: "common",
        background: "medieval-market",
        description: "Proclama presagios en las calles y advierte al pueblo de señales extraordinarias.",
    },
] as const satisfies readonly CardSource[];
