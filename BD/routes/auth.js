const express = require('express');
const { v4: uuidv4 } = require('uuid');
const db = require('../db');

const router = express.Router();

// POST /api/auth/login
router.post('/login', (req, res) => {
  const { email, senha } = req.body || {};

  if (!email || !senha) {
    return res.status(400).json({ error: 'E-mail e senha são obrigatórios' });
  }

  const data = db.read();
  const usuario = data.usuarios.find(
    (u) => u.email.toLowerCase() === String(email).toLowerCase() && u.senha === senha
  );

  if (!usuario) {
    return res.status(401).json({ error: 'Credenciais inválidas' });
  }

  const { senha: _omit, ...safe } = usuario;
  return res.json(safe);
});

// POST /api/auth/register
router.post('/register', (req, res) => {
  const { nome, email, senha, bairro } = req.body || {};

  if (!nome || !email || !senha) {
    return res.status(400).json({ error: 'Nome, e-mail e senha são obrigatórios' });
  }

  if (String(senha).length < 6) {
    return res.status(400).json({ error: 'A senha deve ter no mínimo 6 caracteres' });
  }

  const data = db.read();
  const existe = data.usuarios.find(
    (u) => u.email.toLowerCase() === String(email).toLowerCase()
  );

  if (existe) {
    return res.status(409).json({ error: 'Este e-mail já está cadastrado' });
  }

  const novo = {
    id: uuidv4(),
    nome: String(nome).trim(),
    email: String(email).trim().toLowerCase(),
    senha: String(senha),
    bairro: bairro ? String(bairro).trim() : '',
    pontos: 0,
    createdAt: new Date().toISOString()
  };

  data.usuarios.push(novo);
  db.write(data);

  const { senha: _omit, ...safe } = novo;
  return res.status(201).json(safe);
});

module.exports = router;
