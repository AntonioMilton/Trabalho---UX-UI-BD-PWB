import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import AppShell from './components/AppShell'

import Login from './pages/Login'
import Cadastro from './pages/Cadastro'
import Home from './pages/Home'
import Detalhe from './pages/Detalhe'
import NovaOcorrencia from './pages/NovaOcorrencia'
import Mapa from './pages/Mapa'
import Perfil from './pages/Perfil'

function PrivateRoute({ children }) {
  const { usuario, loading } = useAuth()
  if (loading) return null
  if (!usuario) return <Navigate to="/login" replace />
  return <AppShell>{children}</AppShell>
}

function PublicOnly({ children }) {
  const { usuario, loading } = useAuth()
  if (loading) return null
  if (usuario) return <Navigate to="/home" replace />
  return children
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/home" replace />} />
          <Route path="/login" element={<PublicOnly><Login /></PublicOnly>} />
          <Route path="/cadastro" element={<PublicOnly><Cadastro /></PublicOnly>} />

          <Route path="/home" element={<PrivateRoute><Home /></PrivateRoute>} />
          <Route path="/ocorrencia/:id" element={<PrivateRoute><Detalhe /></PrivateRoute>} />
          <Route path="/nova" element={<PrivateRoute><NovaOcorrencia /></PrivateRoute>} />
          <Route path="/mapa" element={<PrivateRoute><Mapa /></PrivateRoute>} />
          <Route path="/perfil" element={<PrivateRoute><Perfil /></PrivateRoute>} />

          <Route path="*" element={<Navigate to="/home" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
