require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const authRoutes = require('./routes/auth');
const articulosRoutes = require('./routes/articulos');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 4000;
connectDB(process.env.MONGO_URI || 'mongodb://localhost:27017/inventario_bodega');

app.use('/api/auth', authRoutes);
app.use('/api/articulos', articulosRoutes);

app.get('/', (req, res) => res.send('API Inventario OK'));

app.listen(PORT, () => console.log(`Servidor corriendo en puerto ${PORT}`));
