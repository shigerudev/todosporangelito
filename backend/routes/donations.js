const express = require('express');
const pool = require('../db');
const adminAuth = require('../middleware/adminAuth');

const router = express.Router();

function formatDonationTime(isoString) {
  const date = new Date(isoString);
  const diffMins = Math.floor((Date.now() - date.getTime()) / 60000);

  if (diffMins < 1) return 'Hace un momento';
  if (diffMins < 60) return `Hace ${diffMins} min`;

  return date.toLocaleString('es-GT', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function mapDonationRow(row, formatted = false) {
  return {
    id: Number(row.id),
    name: row.name,
    amount: parseFloat(row.amount),
    time: formatted ? formatDonationTime(row.created_at) : new Date(row.created_at).toISOString(),
  };
}

async function getCampaignGoal() {
  const result = await pool.query('SELECT goal FROM campaign_config WHERE id = 1');
  if (result.rows.length > 0) return parseFloat(result.rows[0].goal);

  const envGoal = parseFloat(process.env.CAMPAIGN_GOAL);
  if (!Number.isNaN(envGoal) && envGoal > 0) return envGoal;

  return 26250;
}

router.get('/campaign-status', async (req, res) => {
  try {
    const [goal, donationsResult] = await Promise.all([
      getCampaignGoal(),
      pool.query('SELECT id, name, amount, created_at FROM donations ORDER BY created_at DESC'),
    ]);

    const donations = donationsResult.rows.map(row => mapDonationRow(row, false));
    const raised = donations.reduce((sum, d) => sum + d.amount, 0);
    const recentDonations = donations
      .slice(0, 5)
      .map(d => ({ ...d, time: formatDonationTime(d.time) }));

    res.json({
      goal,
      raised,
      donorsCount: donations.length,
      recentDonations,
    });
  } catch (error) {
    console.error('Error en campaign-status:', error.message);
    res.status(500).json({ message: 'Error al obtener el estado de la campaña.' });
  }
});

router.get('/', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, name, amount, created_at FROM donations ORDER BY created_at DESC'
    );
    res.json(result.rows.map(row => mapDonationRow(row, false)));
  } catch (error) {
    console.error('Error al listar donaciones:', error.message);
    res.status(500).json({ message: 'Error al obtener las donaciones.' });
  }
});

router.put('/campaign-goal', adminAuth, async (req, res) => {
  const goal = parseFloat(req.body.goal);

  if (Number.isNaN(goal) || goal <= 0) {
    return res.status(400).json({ message: 'La meta debe ser un número mayor a cero.' });
  }

  try {
    const result = await pool.query(
      `INSERT INTO campaign_config (id, goal)
       VALUES (1, $1)
       ON CONFLICT (id)
       DO UPDATE SET goal = EXCLUDED.goal
       RETURNING goal`,
      [goal]
    );

    res.json({ goal: parseFloat(result.rows[0].goal) });
  } catch (error) {
    console.error('Error al actualizar meta:', error.message);
    res.status(500).json({ message: 'Error al actualizar la meta de la campaña.' });
  }
});

router.post('/', adminAuth, async (req, res) => {
  const { name, amount } = req.body;

  if (!name || !amount) {
    return res.status(400).json({ message: 'El nombre y el monto son requeridos' });
  }

  try {
    const id = Date.now();
    const result = await pool.query(
      'INSERT INTO donations (id, name, amount) VALUES ($1, $2, $3) RETURNING id, name, amount, created_at',
      [id, name, parseFloat(amount)]
    );

    const newDonation = mapDonationRow(result.rows[0], false);
    console.log('Donación manual agregada:', newDonation.name);
    res.status(201).json(newDonation);
  } catch (error) {
    console.error('Error al crear donación:', error.message);
    res.status(500).json({ message: 'Error al registrar la donación.' });
  }
});

router.delete('/:id', adminAuth, async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query('DELETE FROM donations WHERE id = $1 RETURNING id', [id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ message: 'Donación no encontrada.' });
    }

    console.log(`Donación eliminada: ${id}`);
    res.status(204).send();
  } catch (error) {
    console.error('Error al eliminar donación:', error.message);
    res.status(500).json({ message: 'Error al eliminar la donación.' });
  }
});

router.put('/:id', adminAuth, async (req, res) => {
  const { id } = req.params;
  const { name, amount } = req.body;

  try {
    const existing = await pool.query(
      'SELECT id, name, amount, created_at FROM donations WHERE id = $1',
      [id]
    );

    if (existing.rowCount === 0) {
      return res.status(404).json({ message: 'Donación no encontrada.' });
    }

    const current = existing.rows[0];
    const result = await pool.query(
      `UPDATE donations
       SET name = $1, amount = $2, created_at = now()
       WHERE id = $3
       RETURNING id, name, amount, created_at`,
      [name || current.name, amount ? parseFloat(amount) : parseFloat(current.amount), id]
    );

    console.log(`Donación actualizada: ${id}`);
    res.json(mapDonationRow(result.rows[0], false));
  } catch (error) {
    console.error('Error al actualizar donación:', error.message);
    res.status(500).json({ message: 'Error al actualizar la donación.' });
  }
});

module.exports = router;
