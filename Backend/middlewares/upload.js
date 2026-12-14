const multer = require("multer");
const path = require("path");
const fs = require("fs");
const { randomBytes } = require("crypto");

const uploadsPath = process.env.UPLOADS_PATH || path.join(__dirname, "../uploads");
const modExtensions = new Set([".zip", ".pk3", ".wad"]);
const imageExtensions = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif"]);
const imageMimeTypes = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);

fs.mkdirSync(uploadsPath, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsPath);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `${Date.now()}-${randomBytes(8).toString("hex")}${ext.toLowerCase()}`);
  },
});

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    const extension = path.extname(file.originalname).toLowerCase();
    const allowed = file.fieldname === "file"
      ? modExtensions.has(extension)
      : file.fieldname === "img" &&
        imageExtensions.has(extension) &&
        imageMimeTypes.has(file.mimetype);

    if (!allowed) {
      cb(new Error("Formato de archivo no permitido."));
      return;
    }

    cb(null, true);
  },
});

module.exports = upload;