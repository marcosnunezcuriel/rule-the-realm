import { getCardsByCategory } from "./cardDefinitions";
import { cardCategories } from "./categoryDefinitions";
import { cardsPerPage } from "./albumRules";
import type { RegisteredCard } from "./cardDefinitions";

export type AlbumPage = {
    readonly number: number;
    readonly title: string;
    readonly cards: readonly RegisteredCard[];
};

const unnumberedPages = cardCategories.flatMap(({ id, name }) => {
    const categoryCards = getCardsByCategory(id);
    const pageCount = Math.ceil(categoryCards.length / cardsPerPage);

    return Array.from({ length: pageCount }, (_, index) => ({
        title: name,
        cards: categoryCards.slice(
            index * cardsPerPage,
            (index + 1) * cardsPerPage
        ),
    }));
});

export const albumPages: readonly AlbumPage[] = unnumberedPages.map((page, index) => ({
    ...page,
    number: index + 1,
}));

export const albumSpreadCount = Math.ceil(albumPages.length / 2);
export const albumBackCoverPosition = albumSpreadCount + 1;

export function getAlbumSpread(position: number): {
    left: AlbumPage | undefined;
    right: AlbumPage | undefined;
} {
    if (!Number.isInteger(position) || position < 1 || position > albumSpreadCount) {
        return { left: undefined, right: undefined };
    }

    return {
        left: albumPages[(position - 1) * 2],
        right: albumPages[(position - 1) * 2 + 1],
    };
}
