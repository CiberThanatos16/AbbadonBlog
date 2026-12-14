const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.login = async (req, res) => {
  const { username, password } = req.body;

  const okUser = username === process.env.ADMIN_USER;
  const hash = process.env.ADMIN_PASSWORD_HASH ?? ""; //temporal depues lo borras
  const okPass = await bcrypt.compare(String(password ?? ""), hash); // Ctrl + Z despues de terminar

  //temporal despues lo borras
    console.log({
    okUser,
    okPass,
    hashLength: hash.length,          // debe ser 60
    hashStart: hash.slice(0, 7),      // debe ser $2a$10$ o $2b$10$
    userLength: process.env.ADMIN_USER?.length,
    sentUserLength: username?.length,
  });


  if (!okUser || !okPass) {
    return res.status(401).json({ error: "Credenciales incorrectas" });
  }

  const token = jwt.sign({ role: "admin" }, process.env.JWT_SECRET, { expiresIn: "7d" });
  res.json({ token });
};