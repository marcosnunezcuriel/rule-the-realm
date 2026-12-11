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
    ALBUM_KEY,
    createEmptyAlbum,
    loadAlbum,
    updateAlbum,
} from "../../storage/albumStorage";

import {
    SAVE_KEY,
    clearSavedGame,
} from "../../storage/gameStorage";

import type { AlbumProgress } from "../../types/albumProgress";

function createProgress(): AlbumProgress {
    return {
        ...createEmptyAlbum(),
        collectedCardIds: ["king", "blacksmith"],
        pendingPacks: 4,
        duplicatePoints: 12,
        claimedRewardIds: ["run-1:day:1", "run-1:chapter:1"],
        pendingOpening: {
            id: "opening-1",
            cardIds: ["king", "queen", "wizard", "baker", "blacksmith"],
        },
    };
}

function storeRaw(value: unknown): string {
    const raw = JSON.stringify(value);
    window.localStorage.setItem(ALBUM_KEY, raw);
    return raw;
}

describe("Almacenamiento permanente del álbum de Astaria", () => {
    beforeEach(() => {
        window.localStorage.clear();
    });

    afterEach(() => {
        vi.restoreAllMocks();
    });

    it("comienza con un álbum vacío sin escribir en el almacenamiento", () => {
        expect(loadAlbum()).toEqual({
            status: "ready",
            album: {
                version: 1,
                collectedCardIds: [],
                pendingPacks: 0,
                duplicatePoints: 0,
                pendingOpening: null,
                claimedRewardIds: [],
            },
        });

        expect(window.localStorage.getItem(ALBUM_KEY)).toBeNull();
    });

    it("guarda y recupera todo el progreso", () => {
        const album = createProgress();

        expect(updateAlbum(() => album)).toEqual({
            status: "saved",
            album,
        });

        expect(loadAlbum()).toEqual({
            status: "ready",
            album,
        });
    });

    it("mantiene el álbum cuando se elimina la partida activa", () => {
        const album = createProgress();
        updateAlbum(() => album);
        window.localStorage.setItem(SAVE_KEY, "partida");

        clearSavedGame();

        expect(window.localStorage.getItem(SAVE_KEY)).toBeNull();
        expect(loadAlbum()).toEqual({ status: "ready", album });
    });

    it("recupera los cinco cromos de una apertura pendiente sin cambiarlos", () => {
        const album = createProgress();
        updateAlbum(() => album);

        expect(loadAlbum()).toMatchObject({
            status: "ready",
            album: { pendingOpening: album.pendingOpening },
        });

        expect(loadAlbum()).toMatchObject({
            status: "ready",
            album: { pendingOpening: album.pendingOpening },
        });
    });

    it("permite que un cromo pendiente ya pertenezca a la colección", () => {
        const album = createProgress();

        expect(updateAlbum(() => album)).toMatchObject({ status: "saved" });
        expect(loadAlbum()).toEqual({ status: "ready", album });
    });

    it("guarda todos los campos de una actualización mediante una sola escritura", () => {
        const album = createProgress();
        const write = vi.spyOn(Storage.prototype, "setItem");

        expect(updateAlbum(() => album)).toMatchObject({ status: "saved" });
        expect(write).toHaveBeenCalledTimes(1);
        expect(write).toHaveBeenCalledWith(ALBUM_KEY, JSON.stringify(album));
    });

    it("utiliza el estado más reciente en cada actualización", () => {
        updateAlbum((album) => ({
            ...album,
            pendingPacks: album.pendingPacks + 1,
        }));

        updateAlbum((album) => ({
            ...album,
            pendingPacks: album.pendingPacks + 3,
        }));

        expect(loadAlbum()).toMatchObject({
            status: "ready",
            album: { pendingPacks: 4 },
        });
    });

    it("permite cancelar una actualización sin escribir", () => {
        const album = createProgress();
        updateAlbum(() => album);
        const write = vi.spyOn(Storage.prototype, "setItem");

        expect(updateAlbum(() => null)).toEqual({
            status: "unchanged",
            album,
        });

        expect(write).not.toHaveBeenCalled();
    });

    it("conserva el JSON dañado y bloquea las actualizaciones", () => {
        const raw = "{contenido-invalido";
        window.localStorage.setItem(ALBUM_KEY, raw);
        const update = vi.fn(createEmptyAlbum);

        expect(loadAlbum()).toEqual({
            status: "unavailable",
            reason: "invalid-data",
        });

        expect(updateAlbum(update)).toEqual({
            status: "unavailable",
            reason: "invalid-data",
        });

        expect(update).not.toHaveBeenCalled();
        expect(window.localStorage.getItem(ALBUM_KEY)).toBe(raw);
    });

    it("no sobrescribe los guardados de otras versiones", () => {
        const raw = storeRaw({ ...createProgress(), version: 2 });

        expect(updateAlbum(createEmptyAlbum)).toEqual({
            status: "unavailable",
            reason: "unsupported-version",
        });

        expect(window.localStorage.getItem(ALBUM_KEY)).toBe(raw);
    });

    it.each([
        ["estructura incompleta", { version: 1 }],
        ["versión inválida", { ...createProgress(), version: "1" }],
        ["sobres negativos", { ...createProgress(), pendingPacks: -1 }],
        ["sobres decimales", { ...createProgress(), pendingPacks: 1.5 }],
        ["puntos negativos", { ...createProgress(), duplicatePoints: -1 }],
        ["puntos fuera del rango seguro", { ...createProgress(), duplicatePoints: Number.MAX_SAFE_INTEGER + 1 }],
        ["cromo desconocido", { ...createProgress(), collectedCardIds: ["unknown-card"] }],
        ["cromo duplicado", { ...createProgress(), collectedCardIds: ["king", "king"] }],
        ["recompensa duplicada", { ...createProgress(), claimedRewardIds: ["run-1:day:1", "run-1:day:1"] }],
        ["recompensa vacía", { ...createProgress(), claimedRewardIds: [""] }],
        ["apertura incompleta", { ...createProgress(), pendingOpening: { id: "opening-1", cardIds: ["king"] } }],
        ["apertura con repetidos", { ...createProgress(), pendingOpening: { id: "opening-1", cardIds: ["king", "king", "wizard", "baker", "blacksmith"] } }],
        ["apertura con cromo desconocido", { ...createProgress(), pendingOpening: { id: "opening-1", cardIds: ["king", "queen", "wizard", "baker", "unknown-card"] } }],
        ["apertura sin identificador", { ...createProgress(), pendingOpening: { id: "", cardIds: ["king", "queen", "wizard", "baker", "blacksmith"] } }],
    ])("rechaza datos inválidos: %s", (_label, value) => {
        const raw = storeRaw(value);

        expect(loadAlbum()).toEqual({
            status: "unavailable",
            reason: "invalid-data",
        });

        expect(window.localStorage.getItem(ALBUM_KEY)).toBe(raw);
    });

    it("rechaza una actualización inválida sin perder el estado anterior", () => {
        const album = createProgress();
        updateAlbum(() => album);

        expect(updateAlbum((current) => ({
            ...current,
            pendingPacks: -1,
        }))).toEqual({
            status: "unavailable",
            reason: "invalid-update",
        });

        expect(loadAlbum()).toEqual({ status: "ready", album });
    });

    it("no ejecuta una actualización cuando falla la lectura", () => {
        vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
            throw new DOMException("Acceso denegado", "SecurityError");
        });

        const update = vi.fn(createEmptyAlbum);
        expect(updateAlbum(update)).toEqual({
            status: "unavailable",
            reason: "storage-unavailable",
        });

        expect(update).not.toHaveBeenCalled();
    });

    it("comunica un fallo de escritura sin dar por guardado el cambio", () => {
        const album = createProgress();
        updateAlbum(() => album);

        vi.spyOn(console, "warn").mockImplementation(() => undefined);
        vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
            throw new DOMException("Sin espacio", "QuotaExceededError");
        });

        expect(updateAlbum((current) => ({
            ...current,
            pendingPacks: current.pendingPacks + 1,
        }))).toEqual({
            status: "unavailable",
            reason: "write-failed",
        });

        expect(loadAlbum()).toEqual({ status: "ready", album });
    });
});
