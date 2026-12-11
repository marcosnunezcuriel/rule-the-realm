import {
    getCardById,
    type CardId,
} from "../../data/album/cardDefinitions";
import { rarityDefinitions } from "../../data/album/rarityDefinitions";
import type { AlbumProgress } from "../../types/albumProgress";

export type CardPackResult = {
    readonly cardId: CardId;
    readonly isNew: boolean;
    readonly duplicatePoints: number;
};

// Clasificar los cromos sin guardar nada ni volver a generar el sobre.
export function getCardPackResults(
    cardIds: readonly CardId[],
    collectedCardIds: readonly CardId[]
): CardPackResult[] {
    const collected = new Set(collectedCardIds);

    return cardIds.map((cardId) => {
        const card = getCardById(cardId);

        if (card === undefined) {
            throw new Error(`Cromo desconocido: ${cardId}`);
        }

        const isNew = !collected.has(cardId);

        collected.add(cardId);

        return {
            cardId,
            isNew,
            duplicatePoints: isNew
                ? 0
                : rarityDefinitions[card.rarity].duplicatePoints,
        };
    });
}

// Las animaciones consultarán siempre el contenido pendiente ya guardado.
export function getPendingOpeningResults(
    album: AlbumProgress
): CardPackResult[] {
    return album.pendingOpening === null
        ? []
        : getCardPackResults(
            album.pendingOpening.cardIds,
            album.collectedCardIds
        );
}
