const fs = require("fs");
const { S3Client, DeleteObjectCommand } = require("@aws-sdk/client-s3");
const { Upload } = require("@aws-sdk/lib-storage");

// Configuración del cliente S3 para R2
const s3 = new S3Client({
  region: "auto",
  endpoint: `https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  forcePathStyle: true,
  credentials: {
    accessKeyId: process.env.R2_ACCESS_KEY_ID,
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY,
    
  },
  
}
);

// Verifica que las variables de entorno estén definidas y tengan longitud
console.log(process.env.R2_ACCESS_KEY_ID?.length, process.env.R2_SECRET_ACCESS_KEY?.length);

// Sube un archivo que multer dejó en disco, usando streaming para no cargarlo entero en RAM
exports.uploadToR2 = async (file, { asDownload = false } = {}) => {
  const upload = new Upload({
    client: s3,
    params: {
      Bucket: process.env.R2_BUCKET,
      Key: file.filename, // ya es único: timestamp + hash
      Body: fs.createReadStream(file.path),
      ContentType: file.mimetype,

      // Fuerza la descarga con el nombre original aunque el archivo sea de otro origen
      ...(asDownload && {
        ContentDisposition: `attachment; filename="${file.originalname.replace(/"/g, "")}"`,
      }),
    },
  });
  await upload.done();
  return file.filename;
};

//Borrar un archivo de R2 por su key (nombre único)
exports.deleteFromR2 = async (key) => {
  if (!key) return;
  await s3.send(new DeleteObjectCommand({ Bucket: process.env.R2_BUCKET, Key: key }));
};