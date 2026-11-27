import { createContext, useContext, useEffect, useState } from 'react'
import {
  getUserByEmail,
  getUserById,
  getUserByUsername,
  registerUser
} from '../services/authApi'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  async function fetchCurrentUser() {
    const savedId = localStorage.getItem('userId') || sessionStorage.getItem('userId')

    if (!savedId) {
      setUser(null)
      setIsLoading(false)
      return null
    }

    setIsLoading(true)
    try {
      const data = await getUserById(savedId)
      const { password, ...safeUser } = data
      setUser(safeUser)
      return safeUser
    } catch (err) {
      localStorage.removeItem('userId')
      sessionStorage.removeItem('userId')
      setUser(null)
      return null
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchCurrentUser()
  }, [])

  async function checkUsername(username) {
    const cleanName = username.trim()
    if (!cleanName) return false
    const matches = await getUserByUsername(cleanName)
    return matches.length > 0
  }

  async function login({ email, password, rememberMe = true }) {
    setIsLoading(true)
    try {
      const cleanEmail = email.trim().toLowerCase()
      const users = await getUserByEmail(cleanEmail)
      const foundUser = users[0]

      if (!foundUser || foundUser.password !== password) {
        throw new Error('Invalid email or password')
      }

      localStorage.removeItem('userId')
      sessionStorage.removeItem('userId')
      if (rememberMe) {
        localStorage.setItem('userId', String(foundUser.id))
      } else {
        sessionStorage.setItem('userId', String(foundUser.id))
      }

      const { password: pwd, ...safeUser } = foundUser
      setUser(safeUser)
      return safeUser
    } finally {
      setIsLoading(false)
    }
  }

  async function register({ username, email, password, fullName }) {
    setIsLoading(true)
    try {
      const cleanUsername = username.trim()
      const cleanEmail = email.trim().toLowerCase()
      const cleanFullName = fullName.trim()

      const usernameExists = await checkUsername(cleanUsername)
      if (usernameExists) {
        throw new Error('Username is already taken')
      }

      const emailMatches = await getUserByEmail(cleanEmail)
      if (emailMatches.length > 0) {
        throw new Error('Email is already registered')
      }

      const newUser = await registerUser({
        username: cleanUsername,
        email: cleanEmail,
        password,
        fullName: cleanFullName,
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(cleanFullName)}&background=4f46e5&color=fff`,
        createdAt: new Date().toISOString()
      })

      localStorage.setItem('userId', String(newUser.id))
      const { password: pwd, ...safeUser } = newUser
      setUser(safeUser)
      return safeUser
    } finally {
      setIsLoading(false)
    }
  }

  function logout() {
    localStorage.removeItem('userId')
    sessionStorage.removeItem('userId')
    setUser(null)
  }

  function isAuthenticated() {
    const savedId = localStorage.getItem('userId') || sessionStorage.getItem('userId')
    return Boolean(user && savedId)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        register,
        logout,
        isAuthenticated,
        fetchCurrentUser,
        checkUsername
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
