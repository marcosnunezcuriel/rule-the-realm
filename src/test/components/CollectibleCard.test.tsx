// Comprueba la composición de los cromos y el ocultamiento de su identidad.
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import CollectibleCard from "../../components/album/CollectibleCard";
import CardDetail from "../../components/album/CardDetail";
import { cards } from "../../data/album/cardDefinitions";
import { rarityDefinitions } from "../../data/album/rarityDefinitions";
import { assetUrl } from "../../utils/assetUrl";

describe("Presentación de cromos", () => {
    it("compone el fondo, el personaje y el marco de cada rareza", () => {
        for (const card of cards) {
            const html = renderToStaticMarkup(
                <CollectibleCard card={card} />
            );

            expect(html).toContain(assetUrl(card.background));
            expect(html).toContain(assetUrl(card.image));
            expect(html).toContain(assetUrl(rarityDefinitions[card.rarity].frame));
            expect(html).toContain(card.name);
            expect(html).toContain(card.description);
        }
    });

    it("muestra el número del catálogo con tres cifras", () => {
        const card = cards[0];
        const html = renderToStaticMarkup(
            <CollectibleCard card={card} />
        );

        expect(html).toContain('class="collectible-card__number">001</span>');
    });

    it("permite ocultar el número visible", () => {
        const html = renderToStaticMarkup(
            <CollectibleCard card={cards[0]} showNumber={false} />
        );

        expect(html).not.toContain("collectible-card__number");
    });

    it("no revela la identidad ni rareza al mostrar el reverso", () => {
        const card = cards[0];
        const html = renderToStaticMarkup(
            <CollectibleCard card={card} face="back" />
        );

        expect(html).toContain(assetUrl("/assets/album/book/card-slot-locked.webp"));
        expect(html).toContain("Cromo 001 sin revelar");
        expect(html).not.toContain(card.name);
        expect(html).not.toContain(card.description);
        expect(html).not.toContain(assetUrl(card.image));
        expect(html).not.toContain(assetUrl(card.background));
        expect(html).not.toContain(assetUrl(rarityDefinitions[card.rarity].frame));
    });

    it("oculta también el número accesible de un reverso sin numeración", () => {
        const html = renderToStaticMarkup(
            <CollectibleCard
                card={cards[0]}
                face="back"
                showNumber={false}
            />
        );

        expect(html).toContain('aria-label="Cromo sin revelar"');
        expect(html).not.toContain("001");
    });

    it("permite cargar inmediatamente las imágenes de un cromo", () => {
        const html = renderToStaticMarkup(
            <CollectibleCard card={cards[0]} loading="eager" />
        );

        expect(html).toContain('loading="eager"');
        expect(html).not.toContain('loading="lazy"');
    });

    it("muestra la versión ampliada en un diálogo con control de cierre", () => {
        const card = cards[0];
        const html = renderToStaticMarkup(
            <CardDetail card={card} onClose={() => {}} />
        );

        expect(html).toContain('role="dialog"');
        expect(html).toContain('aria-modal="true"');
        expect(html).toContain("Cerrar cromo ampliado");
        expect(html).toContain(card.name);
        expect(html).toContain(card.description);
        expect(html).toContain(rarityDefinitions[card.rarity].name);
    });
});
