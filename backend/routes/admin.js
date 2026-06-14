const express = require('express');

const router = express.Router();

router.post('/verify-pin', (req, res) => {
  const { pin } = req.body;
  const expectedPin = process.env.ADMIN_PIN;

  if (!expectedPin) {
    return res.status(500).json({ message: 'ADMIN_PIN no está configurado en el servidor.' });
  }

  if (pin === expectedPin) {
    return res.json({ success: true });
  }

  res.status(401).json({ success: false, message: 'PIN incorrecto.' });
});

module.exports = router;
