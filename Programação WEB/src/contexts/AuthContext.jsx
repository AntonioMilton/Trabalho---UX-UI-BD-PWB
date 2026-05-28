import { createContext, useContext, useEffect, useState } from 'react'
import { authAPI } from '../api/client'

const AuthContext = createContext(null)

const STORAGE_KEY = 'cityalert_user'

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) setUsuario(JSON.parse(raw))
    } catch (e) {
      console.warn('Não foi possível restaurar usuário', e)
    } finally {
      setLoading(false)
    }
  }, [])

  async function login(email, senha) {
    const u = await authAPI.login(email, senha)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(u))
    setUsuario(u)
    return u
  }

  async function register(payload) {
    const u = await authAPI.register(payload)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(u))
    setUsuario(u)
    return u
  }

  function logout() {
    localStorage.removeItem(STORAGE_KEY)
    setUsuario(null)
  }

  function updateLocalUser(patch) {
    setUsuario((prev) => {
      const next = { ...prev, ...patch }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      return next
    })
  }

  return (
    <AuthContext.Provider value={{ usuario, loading, login, register, logout, updateLocalUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth deve ser usado dentro de AuthProvider')
  return ctx
}
