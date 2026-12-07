import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import TemaForm from "../components/TemaForm.jsx";
import { deleteTema, fetchCategorii, fetchTema, updateTema } from "../api.js";
import { ETICHETE_DIFICULTATE } from "../constants.js";
import styles from "./TemaDetaliuPage.module.css";

export default function TemaDetaliuPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [tema, setTema] = useState(null);
    const [categorii, setCategorii] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [editare, setEditare] = useState(false);

    useEffect(() => {
        let ignore = false;

        Promise.all([fetchTema(id), fetchCategorii()])
            .then(([dateTema, dateCategorii]) => {
                if (!ignore) {
                    setTema(dateTema);
                    setCategorii(dateCategorii);
                    setError(null);
                }
            })
            .catch((err) => {
                if (!ignore) setError(err.message);
            })
            .finally(() => {
                if (!ignore) setLoading(false);
            });

        return () => {
            ignore = true;
        };
    }, [id]);

    // „Modifică” din CRUD
    async function handleSave(modificari) {
        const actualizat = await updateTema(tema.id, modificari);
        setTema(actualizat);
        setEditare(false);
    }

    async function handleDelete() {
        if (!window.confirm(`Ștergi „${tema.titlu}”?`)) return;
        try {
            await deleteTema(tema.id);
            navigate("/"); // înapoi la listă după ștergere
        } catch (err) {
            setError(err.message);
        }
    }

    if (loading) {
        return (
            <p className="info" data-testid="loading">
                Se încarcă...
            </p>
        );
    }

    if (error && !tema) {
        return (
            <section className="panel">
                <p className="error" data-testid="error">
                    Tema nu a putut fi încărcată: {error}
                </p>
                <Link to="/">Înapoi la listă</Link>
            </section>
        );
    }

    return (
        <section className={`panel ${styles.detail}`} data-testid="detail">
            <Link to="/" className={styles.back}>
                Înapoi la listă
            </Link>

            {editare ? (
                <>
                    <h2>Editează tema</h2>
                    <TemaForm
                        categorii={categorii}
                        initial={tema}
                        onSubmit={handleSave}
                        submitLabel="Salvează"
                        resetDupaSalvare={false}
                        arataStatus
                    />
                    <button className={styles.cancel} onClick={() => setEditare(false)}>
                        Renunță
                    </button>
                </>
            ) : (
                <>
                    <h2 className={tema.predat ? styles.done : undefined} data-testid="detail-title">
                        {tema.titlu}
                    </h2>
                    <dl className={styles.fields}>
                        <dt>Materie</dt>
                        <dd>{tema.materie ?? "Nespecificată"}</dd>
                        <dt>Dificultate</dt>
                        <dd>
                            <span className={`badge badge-${tema.dificultate}`}>
                                {ETICHETE_DIFICULTATE[tema.dificultate] ?? tema.dificultate}
                            </span>
                        </dd>
                        <dt>Categorie</dt>
                        <dd>{tema.categorie_nume ?? "Fără categorie"}</dd>
                        <dt>Status</dt>
                        <dd>{tema.predat ? "Predat" : "Nepredat"}</dd>
                        <dt>Creat la</dt>
                        <dd>{new Date(tema.created_at).toLocaleString("ro-RO")}</dd>
                    </dl>

                    {error && (
                        <p className="error" data-testid="error">
                            {error}
                        </p>
                    )}

                    <div className={styles.actions}>
                        <button
                            className="btn"
                            onClick={() => setEditare(true)}
                            data-testid="detail-edit"
                        >
                            Editează
                        </button>
                        <button
                            className="btn-danger"
                            onClick={handleDelete}
                            data-testid="detail-delete"
                        >
                            Șterge
                        </button>
                    </div>
                </>
            )}
        </section>
    );
}
