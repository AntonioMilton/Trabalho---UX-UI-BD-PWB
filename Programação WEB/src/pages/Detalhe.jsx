import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import StatusBadge from '../components/StatusBadge'
import { ocorrenciasAPI } from '../api/client'
import { useAuth } from '../contexts/AuthContext'

const CAT_LABELS = {
  via: 'Via / Pavimentação',
  iluminacao: 'Iluminação Pública',
  alagamento: 'Alagamento',
  lixo: 'Lixo',
  arvore: 'Árvore',
  agua: 'Vazamento de Água',
  seguranca: 'Segurança',
  outros: 'Outros'
}

const ETAPAS = ['reportado', 'em_analise', 'em_andamento', 'resolvido']
const ETAPA_LABEL = {
  reportado: 'Reportado',
  em_analise: 'Em análise',
  em_andamento: 'Em andamento',
  resolvido: 'Resolvido'
}

function timeAgo(iso) {
  if (!iso) return ''
  const diff = Date.now() - new Date(iso).getTime()
  const min = Math.floor(diff / 60000)
  if (min < 1) return 'agora'
  if (min < 60) return `há ${min} min`
  const h = Math.floor(min / 60)
  if (h < 24) return `há ${h} ${h === 1 ? 'hora' : 'horas'}`
  const d = Math.floor(h / 24)
  return `há ${d} ${d === 1 ? 'dia' : 'dias'}`
}

function CategoryIcon({ categoria }) {
  const common = {
    width: 28, height: 28, viewBox: '0 0 24 24', fill: 'none',
    stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round'
  }
  switch (categoria) {
    case 'via':
      return <svg {...common}><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/></svg>
    case 'iluminacao':
      return <svg {...common}><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>
    case 'alagamento':
    case 'agua':
      return <svg {...common}><path d="M12 2.69 5.5 9c-3 3-3 7.94 0 11s7.94 3 11 0 3-7.94 0-11Z"/></svg>
    case 'lixo':
      return <svg {...common}><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
    case 'arvore':
      return <svg {...common}><path d="M12 22V8"/><path d="M5 12V7a5 5 0 0 1 10 0v2"/><path d="M17 14a4 4 0 1 0-3-7"/><circle cx="9" cy="13" r="3"/></svg>
    case 'seguranca':
      return <svg {...common}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/></svg>
    default:
      return <svg {...common}><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
  }
}

export default function Detalhe() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { usuario } = useAuth()

  const [ocorrencia, setOcorrencia] = useState(null)
  const [loading, setLoading] = useState(true)
  const [erro, setErro] = useState('')
  const [comentario, setComentario] = useState('')
  const [enviando, setEnviando] = useState(false)

  useEffect(() => {
    let alive = true
    setLoading(true)
    ocorrenciasAPI.buscar(id)
      .then((d) => { if (alive) setOcorrencia(d) })
      .catch((err) => { if (alive) setErro(err?.response?.data?.error || 'Falha ao carregar') })
      .finally(() => { if (alive) setLoading(false) })
    return () => { alive = false }
  }, [id])

  async function handleVotar() {
    if (!usuario) { navigate('/login'); return }
    try {
      const resp = await ocorrenciasAPI.votar(id, usuario.id)
      setOcorrencia((prev) => ({ ...prev, votos: resp.votos }))
    } catch (e) {
      alert(e?.response?.data?.error || 'Não foi possível registrar seu voto.')
    }
  }

  async function handleComentar(e) {
    e.preventDefault()
    if (!usuario || !comentario.trim()) return
    setEnviando(true)
    try {
      const novo = await ocorrenciasAPI.comentar(id, {
        usuario_id: usuario.id,
        usuario_nome: usuario.nome,
        texto: comentario.trim()
      })
      setOcorrencia((prev) => ({
        ...prev,
        comentarios: [...(prev.comentarios || []), novo]
      }))
      setComentario('')
    } catch (e) {
      alert(e?.response?.data?.error || 'Não foi possível enviar o comentário.')
    } finally {
      setEnviando(false)
    }
  }

  if (loading) {
    return (
      <div className="page" style={{ padding: 20 }}>
        <div className="loading-skeleton" style={{ height: 160 }} />
        <div className="loading-skeleton" />
        <div className="loading-skeleton" />
      </div>
    )
  }

  if (erro || !ocorrencia) {
    return (
      <div className="empty" style={{ paddingTop: 80 }}>
        <h3>Não encontrada</h3>
        <p>{erro || 'Essa ocorrência não está disponível.'}</p>
      </div>
    )
  }

  const stepIndex = ETAPAS.indexOf(ocorrencia.status)
  const votos = Array.isArray(ocorrencia.votos) ? ocorrencia.votos.length : 0
  const jaVotou = usuario && Array.isArray(ocorrencia.votos) && ocorrencia.votos.includes(usuario.id)
  const autorIniciais = (ocorrencia.usuario_id || 'U').slice(-2).toUpperCase()

  return (
    <div className="page">
      <div style={{ position: 'relative' }}>
        <div style={{ position: 'absolute', top: 14, left: 14, zIndex: 6 }}>
          <button
            className="back-btn"
            onClick={() => navigate(-1)}
            style={{ background: 'rgba(255,255,255,0.95)' }}
            aria-label="Voltar"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5M12 19l-7-7 7-7"/>
            </svg>
          </button>
        </div>

        <div className={`detail-banner ${ocorrencia.categoria}`}>
          <div className="detail-banner-icon">
            <CategoryIcon categoria={ocorrencia.categoria} />
          </div>
        </div>
      </div>

      <div className="detail-content">
        <h1 className="detail-title">{ocorrencia.titulo}</h1>
        <div className="detail-badges">
          <StatusBadge status={ocorrencia.status} />
          <span className={`category-badge ${ocorrencia.categoria}`}>
            {CAT_LABELS[ocorrencia.categoria] || 'Outros'}
          </span>
        </div>

        <div className="detail-section">
          <h3>Andamento</h3>
          <div className="timeline">
            {ETAPAS.map((etapa, i) => {
              const cls = i < stepIndex ? 'done' : i === stepIndex ? 'active' : ''
              return (
                <div key={etapa} className={`timeline-step ${cls}`}>
                  <div className="timeline-dot">
                    {i < stepIndex && (
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                    )}
                    {i === stepIndex && (
                      <span style={{ width: 8, height: 8, background: 'white', borderRadius: '50%' }} />
                    )}
                  </div>
                  <div className="timeline-label">{ETAPA_LABEL[etapa]}</div>
                </div>
              )
            })}
          </div>
        </div>

        {ocorrencia.descricao && (
          <div className="detail-section">
            <h3>Descrição</h3>
            <p>{ocorrencia.descricao}</p>
          </div>
        )}

        {(ocorrencia.endereco || ocorrencia.bairro) && (
          <div className="detail-section">
            <h3>Localização</h3>
            <div className="address-row">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
              <div>
                {ocorrencia.endereco}
                {ocorrencia.bairro && (
                  <><br /><span style={{ color: 'var(--text-muted)', fontSize: 12 }}>{ocorrencia.bairro}</span></>
                )}
              </div>
            </div>
          </div>
        )}

        <div className="detail-section">
          <h3>Reportado por</h3>
          <div className="reporter-row">
            <div className="avatar">{autorIniciais}</div>
            <div>
              <div className="reporter-name">Cidadão {autorIniciais}</div>
              <div className="reporter-meta">{timeAgo(ocorrencia.createdAt)}</div>
            </div>
          </div>
        </div>

        <button className={`vote-btn ${jaVotou ? 'voted' : ''}`} onClick={handleVotar}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 10v12"/>
            <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H7"/>
          </svg>
          {jaVotou ? 'Você confirmou' : 'Confirmar ocorrência'} · {votos}
        </button>

        <div className="detail-section">
          <h3>Comentários ({(ocorrencia.comentarios || []).length})</h3>
          {(ocorrencia.comentarios || []).length === 0 && (
            <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>Seja o primeiro a comentar.</p>
          )}
          {(ocorrencia.comentarios || []).map((c) => (
            <div className="comment" key={c.id}>
              <div className="avatar small">
                {(c.usuario_nome || 'U').split(' ').map((p) => p[0]).join('').slice(0, 2).toUpperCase()}
              </div>
              <div className="comment-content">
                <div className="comment-head">
                  <span className="comment-author">{c.usuario_nome}</span>
                  <span className="comment-time">{timeAgo(c.createdAt)}</span>
                </div>
                <p className="comment-text">{c.texto}</p>
              </div>
            </div>
          ))}

          {usuario ? (
            <form onSubmit={handleComentar} style={{ marginTop: 12 }}>
              <textarea
                className="form-textarea"
                placeholder="Escreva um comentário..."
                value={comentario}
                onChange={(e) => setComentario(e.target.value)}
                style={{ minHeight: 70 }}
              />
              <button type="submit" className="btn btn-primary" disabled={enviando || !comentario.trim()} style={{ marginTop: 8 }}>
                {enviando ? 'Enviando...' : 'Comentar'}
              </button>
            </form>
          ) : (
            <p style={{ color: 'var(--text-muted)', fontSize: 13, marginTop: 12 }}>
              Faça login para comentar.
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
