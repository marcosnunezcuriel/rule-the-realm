import { rarityDefinitions } from "../../data/album/rarityDefinitions";
import { getCardPortraitLayout } from "../../data/album/cardPortraitLayouts";
import type { RegisteredCard } from "../../data/album/cardDefinitions";
import { assetUrl } from "../../utils/assetUrl";

import "../../styles/album/CollectibleCard.css";

type CollectibleCardProps = {
    card: RegisteredCard;
    face?: "front" | "back";
    showNumber?: boolean;
    loading?: "lazy" | "eager";
};

const CARD_BACK = "/assets/album/book/card-slot-locked.webp";

// Representar el cromo sin depender de la colección ni de las animaciones.
function CollectibleCard({
    card,
    face = "front",
    showNumber = true,
    loading = "lazy",
}: CollectibleCardProps) {
    const number = String(card.number).padStart(3, "0");
    const rarity = rarityDefinitions[card.rarity];
    const layout = getCardPortraitLayout(card.id);
    const isFront = face === "front";
    const numberLabel = showNumber ? `Cromo ${number}` : "Cromo";

    return (
        <span
            className="collectible-card"
            role="img"
            aria-label={isFront
                ? `${card.name}. ${rarity.name}. ${numberLabel}. ${card.description}`
                : `${numberLabel} sin revelar`}
        >
            <span className="collectible-card__art">
                {isFront ? (
                    <>
                        <span className="collectible-card__portrait-window">
                            <img
                                className="collectible-card__background"
                                src={assetUrl(card.background)}
                                alt=""
                                loading={loading}
                                draggable={false}
                            />
                            <img
                                className="collectible-card__portrait"
                                src={assetUrl(card.image)}
                                alt=""
                                loading={loading}
                                draggable={false}
                                style={{
                                    transform: `translate(${layout.x}%, ${layout.y}%) scale(${layout.scale})`,
                                }}
                            />
                        </span>

                        <img
                            className="collectible-card__frame"
                            src={assetUrl(rarity.frame)}
                            alt=""
                            loading={loading}
                            draggable={false}
                        />

                        <span className="collectible-card__inscription">
                            <span className="collectible-card__name">
                                {card.name}
                            </span>
                            <span className="collectible-card__description">
                                {card.description}
                            </span>
                        </span>
                    </>
                ) : (
                    <img
                        className="collectible-card__back"
                        src={assetUrl(CARD_BACK)}
                        alt=""
                        loading={loading}
                        draggable={false}
                    />
                )}
            </span>

            {showNumber && (
                <span className="collectible-card__number">
                    {number}
                </span>
            )}
        </span>
    );
}

export default CollectibleCard;
