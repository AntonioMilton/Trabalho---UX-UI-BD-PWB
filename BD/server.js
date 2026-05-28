const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const ocorrenciasRoutes = require('./routes/ocorrencias');
const usuariosRoutes = require('./routes/usuarios');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json({ limit: '5mb' }));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ ok: true, service: 'CityAlert API', timestamp: new Date().toISOString() });
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/ocorrencias', ocorrenciasRoutes);
app.use('/api/usuarios', usuariosRoutes);

// 404
app.use((req, res) => {
  res.status(404).json({ error: 'Rota não encontrada' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('[erro]', err);
  res.status(500).json({ error: 'Erro interno do servidor' });
});

app.listen(PORT, () => {
  console.log('========================================');
  console.log(' CityAlert API rodando');
  console.log(` http://localhost:${PORT}/api`);
  console.log(' Banco: arquivo JSON em ./data/db.json');
  console.log('========================================');
});
