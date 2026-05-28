import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

export default function Cadastro() {
  const navigate = useNavigate()
  const { register } = useAuth()

  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [senha2, setSenha2] = useState('')
  const [bairro, setBairro] = useState('')
  const [erro, setErro] = useState('')
  const [carregando, setCarregando] = useState(false)

  async function onSubmit(e) {
    e.preventDefault()
    setErro('')

    if (senha !== senha2) {
      setErro('As senhas não coincidem.')
      return
    }
    if (senha.length < 6) {
      setErro('A senha deve ter no mínimo 6 caracteres.')
      return
    }

    setCarregando(true)
    try {
      await register({ nome, email, senha, bairro })
      navigate('/home')
    } catch (err) {
      const msg = err?.response?.data?.error || 'Não foi possível criar a conta.'
      setErro(msg)
    } finally {
      setCarregando(false)
    }
  }

  return (
    <div className="auth-screen">
      <div className="auth-page">
        <div className="auth-header" style={{ paddingTop: 40, paddingBottom: 24 }}>
          <div className="auth-logo">
            <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-7 8-12a8 8 0 1 0-16 0c0 5 8 12 8 12z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
          </div>
          <h1 className="auth-title">Criar conta</h1>
          <p className="auth-tagline">Faça parte da comunidade</p>
        </div>

        <div className="auth-body">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
            <button
              className="back-btn"
              onClick={() => navigate('/login')}
              aria-label="Voltar"
              style={{ flexShrink: 0 }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 12H5M12 19l-7-7 7-7"/>
              </svg>
            </button>
            <h2 style={{ marginBottom: 0 }}>Cadastro</h2>
          </div>

          <p style={{ color: 'var(--text-muted)', marginBottom: 20, fontSize: 14 }}>
            Ajude a melhorar sua cidade reportando problemas.
          </p>

          {erro && <div className="form-error">{erro}</div>}

          <form onSubmit={onSubmit}>
            <div className="form-group">
              <label className="form-label" htmlFor="nome">Nome completo</label>
              <input id="nome" type="text" className="form-input"
                     value={nome} onChange={(e) => setNome(e.target.value)}
                     placeholder="Ana Costa" required />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="email">E-mail</label>
              <input id="email" type="email" className="form-input"
                     value={email} onChange={(e) => setEmail(e.target.value)}
                     placeholder="seu@email.com" required />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="senha">Senha</label>
              <input id="senha" type="password" className="form-input"
                     value={senha} onChange={(e) => setSenha(e.target.value)}
                     placeholder="Mínimo 6 caracteres" required />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="senha2">Confirmar senha</label>
              <input id="senha2" type="password" className="form-input"
                     value={senha2} onChange={(e) => setSenha2(e.target.value)}
                     placeholder="Repita a senha" required />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="bairro">Bairro</label>
              <input id="bairro" type="text" className="form-input"
                     value={bairro} onChange={(e) => setBairro(e.target.value)}
                     placeholder="Ex.: Vila Madalena" />
            </div>

            <button type="submit" className="btn btn-primary" disabled={carregando}>
              {carregando ? 'Cadastrando...' : 'Cadastrar'}
            </button>
          </form>

          <Link to="/login" className="form-link">Já tenho conta · Entrar</Link>
        </div>
      </div>
    </div>
  )
}
