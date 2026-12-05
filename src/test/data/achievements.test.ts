// Comprueba los requisitos de desbloqueo
// y el orden cronológico de los logros.

import {
    describe,
    expect,
    it,
} from "vitest";

import {
    achievements,
    getDecisionAchievements,
    getEventCompletionAchievements,
    getChapterCompletionAchievements,
} from "../../data/registries/achievementRegistry";

import { getEventById } from "../../data/registries/eventRegistry";

describe("Logros del Capítulo I", () => {
    it("contiene los veinte logros del capítulo", () => {
        expect(achievements).toHaveLength(20);
    });

    it("ordena cronológicamente los logros", () => {
        expect(
            achievements.map(
                (achievement) => achievement.id
            )
        ).toEqual([
            "hand-of-king",
            "no-clowning-around",
            "people-first",
            "everything-has-a-price",
            "iron-fist",
            "superstitious-king",
            "first-class-cavalry",
            "gates-of-the-east",
            "forest-protector",
            "no-one-left-behind",
            "emerald-fever",
            "second-chance",
            "land-of-opportunity",
            "protected-borders",
            "grateful-duke",
            "let-the-wine-flow",
            "all-that-glitters",
            "moon-guard",
            "against-wind-and-plague",
            "first-steps",
        ]);
    });

    it.each([
        ["8", "yes", "hand-of-king"],
        ["11", "no", "no-clowning-around"],
        ["15.1", "no", "people-first"],
        ["21", "yes", "everything-has-a-price"],
        ["25", "no", "iron-fist"],
        ["28", "yes", "superstitious-king"],
        ["26.1", "yes", "first-class-cavalry"],
        ["32", "yes", "gates-of-the-east"],
        ["33", "yes", "forest-protector"],
        ["35", "yes", "no-one-left-behind"],
        ["36.1", "yes", "land-of-opportunity"],
        ["36.2", "yes", "protected-borders"],
        ["42", "yes", "let-the-wine-flow"],
        ["43", "no", "all-that-glitters"],
        ["44", "yes", "moon-guard"],
        ["45", "yes", "against-wind-and-plague"],
    ] as const)(
        "desbloquea el logro del evento %s al responder %s",
        (eventId, answer, achievementId) => {
            const opposite =
                answer === "yes" ? "no" : "yes";

            expect(
                getDecisionAchievements(
                    eventId,
                    answer
                )
            ).toContain(achievementId);

            expect(
                getDecisionAchievements(
                    eventId,
                    opposite
                )
            ).not.toContain(achievementId);
        }
    );

    it.each([
        ["12.3", "emerald-fever"],
        ["13.1", "second-chance"],
        ["37.1", "grateful-duke"],
    ] as const)(
        "desbloquea el logro al completar el evento %s",
        (eventId, achievementId) => {
            expect(
                getEventCompletionAchievements(
                    eventId
                )
            ).toContain(achievementId);
        }
    );

    it("requiere subvencionar el trigo antes de conseguir El pueblo primero", () => {
        const event = getEventById("15");

        expect(event?.unlocks?.yes)
            .toContain("15.1");

        expect(event?.unlocks?.no ?? [])
            .not.toContain("15.1");

        expect(
            getEventById("15.1")?.requiresUnlock
        ).toBe(true);

        expect(
            getDecisionAchievements("15", "yes")
        ).not.toContain("people-first");
    });

    it("requiere renovar los caballos antes de conseguir Caballería de primera", () => {
        const event = getEventById("26");

        expect(event?.unlocks?.yes)
            .toContain("26.1");

        expect(event?.unlocks?.no ?? [])
            .not.toContain("26.1");

        expect(
            getEventById("26.1")?.requiresUnlock
        ).toBe(true);

        expect(
            getDecisionAchievements("26", "yes")
        ).not.toContain("first-class-cavalry");
    });

    it("los logros de refugiados pertenecen a ramas incompatibles", () => {
        const event = getEventById("36");

        expect(event?.unlocks?.yes)
            .toContain("36.1");

        expect(event?.unlocks?.no)
            .toContain("36.2");

        expect(event?.unlocks?.yes)
            .not.toContain("36.2");

        expect(event?.unlocks?.no)
            .not.toContain("36.1");
    });

    it("desbloquea Primeros pasos en el trono al terminar el capítulo", () => {
        expect(
            getChapterCompletionAchievements(1)
        ).toContain("first-steps");
    });

    it("retira los tres logros antiguos del catálogo", () => {
        const ids = achievements.map(
            (achievement) => achievement.id
        );

        expect(ids)
            .not.toContain("great-circus");

        expect(ids)
            .not.toContain("royal-portrait");

        expect(ids)
            .not.toContain("industrial-revolution");

        expect(
            getDecisionAchievements("11", "yes")
        ).toEqual([]);

        expect(
            getEventCompletionAchievements("23.1")
        ).toEqual([]);

        expect(
            getEventCompletionAchievements("30.1")
        ).toEqual([]);
    });
});
