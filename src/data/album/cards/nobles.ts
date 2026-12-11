import type { CardSource } from "../../../types/album";

// Nobleza: el orden de este listado determina el orden dentro de la sección.
export const noblesCards = [
    {
        id: "duke-enchantedforest",
        name: "Duque de Bosqueencantado",
        rarity: "legendary",
        background: "enchanted-forest",
        description: "Señor de Bosqueencantado y devoto servidor de la Corona y de la fe.",
    },
    {
        id: "marquis-firerock",
        name: "Marqués de Rocafuego",
        rarity: "epic",
        background: "volcanic-wasteland",
        description: "Sus minas y forjas proporcionan el hierro con el que se equipa el ejército de Astaria.",
    },
    {
        id: "count-wheatfield",
        name: "Conde de Campotrigo",
        rarity: "epic",
        background: "farmland",
        description: "Señor de las fértiles tierras del sur, atento a las cosechas y los intereses de sus dominios.",
    },
] as const satisfies readonly CardSource[];
