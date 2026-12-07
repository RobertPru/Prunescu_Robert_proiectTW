import { Router } from "express";
import { pool } from "../db.js";
import { parseId, valideazaTema } from "../validation.js";

const router = Router();

// Regula de proprietate: fiecare interogare filtrează după req.user.id,
// adică după id-ul din token, niciodată după un user_id trimis de client.

// JOIN cu categorii, ca răspunsul să conțină și numele categoriei
const SELECT_TEMA = `
    SELECT t.id, t.titlu, t.materie, t.predat, t.dificultate, t.categorie_id,
           c.nume AS categorie_nume, t.created_at
    FROM teme t
    LEFT JOIN categorii c ON c.id = t.categorie_id
`;

// MariaDB întoarce BOOLEAN ca 0 sau 1
function mapTema(row) {
    return { ...row, predat: Boolean(row.predat) };
}

async function getTema(id, userId) {
    const [rows] = await pool.query(
        `${SELECT_TEMA} WHERE t.id = ? AND t.user_id = ?`,
        [id, userId]
    );
    return rows.length ? mapTema(rows[0]) : null;
}

// Validează :id și încarcă tema, sau răspunde cu 400 / 404
async function loadTema(req, res) {
    const id = parseId(req.params.id);
    if (!id) {
        res.status(400).json({ error: "Id invalid" });
        return null;
    }
    const tema = await getTema(id, req.user.id);
    if (!tema) {
        res.status(404).json({ error: "Tema nu există" });
        return null;
    }
    return tema;
}

// GET /teme
router.get("/", async (req, res) => {
    const [rows] = await pool.query(
        `${SELECT_TEMA} WHERE t.user_id = ? ORDER BY t.predat ASC, t.created_at DESC, t.id DESC`,
        [req.user.id]
    );
    res.json(rows.map(mapTema));
});

// GET /teme/:id
router.get("/:id", async (req, res) => {
    const tema = await loadTema(req, res);
    if (tema) res.json(tema);
});

// POST /teme
router.post("/", async (req, res) => {
    const { erori, date } = valideazaTema(req.body ?? {});
    if (erori.length > 0) {
        return res.status(400).json({ error: erori.join("; ") });
    }

    // Semnele de întrebare țin datele în afara textului SQL: fără SQL injection
    const [result] = await pool.query(
        `INSERT INTO teme (user_id, categorie_id, titlu, materie, predat, dificultate)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [req.user.id, date.categorie_id, date.titlu, date.materie, date.predat, date.dificultate]
    );
    res.status(201).json(await getTema(result.insertId, req.user.id));
});

// PATCH /teme/:id (modificare parțială)
router.patch("/:id", async (req, res) => {
    const tema = await loadTema(req, res);
    if (!tema) return;

    const { erori, date } = valideazaTema(req.body ?? {}, { partial: true });
    if (erori.length > 0) {
        return res.status(400).json({ error: erori.join("; ") });
    }

    const coloane = Object.keys(date); // doar câmpurile acceptate de valideazaTema
    if (coloane.length === 0) {
        return res.status(400).json({ error: "Nimic de actualizat" });
    }

    const set = coloane.map((col) => `${col} = ?`).join(", ");
    await pool.query(
        `UPDATE teme SET ${set} WHERE id = ? AND user_id = ?`,
        [...coloane.map((col) => date[col]), tema.id, req.user.id]
    );
    res.json(await getTema(tema.id, req.user.id));
});

// DELETE /teme/:id
router.delete("/:id", async (req, res) => {
    const tema = await loadTema(req, res);
    if (!tema) return;

    await pool.query("DELETE FROM teme WHERE id = ? AND user_id = ?", [
        tema.id,
        req.user.id,
    ]);
    res.status(204).end();
});

export default router;
