import CollectibleCard from "./CollectibleCard";

import type { AlbumPage } from "../../data/album/albumPages";
import { cardsPerPage } from "../../data/album/albumRules";
import type { CardId, RegisteredCard } from "../../data/album/cardDefinitions";
import { assetUrl } from "../../utils/assetUrl";

export type BookSide = "left" | "right";

const OPEN_BOOK = "/assets/album/book/album-open.webp";
const LOCKED_SLOT = "/assets/album/book/card-slot-locked.webp";

type AlbumBookPageProps = {
    page: AlbumPage | undefined;
    side: BookSide;
    collected: ReadonlySet<CardId>;
    interactive?: boolean;
    sheet?: boolean;
    onSelect?: (card: RegisteredCard) => void;
};

function AlbumBookPage({
    page,
    side,
    collected,
    interactive = false,
    sheet = false,
    onSelect,
}: AlbumBookPageProps) {
    const slots = Array.from({ length: cardsPerPage }, (_, index) => page?.cards[index]);

    return (
        <div
            className={`album-book__page album-book__page--${side}${sheet ? " album-book__page--sheet" : ""}`}
            aria-hidden={!interactive || undefined}
        >
            {sheet && (
                <img
                    className="album-book__paper"
                    src={assetUrl(OPEN_BOOK)}
                    alt=""
                    draggable={false}
                />
            )}
            {page !== undefined && (
                <div className="album-book__page-content">
                    <h2 className="album-book__category">{page.title}</h2>
                    <div className="album-book__slots">
                        {slots.map((card, index) => {
                            if (card === undefined) {
                                return (
                                    <span
                                        key={`empty-${page.number}-${index}`}
                                        className="album-book__slot album-book__slot--empty"
                                        aria-hidden="true"
                                    />
                                );
                            }

                            const unlocked = collected.has(card.id);
                            const number = String(card.number).padStart(3, "0");

                            return (
                                <div className="album-book__slot" key={card.id}>
                                    {unlocked ? (
                                        interactive ? (
                                            <button
                                                type="button"
                                                className="album-book__card-button"
                                                aria-label={`Ampliar ${card.name}, cromo ${number}`}
                                                aria-haspopup="dialog"
                                                onClick={() => onSelect?.(card)}
                                            >
                                                <CollectibleCard card={card} loading="eager" />
                                            </button>
                                        ) : (
                                            <CollectibleCard card={card} loading="eager" />
                                        )
                                    ) : (
                                        <span
                                            className="album-book__locked"
                                            role="img"
                                            aria-label={`Cromo ${number} sin conseguir`}
                                        >
                                            <img
                                                src={assetUrl(LOCKED_SLOT)}
                                                alt=""
                                                draggable={false}
                                            />
                                            <span className="collectible-card__number">{number}</span>
                                        </span>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                    <span className="album-book__page-number">{page.number}</span>
                </div>
            )}
        </div>
    );
}

export default AlbumBookPage;
