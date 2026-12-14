require('dotenv').config();

const express = require('express');
const cors = require('cors');
const path = require('path');

const pool = require('./config/db');

const modRoutes = require('./routes/modRoutes');
const authRoutes = require('./routes/authRoutes');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use('/api/blog', modRoutes);
app.use('/api/auth', authRoutes);

app.get('/', (req, res) =>{
    res.send('Servidor Corriendo');
})

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => console.log(`API en ${PORT}`));