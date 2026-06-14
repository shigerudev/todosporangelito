const pool = require('../db');

async function verifyConnection() {
  if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL no está configurada.');
  }
  await pool.query('SELECT 1');
}

module.exports = { verifyConnection };
