const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middlewares
app.use(cors());
app.use(express.json());

// Rutas de la API
const donationRoutes = require('./routes/donations');
app.use('/api/donations', donationRoutes);

const documentRoutes = require('./routes/documents');
app.use('/api/documents', documentRoutes);


// Ruta de prueba
app.get('/', (req, res) => {
  res.send('API de Todos por Angelito funcionando!');
});

// Iniciar el servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});
