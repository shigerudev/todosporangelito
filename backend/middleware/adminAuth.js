function adminAuth(req, res, next) {
  const pin = req.headers['x-admin-pin'];
  const expectedPin = process.env.ADMIN_PIN;

  if (!expectedPin) {
    return res.status(500).json({ message: 'ADMIN_PIN no está configurado en el servidor.' });
  }

  if (!pin || pin !== expectedPin) {
    return res.status(401).json({ message: 'PIN de administrador inválido.' });
  }

  next();
}

module.exports = adminAuth;
