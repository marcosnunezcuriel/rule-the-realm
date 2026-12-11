import { albumRules } from "../../data/album/albumRules";
import {
    getCardsByRarity,
    type CardId,
    type RegisteredCard,
} from "../../data/album/cardDefinitions";
import { rarityDefinitions } from "../../data/album/rarityDefinitions";
import type { CardRarity } from "../../types/album";

const rarities = Object.keys(rarityDefinitions) as CardRarity[];

// Las probabilidades corresponden a la rareza, no al número de personajes.
const pools = rarities.map((rarity) => ({
    rarity,
    ...rarityDefinitions[rarity],
    cards: getCardsByRarity(rarity),
}));

type RarityPool = (typeof pools)[number];

function nextRandom(random: () => number): number {
    const value = random();

    if (!Number.isFinite(value) || value < 0 || value >= 1) {
        throw new RangeError("El valor aleatorio debe estar entre 0 y 1, sin incluir 1.");
    }

    return value;
}

// Elegir una rareza con su peso y después un personaje equiprobable.
function drawCard(
    selected: ReadonlySet<CardId>,
    minimumRank: number,
    random: () => number
) {
    const available = pools
        .filter((pool) => pool.rank >= minimumRank)
        .map((pool) => ({
            ...pool,
            cards: pool.cards.filter((card) => !selected.has(card.id)),
        }))
        .filter((pool) => pool.cards.length > 0);

    const totalWeight = available.reduce(
        (total, pool) => total + pool.weight,
        0
    );

    if (totalWeight <= 0) {
        throw new Error("No hay suficientes cromos disponibles para generar el sobre.");
    }

    let roll = nextRandom(random) * totalWeight;
    let chosen: RarityPool = available[available.length - 1];

    for (const pool of available) {
        if (roll < pool.weight) {
            chosen = pool;
            break;
        }

        roll -= pool.weight;
    }

    return chosen.cards[
        Math.floor(nextRandom(random) * chosen.cards.length)
    ];
}

// Generar cinco personajes distintos, sin modificar la colección ni el catálogo.
export function generateCardPack(
    random: () => number = Math.random
): CardId[] {
    const selected = new Set<CardId>();
    const result: RegisteredCard[] = [];
    const minimumRank = rarityDefinitions[
        albumRules.guaranteedMinimumRarity
    ].rank;

    for (let index = 0; index < albumRules.cardsPerPack; index++) {
        const card = drawCard(selected, 1, random);

        selected.add(card.id);
        result.push(card);
    }

    // Aplicar la garantía solo si ninguna extracción la cumple.
    if (!result.some((card) => rarityDefinitions[card.rarity].rank >= minimumRank)) {
        const replacement = drawCard(selected, minimumRank, random);

        result[result.length - 1] = replacement;
    }

    // Evitar que la posición del cromo garantizado sea predecible.
    for (let index = result.length - 1; index > 0; index--) {
        const other = Math.floor(nextRandom(random) * (index + 1));

        [result[index], result[other]] = [result[other], result[index]];
    }

    return result.map((card) => card.id);
}
