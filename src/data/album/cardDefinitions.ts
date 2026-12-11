import type {
    CardCategory,
    CardDefinition,
    CardRarity,
    CardSource,
} from "../../types/album";

import { cardCategories } from "./categoryDefinitions";

import { royaltyCards } from "./cards/royalty";
import { noblesCards } from "./cards/nobles";
import { courtiersCards } from "./cards/courtiers";
import { armyCards } from "./cards/army";
import { religiousCards } from "./cards/religious";
import { commonersCards } from "./cards/commoners";
import { criminalsCards } from "./cards/criminals";
import { foreignersCards } from "./cards/foreigners";
import { fantasyCards } from "./cards/fantasy";
import { petsCards } from "./cards/pets";

// Las categorías se ordenan mediante categoryDefinitions.ts.
const cardGroups = {
    royalty: royaltyCards,
    nobles: noblesCards,
    courtiers: courtiersCards,
    army: armyCards,
    religious: religiousCards,
    commoners: commonersCards,
    criminals: criminalsCards,
    foreigners: foreignersCards,
    fantasy: fantasyCards,
    pets: petsCards,
} as const satisfies Record<CardCategory, readonly CardSource[]>;

// Inferir los identificadores a partir de los personajes registrados.
export type CardId =
    (typeof cardGroups)[CardCategory][number]["id"];

type RegisteredCardSource = CardSource & {
    readonly id: CardId;
};

export type RegisteredCard = CardDefinition<CardId>;

// Resolver los archivos originales de personajes y los fondos del álbum.
const orderedCards = cardCategories.flatMap(({ id: category }) => {
    const definitions: readonly RegisteredCardSource[] =
        cardGroups[category];

    return definitions.map((card) => {
        const imageFile = card.imageFile ?? `${card.id}.webp`;

        return {
            id: card.id,
            category,
            name: card.name,
            description: card.description,
            rarity: card.rarity,
            image: `/assets/characters/${category}/${imageFile}`,
            background: `/assets/album/card-backgrounds/card-bg-${card.background}.webp`,
        };
    });
});

// El número visible depende de la posición, nunca del guardado.
export const cards: readonly RegisteredCard[] =
    orderedCards.map((card, index) => ({
        ...card,
        number: index + 1,
    }));

const cardsById = new Map<string, RegisteredCard>(
    cards.map((card) => [card.id, card])
);

export function getCardById(
    id: string
): RegisteredCard | undefined {
    return cardsById.get(id);
}

export function getCardsByCategory(
    category: CardCategory
): RegisteredCard[] {
    return cards.filter(
        (card) => card.category === category
    );
}

export function getCardsByRarity(
    rarity: CardRarity
): RegisteredCard[] {
    return cards.filter(
        (card) => card.rarity === rarity
    );
}
