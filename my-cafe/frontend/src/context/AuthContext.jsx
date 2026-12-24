import { useEffect, useMemo, useState } from 'react'
import {
  getCurrentUser,
  loginUser,
  registerUser,
} from '../api-routes/auth.api.js'
import { AuthContext } from './auth-context.js'

const TOKEN_KEY = 'cafe_auth_token'
const USER_KEY = 'cafe_auth_user'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(window.localStorage.getItem(USER_KEY))
    } catch {
      return null
    }
  })
  const [loading, setLoading] = useState(Boolean(window.localStorage.getItem(TOKEN_KEY)))

  useEffect(() => {
    const token = window.localStorage.getItem(TOKEN_KEY)
    if (!token) {
      return
    }

    let active = true
    getCurrentUser()
      .then((currentUser) => {
        if (!active) return
        setUser(currentUser)
        window.localStorage.setItem(USER_KEY, JSON.stringify(currentUser))
      })
      .catch(() => {
        if (!active) return
        window.localStorage.removeItem(TOKEN_KEY)
        window.localStorage.removeItem(USER_KEY)
        setUser(null)
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  function saveSession(authData) {
    window.localStorage.setItem(TOKEN_KEY, authData.token)
    window.localStorage.setItem(USER_KEY, JSON.stringify(authData.user))
    setUser(authData.user)
  }

  async function login(credentials) {
    const authData = await loginUser(credentials)
    saveSession(authData)
    return authData.user
  }

  async function register(details) {
    const authData = await registerUser(details)
    saveSession(authData)
    return authData.user
  }

  function logout() {
    window.localStorage.removeItem(TOKEN_KEY)
    window.localStorage.removeItem(USER_KEY)
    setUser(null)
  }

  const value = useMemo(() => ({
    user,
    loading,
    isAuthenticated: Boolean(user),
    login,
    register,
    logout,
  }), [user, loading])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
