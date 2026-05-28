import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

export default function Login() {
  const navigate = useNavigate()
  const { login } = useAuth()

  const [email, setEmail] = useState('ana@cityalert.com')
  const [senha, setSenha] = useState('senha123')
  const [erro, setErro] = useState('')
  const [carregando, setCarregando] = useState(false)

  async function onSubmit(e) {
    e.preventDefault()
    setErro('')
    setCarregando(true)
    try {
      await login(email, senha)
      navigate('/home')
    } catch (err) {
      const msg = err?.response?.data?.error || 'Não foi possível entrar. Verifique seus dados.'
      setErro(msg)
    } finally {
      setCarregando(false)
    }
  }

  return (
    <div className="auth-screen">
      <div className="auth-page">
        <div className="auth-header">
          <div className="auth-logo">
            <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-7 8-12a8 8 0 1 0-16 0c0 5 8 12 8 12z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
          </div>
          <h1 className="auth-title">CityAlert</h1>
          <p className="auth-tagline">Reporte. Acompanhe. Transforme.</p>
        </div>

        <div className="auth-body">
          <h2>Entrar</h2>

          {erro && <div className="form-error">{erro}</div>}

          <form onSubmit={onSubmit}>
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
                     placeholder="••••••••" required />
            </div>

            <a className="helper-link">Esqueci a senha</a>

            <button type="submit" className="btn btn-primary" disabled={carregando}>
              {carregando ? 'Entrando...' : 'Entrar'}
            </button>
          </form>

          <div className="divider" style={{ margin: '20px 0' }} />

          <Link to="/cadastro" className="form-link">Criar uma nova conta</Link>
        </div>
      </div>
    </div>
  )
}
