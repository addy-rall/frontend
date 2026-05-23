import { createContext, useContext, useState, useEffect, useRef } from 'react'

const AuthContext = createContext(null)

const STORAGE_KEY = 'pathfinder_user'

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

// Dummy user for demo purposes (swap for real Firebase later)
const DUMMY_USER = {
  uid: 'demo-user-001',
  email: 'alex@example.com',
  displayName: 'Alex Morgan',
  photoURL: null,
}

function loadPersistedUser() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

function persistUser(user) {
  try {
    if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
    else localStorage.removeItem(STORAGE_KEY)
  } catch {
    // storage unavailable — fail silently
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => loadPersistedUser())
  const [loading, setLoading] = useState(false)
  // authModal: null | { mode: 'login'|'signup', onSuccess?: fn }
  const [authModal, setAuthModal] = useState(null)

  // Keep localStorage in sync whenever user changes
  useEffect(() => {
    persistUser(user)
  }, [user])

  const login = async (email, password) => {
    setLoading(true)
    await new Promise(r => setTimeout(r, 800))
    const loggedIn = { ...DUMMY_USER, email }
    setUser(loggedIn)
    setLoading(false)
    const cb = authModal?.onSuccess
    setAuthModal(null)
    if (cb) cb(loggedIn)
    return { user: loggedIn }
  }

  const signup = async (email, password, name) => {
    setLoading(true)
    await new Promise(r => setTimeout(r, 900))
    const newUser = { ...DUMMY_USER, email, displayName: name }
    setUser(newUser)
    setLoading(false)
    const cb = authModal?.onSuccess
    setAuthModal(null)
    if (cb) cb(newUser)
    return { user: newUser }
  }

  const logout = async () => setUser(null)

  // onSuccess: optional callback fired after successful auth
  const openLogin  = (onSuccess) => setAuthModal({ mode: 'login',  onSuccess })
  const openSignup = (onSuccess) => setAuthModal({ mode: 'signup', onSuccess })
  const closeAuth  = () => setAuthModal(null)

  return (
    <AuthContext.Provider value={{
      user, loading,
      authModal,          // full object { mode, onSuccess }
      login, signup, logout,
      openLogin, openSignup, closeAuth,
    }}>
      {children}
    </AuthContext.Provider>
  )
}
