const express = require('express');
const cors = require('cors');
require('dotenv').config();

const pool = require('./db');
const { verifyConnection } = require('./db/init');

const app = express();
const PORT = process.env.PORT || 3001;

const corsOrigin = process.env.CORS_ORIGIN || 'http://localhost:5173';

app.use(cors({ origin: corsOrigin }));
app.use(express.json());

const donationRoutes = require('./routes/donations');
app.use('/api/donations', donationRoutes);

const documentRoutes = require('./routes/documents');
app.use('/api/documents', documentRoutes);

const adminRoutes = require('./routes/admin');
app.use('/api/admin', adminRoutes);

app.get('/api/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'ok', database: 'connected' });
  } catch (error) {
    res.status(503).json({ status: 'error', database: 'disconnected', message: error.message });
  }
});

app.get('/', (req, res) => {
  res.send('API de Todos por Angelito funcionando!');
});

async function startServer() {
  try {
    await verifyConnection();
    console.log('Conexión a Supabase/PostgreSQL establecida.');
  } catch (error) {
    console.error('No se pudo conectar a la base de datos:', error.message);
    process.exit(1);
  }

  app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
  });
}

startServer();
