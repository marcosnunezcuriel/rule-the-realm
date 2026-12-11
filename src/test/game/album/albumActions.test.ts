// @vitest-environment jsdom

import {
    afterEach,
    beforeEach,
    describe,
    expect,
    it,
    vi,
} from "vitest";

import {
    completeCardPackOpening,
    grantCardPacks,
    redeemDuplicatePoints,
    startCardPackOpening,
} from "../../../game/album/albumActions";
import { getPendingOpeningResults } from "../../../game/album/getCardPackResults";
import {
    ALBUM_KEY,
    loadAlbum,
    updateAlbum,
} from "../../../storage/albumStorage";
import type { AlbumProgress } from "../../../types/albumProgress";

function readProgress(): AlbumProgress {
    const result = loadAlbum();

    if (result.status !== "ready") {
        throw new Error("No se pudo recuperar el álbum de prueba.");
    }

    return result.album;
}

const opening = {
    id: "opening-test",
    cardIds: ["blacksmith", "court-musician", "wizard", "king", "queen"],
} as const;

function prepareOpening() {
    updateAlbum((album) => ({
        ...album,
        collectedCardIds: ["blacksmith", "court-musician", "wizard", "king"],
        pendingPacks: 2,
        duplicatePoints: 3,
        pendingOpening: opening,
    }));
}

describe("Operaciones permanentes del álbum", () => {
    beforeEach(() => {
        window.localStorage.clear();
    });

    afterEach(() => {
        vi.restoreAllMocks();
    });

    it("no inicia una apertura cuando no quedan sobres", () => {
        const random = vi.fn(() => 0);

        expect(startCardPackOpening(random).status).toBe("unchanged");
        expect(random).not.toHaveBeenCalled();
        expect(window.localStorage.getItem(ALBUM_KEY)).toBeNull();
    });

    it("descuenta el sobre y guarda sus cinco cromos en una sola escritura", () => {
        grantCardPacks("run-1:day:1", 1);
        const write = vi.spyOn(Storage.prototype, "setItem");
        const result = startCardPackOpening(() => 0);

        expect(result.status).toBe("saved");
        expect(write).toHaveBeenCalledTimes(1);
        expect(readProgress().pendingPacks).toBe(0);
        expect(readProgress().pendingOpening?.cardIds).toHaveLength(5);
        expect(readProgress().collectedCardIds).toEqual([]);
    });

    it("recupera una apertura pendiente aunque queden otros sobres", () => {
        grantCardPacks("run-1:chapter:1", 3);
        startCardPackOpening(() => 0);
        const before = readProgress();
        const random = vi.fn(() => 0.999999);

        expect(startCardPackOpening(random)).toEqual({
            status: "unchanged",
            album: before,
        });
        expect(random).not.toHaveBeenCalled();
        expect(readProgress()).toEqual(before);
        expect(readProgress().pendingPacks).toBe(2);
    });

    it("clasifica una apertura pendiente sin modificar la colección", () => {
        prepareOpening();
        const before = readProgress();
        const results = getPendingOpeningResults(before);

        expect(results.filter((result) => result.isNew).map((result) => result.cardId)).toEqual(["queen"]);
        expect(results.reduce((total, result) => total + result.duplicatePoints, 0)).toBe(11);
        expect(readProgress()).toEqual(before);
    });

    it("incorpora los nuevos cromos y los puntos juntos al terminar", () => {
        prepareOpening();
        const write = vi.spyOn(Storage.prototype, "setItem");

        expect(completeCardPackOpening(opening.id).status).toBe("saved");
        expect(write).toHaveBeenCalledTimes(1);
        expect(readProgress()).toMatchObject({
            collectedCardIds: ["blacksmith", "court-musician", "wizard", "king", "queen"],
            pendingPacks: 2,
            duplicatePoints: 14,
            pendingOpening: null,
        });
    });

    it("no duplica una recompensa cuando se finaliza dos veces", () => {
        prepareOpening();
        completeCardPackOpening(opening.id);
        const before = readProgress();

        expect(completeCardPackOpening(opening.id).status).toBe("unchanged");
        expect(readProgress()).toEqual(before);
        expect(getPendingOpeningResults(before)).toEqual([]);
    });

    it("una finalización antigua no puede cerrar una apertura posterior", () => {
        prepareOpening();
        completeCardPackOpening(opening.id);
        startCardPackOpening(() => 0);
        const before = readProgress();

        expect(before.pendingOpening?.id).not.toBe(opening.id);
        expect(completeCardPackOpening(opening.id).status).toBe("unchanged");
        expect(readProgress()).toEqual(before);
    });

    it("suma todos los puntos si el sobre contiene únicamente repetidos", () => {
        prepareOpening();
        updateAlbum((album) => ({ ...album, collectedCardIds: opening.cardIds }));

        expect(completeCardPackOpening(opening.id).status).toBe("saved");
        expect(readProgress().duplicatePoints).toBe(19);
        expect(readProgress().collectedCardIds).toEqual(opening.cardIds);
    });

    it("no concede puntos por las primeras copias", () => {
        prepareOpening();
        updateAlbum((album) => ({ ...album, collectedCardIds: [] }));

        expect(completeCardPackOpening(opening.id).status).toBe("saved");
        expect(readProgress().duplicatePoints).toBe(3);
        expect(readProgress().collectedCardIds).toEqual(opening.cardIds);
    });

    it("no permite canjear con menos de diez puntos", () => {
        updateAlbum((album) => ({ ...album, duplicatePoints: 9 }));
        const before = readProgress();

        expect(redeemDuplicatePoints().status).toBe("unchanged");
        expect(readProgress()).toEqual(before);
    });

    it("canjea diez puntos exactos y conserva los cromos", () => {
        prepareOpening();
        updateAlbum((album) => ({ ...album, duplicatePoints: 10 }));
        const before = readProgress();
        const write = vi.spyOn(Storage.prototype, "setItem");

        expect(redeemDuplicatePoints().status).toBe("saved");
        expect(write).toHaveBeenCalledTimes(1);
        expect(readProgress()).toEqual({
            ...before,
            duplicatePoints: 0,
            pendingPacks: before.pendingPacks + 1,
        });
    });

    it("permite varios canjes conservando el saldo sobrante", () => {
        updateAlbum((album) => ({ ...album, duplicatePoints: 27 }));

        expect(redeemDuplicatePoints().status).toBe("saved");
        expect(redeemDuplicatePoints().status).toBe("saved");
        expect(redeemDuplicatePoints().status).toBe("unchanged");
        expect(readProgress()).toMatchObject({ pendingPacks: 2, duplicatePoints: 7 });
    });

    it("concede un sobre diario y tres al completar el capítulo sin repetirlos", () => {
        expect(grantCardPacks("run-1:day:1", 1).status).toBe("saved");
        expect(grantCardPacks("run-1:day:1", 1).status).toBe("unchanged");
        expect(grantCardPacks("run-1:chapter:1", 3).status).toBe("saved");
        expect(grantCardPacks("run-1:chapter:1", 3).status).toBe("unchanged");
        expect(grantCardPacks("run-2:day:1", 1).status).toBe("saved");

        expect(readProgress()).toMatchObject({
            pendingPacks: 5,
            claimedRewardIds: ["run-1:day:1", "run-1:chapter:1", "run-2:day:1"],
        });
    });

    it.each([
        ["", 1],
        [" reward", 1],
        ["reward", 0],
        ["reward", -1],
        ["reward", 1.5],
        ["reward", Infinity],
    ] as const)("rechaza una recompensa inválida (%s, %s)", (id, amount) => {
        expect(grantCardPacks(id, amount)).toEqual({ status: "unavailable", reason: "invalid-update" });
        expect(window.localStorage.getItem(ALBUM_KEY)).toBeNull();
    });

    it("no pierde el sobre si falla la escritura al iniciar", () => {
        grantCardPacks("run-1:day:1", 1);
        const before = readProgress();
        vi.spyOn(console, "warn").mockImplementation(() => undefined);
        vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => { throw new Error("Sin espacio"); });

        expect(startCardPackOpening(() => 0)).toEqual({ status: "unavailable", reason: "write-failed" });
        expect(readProgress()).toEqual(before);
    });

    it("mantiene el sobre pendiente si falla la escritura al finalizar", () => {
        prepareOpening();
        const before = readProgress();
        vi.spyOn(console, "warn").mockImplementation(() => undefined);
        const write = vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => { throw new Error("Sin espacio"); });

        expect(completeCardPackOpening(opening.id)).toEqual({ status: "unavailable", reason: "write-failed" });
        expect(readProgress()).toEqual(before);

        write.mockRestore();
        expect(completeCardPackOpening(opening.id).status).toBe("saved");
        expect(readProgress().duplicatePoints).toBe(14);
    });

    it("no descuenta puntos ni añade sobres si falla un canje", () => {
        updateAlbum((album) => ({ ...album, duplicatePoints: 10 }));
        const before = readProgress();
        vi.spyOn(console, "warn").mockImplementation(() => undefined);
        vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => { throw new Error("Sin espacio"); });

        expect(redeemDuplicatePoints()).toEqual({ status: "unavailable", reason: "write-failed" });
        expect(readProgress()).toEqual(before);
    });

    it("no registra una recompensa si falla su escritura", () => {
        const before = readProgress();
        vi.spyOn(console, "warn").mockImplementation(() => undefined);
        vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => { throw new Error("Sin espacio"); });

        expect(grantCardPacks("run-1:day:1", 1)).toEqual({ status: "unavailable", reason: "write-failed" });
        expect(readProgress()).toEqual(before);
    });

    it("bloquea todas las operaciones ante datos dañados", () => {
        const raw = "{contenido-invalido";
        window.localStorage.setItem(ALBUM_KEY, raw);
        const random = vi.fn(() => 0);
        const expected = { status: "unavailable", reason: "invalid-data" };

        expect(startCardPackOpening(random)).toEqual(expected);
        expect(completeCardPackOpening(opening.id)).toEqual(expected);
        expect(redeemDuplicatePoints()).toEqual(expected);
        expect(grantCardPacks("run-1:day:1", 1)).toEqual(expected);
        expect(random).not.toHaveBeenCalled();
        expect(window.localStorage.getItem(ALBUM_KEY)).toBe(raw);
    });

    it("rechaza un saldo que excedería el rango seguro al conceder sobres", () => {
        updateAlbum((album) => ({ ...album, pendingPacks: Number.MAX_SAFE_INTEGER }));
        const before = readProgress();

        expect(grantCardPacks("reward", 1)).toEqual({ status: "unavailable", reason: "invalid-update" });
        expect(readProgress()).toEqual(before);
    });
});
