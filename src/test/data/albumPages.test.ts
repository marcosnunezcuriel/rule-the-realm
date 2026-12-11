import { describe, expect, it } from "vitest";

import { getCardsByCategory } from "../../data/album/cardDefinitions";
import { cardsPerPage } from "../../data/album/albumRules";
import { cardCategories } from "../../data/album/categoryDefinitions";
import {
    albumBackCoverPosition,
    albumPages,
    albumSpreadCount,
    getAlbumSpread,
} from "../../data/album/albumPages";

describe("Paginación del álbum de Astaria", () => {
    it("conserva todos los cromos en el orden del catálogo", () => {
        expect(albumPages.flatMap((page) => page.cards)).toEqual(
            cardCategories.flatMap((category) => getCardsByCategory(category.id))
        );
    });

    it("empieza cada categoría en una página nueva y no mezcla categorías", () => {
        const expectedLength = cardCategories.reduce(
            (total, category) => total + Math.ceil(getCardsByCategory(category.id).length / cardsPerPage),
            0
        );

        expect(albumPages).toHaveLength(expectedLength);

        for (const page of albumPages) {
            const category = cardCategories.find((entry) => entry.name === page.title);
            expect(category).toBeDefined();
            expect(page.cards.every((card) => card.category === category?.id)).toBe(true);
        }
    });

    it("numera las páginas consecutivamente y mantiene un único título por página", () => {
        albumPages.forEach((page, index) => {
            expect(page.number).toBe(index + 1);
            expect(page.title).not.toContain("·");
        });
    });

    it("agrupa todas las páginas por parejas sin repetir ninguna", () => {
        const spreads = Array.from({ length: albumSpreadCount }, (_, index) => getAlbumSpread(index + 1));
        expect(spreads.flatMap(({ left, right }) => [left, right]).filter(Boolean)).toEqual(albumPages);
    });

    it("reserva la posición inicial y final para las tapas", () => {
        expect(albumBackCoverPosition).toBe(albumSpreadCount + 1);
        for (const position of [-1, 0, albumBackCoverPosition, albumBackCoverPosition + 1, 1.5]) {
            expect(getAlbumSpread(position)).toEqual({ left: undefined, right: undefined });
        }
    });
});
