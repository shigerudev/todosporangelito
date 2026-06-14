const express = require('express');
const router = express.Router();

// Por ahora, simularemos una base de datos en memoria
let manualDonations = [];

const CAMPAIGN_GOAL = 26250;

// Ruta para obtener el estado general de la campaña (para la homepage)
router.get('/campaign-status', (req, res) => {
  const raised = manualDonations.reduce((sum, d) => sum + d.amount, 0);
  const donorsCount = manualDonations.length;
  const recentDonations = [...manualDonations]
    .sort((a, b) => new Date(b.time) - new Date(a.time))
    .slice(0, 5)
    .map(d => ({ ...d, time: '¡Justo ahora!' }));

  res.json({ goal: CAMPAIGN_GOAL, raised, donorsCount, recentDonations });
});

// Ruta para obtener todas las donaciones manuales
router.get('/', (req, res) => {
  res.json(manualDonations);
});

// Ruta para agregar una nueva donación manual
router.post('/', (req, res) => {
  const { name, amount } = req.body;

  if (!name || !amount) {
    return res.status(400).json({ message: 'El nombre y el monto son requeridos' });
  }

  const newDonation = {
    id: Date.now(),
    name,
    amount: parseFloat(amount),
    time: new Date().toISOString(),
  };

  manualDonations.push(newDonation);
  console.log('Donación manual agregada:', newDonation);
  
  res.status(201).json(newDonation);
});

// Ruta para eliminar una donación manual
router.delete('/:id', (req, res) => {
  const { id } = req.params;
  const initialLength = manualDonations.length;
  manualDonations = manualDonations.filter(d => d.id.toString() !== id);

  if (manualDonations.length === initialLength) {
    return res.status(404).json({ message: 'Donación no encontrada' });
  }

  console.log(`Donación eliminada: ${id}`);
  res.status(204).send(); // No content
});

// Ruta para actualizar una donación manual
router.put('/:id', (req, res) => {
  const { id } = req.params;
  const { name, amount } = req.body;
  const donationIndex = manualDonations.findIndex(d => d.id.toString() === id);

  if (donationIndex === -1) {
    return res.status(404).json({ message: 'Donación no encontrada' });
  }

  const updatedDonation = {
    ...manualDonations[donationIndex],
    name: name || manualDonations[donationIndex].name,
    amount: amount ? parseFloat(amount) : manualDonations[donationIndex].amount,
    time: new Date().toISOString(), // Actualizar la hora en la edición
  };

  manualDonations[donationIndex] = updatedDonation;

  console.log(`Donación actualizada: ${id}`);
  res.json(updatedDonation);
});

module.exports = router;
