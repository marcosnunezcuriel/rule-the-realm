import type { CardRarity } from "../../types/album";

// Reglas generales del álbum, independientes de las animaciones.
export const albumRules = {
    cardsPerPack: 5,
    guaranteedMinimumRarity: "rare" satisfies CardRarity,
    allowDuplicateCardsInPack: false,

    duplicateRedemptionCost: 10,

    packsPerDay: 1,
    packsPerChapterCompletion: 3,

    pageColumns: 3,
    pageRows: 2,
} as const;

export const cardsPerPage =
    albumRules.pageColumns * albumRules.pageRows;
