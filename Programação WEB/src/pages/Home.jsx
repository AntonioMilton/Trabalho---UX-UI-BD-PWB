import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import OcorrenciaCard from '../components/OcorrenciaCard'
import { ocorrenciasAPI } from '../api/client'
import { useAuth } from '../contexts/AuthContext'

const CATEGORIAS = [
  { id: 'todos', label: 'Todos' },
  { id: 'via', label: 'Via' },
  { id: 'iluminacao', label: 'Iluminação' },
  { id: 'alagamento', label: 'Alagamento' },
  { id: 'lixo', label: 'Lixo' },
  { id: 'arvore', label: 'Árvore' },
  { id: 'agua', label: 'Água' },
  { id: 'seguranca', label: 'Segurança' }
]

export default function Home() {
  const navigate = useNavigate()
  const { usuario } = useAuth()
  const [ocorrencias, setOcorrencias] = useState([])
  const [loading, setLoading] = useState(true)
  const [erro, setErro] = useState('')
  const [categoria, setCategoria] = useState('todos')
  const [busca, setBusca] = useState('')

  useEffect(() => {
    let alive = true
    setLoading(true)
    ocorrenciasAPI.listar()
      .then((dados) => { if (alive) setOcorrencias(dados) })
      .catch((err) => {
        if (alive) setErro(err?.response?.data?.error || 'Falha ao carregar ocorrências')
      })
      .finally(() => { if (alive) setLoading(false) })
    return () => { alive = false }
  }, [])

  const filtradas = useMemo(() => {
    return ocorrencias.filter((o) => {
      const okCat = categoria === 'todos' || o.categoria === categoria
      const okBusca = !busca || o.titulo.toLowerCase().includes(busca.toLowerCase())
      return okCat && okBusca
    })
  }, [ocorrencias, categoria, busca])

  const hoje = new Date().toDateString()
  const total = ocorrencias.filter((o) => new Date(o.createdAt).toDateString() === hoje).length
  const resolvidas = ocorrencias.filter((o) => o.status === 'resolvido').length

  const iniciais = (usuario?.nome || 'U').split(' ').map((p) => p[0]).join('').slice(0, 2).toUpperCase()

  return (
    <>
      <Header
        brand="CityAlert"
        right={
          <>
            <button className="icon-btn" aria-label="Notificações">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/>
                <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>
              </svg>
            </button>
            <div className="avatar" onClick={() => navigate('/perfil')} style={{ cursor: 'pointer' }}>
              {iniciais}
            </div>
          </>
        }
      />

      <div className="page">
        <div className="search-bar">
          <div className="search-input-wrapper">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"/>
              <path d="m21 21-4.35-4.35"/>
            </svg>
            <input type="search" className="search-input"
                   placeholder="Buscar ocorrências..."
                   value={busca} onChange={(e) => setBusca(e.target.value)} />
          </div>
        </div>

        <div className="category-chips">
          {CATEGORIAS.map((c) => (
            <button
              key={c.id}
              className={`category-chip ${categoria === c.id ? 'active' : ''}`}
              onClick={() => setCategoria(c.id)}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="stats-bar">
          <div className="stat-item">
            <div className="stat-value">{total}</div>
            <div className="stat-label">Hoje</div>
          </div>
          <div className="stat-item">
            <div className="stat-value">{resolvidas}</div>
            <div className="stat-label">Resolvidas</div>
          </div>
        </div>

        <div className="content-padding">
          {loading && (
            <>
              <div className="loading-skeleton" />
              <div className="loading-skeleton" />
              <div className="loading-skeleton" />
            </>
          )}

          {!loading && erro && (
            <div className="empty">
              <h3>Algo deu errado</h3>
              <p>{erro}</p>
            </div>
          )}

          {!loading && !erro && filtradas.length === 0 && (
            <div className="empty">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"/>
                <path d="m21 21-4.35-4.35"/>
              </svg>
              <h3>Nenhuma ocorrência</h3>
              <p>Tente alterar o filtro ou a busca.</p>
            </div>
          )}

          {!loading && !erro && (
            <div className="cards-grid">
              {filtradas.map((o) => (
                <OcorrenciaCard
                  key={o.id}
                  ocorrencia={o}
                  onClick={() => navigate(`/ocorrencia/${o.id}`)}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <button className="fab" onClick={() => navigate('/nova')} aria-label="Nova ocorrência">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
          <path d="M12 5v14M5 12h14"/>
        </svg>
      </button>
    </>
  )
}
