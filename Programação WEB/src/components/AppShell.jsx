import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import BottomNav from './BottomNav'

export default function AppShell({ children }) {
  const location = useLocation()
  const navigate = useNavigate()
  const { usuario } = useAuth()

  const isActive = (path) =>
    location.pathname === path || location.pathname.startsWith(path + '/')

  const iniciais = (usuario?.nome || 'U')
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="sidebar-brand" onClick={() => navigate('/home')}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22s8-7 8-12a8 8 0 1 0-16 0c0 5 8 12 8 12z"/>
            <circle cx="12" cy="10" r="3"/>
          </svg>
          <span className="sidebar-brand-name">CityAlert</span>
        </div>

        <nav className="sidebar-nav">
          <button
            className={`sidebar-item ${isActive('/home') ? 'active' : ''}`}
            onClick={() => navigate('/home')}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
              <polyline points="9 22 9 12 15 12 15 22"/>
            </svg>
            <span>Início</span>
          </button>

          <button
            className={`sidebar-item ${isActive('/mapa') ? 'active' : ''}`}
            onClick={() => navigate('/mapa')}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/>
              <line x1="9" y1="3" x2="9" y2="18"/>
              <line x1="15" y1="6" x2="15" y2="21"/>
            </svg>
            <span>Mapa</span>
          </button>

          <button className="sidebar-item" disabled style={{ opacity: 0.4, cursor: 'default' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/>
              <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>
            </svg>
            <span>Alertas</span>
          </button>

          <button
            className={`sidebar-item ${isActive('/perfil') ? 'active' : ''}`}
            onClick={() => navigate('/perfil')}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
            <span>Perfil</span>
          </button>
        </nav>

        <div className="sidebar-footer">
          <button className="btn btn-primary sidebar-new-btn" onClick={() => navigate('/nova')}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M12 5v14M5 12h14"/>
            </svg>
            Nova Ocorrência
          </button>

          <div className="sidebar-user" onClick={() => navigate('/perfil')}>
            <div className="avatar small">{iniciais}</div>
            <div className="sidebar-user-info">
              <div className="sidebar-user-name">{usuario?.nome || 'Usuário'}</div>
              <div className="sidebar-user-email">{usuario?.email}</div>
            </div>
          </div>
        </div>
      </aside>

      <main className="app-main">
        {children}
        <BottomNav />
      </main>
    </div>
  )
}
