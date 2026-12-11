import { useState } from "react";

import { loadAlbum } from "../../storage/albumStorage";

type AlbumMenuButtonProps = {
    onOpen: () => void;
};

// Al volver al menú se recupera el saldo más reciente del álbum.
function AlbumMenuButton({ onOpen }: AlbumMenuButtonProps) {
    const [result] = useState(loadAlbum);
    const pendingPacks = result.status === "ready"
        ? result.album.pendingPacks
        : 0;

    return (
        <button
            type="button"
            className="main-menu__achievements main-menu__album realm-button realm-button--display realm-button--hover"
            onClick={onOpen}
            aria-label={pendingPacks > 0
                ? `Álbum: ${pendingPacks} sobres pendientes`
                : "Álbum"}
        >
            <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
            >
                <path d="M12 5C9 3 5 3 3 4v15c3-1 6-1 9 1 3-2 6-2 9-1V4c-2-1-6-1-9 1ZM12 5v15" />
            </svg>
            Álbum

            {pendingPacks > 0 && (
                <span
                    className="main-menu__album-badge"
                    aria-hidden="true"
                >
                    {pendingPacks}
                </span>
            )}
        </button>
    );
}

export default AlbumMenuButton;
