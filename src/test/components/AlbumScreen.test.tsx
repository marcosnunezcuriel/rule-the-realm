// @vitest-environment jsdom

import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import {
    afterEach,
    beforeEach,
    describe,
    expect,
    it,
    vi,
} from "vitest";

import App from "../../App";
import AlbumScreen from "../../components/album/AlbumScreen";
import AlbumMenuButton from "../../components/menu/AlbumMenuButton";
import { cards } from "../../data/album/cardDefinitions";
import { grantCardPacks } from "../../game/album/albumActions";
import {
    ALBUM_KEY,
    loadAlbum,
    updateAlbum,
} from "../../storage/albumStorage";
import { loadGame, saveGame } from "../../storage/gameStorage";
import type { AlbumProgress } from "../../types/albumProgress";
import { createSave } from "../helpers/createSave";

vi.mock("../../audio/soundEngine", () => ({
    soundEngine: {
        configure: vi.fn(),
        unlock: vi.fn(),
        playEffect: vi.fn(),
        setAmbientActive: vi.fn(),
    },
}));

let root: Root;
let container: HTMLDivElement;

function renderAlbum() {
    act(() => {
        root.render(<AlbumScreen onBack={() => {}} />);
    });
}

function button(label: string): HTMLButtonElement {
    const element = Array.from(container.querySelectorAll("button")).find(
        (candidate) => (
            candidate.querySelector(".album-screen__open-label")?.textContent?.trim() ??
            candidate.textContent?.trim()
        ) === label
    );

    if (element === undefined) {
        throw new Error(`Botón no encontrado: ${label}`);
    }

    return element;
}

function click(element: HTMLButtonElement) {
    act(() => element.click());
}

function savedAlbum(): AlbumProgress {
    const result = loadAlbum();

    if (result.status !== "ready") {
        throw new Error("No se puede leer el álbum de prueba.");
    }

    return result.album;
}

function finishNavigation() {
    for (let index = 0; index < 2; index++) {
        const overlay = container.querySelector(".fade-overlay--navigation");

        if (overlay === null) {
            throw new Error("No se encuentra el fundido de navegación.");
        }

        const event = new Event("transitionend", { bubbles: true });
        Object.defineProperty(event, "propertyName", { value: "opacity" });

        act(() => {
            overlay.dispatchEvent(event);
        });
    }
}

// El contenido del sobre pendiente permite probar el canje de forma determinista.
function prepareOpening() {
    updateAlbum((album) => ({
        ...album,
        collectedCardIds: ["king", "blacksmith"],
        pendingPacks: 0,
        duplicatePoints: 4,
        pendingOpening: {
            id: "opening-test",
            cardIds: ["king", "queen", "wizard", "baker", "blacksmith"],
        },
    }));
}

describe("Navegación y pantalla del álbum de Astaria", () => {
    beforeEach(() => {
        window.localStorage.clear();
        vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
        container = document.createElement("div");
        document.body.appendChild(container);
        root = createRoot(container);
    });

    afterEach(() => {
        act(() => root.unmount());
        container.remove();
        vi.restoreAllMocks();
        vi.unstubAllGlobals();
        window.localStorage.clear();
    });

    it("oculta el indicador del menú cuando no hay sobres", () => {
        act(() => root.render(<AlbumMenuButton onOpen={() => {}} />));

        expect(container.querySelector(".main-menu__album-badge")).toBeNull();
    });

    it("muestra el número real de sobres y permite entrar al álbum", () => {
        grantCardPacks("test:day:1", 3);
        const onOpen = vi.fn();

        act(() => root.render(<AlbumMenuButton onOpen={onOpen} />));

        expect(container.querySelector(".main-menu__album-badge")?.textContent).toBe("3");
        click(container.querySelector("button")!);
        expect(onOpen).toHaveBeenCalledTimes(1);
    });

    it("muestra la portada, el progreso vacío y los controles desactivados", () => {
        renderAlbum();

        expect(container.querySelector(".album-screen__cover")?.getAttribute("src"))
            .toContain("/assets/album/book/album-cover.webp");
        expect(container.querySelector(".album-screen__collection")?.textContent)
            .toBe(`Cromos conseguidos: 0/${cards.length}`);
        expect(container.querySelector(".album-screen__progress")).toBeNull();
        expect(container.querySelector(".album-screen__pack-count")).toBeNull();
        expect(button("Abrir sobres").disabled).toBe(true);
        expect(button("0/10 puntos").disabled).toBe(true);
        expect(window.localStorage.getItem(ALBUM_KEY)).toBeNull();
    });

    it("canjea puntos, actualiza el contador y habilita la apertura", () => {
        updateAlbum((album) => ({ ...album, duplicatePoints: 12 }));
        renderAlbum();

        click(button("CANJEAR PUNTOS"));

        expect(savedAlbum()).toMatchObject({ pendingPacks: 1, duplicatePoints: 2 });
        expect(button("2/10 puntos").disabled).toBe(true);
        expect(container.querySelector(".album-screen__pack-count")?.textContent).toBe("1");
        expect(button("Abrir sobres").disabled).toBe(false);
    });

    it("permite canjear varias veces y conserva los puntos sobrantes", () => {
        updateAlbum((album) => ({ ...album, duplicatePoints: 27 }));
        renderAlbum();

        click(button("CANJEAR PUNTOS"));
        expect(button("CANJEAR PUNTOS").disabled).toBe(false);
        expect(container.querySelector(".album-screen__pack-count")?.textContent).toBe("1");

        click(button("CANJEAR PUNTOS"));
        expect(button("7/10 puntos").disabled).toBe(true);
        expect(container.querySelector(".album-screen__pack-count")?.textContent).toBe("2");
        expect(savedAlbum()).toMatchObject({ pendingPacks: 2, duplicatePoints: 7 });
    });

    it("abre un sobre real y guarda sus cinco cromos al finalizar", () => {
        grantCardPacks("test:day:1", 1);
        renderAlbum();
        click(button("Abrir sobres"));

        const pending = savedAlbum().pendingOpening;
        expect(pending?.cardIds).toHaveLength(5);
        expect(savedAlbum().pendingPacks).toBe(0);
        expect(savedAlbum().collectedCardIds).toEqual([]);
        expect(container.querySelectorAll(".album-screen__opening-card")).toHaveLength(5);

        click(button("Guardar cromos"));

        expect(savedAlbum().collectedCardIds).toEqual(pending?.cardIds);
        expect(container.querySelector(".album-screen__collection")?.textContent)
            .toBe(`Cromos conseguidos: 5/${cards.length}`);
        expect(savedAlbum().pendingOpening).toBeNull();
        expect(container.querySelector(".album-screen__cover")).not.toBeNull();
        expect(button("Abrir sobres").disabled).toBe(true);
    });

    it("reanuda una apertura pendiente aunque no queden sobres y suma sus puntos", () => {
        prepareOpening();
        renderAlbum();

        expect(button("Reanudar apertura").disabled).toBe(false);
        click(button("Reanudar apertura"));
        expect(savedAlbum().pendingOpening?.id).toBe("opening-test");
        expect(container.querySelectorAll(".album-screen__duplicate-card")).toHaveLength(2);

        click(button("Guardar cromos"));
        expect(savedAlbum()).toMatchObject({
            collectedCardIds: ["king", "blacksmith", "queen", "wizard", "baker"],
            pendingPacks: 0,
            duplicatePoints: 10,
            pendingOpening: null,
        });
        expect(button("CANJEAR PUNTOS").disabled).toBe(false);
    });

    it("conserva el resultado al volver al álbum y abrirlo otra vez", () => {
        prepareOpening();
        renderAlbum();
        click(button("Reanudar apertura"));
        click(button("Volver al álbum"));

        const pending = savedAlbum().pendingOpening;
        expect(container.querySelector(".album-screen__cover")).not.toBeNull();
        click(button("Reanudar apertura"));
        expect(savedAlbum().pendingOpening).toEqual(pending);
        expect(savedAlbum().pendingPacks).toBe(0);
    });

    it("no inicia una apertura cuando falla la escritura", () => {
        grantCardPacks("test:day:1", 1);
        renderAlbum();
        vi.spyOn(console, "warn").mockImplementation(() => undefined);
        vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
            throw new DOMException("Sin espacio", "QuotaExceededError");
        });

        click(button("Abrir sobres"));

        expect(container.querySelector(".album-screen__error")).not.toBeNull();
        expect(container.querySelector(".album-screen__opening")).toBeNull();
        expect(savedAlbum()).toMatchObject({ pendingPacks: 1, pendingOpening: null });
    });

    it("permite recuperar la lectura sin borrar datos inválidos", () => {
        window.localStorage.setItem(ALBUM_KEY, "{datos-invalidos");
        renderAlbum();

        expect(button("Abrir sobres").disabled).toBe(true);
        expect(container.querySelector(".album-screen__unavailable")).not.toBeNull();
        expect(window.localStorage.getItem(ALBUM_KEY)).toBe("{datos-invalidos");

        window.localStorage.removeItem(ALBUM_KEY);
        click(button("Reintentar"));
        expect(container.querySelector(".album-screen__cover")).not.toBeNull();
    });

    it("integra los fundidos reales y actualiza el indicador al volver al menú", () => {
        const save = createSave();
        saveGame(save);
        grantCardPacks("test:day:1", 1);
        updateAlbum((album) => ({ ...album, duplicatePoints: 10 }));
        act(() => root.render(<App />));

        const entry = container.querySelector<HTMLButtonElement>(".main-menu__album")!;
        click(entry);
        expect(container.querySelector(".main-menu")).not.toBeNull();
        finishNavigation();
        expect(container.querySelector(".album-screen")).not.toBeNull();

        click(button("CANJEAR PUNTOS"));
        click(button("Volver al menú"));
        finishNavigation();
        expect(container.querySelector(".main-menu__album-badge")?.textContent).toBe("2");
        expect(loadGame()).toEqual(save);
    });
});
