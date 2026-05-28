import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' }
})

// Auth
export const authAPI = {
  login: (email, senha) =>
    api.post('/auth/login', { email, senha }).then((r) => r.data),

  register: (payload) =>
    api.post('/auth/register', payload).then((r) => r.data)
}

// Ocorrências
export const ocorrenciasAPI = {
  listar: (filtros = {}) =>
    api.get('/ocorrencias', { params: filtros }).then((r) => r.data),

  buscar: (id) =>
    api.get(`/ocorrencias/${id}`).then((r) => r.data),

  criar: (payload) =>
    api.post('/ocorrencias', payload).then((r) => r.data),

  atualizar: (id, payload) =>
    api.put(`/ocorrencias/${id}`, payload).then((r) => r.data),

  atualizarStatus: (id, status) =>
    api.put(`/ocorrencias/${id}`, { status }).then((r) => r.data),

  votar: (id, usuario_id) =>
    api.post(`/ocorrencias/${id}/votar`, { usuario_id }).then((r) => r.data),

  comentar: (id, payload) =>
    api.post(`/ocorrencias/${id}/comentarios`, payload).then((r) => r.data),

  deletar: (id, usuario_id) =>
    api.delete(`/ocorrencias/${id}`, { data: { usuario_id } }).then((r) => r.data)
}

// Usuários
export const usuariosAPI = {
  buscar: (id) =>
    api.get(`/usuarios/${id}`).then((r) => r.data),

  atualizar: (id, payload) =>
    api.put(`/usuarios/${id}`, payload).then((r) => r.data),

  ocorrencias: (id) =>
    api.get(`/usuarios/${id}/ocorrencias`).then((r) => r.data)
}

export default api
