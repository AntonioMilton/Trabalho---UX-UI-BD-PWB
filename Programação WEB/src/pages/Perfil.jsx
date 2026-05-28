import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import OcorrenciaCard from '../components/OcorrenciaCard'
import { usuariosAPI } from '../api/client'
import { useAuth } from '../contexts/AuthContext'

export default function Perfil() {
  const navigate = useNavigate()
  const { usuario, logout } = useAuth()

  const [minhas, setMinhas] = useState([])
  const [loading, setLoading] = useState(true)
  const [erro, setErro] = useState('')

  useEffect(() => {
    if (!usuario) return
    let alive = true
    setLoading(true)
    usuariosAPI.ocorrencias(usuario.id)
      .then((d) => { if (alive) setMinhas(d) })
      .catch((e) => { if (alive) setErro(e?.response?.data?.error || 'Falha ao carregar') })
      .finally(() => { if (alive) setLoading(false) })
    return () => { alive = false }
  }, [usuario])

  function sair() {
    logout()
    navigate('/login')
  }

  if (!usuario) {
    return (
      <div className="empty" style={{ paddingTop: 80 }}>
        <p>Você não está logado.</p>
      </div>
    )
  }

  const iniciais = (usuario.nome || 'U').split(' ').map((p) => p[0]).join('').slice(0, 2).toUpperCase()
  const resolvidas = minhas.filter((o) => o.status === 'resolvido').length

  return (
    <div className="page">
      <div className="profile-header">
        <div className="avatar large" style={{ margin: '0 auto' }}>{iniciais}</div>
        <div className="profile-name">{usuario.nome}</div>
        <div className="profile-meta">
          {usuario.bairro ? `${usuario.bairro} · ` : ''}{usuario.email}
        </div>
      </div>

      <div className="profile-stats">
        <div className="profile-stat">
          <div className="profile-stat-value">{minhas.length}</div>
          <div className="profile-stat-label">Reportadas</div>
        </div>
        <div className="profile-stat">
          <div className="profile-stat-value">{resolvidas}</div>
          <div className="profile-stat-label">Resolvidas</div>
        </div>
        <div className="profile-stat">
          <div className="profile-stat-value">{usuario.pontos ?? 0}</div>
          <div className="profile-stat-label">Pontos</div>
        </div>
      </div>

      <div className="section-title">Minhas Ocorrências</div>

      <div className="content-padding">
        {loading && (
          <>
            <div className="loading-skeleton" />
            <div className="loading-skeleton" />
          </>
        )}

        {!loading && erro && (
          <div className="empty"><p>{erro}</p></div>
        )}

        {!loading && !erro && minhas.length === 0 && (
          <div className="empty">
            <h3>Sem ocorrências ainda</h3>
            <p>Reporte um problema na sua região e ajude a cidade.</p>
          </div>
        )}

        {!loading && (
          <div className="cards-grid">
            {minhas.map((o) => (
              <OcorrenciaCard key={o.id} ocorrencia={o} onClick={() => navigate(`/ocorrencia/${o.id}`)} />
            ))}
          </div>
        )}

        <div style={{ paddingTop: 24, paddingBottom: 8 }}>
          <button className="btn btn-danger" onClick={sair}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
              <polyline points="16 17 21 12 16 7"/>
              <line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
            Sair da conta
          </button>
        </div>
      </div>
    </div>
  )
}
