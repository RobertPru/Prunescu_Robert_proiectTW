// Validare pe server: datele de la client nu sunt niciodată de încredere.
export const DIFICULTATI = ["scazuta", "medie", "ridicata"];
const TITLU_MAX = 100;
const MATERIE_MAX = 50;

export function valideazaTema(body, { partial = false } = {}) {
    const erori = [];
    const date = {};

    if (!partial || body.titlu !== undefined) {
        if (typeof body.titlu !== "string" || body.titlu.trim() === "") {
            erori.push("titlu este obligatoriu");
        } else if (body.titlu.trim().length > TITLU_MAX) {
            erori.push(`titlu are maximum ${TITLU_MAX} de caractere`);
        } else {
            date.titlu = body.titlu.trim();
        }
    }

    if (!partial || body.materie !== undefined) {
        if (typeof body.materie !== "string" || body.materie.trim() === "") {
            erori.push("materie este obligatorie");
        } else if (body.materie.trim().length > MATERIE_MAX) {
            erori.push(`materie are maximum ${MATERIE_MAX} de caractere`);
        } else {
            date.materie = body.materie.trim();
        }
    }

    if (!partial || body.dificultate !== undefined) {
        const d = body.dificultate ?? "medie";
        if (!DIFICULTATI.includes(d)) {
            erori.push(`dificultate trebuie să fie una din: ${DIFICULTATI.join(", ")}`);
        } else {
            date.dificultate = d;
        }
    }

    if (body.predat !== undefined) {
        if (typeof body.predat !== "boolean") {
            erori.push("predat trebuie să fie true sau false");
        } else {
            date.predat = body.predat;
        }
    } else if (!partial) {
        date.predat = false;
    }

    // null sau lipsă înseamnă fără categorie
    if (!partial || body.categorie_id !== undefined) {
        const c = body.categorie_id ?? null;
        if (c !== null && (!Number.isInteger(c) || c <= 0)) {
            erori.push("categorie_id trebuie să fie un id valid sau null");
        } else {
            date.categorie_id = c;
        }
    }

    return { erori, date };
}

// Id-urile din adresă vin ca text; se acceptă doar numere întregi pozitive
export function parseId(value) {
    const id = Number(value);
    return Number.isInteger(id) && id > 0 ? id : null;
}