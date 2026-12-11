import type { CardId } from "../data/album/cardDefinitions";

// Versión del formato de almacenamiento del álbum.
export const ALBUM_SAVE_VERSION = 1;

// El contenido queda fijado antes de iniciar las animaciones.
export type PendingCardPackOpening = {
    readonly id: string;
    readonly cardIds: readonly CardId[];
};

// Progreso permanente, independiente de la partida y de la numeración visual.
export type AlbumProgress = {
    readonly version: typeof ALBUM_SAVE_VERSION;
    readonly collectedCardIds: readonly CardId[];
    readonly pendingPacks: number;
    readonly duplicatePoints: number;
    readonly pendingOpening: PendingCardPackOpening | null;
    readonly claimedRewardIds: readonly string[];
};
