import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import { ocorrenciasAPI } from '../api/client'
import { useAuth } from '../contexts/AuthContext'

const CATEGORIAS = [
  { id: 'via', label: 'Via / Buraco', color: 'var(--cat-via)' },
  { id: 'iluminacao', label: 'Iluminação', color: 'var(--cat-iluminacao)' },
  { id: 'alagamento', label: 'Alagamento', color: 'var(--cat-alagamento)' },
  { id: 'lixo', label: 'Lixo', color: 'var(--cat-lixo)' },
  { id: 'arvore', label: 'Árvore', color: 'var(--cat-arvore)' },
  { id: 'agua', label: 'Água', color: 'var(--cat-agua)' },
  { id: 'seguranca', label: 'Segurança', color: 'var(--cat-seguranca)' },
  { id: 'outros', label: 'Outros', color: 'var(--cat-outros)' }
]

function CatIcon({ cat }) {
  const common = { width: 22, height: 22, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' }
  switch (cat) {
    case 'via': return <svg {...common}><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/></svg>
    case 'iluminacao': return <svg {...common}><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>
    case 'alagamento': return <svg {...common}><path d="M12 2.69 5.5 9c-3 3-3 7.94 0 11s7.94 3 11 0 3-7.94 0-11Z"/></svg>
    case 'lixo': return <svg {...common}><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
    case 'arvore': return <svg {...common}><path d="M12 22V8"/><path d="M5 12V7a5 5 0 0 1 10 0v2"/><path d="M17 14a4 4 0 1 0-3-7"/><circle cx="9" cy="13" r="3"/></svg>
    case 'agua': return <svg {...common}><path d="M12 2v6"/><path d="M5 20a7 7 0 1 0 14 0c0-2.5-1.5-5-3.5-7L12 9l-3.5 4C6.5 15 5 17.5 5 20Z"/></svg>
    case 'seguranca': return <svg {...common}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/></svg>
    default: return <svg {...common}><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
  }
}

export default function NovaOcorrencia() {
  const navigate = useNavigate()
  const { usuario } = useAuth()

  const [step, setStep] = useState(1)
  const [enviando, setEnviando] = useState(false)
  const [erro, setErro] = useState('')

  const [formData, setFormData] = useState({
    categoria: '',
    titulo: '',
    descricao: '',
    endereco: '',
    bairro: '',
    lat: null,
    lng: null
  })

  function set(k, v) {
    setFormData((prev) => ({ ...prev, [k]: v }))
  }

  function next() {
    setErro('')
    if (step === 1 && !formData.categoria) {
      setErro('Selecione uma categoria.')
      return
    }
    if (step === 2 && !formData.titulo.trim()) {
      setErro('Informe um título.')
      return
    }
    setStep((s) => Math.min(3, s + 1))
  }

  function prev() {
    setErro('')
    setStep((s) => Math.max(1, s - 1))
  }

  function pegarLocalizacao() {
    if (!navigator.geolocation) {
      alert('Geolocalização não suportada neste navegador.')
      return
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        set('lat', pos.coords.latitude)
        set('lng', pos.coords.longitude)
      },
      () => alert('Não foi possível obter a localização.')
    )
  }

  async function submit() {
    if (!usuario) {
      navigate('/login')
      return
    }
    setEnviando(true)
    setErro('')
    try {
      await ocorrenciasAPI.criar({
        ...formData,
        usuario_id: usuario.id
      })
      navigate('/home')
    } catch (e) {
      setErro(e?.response?.data?.error || 'Não foi possível criar a ocorrência.')
    } finally {
      setEnviando(false)
    }
  }

  return (
    <>
      <Header title="Nova ocorrência" showBack />

      <div className="progress-bar">
        <div className="progress-bar-fill" style={{ width: `${(step / 3) * 100}%` }} />
      </div>

      <div className="page">
        {erro && <div className="form-error" style={{ margin: '12px 20px 0' }}>{erro}</div>}

        {step === 1 && (
          <div className="form-step">
            <h2>Categoria</h2>
            <p className="step-sub">Etapa 1 de 3 · Selecione o tipo do problema</p>

            <div className="category-grid">
              {CATEGORIAS.map((c) => (
                <div
                  key={c.id}
                  className={`cat-card ${formData.categoria === c.id ? 'selected' : ''}`}
                  onClick={() => set('categoria', c.id)}
                >
                  <div className="cat-card-icon" style={{ background: c.color }}>
                    <CatIcon cat={c.id} />
                  </div>
                  <div className="cat-card-label">{c.label}</div>
                </div>
              ))}
            </div>

            <div className="step-nav">
              <button className="btn btn-outline" onClick={() => navigate('/home')}>Cancelar</button>
              <button className="btn btn-primary" onClick={next}>Próximo</button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="form-step">
            <h2>Descrição</h2>
            <p className="step-sub">Etapa 2 de 3 · Conte o que está acontecendo</p>

            <div className="form-group">
              <label className="form-label">Título</label>
              <input
                className="form-input"
                value={formData.titulo}
                onChange={(e) => set('titulo', e.target.value)}
                placeholder="Ex.: Buraco grande na esquina"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Descrição</label>
              <textarea
                className="form-textarea"
                value={formData.descricao}
                onChange={(e) => set('descricao', e.target.value)}
                placeholder="Descreva o problema com detalhes..."
              />
            </div>

            <div className="step-nav">
              <button className="btn btn-outline" onClick={prev}>Voltar</button>
              <button className="btn btn-primary" onClick={next}>Próximo</button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="form-step">
            <h2>Localização</h2>
            <p className="step-sub">Etapa 3 de 3 · Onde está o problema?</p>

            <button className="btn btn-outline" onClick={pegarLocalizacao} style={{ color: 'var(--primary)', borderColor: 'var(--primary)', marginBottom: 16 }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/><line x1="22" y1="12" x2="18" y2="12"/><line x1="6" y1="12" x2="2" y2="12"/><line x1="12" y1="6" x2="12" y2="2"/><line x1="12" y1="22" x2="12" y2="18"/><circle cx="12" cy="12" r="3"/>
              </svg>
              {formData.lat ? 'Localização capturada ✓' : 'Usar localização atual'}
            </button>

            <div className="form-group">
              <label className="form-label">Endereço</label>
              <input
                className="form-input"
                value={formData.endereco}
                onChange={(e) => set('endereco', e.target.value)}
                placeholder="Rua, número, complemento"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Bairro</label>
              <input
                className="form-input"
                value={formData.bairro}
                onChange={(e) => set('bairro', e.target.value)}
                placeholder="Ex.: Vila Madalena"
              />
            </div>

            <div className="step-nav">
              <button className="btn btn-outline" onClick={prev}>Voltar</button>
              <button className="btn btn-primary" onClick={submit} disabled={enviando}>
                {enviando ? 'Publicando...' : 'Publicar'}
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  )
}
