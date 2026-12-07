import { useState } from "react";
import { DIFICULTATI } from "../constants.js";
import styles from "./TemaForm.module.css";

const TITLU_MAX = 100;
const MATERIE_MAX = 50;
const GOL = { titlu: "", materie: "", dificultate: "medie", categorie_id: null, predat: false };

// Folosit și la adăugare (pagina cu lista), și la editare (pagina de detaliu).
export default function TemaForm({
    categorii = [],
    initial = GOL,
    onSubmit,
    submitLabel = "Adaugă",
    resetDupaSalvare = true,
    arataStatus = false,
}) {
    const [titlu, setTitlu] = useState(initial.titlu);
    const [materie, setMaterie] = useState(initial.materie ?? "");
    const [dificultate, setDificultate] = useState(initial.dificultate);
    const [categorieId, setCategorieId] = useState(initial.categorie_id);
    const [predat, setPredat] = useState(initial.predat);
    const [eroare, setEroare] = useState("");
    const [trimite, setTrimite] = useState(false);

    function valideaza() {
        const t = titlu.trim();
        const m = materie.trim();
        if (t === "") return "Titlul este obligatoriu.";
        if (t.length > TITLU_MAX) return `Titlul are maximum ${TITLU_MAX} de caractere.`;
        if (m === "") return "Materia este obligatorie.";
        if (m.length > MATERIE_MAX) return `Materia are maximum ${MATERIE_MAX} de caractere.`;
        return "";
    }

    async function handleSubmit(e) {
        e.preventDefault();
        const mesaj = valideaza();
        if (mesaj) {
            setEroare(mesaj);
            return;
        }

        setEroare("");
        setTrimite(true);
        try {
            await onSubmit({
                titlu: titlu.trim(),
                materie: materie.trim(),
                dificultate,
                categorie_id: categorieId,
                predat,
            });
            if (resetDupaSalvare) {
                setTitlu(GOL.titlu);
                setMaterie(GOL.materie);
                setDificultate(GOL.dificultate);
                setCategorieId(GOL.categorie_id);
                setPredat(GOL.predat);
            }
        } catch (err) {
            setEroare(err.message);
        } finally {
            setTrimite(false);
        }
    }

    return (
        <form className={styles.form} onSubmit={handleSubmit} noValidate data-testid="form">
            <label>
                Titlu
                <input
                    type="text"
                    value={titlu}
                    onChange={(e) => setTitlu(e.target.value)}
                    placeholder="Ex: Laborator 8 React Router"
                    maxLength={TITLU_MAX}
                    aria-invalid={Boolean(eroare)}
                    data-testid="form-title"
                />
            </label>

            <label>
                Materie
                <input
                    type="text"
                    value={materie}
                    onChange={(e) => setMaterie(e.target.value)}
                    placeholder="Ex: WebTech"
                    maxLength={MATERIE_MAX}
                    aria-invalid={Boolean(eroare)}
                    data-testid="form-materie"
                />
            </label>

            <label>
                Dificultate
                <select
                    value={dificultate}
                    onChange={(e) => setDificultate(e.target.value)}
                    data-testid="form-dificultate"
                >
                    {DIFICULTATI.map((d) => (
                        <option key={d.value} value={d.value}>
                            {d.label}
                        </option>
                    ))}
                </select>
            </label>

            <label>
                Categorie
                {/* valorile din select sunt text; se convertesc înapoi în număr sau null */}
                <select
                    value={categorieId ?? ""}
                    onChange={(e) =>
                        setCategorieId(e.target.value === "" ? null : Number(e.target.value))
                    }
                    data-testid="form-categorie_id"
                >
                    <option value="">Fără categorie</option>
                    {categorii.map((c) => (
                        <option key={c.id} value={c.id}>
                            {c.nume}
                        </option>
                    ))}
                </select>
            </label>

            {arataStatus && (
                <label className={styles.checkbox}>
                    <input
                        type="checkbox"
                        checked={predat}
                        onChange={(e) => setPredat(e.target.checked)}
                        data-testid="form-predat"
                    />
                    Predat
                </label>
            )}

            {eroare && (
                <p className="error" data-testid="form-error">
                    {eroare}
                </p>
            )}

            <button type="submit" className="btn" disabled={trimite} data-testid="form-submit">
                {trimite ? "Se salvează..." : submitLabel}
            </button>
        </form>
    );
}
