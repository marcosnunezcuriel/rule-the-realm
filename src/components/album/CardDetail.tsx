import CollectibleCard from "./CollectibleCard";

import type { RegisteredCard } from "../../data/album/cardDefinitions";
import { rarityDefinitions } from "../../data/album/rarityDefinitions";
import { useModalFocus } from "../../hooks/modals/useModalFocus";

import "../../styles/album/CardDetail.css";

type CardDetailProps = {
    card: RegisteredCard;
    onClose: () => void;
};

// Vista ampliada de un cromo conseguido.
const rarityTextColours = {
    common: "#315fa8",
    rare: "#cf6e18",
    epic: "#8b33b8",
    legendary: "#bf8a14",
} as const;

function CardDetail({
    card,
    onClose,
}: CardDetailProps) {
    const modalRef = useModalFocus(onClose);
    const rarity = rarityDefinitions[card.rarity];

    return (
        <div
            className="card-detail realm-backdrop"
            ref={modalRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label={`Cromo ampliado: ${card.name}`}
            onClick={(event) => {
                if (event.target === event.currentTarget) {
                    onClose();
                }
            }}
        >
            <div className="card-detail__panel realm-panel">
                <button
                    type="button"
                    className="card-detail__close realm-button realm-button--hover"
                    aria-label="Cerrar cromo ampliado"
                    onClick={onClose}
                >
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        aria-hidden="true"
                    >
                        <path d="M6 6 18 18M18 6 6 18" />
                    </svg>
                </button>

                <div className="card-detail__card">
                    <CollectibleCard
                        card={card}
                        loading="eager"
                    />
                </div>

                <p
                    className="card-detail__rarity"
                    style={{ color: rarityTextColours[card.rarity] }}
                >
                    {rarity.name}
                </p>
            </div>
        </div>
    );
}

export default CardDetail;
