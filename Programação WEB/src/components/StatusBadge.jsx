const LABELS = {
  reportado: 'Reportado',
  em_analise: 'Em análise',
  em_andamento: 'Em andamento',
  resolvido: 'Resolvido'
}

export default function StatusBadge({ status }) {
  const label = LABELS[status] || status
  return <span className={`status-badge ${status}`}>{label}</span>
}
