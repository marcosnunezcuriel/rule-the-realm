import { useState } from "react";

import {
    completeCardPackOpening,
    redeemDuplicatePoints,
    startCardPackOpening,
} from "../../game/album/albumActions";
import {
    loadAlbum,
    type AlbumUpdateResult,
} from "../../storage/albumStorage";

// Las acciones siempre leen el estado persistido antes de modificarlo.
export function useAlbumProgress() {
    const [result, setResult] = useState(loadAlbum);
    const [error, setError] = useState<string | null>(null);

    function applyResult(update: AlbumUpdateResult): boolean {
        if (update.status === "unavailable") {
            setError("No se pudo actualizar el álbum. El progreso guardado no se ha sobrescrito.");
            return false;
        }

        setResult({ status: "ready", album: update.album });
        setError(null);
        return true;
    }

    function openPack(): boolean {
        const update = startCardPackOpening();
        return applyResult(update) &&
            update.status !== "unavailable" &&
            update.album.pendingOpening !== null;
    }

    function finishOpening(openingId: string): boolean {
        return applyResult(completeCardPackOpening(openingId));
    }

    function redeemPack(): void {
        applyResult(redeemDuplicatePoints());
    }

    function reload(): void {
        setResult(loadAlbum());
        setError(null);
    }

    return {
        result,
        error,
        openPack,
        finishOpening,
        redeemPack,
        reload,
    };
}
