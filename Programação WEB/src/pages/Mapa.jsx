import { useEffect, useMemo, useState } from 'react'
import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet'
import L from 'leaflet'
import Header from '../components/Header'
import StatusBadge from '../components/StatusBadge'
import { ocorrenciasAPI } from '../api/client'

delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png'
})

const CAT_COLORS = {
  via: '#EF4444',
  iluminacao: '#F59E0B',
  alagamento: '#3B82F6',
  lixo: '#10B981',
  arvore: '#22C55E',
  agua: '#06B6D4',
  seguranca: '#8B5CF6',
  outros: '#94A3B8'
}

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

export default function Mapa() {
  const [ocorrencias, setOcorrencias] = useState([])
  const [loading, setLoading] = useState(true)
  const [erro, setErro] = useState('')
  const [categoria, setCategoria] = useState('todos')

  useEffect(() => {
    let alive = true
    setLoading(true)
    ocorrenciasAPI.listar()
      .then((d) => { if (alive) setOcorrencias(d) })
      .catch((e) => { if (alive) setErro(e?.response?.data?.error || 'Falha ao carregar') })
      .finally(() => { if (alive) setLoading(false) })
    return () => { alive = false }
  }, [])

  const filtradas = useMemo(() => {
    return ocorrencias
      .filter((o) => typeof o.lat === 'number' && typeof o.lng === 'number')
      .filter((o) => categoria === 'todos' || o.categoria === categoria)
  }, [ocorrencias, categoria])

  return (
    <>
      <Header title="Mapa de Ocorrências" />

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

      <div className="map-view">
        {erro && (
          <div style={{ position: 'absolute', top: 12, left: 12, right: 12, zIndex: 5 }} className="form-error">
            {erro}
          </div>
        )}
        <MapContainer
          center={[-23.5505, -46.6333]}
          zoom={13}
          style={{ height: '100%', width: '100%' }}
          scrollWheelZoom
        >
          <TileLayer
            attribution='© OpenStreetMap'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {filtradas.map((o) => (
            <CircleMarker
              key={o.id}
              center={[o.lat, o.lng]}
              radius={12}
              pathOptions={{
                color: 'white',
                weight: 2,
                fillColor: CAT_COLORS[o.categoria] || CAT_COLORS.outros,
                fillOpacity: 0.85
              }}
            >
              <Popup>
                <div style={{ minWidth: 160 }}>
                  <strong>{o.titulo}</strong>
                  <div style={{ marginTop: 6 }}>
                    <StatusBadge status={o.status} />
                  </div>
                  {o.bairro && <div style={{ marginTop: 6, fontSize: 12, color: '#64748B' }}>{o.bairro}</div>}
                </div>
              </Popup>
            </CircleMarker>
          ))}
        </MapContainer>
      </div>
    </>
  )
}
