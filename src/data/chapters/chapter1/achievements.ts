// Define los logros del Capítulo I,
// ordenados cronológicamente según su desbloqueo.

import type { AchievementDefinition } from "../../../types/achievements";

export const chapter1Achievements = [
    // ==========================================
    // DÍA 1
    // ==========================================

    {
        id: "hand-of-king",
        name: "Mano del rey",
        description: "Acepta la ayuda de tu hermano.",
        trigger: {
            type: "decision",
            eventId: "8",
            answer: "yes",
        },
    },

    // ==========================================
    // DÍA 2
    // ==========================================

    {
        id: "no-clowning-around",
        name: "Sin payasadas",
        description: "Rechaza la llegada del gran circo a la capital.",
        trigger: {
            type: "decision",
            eventId: "11",
            answer: "no",
        },
    },

    // ==========================================
    // DÍA 3
    // ==========================================

    {
        id: "people-first",
        name: "El pueblo primero",
        description: "Rechaza compensar al Conde de Campotrigo tras subvencionar el precio del trigo.",
        trigger: {
            type: "decision",
            eventId: "15.1",
            answer: "no",
        },
    },
    {
        id: "everything-has-a-price",
        name: "Todo tiene un precio",
        description: "Vende la colección de vinos de tu difunto padre.",
        trigger: {
            type: "decision",
            eventId: "21",
            answer: "yes",
        },
    },

    // ==========================================
    // DÍA 4
    // ==========================================

    {
        id: "iron-fist",
        name: "Mano dura",
        description: "Niega el perdón al ladrón arrepentido y deja que se cumpla su condena.",
        trigger: {
            type: "decision",
            eventId: "25",
            answer: "no",
        },
    },
    {
        id: "superstitious-king",
        name: "Un rey supersticioso",
        description: "Acepta financiar la ceremonia del cometa carmesí.",
        trigger: {
            type: "decision",
            eventId: "28",
            answer: "yes",
        },
    },

    // ==========================================
    // DÍA 5
    // ==========================================

    {
        id: "first-class-cavalry",
        name: "Caballería de primera",
        description: "Renueva los caballos de la corona y encarga al herrero sus nuevas herraduras.",
        trigger: {
            type: "decision",
            eventId: "26.1",
            answer: "yes",
        },
    },
    {
        id: "gates-of-the-east",
        name: "Las puertas de Oriente",
        description: "Establece una ruta comercial entre Astaria y el Imperio Oriental.",
        trigger: {
            type: "decision",
            eventId: "32",
            answer: "yes",
        },
    },
    {
        id: "forest-protector",
        name: "Protector del bosque",
        description: "Impide que los comerciantes talen la arboleda sagrada.",
        trigger: {
            type: "decision",
            eventId: "33",
            answer: "yes",
        },
    },

    // ==========================================
    // DÍA 6
    // ==========================================

    {
        id: "no-one-left-behind",
        name: "Nadie se queda atrás",
        description: "Financia el rescate de los barcos atrapados por la tormenta.",
        trigger: {
            type: "decision",
            eventId: "35",
            answer: "yes",
        },
    },

    // ==========================================
    // DÍA 7
    // ==========================================

    {
        id: "emerald-fever",
        name: "Fiebre de esmeraldas",
        description: "Consigue que la mina de esmeraldas se convierta en una explotación próspera.",
        trigger: {
            type: "event-complete",
            eventId: "12.3",
        },
    },
    {
        id: "second-chance",
        name: "Una segunda oportunidad",
        description: "Ayuda al mendigo y recibe su donación días después.",
        trigger: {
            type: "event-complete",
            eventId: "13.1",
        },
    },
    {
        id: "land-of-opportunity",
        name: "Tierra de oportunidades",
        description: "Acoge a los refugiados del desierto y financia posteriormente su integración.",
        trigger: {
            type: "decision",
            eventId: "36.1",
            answer: "yes",
        },
    },
    {
        id: "protected-borders",
        name: "Fronteras protegidas",
        description: "Ordena al ejército proteger la frontera sur frente a los saqueadores.",
        trigger: {
            type: "decision",
            eventId: "36.2",
            answer: "yes",
        },
    },
    {
        id: "grateful-duke",
        name: "Un duque agradecido",
        description: "Rechaza el soborno de los furtivos y recibe la gratitud del duque.",
        trigger: {
            type: "event-complete",
            eventId: "37.1",
        },
    },
    {
        id: "let-the-wine-flow",
        name: "¡Que corra el vino!",
        description: "Concede al bufón un barril de vino y deja que convierta la corte en una fiesta.",
        trigger: {
            type: "decision",
            eventId: "42",
            answer: "yes",
        },
    },
    {
        id: "all-that-glitters",
        name: "No es oro todo lo que reluce",
        description: "Rechaza el peligroso experimento del mago.",
        trigger: {
            type: "decision",
            eventId: "43",
            answer: "no",
        },
    },
    {
        id: "moon-guard",
        name: "Guardia de la Luna",
        description: "Acepta la ayuda de la manada de hombres lobo.",
        trigger: {
            type: "decision",
            eventId: "44",
            answer: "yes",
        },
    },
    {
        id: "against-wind-and-plague",
        name: "Contra viento y peste",
        description: "Financia la contratación de médicos para combatir la Fiebre Negra.",
        trigger: {
            type: "decision",
            eventId: "45",
            answer: "yes",
        },
    },

    // ==========================================
    // FINAL DEL CAPÍTULO I
    // ==========================================

    {
        id: "first-steps",
        name: "Primeros pasos en el trono",
        description: "Completa el Capítulo I.",
        trigger: {
            type: "chapter-complete",
            chapter: 1,
        },
    },
] as const satisfies readonly AchievementDefinition[];
