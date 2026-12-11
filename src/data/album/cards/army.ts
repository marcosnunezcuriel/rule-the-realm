import type { CardSource } from "../../../types/album";

// Ejército: el orden de este listado determina el orden dentro de la sección.
export const armyCards = [
    {
        id: "commander-royal-guard",
        name: "Comandante de la Guardia Real",
        rarity: "epic",
        background: "castle-courtyard",
        description: "Dirige la Guardia Real y organiza la protección de la capital y del monarca.",
    },
    {
        id: "grand-admiral-royal-fleet",
        name: "Gran Almirante de la Flota Real",
        rarity: "epic",
        background: "ship-deck",
        description: "Está al mando de la flota de Astaria y vela por la seguridad de sus mares.",
    },
    {
        id: "master-arms",
        name: "Maestro de armas",
        rarity: "rare",
        background: "military-camp",
        description: "Instruye a los combatientes en el manejo de las armas y la disciplina marcial.",
    },
    {
        id: "master-horse",
        name: "Caballerizo mayor",
        rarity: "common",
        background: "castle-courtyard",
        description: "Cuida de las monturas de la Corona y supervisa su preparación.",
    },
    {
        id: "executioner",
        name: "Verdugo",
        rarity: "common",
        background: "dungeon",
        description: "Es el encargado de ejecutar las sentencias dictadas por la justicia real.",
    },
] as const satisfies readonly CardSource[];
