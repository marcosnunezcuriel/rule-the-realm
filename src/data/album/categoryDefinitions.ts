import type { CardCategory } from "../../types/album";

// Orden de las secciones del álbum.
export const cardCategories = [
    {
        id: "royalty",
        name: "Familia real",
    },
    {
        id: "nobles",
        name: "Nobleza",
    },
    {
        id: "courtiers",
        name: "Corte",
    },
    {
        id: "army",
        name: "Ejército",
    },
    {
        id: "religious",
        name: "Religión",
    },
    {
        id: "commoners",
        name: "Pueblo y oficios",
    },
    {
        id: "criminals",
        name: "Criminales",
    },
    {
        id: "foreigners",
        name: "Extranjeros",
    },
    {
        id: "fantasy",
        name: "Fantasía",
    },
    {
        id: "pets",
        name: "Mascotas",
    },
] as const satisfies readonly {
    id: CardCategory;
    name: string;
}[];
