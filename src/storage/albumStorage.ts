// Conserva el álbum independientemente de las partidas guardadas.
import {
    ALBUM_SAVE_VERSION,
    type AlbumProgress,
} from "../types/albumProgress";

import {
    validateAlbum,
    type AlbumValidationResult,
} from "./validateAlbum";

export const ALBUM_KEY = "rule-the-realm.album";

export type AlbumLoadResult =
    | AlbumValidationResult
    | { status: "unavailable"; reason: "storage-unavailable" };

export type AlbumUpdateResult =
    | { status: "saved"; album: AlbumProgress }
    | { status: "unchanged"; album: AlbumProgress }
    | Extract<AlbumLoadResult, { status: "unavailable" }>
    | { status: "unavailable"; reason: "invalid-update" | "write-failed" };

export function createEmptyAlbum(): AlbumProgress {
    return {
        version: ALBUM_SAVE_VERSION,
        collectedCardIds: [],
        pendingPacks: 0,
        duplicatePoints: 0,
        pendingOpening: null,
        claimedRewardIds: [],
    };
}

// Un álbum inexistente no equivale a un álbum ilegible.
export function loadAlbum(): AlbumLoadResult {
    let raw: string | null;

    try {
        raw = window.localStorage.getItem(ALBUM_KEY);
    } catch {
        return {
            status: "unavailable",
            reason: "storage-unavailable",
        };
    }

    if (raw === null) {
        return {
            status: "ready",
            album: createEmptyAlbum(),
        };
    }

    let parsed: unknown;

    try {
        parsed = JSON.parse(raw);
    } catch {
        return {
            status: "unavailable",
            reason: "invalid-data",
        };
    }

    return validateAlbum(parsed);
}

// Leer el estado más reciente y guardar el cambio completo de una vez.
// La función de actualización es síncrona y no modifica el estado recibido.
// Devolver null cancela la operación sin escribir en localStorage.
export function updateAlbum(
    update: (album: AlbumProgress) => AlbumProgress | null
): AlbumUpdateResult {
    const current = loadAlbum();

    if (current.status !== "ready") {
        return current;
    }

    const next = update(current.album);

    if (next === null) {
        return {
            status: "unchanged",
            album: current.album,
        };
    }

    const validated = validateAlbum(next);

    if (validated.status !== "ready") {
        return {
            status: "unavailable",
            reason: "invalid-update",
        };
    }

    try {
        window.localStorage.setItem(
            ALBUM_KEY,
            JSON.stringify(validated.album)
        );
    } catch {
        console.warn("No se pudo guardar el álbum de Astaria.");

        return {
            status: "unavailable",
            reason: "write-failed",
        };
    }

    return {
        status: "saved",
        album: validated.album,
    };
}
