import { useNavigate } from 'react-router-dom'

export default function Header({ title, brand, showBack, right }) {
  const navigate = useNavigate()

  return (
    <div className="header">
      {showBack && (
        <button className="back-btn" onClick={() => navigate(-1)} aria-label="Voltar">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
        </button>
      )}
      {brand ? <span className="brand">{brand}</span> : <h1>{title}</h1>}
      {right && <div className="header-actions">{right}</div>}
    </div>
  )
}
