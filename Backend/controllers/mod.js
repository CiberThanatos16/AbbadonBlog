const fs = require("fs/promises");
const pool = require('../config/db');
const { uploadToR2, deleteFromR2 } = require("../config/r2");

// Obtener todos los mods
exports.getMods = async (req, res) => {
    try {
        const { rows } = await pool.query("SELECT * FROM mod");
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

//Obetener un mod por su ID
exports.getModById = async (req, res) => {
    try {
        const { rows } = await pool.query
            ("SELECT * FROM mod WHERE id = $1", [req.params.id]);
        if (!rows.length) {
            return res.status(404).json({ error: "Mod no encontrado" });
        }
        res.json(rows[0])
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

//Crear mods
exports.createMod = async (req, res) => {
    const fileUp = req.files?.file?.[0];
    const imgUp = req.files?.img?.[0];

    try {
        if (!fileUp) return res.status(400).json({ error: "Falta el archivo del mod" });

        const {
            link_video, name, tipe, tag, version, format, engine, size, resume, description, requirements
        } = req.body;

        // La imagen es opcional
        const file = await uploadToR2(fileUp, { asDownload: true });
        const img = imgUp ? await uploadToR2(imgUp) : null;

        const { rows } = await pool.query(
            `INSERT INTO mod (file, img, link_video, name, tipe, tag, version, format, engine, size, resume, description, requirements)
                VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13) RETURNING id`,
            [file, img, link_video, name, tipe, tag, version, format, engine, size, resume, description, requirements],
        );
        res.status(201).json({ id: rows[0].id, message: "Mod creado correctamente" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    } finally {
        // Borrar los temporales del disco, haya salido bien o mal
        await Promise.all(
            [fileUp, imgUp].filter(Boolean).map((f) => fs.unlink(f.path).catch(() => { }))
        );
    }
};

// Actualizar mod
exports.updateMod = async (req, res) => {
    const fileUp = req.files?.file?.[0];
    const imgUp = req.files?.img?.[0];

    try {
        const { rows: found } = await pool.query("SELECT * FROM mod WHERE id = $1", [req.params.id]);
        if (!found.length) return res.status(404).json({ error: "Mod no encontrado" });
        const old = found[0];

        const {
            link_video, name, tipe, tag, version, format, engine, size, resume, description, requirements,
        } = req.body;

        // Si no llega archivo nuevo, se conserva el anterior
        const file = fileUp ? await uploadToR2(fileUp, { asDownload: true }) : old.file;
        const img = imgUp ? await uploadToR2(imgUp) : old.img;
        const newSize = fileUp ? size : old.size;

        const { rows } = await pool.query(
            `UPDATE mod SET file=$1, img=$2, link_video=$3, name=$4, tipe=$5, tag=$6, version=$7,
         format=$8, engine=$9, size=$10, resume=$11, description=$12, requirements=$13
       WHERE id=$14 RETURNING *`,
            [file, img, link_video, name, tipe, tag, version, format, engine, newSize, resume, description, requirements, req.params.id]
        );

        // Ya guardado en la BD: borra del bucket lo que se reemplazó
        if (fileUp) await deleteFromR2(old.file).catch(() => { });
        if (imgUp) await deleteFromR2(old.img).catch(() => { });

        res.json(rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    } finally {
        await Promise.all(
            [fileUp, imgUp].filter(Boolean).map((f) => fs.unlink(f.path).catch(() => { }))
        );
    }
};

// Eliminar mod
exports.deleteMod = async (req, res) => {
    try {
        const { rows } = await pool.query("DELETE FROM mod WHERE id = $1 RETURNING file, img", [req.params.id]);
        if (!rows.length) return res.status(404).json({ error: "Mod no encontrado" });

        await Promise.all([deleteFromR2(rows[0].file), deleteFromR2(rows[0].img)].map((p) => p.catch(() => { })));

        res.json({ message: "Mod eliminado" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};