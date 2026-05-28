const express = require('express');
const db = require('../db');

const router = express.Router();

// GET /api/usuarios/:id
router.get('/:id', (req, res) => {
  const data = db.read();
  const usuario = data.usuarios.find((u) => u.id === req.params.id);

  if (!usuario) {
    return res.status(404).json({ error: 'Usuário não encontrado' });
  }

  const { senha: _omit, ...safe } = usuario;
  return res.json(safe);
});

// PUT /api/usuarios/:id
router.put('/:id', (req, res) => {
  const data = db.read();
  const idx = data.usuarios.findIndex((u) => u.id === req.params.id);

  if (idx === -1) {
    return res.status(404).json({ error: 'Usuário não encontrado' });
  }

  const { nome, bairro } = req.body || {};
  if (nome !== undefined) data.usuarios[idx].nome = String(nome).trim();
  if (bairro !== undefined) data.usuarios[idx].bairro = String(bairro).trim();

  db.write(data);

  const { senha: _omit, ...safe } = data.usuarios[idx];
  return res.json(safe);
});

// GET /api/usuarios/:id/ocorrencias
router.get('/:id/ocorrencias', (req, res) => {
  const data = db.read();
  const lista = data.ocorrencias
    .filter((o) => o.usuario_id === req.params.id)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  return res.json(lista);
});

module.exports = router;
