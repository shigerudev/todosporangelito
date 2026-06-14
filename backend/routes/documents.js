const express = require('express');
const router = express.Router();

let documents = [];

// Obtener todos los documentos
router.get('/', (req, res) => {
  res.json(documents);
});

// Crear un nuevo documento
router.post('/', (req, res) => {
  const { title, description, docType, url } = req.body;

  if (!title || !docType) {
    return res.status(400).json({ message: 'El título y el tipo de documento son requeridos.' });
  }

  const newDoc = {
    id: Date.now(),
    title,
    description: description || '',
    docType,
    url: url || null,
    createdAt: new Date().toISOString(),
  };

  documents.push(newDoc);
  console.log('Documento agregado:', newDoc.title);
  res.status(201).json(newDoc);
});

// Actualizar un documento
router.put('/:id', (req, res) => {
  const { id } = req.params;
  const { title, description, docType, url } = req.body;
  const index = documents.findIndex(d => d.id.toString() === id);

  if (index === -1) {
    return res.status(404).json({ message: 'Documento no encontrado.' });
  }

  documents[index] = {
    ...documents[index],
    title: title || documents[index].title,
    description: description !== undefined ? description : documents[index].description,
    docType: docType || documents[index].docType,
    url: url !== undefined ? url : documents[index].url,
  };

  res.json(documents[index]);
});

// Eliminar un documento
router.delete('/:id', (req, res) => {
  const { id } = req.params;
  const initialLength = documents.length;
  documents = documents.filter(d => d.id.toString() !== id);

  if (documents.length === initialLength) {
    return res.status(404).json({ message: 'Documento no encontrado.' });
  }

  console.log(`Documento eliminado: ${id}`);
  res.status(204).send();
});

module.exports = router;
