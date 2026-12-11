import { albumRules } from "../data/album/albumRules";

import {
    getCardById,
    type CardId,
} from "../data/album/cardDefinitions";

import {
    ALBUM_SAVE_VERSION,
    type AlbumProgress,
    type PendingCardPackOpening,
} from "../types/albumProgress";

export type AlbumValidationResult =
    | { status: "ready"; album: AlbumProgress }
    | {
        status: "unavailable";
        reason: "invalid-data" | "unsupported-version";
    };

function isRecord(value: unknown): value is Record<string, unknown> {
    return (
        typeof value === "object" &&
        value !== null &&
        !Array.isArray(value)
    );
}

function isNonNegativeInteger(value: unknown): value is number {
    return (
        typeof value === "number" &&
        Number.isSafeInteger(value) &&
        value >= 0
    );
}

function isIdentifier(value: unknown): value is string {
    return (
        typeof value === "string" &&
        value.length > 0 &&
        value.trim() === value
    );
}

function isUniqueIdentifierArray(value: unknown): value is string[] {
    if (!Array.isArray(value)) {
        return false;
    }

    const seen = new Set<string>();

    for (const id of value) {
        if (!isIdentifier(id) || seen.has(id)) {
            return false;
        }

        seen.add(id);
    }

    return true;
}

function isCardIdArray(value: unknown): value is CardId[] {
    return (
        isUniqueIdentifierArray(value) &&
        value.every((id) => getCardById(id) !== undefined)
    );
}

function isPendingOpening(value: unknown): value is PendingCardPackOpening {
    // No se vuelve a comprobar la rareza: el resultado de un sobre
    // ya generado debe conservarse aunque se reequilibre el catálogo.
    return (
        isRecord(value) &&
        isIdentifier(value.id) &&
        isCardIdArray(value.cardIds) &&
        value.cardIds.length === albumRules.cardsPerPack
    );
}

// Validar sin descartar datos ni modificar el almacenamiento.
export function validateAlbum(value: unknown): AlbumValidationResult {
    if (
        isRecord(value) &&
        isNonNegativeInteger(value.version) &&
        value.version !== ALBUM_SAVE_VERSION
    ) {
        return {
            status: "unavailable",
            reason: "unsupported-version",
        };
    }

    if (
        !isRecord(value) ||
        value.version !== ALBUM_SAVE_VERSION ||
        !isCardIdArray(value.collectedCardIds) ||
        !isNonNegativeInteger(value.pendingPacks) ||
        !isNonNegativeInteger(value.duplicatePoints) ||
        !(
            value.pendingOpening === null ||
            isPendingOpening(value.pendingOpening)
        ) ||
        !isUniqueIdentifierArray(value.claimedRewardIds)
    ) {
        return {
            status: "unavailable",
            reason: "invalid-data",
        };
    }

    return {
        status: "ready",
        album: {
            version: ALBUM_SAVE_VERSION,
            collectedCardIds: value.collectedCardIds,
            pendingPacks: value.pendingPacks,
            duplicatePoints: value.duplicatePoints,
            pendingOpening: value.pendingOpening,
            claimedRewardIds: value.claimedRewardIds,
        },
    };
}
