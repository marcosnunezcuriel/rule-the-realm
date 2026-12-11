// Tipos del catálogo de cromos de Astaria.

export type CardRarity =
    | "common"
    | "rare"
    | "epic"
    | "legendary";

export type CardCategory =
    | "royalty"
    | "nobles"
    | "courtiers"
    | "army"
    | "religious"
    | "commoners"
    | "criminals"
    | "foreigners"
    | "fantasy"
    | "pets";

export type CardBackground =
    | "ancient-ruins"
    | "castle-courtyard"
    | "cave"
    | "dungeon"
    | "eastern-palace"
    | "enchanted-forest"
    | "eternal-star-temple"
    | "farmland"
    | "forest"
    | "harbor"
    | "library"
    | "medieval-market"
    | "medieval-village"
    | "medieval-workshop"
    | "military-camp"
    | "mountains"
    | "mythical-sanctuary"
    | "night-forest"
    | "palace-interior"
    | "religious-cloister"
    | "ship-deck"
    | "snowy-mountains"
    | "sultan-palace"
    | "tavern"
    | "throne-room"
    | "viking-village"
    | "wizard-tower";

// Datos editables de cada personaje, sin numeración manual.
export type CardSource = {
    readonly id: string;
    readonly name: string;
    readonly description: string;
    readonly rarity: CardRarity;
    readonly background: CardBackground;

    // Solo se indica cuando el archivo no coincide con el ID.
    readonly imageFile?: string;
};

// Cromo resuelto, listo para utilizar en la interfaz.
export type CardDefinition<Id extends string = string> = {
    readonly id: Id;
    readonly number: number;
    readonly category: CardCategory;
    readonly name: string;
    readonly description: string;
    readonly rarity: CardRarity;
    readonly image: string;
    readonly background: string;
};
