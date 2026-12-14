const express = require('express');
const router = express.Router();
const modController = require('../controllers/mod');
const auth = require("../middlewares/auth");
const upload = require('../middlewares/upload');

// Configuración de multer para manejar la subida de archivos
const uploadFields = upload.fields([
    { name: "file", maxCount: 1 },
    { name: "img", maxCount: 1 },
]);

// Rutas de los controllers de la carpeta "controllers/" para el crud de mods
router.get("/", modController.getMods);
router.get("/:id", modController.getModById);
router.post("/", auth, uploadFields, modController.createMod);
router.put("/:id", auth, uploadFields, modController.updateMod);
router.delete("/:id", auth, modController.deleteMod);




module.exports = router;