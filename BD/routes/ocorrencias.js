const express = require('express');
const { v4: uuidv4 } = require('uuid');
const db = require('../db');

const router = express.Router();

// GET /api/ocorrencias?categoria=&status=&bairro=
router.get('/', (req, res) => {
  const { categoria, status, bairro } = req.query;
  const data = db.read();

  let lista = data.ocorrencias.slice();

  if (categoria) {
    lista = lista.filter((o) => o.categoria === categoria);
  }
  if (status) {
    lista = lista.filter((o) => o.status === status);
  }
  if (bairro) {
    lista = lista.filter(
      (o) => o.bairro && o.bairro.toLowerCase().includes(String(bairro).toLowerCase())
    );
  }

  // Mais recentes primeiro
  lista.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  return res.json(lista);
});

// GET /api/ocorrencias/:id
router.get('/:id', (req, res) => {
  const data = db.read();
  const ocorrencia = data.ocorrencias.find((o) => o.id === req.params.id);

  if (!ocorrencia) {
    return res.status(404).json({ error: 'Ocorrência não encontrada' });
  }

  return res.json(ocorrencia);
});

// POST /api/ocorrencias
router.post('/', (req, res) => {
  const {
    titulo,
    descricao,
    categoria,
    endereco,
    bairro,
    lat,
    lng,
    foto,
    usuario_id
  } = req.body || {};

  if (!titulo || !categoria || !usuario_id) {
    return res.status(400).json({ error: 'Título, categoria e usuário são obrigatórios' });
  }

  const categoriasValidas = [
    'via', 'iluminacao', 'alagamento', 'lixo',
    'arvore', 'agua', 'seguranca', 'outros'
  ];

  if (!categoriasValidas.includes(categoria)) {
    return res.status(400).json({ error: 'Categoria inválida' });
  }

  const data = db.read();

  const nova = {
    id: uuidv4(),
    titulo: String(titulo).trim(),
    descricao: descricao ? String(descricao).trim() : '',
    categoria,
    status: 'reportado',
    endereco: endereco ? String(endereco).trim() : '',
    bairro: bairro ? String(bairro).trim() : '',
    lat: typeof lat === 'number' ? lat : null,
    lng: typeof lng === 'number' ? lng : null,
    foto: foto || null,
    usuario_id,
    votos: [],
    comentarios: [],
    createdAt: new Date().toISOString()
  };

  data.ocorrencias.push(nova);
  db.write(data);

  return res.status(201).json(nova);
});

// PUT /api/ocorrencias/:id
router.put('/:id', (req, res) => {
  const data = db.read();
  const idx = data.ocorrencias.findIndex((o) => o.id === req.params.id);

  if (idx === -1) {
    return res.status(404).json({ error: 'Ocorrência não encontrada' });
  }

  const { titulo, descricao, status } = req.body || {};
  const statusValidos = ['reportado', 'em_analise', 'em_andamento', 'resolvido'];

  if (status && !statusValidos.includes(status)) {
    return res.status(400).json({ error: 'Status inválido' });
  }

  if (titulo !== undefined) data.ocorrencias[idx].titulo = String(titulo).trim();
  if (descricao !== undefined) data.ocorrencias[idx].descricao = String(descricao).trim();
  if (status !== undefined) data.ocorrencias[idx].status = status;

  db.write(data);
  return res.json(data.ocorrencias[idx]);
});

// POST /api/ocorrencias/:id/votar
router.post('/:id/votar', (req, res) => {
  const { usuario_id } = req.body || {};

  if (!usuario_id) {
    return res.status(400).json({ error: 'usuario_id é obrigatório' });
  }

  const data = db.read();
  const idx = data.ocorrencias.findIndex((o) => o.id === req.params.id);

  if (idx === -1) {
    return res.status(404).json({ error: 'Ocorrência não encontrada' });
  }

  const votos = data.ocorrencias[idx].votos || [];
  const jaVotou = votos.includes(usuario_id);

  if (jaVotou) {
    data.ocorrencias[idx].votos = votos.filter((v) => v !== usuario_id);
  } else {
    data.ocorrencias[idx].votos = [...votos, usuario_id];
  }

  db.write(data);
  return res.json({
    votos: data.ocorrencias[idx].votos,
    total: data.ocorrencias[idx].votos.length,
    votou: !jaVotou
  });
});

// POST /api/ocorrencias/:id/comentarios
router.post('/:id/comentarios', (req, res) => {
  const { usuario_id, usuario_nome, texto } = req.body || {};

  if (!usuario_id || !texto) {
    return res.status(400).json({ error: 'usuario_id e texto são obrigatórios' });
  }

  const data = db.read();
  const idx = data.ocorrencias.findIndex((o) => o.id === req.params.id);

  if (idx === -1) {
    return res.status(404).json({ error: 'Ocorrência não encontrada' });
  }

  const comentario = {
    id: uuidv4(),
    usuario_id,
    usuario_nome: usuario_nome || 'Usuário',
    texto: String(texto).trim(),
    createdAt: new Date().toISOString()
  };

  if (!Array.isArray(data.ocorrencias[idx].comentarios)) {
    data.ocorrencias[idx].comentarios = [];
  }

  data.ocorrencias[idx].comentarios.push(comentario);
  db.write(data);

  return res.status(201).json(comentario);
});

// DELETE /api/ocorrencias/:id
router.delete('/:id', (req, res) => {
  const { usuario_id } = req.body || {};
  const data = db.read();
  const idx = data.ocorrencias.findIndex((o) => o.id === req.params.id);

  if (idx === -1) {
    return res.status(404).json({ error: 'Ocorrência não encontrada' });
  }

  if (usuario_id && data.ocorrencias[idx].usuario_id !== usuario_id) {
    return res.status(403).json({ error: 'Sem permissão para excluir esta ocorrência' });
  }

  data.ocorrencias.splice(idx, 1);
  db.write(data);

  return res.json({ ok: true });
});

module.exports = router;
