const express = require('express');
const pool = require('../db');
const adminAuth = require('../middleware/adminAuth');

const router = express.Router();

function mapDocumentRow(row) {
  return {
    id: Number(row.id),
    title: row.title,
    description: row.description || '',
    docType: row.doc_type,
    url: row.url,
    createdAt: row.created_at,
  };
}

router.get('/', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, title, description, doc_type, url, created_at FROM documents ORDER BY created_at DESC'
    );
    res.json(result.rows.map(mapDocumentRow));
  } catch (error) {
    console.error('Error al listar documentos:', error.message);
    res.status(500).json({ message: 'Error al obtener los documentos.' });
  }
});

router.post('/', adminAuth, async (req, res) => {
  const { title, description, docType, url } = req.body;

  if (!title || !docType) {
    return res.status(400).json({ message: 'El título y el tipo de documento son requeridos.' });
  }

  try {
    const id = Date.now();
    const result = await pool.query(
      `INSERT INTO documents (id, title, description, doc_type, url)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, title, description, doc_type, url, created_at`,
      [id, title, description || '', docType, url || null]
    );

    const newDoc = mapDocumentRow(result.rows[0]);
    console.log('Documento agregado:', newDoc.title);
    res.status(201).json(newDoc);
  } catch (error) {
    console.error('Error al crear documento:', error.message);
    res.status(500).json({ message: 'Error al agregar el documento.' });
  }
});

router.put('/:id', adminAuth, async (req, res) => {
  const { id } = req.params;
  const { title, description, docType, url } = req.body;

  try {
    const existing = await pool.query(
      'SELECT id, title, description, doc_type, url, created_at FROM documents WHERE id = $1',
      [id]
    );

    if (existing.rowCount === 0) {
      return res.status(404).json({ message: 'Documento no encontrado.' });
    }

    const current = existing.rows[0];
    const result = await pool.query(
      `UPDATE documents
       SET title = $1, description = $2, doc_type = $3, url = $4
       WHERE id = $5
       RETURNING id, title, description, doc_type, url, created_at`,
      [
        title || current.title,
        description !== undefined ? description : current.description,
        docType || current.doc_type,
        url !== undefined ? url : current.url,
        id,
      ]
    );

    res.json(mapDocumentRow(result.rows[0]));
  } catch (error) {
    console.error('Error al actualizar documento:', error.message);
    res.status(500).json({ message: 'Error al actualizar el documento.' });
  }
});

router.delete('/:id', adminAuth, async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query('DELETE FROM documents WHERE id = $1 RETURNING id', [id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ message: 'Documento no encontrado.' });
    }

    console.log(`Documento eliminado: ${id}`);
    res.status(204).send();
  } catch (error) {
    console.error('Error al eliminar documento:', error.message);
    res.status(500).json({ message: 'Error al eliminar el documento.' });
  }
});

module.exports = router;
