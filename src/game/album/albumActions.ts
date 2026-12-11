import { albumRules } from "../../data/album/albumRules";
import {
    updateAlbum,
    type AlbumUpdateResult,
} from "../../storage/albumStorage";
import { generateCardPack } from "./generateCardPack";
import { getPendingOpeningResults } from "./getCardPackResults";

// Guardar el contenido y descontar el sobre antes de mostrar las animaciones.
// Si ya hay una apertura pendiente, se recupera sin realizar otro sorteo.
export function startCardPackOpening(
    random: () => number = Math.random
): AlbumUpdateResult {
    return updateAlbum((album) => {
        if (album.pendingOpening !== null || album.pendingPacks === 0) {
            return null;
        }

        return {
            ...album,
            pendingPacks: album.pendingPacks - 1,
            pendingOpening: {
                id: crypto.randomUUID(),
                cardIds: generateCardPack(random),
            },
        };
    });
}

// Incorporar los cromos y los puntos en una sola escritura.
// El identificador impide que una animación antigua finalice otro sobre.
export function completeCardPackOpening(
    openingId: string
): AlbumUpdateResult {
    return updateAlbum((album) => {
        if (album.pendingOpening?.id !== openingId) {
            return null;
        }

        const results = getPendingOpeningResults(album);
        const newCardIds = results
            .filter((result) => result.isNew)
            .map((result) => result.cardId);

        const points = results.reduce(
            (total, result) => total + result.duplicatePoints,
            0
        );

        return {
            ...album,
            collectedCardIds: [...album.collectedCardIds, ...newCardIds],
            duplicatePoints: album.duplicatePoints + points,
            pendingOpening: null,
        };
    });
}

// Canjear diez puntos por un sobre sin retirar ningún cromo de la colección.
export function redeemDuplicatePoints(): AlbumUpdateResult {
    return updateAlbum((album) => {
        if (album.duplicatePoints < albumRules.duplicateRedemptionCost) {
            return null;
        }

        return {
            ...album,
            duplicatePoints: album.duplicatePoints - albumRules.duplicateRedemptionCost,
            pendingPacks: album.pendingPacks + 1,
        };
    });
}

// Preparar la futura integración con las recompensas de días y capítulos.
// Cada identificador solo puede conceder sobres una vez.
export function grantCardPacks(
    rewardId: string,
    amount: number
): AlbumUpdateResult {
    if (
        rewardId.length === 0 ||
        rewardId.trim() !== rewardId ||
        !Number.isSafeInteger(amount) ||
        amount <= 0
    ) {
        return {
            status: "unavailable",
            reason: "invalid-update",
        };
    }

    return updateAlbum((album) => {
        if (album.claimedRewardIds.includes(rewardId)) {
            return null;
        }

        return {
            ...album,
            pendingPacks: album.pendingPacks + amount,
            claimedRewardIds: [...album.claimedRewardIds, rewardId],
        };
    });
}
