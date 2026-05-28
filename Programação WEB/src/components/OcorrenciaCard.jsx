import StatusBadge from './StatusBadge'

const CAT_COLORS = {
  via: 'var(--cat-via)',
  iluminacao: 'var(--cat-iluminacao)',
  alagamento: 'var(--cat-alagamento)',
  lixo: 'var(--cat-lixo)',
  arvore: 'var(--cat-arvore)',
  agua: 'var(--cat-agua)',
  seguranca: 'var(--cat-seguranca)',
  outros: 'var(--cat-outros)'
}

const CAT_LABELS = {
  via: 'Via',
  iluminacao: 'Iluminação',
  alagamento: 'Alagamento',
  lixo: 'Lixo',
  arvore: 'Árvore',
  agua: 'Água',
  seguranca: 'Segurança',
  outros: 'Outros'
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
  if (d < 7) return `há ${d} ${d === 1 ? 'dia' : 'dias'}`
  const w = Math.floor(d / 7)
  return `há ${w} ${w === 1 ? 'semana' : 'semanas'}`
}

export default function OcorrenciaCard({ ocorrencia, onClick }) {
  const stripeColor = CAT_COLORS[ocorrencia.categoria] || CAT_COLORS.outros
  const catLabel = CAT_LABELS[ocorrencia.categoria] || 'Outros'
  const votos = Array.isArray(ocorrencia.votos) ? ocorrencia.votos.length : 0

  return (
    <div className="incident-card" onClick={onClick} role="button" tabIndex={0}
         onKeyDown={(e) => { if (e.key === 'Enter') onClick && onClick() }}>
      <div className="incident-card-stripe" style={{ background: stripeColor }} />
      <div className="incident-card-body">
        <div className="incident-card-head">
          <span className="incident-card-title">{ocorrencia.titulo}</span>
          <StatusBadge status={ocorrencia.status} />
        </div>
        <div className="incident-card-meta">
          <span className={`category-badge ${ocorrencia.categoria}`}>{catLabel}</span>
          {ocorrencia.bairro && <span>· {ocorrencia.bairro}</span>}
        </div>
        <div className="incident-card-footer">
          <span>{timeAgo(ocorrencia.createdAt)}</span>
          <span className="incident-card-votes">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 10v12"/>
              <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H7"/>
            </svg>
            {votos}
          </span>
        </div>
      </div>
    </div>
  )
}
