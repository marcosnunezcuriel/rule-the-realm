// @vitest-environment node

import {
    describe,
    expect,
    it,
} from "vitest";

import { albumRules } from "../../../data/album/albumRules";
import {
    cards,
    getCardById,
    type CardId,
} from "../../../data/album/cardDefinitions";
import { rarityDefinitions } from "../../../data/album/rarityDefinitions";
import { generateCardPack } from "../../../game/album/generateCardPack";
import { getCardPackResults } from "../../../game/album/getCardPackResults";

// Semilla fija para que las pruebas no dependan del azar.
function createRandom(seed: number): () => number {
    return () => {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        return seed / 4294967296;
    };
}

describe("Generación de sobres de cromos", () => {
    it("genera cinco personajes distintos y aplica la garantía", () => {
        const pack = generateCardPack(() => 0);

        expect(pack).toHaveLength(albumRules.cardsPerPack);
        expect(new Set(pack).size).toBe(pack.length);
        expect(pack.filter((id) => getCardById(id)?.rarity === "common")).toHaveLength(4);
        expect(pack.filter((id) => getCardById(id)?.rarity === "rare")).toHaveLength(1);
    });

    it.each([
        [0.6, "rare"],
        [0.85, "epic"],
        [0.97, "legendary"],
    ] as const)("selecciona la rareza de probabilidad %s: %s", (roll, rarity) => {
        const pack = generateCardPack(() => roll);

        expect(new Set(pack).size).toBe(albumRules.cardsPerPack);
        expect(pack.every((id) => getCardById(id)?.rarity === rarity)).toBe(true);
    });

    it("permite obtener cinco legendarios distintos", () => {
        const pack = generateCardPack(() => 0.999999);

        expect(new Set(pack).size).toBe(albumRules.cardsPerPack);
        expect(pack.every((id) => getCardById(id)?.rarity === "legendary")).toBe(true);
    });

    it("no impide que un personaje aparezca en sobres posteriores", () => {
        expect(generateCardPack(() => 0)).toEqual(generateCardPack(() => 0));
    });

    it("genera sobres válidos y permite obtener todo el catálogo", () => {
        const random = createRandom(20261211);
        const seen = new Set<CardId>();
        const counts = { common: 0, rare: 0, epic: 0, legendary: 0 };
        const packCount = 10000;
        let invalidPacks = 0;

        for (let index = 0; index < packCount; index++) {
            const pack = generateCardPack(random);

            if (
                pack.length !== albumRules.cardsPerPack ||
                new Set(pack).size !== pack.length ||
                !pack.some((id) => getCardById(id)?.rarity !== "common")
            ) {
                invalidPacks++;
            }

            for (const id of pack) {
                const card = getCardById(id);

                if (card === undefined) {
                    throw new Error(`Cromo desconocido: ${id}`);
                }

                seen.add(id);
                counts[card.rarity]++;
            }
        }

        expect(invalidPacks).toBe(0);
        expect(seen).toEqual(new Set(cards.map((card) => card.id)));

        // La garantía reemplaza un común solo en un sobre totalmente común.
        const commonProbability = rarityDefinitions.common.weight / 100;
        const adjustment = commonProbability ** albumRules.cardsPerPack / albumRules.cardsPerPack;
        const total = packCount * albumRules.cardsPerPack;

        for (const rarity of ["common", "rare", "epic", "legendary"] as const) {
            const base = rarityDefinitions[rarity].weight / 100;
            const expected = rarity === "common"
                ? base - adjustment
                : base + adjustment * base / (1 - commonProbability);

            expect(Math.abs(counts[rarity] / total - expected)).toBeLessThan(0.01);
        }
    });

    it.each([-0.1, 1, NaN, Infinity])("rechaza el valor aleatorio inválido %s", (roll) => {
        expect(() => generateCardPack(() => roll)).toThrow(RangeError);
    });
});

describe("Clasificación de los cromos obtenidos", () => {
    it("asigna los puntos correspondientes a las cuatro rarezas", () => {
        const cardIds = ["blacksmith", "wizard", "king", "court-musician", "queen"] as const;
        const collectedCardIds = ["blacksmith", "wizard", "king", "court-musician"] as const;

        expect(getCardPackResults(cardIds, collectedCardIds)).toEqual([
            { cardId: "blacksmith", isNew: false, duplicatePoints: 1 },
            { cardId: "wizard", isNew: false, duplicatePoints: 3 },
            { cardId: "king", isNew: false, duplicatePoints: 5 },
            { cardId: "court-musician", isNew: false, duplicatePoints: 2 },
            { cardId: "queen", isNew: true, duplicatePoints: 0 },
        ]);
    });

    it("clasifica todos los cromos como nuevos al empezar la colección", () => {
        const pack = generateCardPack(() => 0);

        expect(getCardPackResults(pack, [])).toEqual(
            pack.map((cardId) => ({ cardId, isNew: true, duplicatePoints: 0 }))
        );
    });

    it("no modifica los cromos del sobre ni los de la colección", () => {
        const pack = Object.freeze(generateCardPack(() => 0));
        const collected = Object.freeze([pack[0]]);

        getCardPackResults(pack, collected);

        expect(collected).toEqual([pack[0]]);
        expect(pack).toHaveLength(5);
    });
});
