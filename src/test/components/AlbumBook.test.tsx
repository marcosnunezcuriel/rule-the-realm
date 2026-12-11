// @vitest-environment jsdom

import { act, useState } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import AlbumBook from "../../components/album/AlbumBook";
import AlbumScreen from "../../components/album/AlbumScreen";
import { grantCardPacks } from "../../game/album/albumActions";
import { albumBackCoverPosition, albumSpreadCount, getAlbumSpread } from "../../data/album/albumPages";
import { cards } from "../../data/album/cardDefinitions";
import type { CardId } from "../../data/album/cardDefinitions";
import { ALBUM_KEY } from "../../storage/albumStorage";

let root: Root;
let container: HTMLDivElement;

function Harness({ initial = 0, collected = [] }: {
    initial?: number;
    collected?: readonly CardId[];
}) {
    const [position, setPosition] = useState(initial);
    return (
        <AlbumBook
            position={position}
            onPositionChange={setPosition}
            collectedCardIds={collected}
        />
    );
}

function mount(initial = 0, collected: readonly CardId[] = []) {
    act(() => root.render(<Harness initial={initial} collected={collected} />));
}

function button(label: string): HTMLButtonElement {
    const element = container.querySelector<HTMLButtonElement>(`button[aria-label="${label}"]`);
    if (element === null) {
        throw new Error(`Botón no encontrado: ${label}`);
    }
    return element;
}

function click(label: string) {
    act(() => button(label).click());
}

function reducedMotion(matches: boolean) {
    vi.stubGlobal("matchMedia", vi.fn(() => ({ matches })));
}

function status() {
    return container.querySelector(".album-book__status")?.textContent;
}

describe("Libro del álbum de Astaria", () => {
    beforeEach(() => {
        vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
        reducedMotion(true);
        window.localStorage.clear();
        container = document.createElement("div");
        document.body.appendChild(container);
        root = createRoot(container);
    });

    afterEach(() => {
        act(() => root.unmount());
        container.remove();
        vi.useRealTimers();
        vi.unstubAllGlobals();
    });

    it("comienza cerrado y abre la primera doble página al pulsar la portada", () => {
        mount();
        expect(status()).toBe("Portada");
        expect(button("Página anterior").disabled).toBe(true);
        click("Abrir álbum");
        expect(status()).toMatch(/^Páginas 1–2 de /);
        expect(container.querySelectorAll(".album-book__slot")).toHaveLength(12);
    });

    it("sitúa el indicador de páginas arriba y las flechas a ambos lados del libro", () => {
        mount(1);
        const book = container.querySelector(".album-book")!;
        const viewer = book.querySelector(".album-book__viewer")!;

        expect(book.firstElementChild).toBe(book.querySelector(".album-book__status"));
        expect(viewer.children[0]).toBe(button("Página anterior"));
        expect(viewer.children[1]).toBe(book.querySelector(".album-book__viewport"));
        expect(viewer.children[2]).toBe(button("Página siguiente"));
        expect(viewer.children).toHaveLength(3);
    });

    it("muestra los huecos sin revelar identidades y conserva los números", () => {
        mount(1);
        const slots = container.querySelectorAll(".album-book__locked");
        expect(slots).toHaveLength(8);
        expect(slots[0].getAttribute("aria-label")).toBe("Cromo 001 sin conseguir");
        expect(slots[0].textContent).toBe("001");
        expect(container.querySelector(".album-book__slot--empty")).not.toBeNull();
        expect(container.querySelector(".album-book__card-button")).toBeNull();
        expect(container.innerHTML).not.toContain(cards[0].image);
    });

    it("permite ampliar únicamente los cromos conseguidos", () => {
        mount(1, [cards[0].id]);
        expect(container.querySelectorAll(".album-book__card-button")).toHaveLength(1);
        click(`Ampliar ${cards[0].name}, cromo 001`);
        expect(container.querySelector('[role="dialog"]')).not.toBeNull();
        click("Cerrar cromo ampliado");
        expect(container.querySelector('[role="dialog"]')).toBeNull();
    });

    it("pasa hacia delante y atrás sin modificar la colección", () => {
        mount(1);
        click("Página siguiente");
        expect(status()).toMatch(/^Páginas 3–4 de /);
        click("Página anterior");
        expect(status()).toMatch(/^Páginas 1–2 de /);
        click("Página anterior");
        expect(status()).toBe("Portada");
        expect(window.localStorage.getItem(ALBUM_KEY)).toBeNull();
    });

    it("permite llegar a la contraportada y regresar desde ella", () => {
        mount(albumSpreadCount);
        click("Página siguiente");
        expect(status()).toBe("Contraportada");
        expect(button("Página siguiente").disabled).toBe(true);
        expect(container.querySelector(".album-screen__cover")?.getAttribute("src")).toContain("album-cover-back.webp");
        click("Abrir desde la contraportada");
        expect(status()).not.toBe("Contraportada");
    });

    it("deja páginas parciales con huecos vacíos al final de una categoría", () => {
        mount(1);
        expect(container.querySelectorAll(".album-book__slot")).toHaveLength(12);
        expect(container.querySelectorAll(".album-book__slot--empty")).toHaveLength(4);
        expect(Array.from(container.querySelectorAll(".album-book__category")).map((heading) => heading.textContent)).toEqual(["Familia real", "Nobleza"]);
        for (const empty of container.querySelectorAll(".album-book__slot--empty")) {
            expect(empty.childElementCount).toBe(0);
            expect(empty.textContent).toBe("");
        }
        expect(container.querySelector(".album-book__category")?.textContent).toBe("Familia real");
    });

    it("puede mostrar una página derecha vacía en la última doble página", () => {
        mount(albumBackCoverPosition - 1);
        const { left, right } = getAlbumSpread(albumSpreadCount);
        const expectedSlots = (Number(left !== undefined) + Number(right !== undefined)) * 6;
        const expectedCards = (left?.cards.length ?? 0) + (right?.cards.length ?? 0);
        expect(container.querySelectorAll(".album-book__locked")).toHaveLength(expectedCards);
        expect(container.querySelectorAll(".album-book__slot")).toHaveLength(expectedSlots);
    });

    it("termina el giro actual con otra pulsación sin pasar una página adicional", () => {
        reducedMotion(false);
        mount();
        click("Abrir álbum");
        expect(container.querySelector(".album-book__leaf")).not.toBeNull();
        click("Completar giro de página");
        expect(status()).toMatch(/^Páginas 1–2 de /);
        click("Página siguiente");
        expect(container.querySelector(".album-book__leaf--forward")).not.toBeNull();
        click("Página siguiente");
        expect(status()).toMatch(/^Páginas 3–4 de /);
        expect(container.querySelector(".album-book__leaf")).toBeNull();
    });

    it("finaliza una animación aunque no se emita animationend", () => {
        reducedMotion(false);
        vi.useFakeTimers();
        mount();
        click("Abrir álbum");
        act(() => vi.advanceTimersByTime(1600));
        expect(status()).toMatch(/^Páginas 1–2 de /);
        expect(container.querySelector(".album-book__leaf")).toBeNull();
    });

    it("mantiene la doble página al volver de la apertura provisional", () => {
        grantCardPacks("test:day:1", 1);
        act(() => root.render(<AlbumScreen onBack={() => {}} />));
        click("Abrir álbum");
        click("Página siguiente");
        const previous = status();
        act(() => container.querySelector<HTMLButtonElement>(".album-screen__open")!.click());
        const back = Array.from(container.querySelectorAll("button")).find(
            (element) => element.textContent?.trim() === "Volver al álbum"
        );
        expect(back).toBeDefined();
        act(() => back!.click());
        expect(status()).toBe(previous);
    });

    it("permite navegar con flechas del teclado", () => {
        mount(1);
        const stage = container.querySelector(".album-book__stage")!;
        act(() => stage.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true })));
        expect(status()).toMatch(/^Páginas 3–4 de /);
        act(() => stage.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowLeft", bubbles: true })));
        expect(status()).toMatch(/^Páginas 1–2 de /);
    });
});
