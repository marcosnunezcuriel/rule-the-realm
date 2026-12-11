import { useState } from "react";

import AlbumOpeningPreview from "./AlbumOpeningPreview";
import { albumRules } from "../../data/album/albumRules";
import { cards } from "../../data/album/cardDefinitions";
import { useAlbumProgress } from "../../hooks/album/useAlbumProgress";
import { assetUrl } from "../../utils/assetUrl";

import "../../styles/album/AlbumScreen.css";

type AlbumScreenProps = {
    onBack: () => void;
};

const ALBUM_COVER = "/assets/album/book/album-cover.webp";
const PACK_IMAGE = "/assets/album/card-pack/card-pack-closed.webp";

// Pantalla permanente del álbum; no depende de la partida activa.
function AlbumScreen({ onBack }: AlbumScreenProps) {
    const progress = useAlbumProgress();
    const [showOpening, setShowOpening] = useState(false);
    const album = progress.result.status === "ready"
        ? progress.result.album
        : null;
    const cost = albumRules.duplicateRedemptionCost;
    const openingVisible = showOpening && album?.pendingOpening != null;
    const canRedeem = album !== null && album.duplicatePoints >= cost;
    const openLabel = album?.pendingOpening
        ? "Reanudar apertura"
        : "Abrir sobres";

    function handleOpen() {
        if (progress.openPack()) {
            setShowOpening(true);
        }
    }

    function handleFinish(openingId: string) {
        if (progress.finishOpening(openingId)) {
            setShowOpening(false);
        }
    }

    return (
        <main className="album-screen">
            <header className="album-screen__toolbar">
                <div className="album-screen__back">
                    <button
                        type="button"
                        className="realm-button realm-button--hover"
                        onClick={onBack}
                    >
                        Volver al menú
                    </button>
                </div>

                <div className="album-screen__title">
                    <h1>Álbum de Astaria</h1>
                    {album !== null && (
                        <p className="album-screen__collection" aria-live="polite">
                            Cromos conseguidos: {album.collectedCardIds.length}/{cards.length}
                        </p>
                    )}
                </div>

                <div className="album-screen__toolbar-actions">
                    <button
                        type="button"
                        className="album-screen__redeem realm-button realm-button--hover realm-button--display"
                        disabled={!canRedeem}
                        title={album === null
                            ? "No se pueden recuperar los puntos."
                            : `Tienes ${album.duplicatePoints} puntos. Canjear ${cost} puntos por un sobre.`}
                        onClick={progress.redeemPack}
                    >
                        {canRedeem
                            ? "CANJEAR PUNTOS"
                            : `${album?.duplicatePoints ?? "—"}/${cost} puntos`}
                    </button>

                    <button
                        type="button"
                        className="album-screen__open realm-button realm-button--hover realm-button--display"
                        disabled={album === null || openingVisible || (
                            album.pendingPacks === 0 && album.pendingOpening === null
                        )}
                        aria-label={album === null
                            ? openLabel
                            : `${openLabel}: ${album.pendingPacks} sobres pendientes`}
                        onClick={handleOpen}
                    >
                        <img src={assetUrl(PACK_IMAGE)} alt="" draggable={false} />
                        <span className="album-screen__open-label">{openLabel}</span>
                        {album !== null && album.pendingPacks > 0 && (
                            <span className="album-screen__pack-count" aria-hidden="true">
                                {album.pendingPacks}
                            </span>
                        )}
                    </button>
                </div>
            </header>

            {progress.error !== null && (
                <p className="album-screen__error" role="alert">
                    {progress.error}
                </p>
            )}

            {album === null ? (
                <section className="album-screen__unavailable realm-panel" role="alert">
                    <h2>No se puede recuperar el álbum</h2>
                    <p>Los datos guardados no se han borrado. Vuelve a intentar la lectura.</p>
                    <button
                        type="button"
                        className="realm-button realm-button--hover"
                        onClick={progress.reload}
                    >
                        Reintentar
                    </button>
                </section>
            ) : openingVisible ? (
                <AlbumOpeningPreview
                    album={album}
                    onFinish={handleFinish}
                    onBack={() => setShowOpening(false)}
                />
            ) : (
                <div className="album-screen__book">
                    <img
                        className="album-screen__cover"
                        src={assetUrl(ALBUM_COVER)}
                        alt="Portada del álbum de Astaria"
                        draggable={false}
                    />
                </div>
            )}
        </main>
    );
}

export default AlbumScreen;
