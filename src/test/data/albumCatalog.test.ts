// @vitest-environment node

// Comprueba la integridad del catálogo y sus recursos gráficos.

import {
    existsSync,
    readdirSync,
} from "node:fs";

import {
    describe,
    expect,
    it,
} from "vitest";

import {
    cards,
    getCardById,
    getCardsByCategory,
    getCardsByRarity,
} from "../../data/album/cardDefinitions";

import { cardCategories } from "../../data/album/categoryDefinitions";
import { rarityDefinitions } from "../../data/album/rarityDefinitions";

import {
    albumRules,
    cardsPerPage,
} from "../../data/album/albumRules";

import type { CardRarity } from "../../types/album";

// Poses y animaciones que no representan personajes distintos.
const excludedImages = new Set([
    "/assets/characters/royalty/king-throne-pose-1.webp",
    "/assets/characters/royalty/king-throne-pose-2.webp",
    "/assets/characters/royalty/king-throne-pose-3.webp",
    "/assets/characters/royalty/queen-throne-pose-1.webp",
    "/assets/characters/royalty/queen-throne-pose-2.webp",
    "/assets/characters/royalty/queen-throne-pose-3.webp",
    "/assets/characters/commoners/beggar-2.webp",
    "/assets/characters/pets/dragon-running.gif",
]);

const charactersDirectory = new URL(
    "../../../public/assets/characters/",
    import.meta.url
);

function expectAsset(path: string) {
    expect(path).toMatch(/^\/assets\/.+\.webp$/);

    expect(
        existsSync(
            new URL(
                `../../../public${path}`,
                import.meta.url
            )
        ),
        `No existe el recurso ${path}`
    ).toBe(true);
}

const rarities = Object.keys(
    rarityDefinitions
) as CardRarity[];

describe("Catálogo del álbum de Astaria", () => {
    it("registra todas las categorías sin duplicados", () => {
        const expectedCategories = readdirSync(
            charactersDirectory,
            { withFileTypes: true }
        )
            .filter((entry) => entry.isDirectory())
            .map((entry) => entry.name)
            .sort();

        const categoryIds = cardCategories.map(
            (category) => category.id
        );

        expect([...categoryIds].sort()).toEqual(
            expectedCategories
        );

        for (const category of cardCategories) {
            expect(
                getCardsByCategory(category.id).length
            ).toBeGreaterThan(0);
        }
    });

    it("incluye todos los personajes únicos sin registrar poses adicionales", () => {
        const expectedImages = cardCategories.flatMap((category) => {
            const directory = new URL(
                `${category.id}/`,
                charactersDirectory
            );

            return readdirSync(directory, { withFileTypes: true })
                .filter((entry) => (
                    entry.isFile() && /\.(webp|png|gif)$/i.test(entry.name)
                ))
                .map((entry) => (
                    `/assets/characters/${category.id}/${entry.name}`
                ))
                .filter((path) => !excludedImages.has(path));
        });

        expect(
            cards.map((card) => card.image).sort()
        ).toEqual(expectedImages.sort());
    });

    it("mantiene identificadores únicos y datos completos", () => {
        const ids = new Set<string>();

        for (const card of cards) {
            expect(card.id).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
            expect(ids.has(card.id), card.id).toBe(false);
            ids.add(card.id);

            expect(card.name.trim()).not.toBe("");
            expect(card.description.trim()).not.toBe("");
            expect(getCardById(card.id)).toBe(card);
        }

        expect(getCardById("unknown-card")).toBeUndefined();
    });

    it("genera los números consecutivamente y conserva el orden por categorías", () => {
        expect(
            cards.map((card) => card.number)
        ).toEqual(
            Array.from({ length: cards.length }, (_, index) => index + 1)
        );

        expect(cards).toEqual(
            cardCategories.flatMap((category) => (
                getCardsByCategory(category.id)
            ))
        );
    });

    it("utiliza las imágenes de pie de los monarcas y las versiones originales de los personajes", () => {
        expect(getCardById("king")?.image).toBe(
            "/assets/characters/royalty/king-standing.webp"
        );

        expect(getCardById("queen")?.image).toBe(
            "/assets/characters/royalty/queen-standing.webp"
        );

        expect(getCardById("beggar")?.image).toBe(
            "/assets/characters/commoners/beggar.webp"
        );

        expect(getCardById("dragon")?.image).toBe(
            "/assets/characters/pets/dragon.webp"
        );
    });

    it("todos los cromos utilizan personajes y fondos existentes", () => {
        for (const card of cards) {
            expect(card.image).toMatch(
                new RegExp(`^/assets/characters/${card.category}/`)
            );

            expect(card.background).toMatch(
                /^\/assets\/album\/card-backgrounds\/card-bg-/
            );

            expectAsset(card.image);
            expectAsset(card.background);
        }

        expectAsset("/assets/album/book/card-slot-locked.webp");
    });

    it("mantiene las cuatro rarezas, sus probabilidades y sus valores de canje", () => {
        expect(rarities).toEqual([
            "common",
            "rare",
            "epic",
            "legendary",
        ]);

        expect(rarities.map((rarity) => rarityDefinitions[rarity].rank))
            .toEqual([1, 2, 3, 4]);

        expect(rarities.map((rarity) => rarityDefinitions[rarity].weight))
            .toEqual([60, 25, 12, 3]);

        expect(rarities.map((rarity) => rarityDefinitions[rarity].duplicatePoints))
            .toEqual([1, 2, 3, 5]);

        for (const rarity of rarities) {
            expectAsset(rarityDefinitions[rarity].frame);
        }
    });

    it("dispone de suficientes personajes en cada rareza para generar sobres sin duplicados", () => {
        let registeredCards = 0;

        for (const rarity of rarities) {
            const pool = getCardsByRarity(rarity);

            expect(pool.length).toBeGreaterThanOrEqual(
                albumRules.cardsPerPack
            );

            registeredCards += pool.length;
        }

        expect(registeredCards).toBe(cards.length);
    });

    it("mantiene las reglas acordadas para sobres, canje y paginación", () => {
        expect(albumRules).toEqual({
            cardsPerPack: 5,
            guaranteedMinimumRarity: "rare",
            allowDuplicateCardsInPack: false,
            duplicateRedemptionCost: 10,
            packsPerDay: 1,
            packsPerChapterCompletion: 3,
            pageColumns: 3,
            pageRows: 2,
        });

        expect(cardsPerPage).toBe(6);

        const packsPerSevenDayChapter =
            7 * albumRules.packsPerDay +
            albumRules.packsPerChapterCompletion;

        expect(packsPerSevenDayChapter).toBe(10);

        expect(
            packsPerSevenDayChapter * albumRules.cardsPerPack
        ).toBe(50);
    });
});
