import { useState } from "react";

import CollectibleCard from "../components/album/CollectibleCard";
import CardDetail from "../components/album/CardDetail";
import { cards } from "../data/album/cardDefinitions";
import type { RegisteredCard } from "../data/album/cardDefinitions";
import { cardCategories } from "../data/album/categoryDefinitions";
import { rarityDefinitions } from "../data/album/rarityDefinitions";

import "../styles/album/AlbumCardPreview.css";

export default function AlbumCardPreview() {
    const [category, setCategory] = useState("all");
    const [rarity, setRarity] = useState("all");
    const [selectedCard, setSelectedCard] = useState<RegisteredCard | null>(null);

    const visibleCards = cards.filter((card) => (
        (category === "all" || card.category === category) &&
        (rarity === "all" || card.rarity === rarity)
    ));

    return (
        <main className="album-card-preview">
            <header className="album-card-preview__header">
                <h1>Álbum de Astaria — Galería de desarrollo</h1>
                <p>Vista previa de los cromos. No modifica ninguna partida ni colección.</p>
            </header>

            <div className="album-card-preview__controls realm-panel">
                <label>
                    Categoría
                    <select
                        value={category}
                        onChange={(event) => setCategory(event.target.value)}
                    >
                        <option value="all">Todas</option>
                        {cardCategories.map((entry) => (
                            <option key={entry.id} value={entry.id}>
                                {entry.name}
                            </option>
                        ))}
                    </select>
                </label>

                <label>
                    Rareza
                    <select
                        value={rarity}
                        onChange={(event) => setRarity(event.target.value)}
                    >
                        <option value="all">Todas</option>
                        {Object.entries(rarityDefinitions).map(([id, entry]) => (
                            <option key={id} value={id}>
                                {entry.name}
                            </option>
                        ))}
                    </select>
                </label>

                <span role="status">{visibleCards.length} / {cards.length} cromos</span>
            </div>

            <div className="album-card-preview__grid">
                {visibleCards.map((card) => (
                    <button
                        key={card.id}
                        type="button"
                        className="album-card-preview__entry"
                        aria-label={`Ampliar ${card.name}`}
                        aria-haspopup="dialog"
                        onClick={() => setSelectedCard(card)}
                    >
                        <CollectibleCard card={card} />
                    </button>
                ))}
            </div>

            {selectedCard !== null && (
                <CardDetail
                    card={selectedCard}
                    onClose={() => setSelectedCard(null)}
                />
            )}
        </main>
    );
}
