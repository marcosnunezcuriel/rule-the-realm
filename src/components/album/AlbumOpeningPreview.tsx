import CollectibleCard from "./CollectibleCard";

import { getCardById } from "../../data/album/cardDefinitions";
import { getPendingOpeningResults } from "../../game/album/getCardPackResults";
import type { AlbumProgress } from "../../types/albumProgress";

type AlbumOpeningPreviewProps = {
    album: AlbumProgress;
    onFinish: (openingId: string) => void;
    onBack: () => void;
};

// Vista provisional: la secuencia animada la sustituirá en las fases 8 a 10.
function AlbumOpeningPreview({
    album,
    onFinish,
    onBack,
}: AlbumOpeningPreviewProps) {
    const opening = album.pendingOpening;

    if (opening === null) {
        return null;
    }

    const results = getPendingOpeningResults(album);

    return (
        <section className="album-screen__opening" aria-label="Contenido del sobre">
            <h2>Cromos del sobre</h2>
            <p>
                {results.filter((result) => result.isNew).length} nuevos · {results.reduce(
                    (total, result) => total + result.duplicatePoints,
                    0
                )} puntos de repetidos
            </p>

            <div className="album-screen__opening-grid">
                {results.map((result) => {
                    const card = getCardById(result.cardId);

                    if (card === undefined) {
                        return null;
                    }

                    return (
                        <div key={card.id} className="album-screen__opening-card">
                            <CollectibleCard card={card} loading="eager" />
                            <strong className={result.isNew
                                ? "album-screen__new-card"
                                : "album-screen__duplicate-card"}
                            >
                                {result.isNew
                                    ? "¡Nuevo!"
                                    : `Repetido · +${result.duplicatePoints} puntos`}
                            </strong>
                        </div>
                    );
                })}
            </div>

            <div className="album-screen__actions">
                <button
                    type="button"
                    className="realm-button realm-button--hover realm-button--display"
                    onClick={() => onFinish(opening.id)}
                >
                    Guardar cromos
                </button>
                <button
                    type="button"
                    className="realm-button realm-button--hover"
                    onClick={onBack}
                >
                    Volver al álbum
                </button>
            </div>
        </section>
    );
}

export default AlbumOpeningPreview;
