import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import {
  validateEmail,
  validateFullName,
  validatePassword,
  validateUsername
} from '../utils/validation'

export default function RegisterPage() {
  const { register, checkUsername, isAuthenticated, isLoading } = useAuth()
  const navigate = useNavigate()

  const [fullName, setFullName] = useState('')
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const [touched, setTouched] = useState({
    fullName: false,
    username: false,
    email: false,
    password: false
  })

  const [usernameTaken, setUsernameTaken] = useState(false)
  const [checkingUser, setCheckingUser] = useState(false)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (!isLoading && isAuthenticated()) {
      navigate('/dashboard', { replace: true })
    }
  }, [isLoading, isAuthenticated, navigate])

  const fullNameErr = validateFullName(fullName)
  const usernameFormatErr = validateUsername(username)
  const emailErr = validateEmail(email)
  const passwordErr = validatePassword(password)

  useEffect(() => {
    if (!username.trim() || usernameFormatErr) {
      setUsernameTaken(false)
      setCheckingUser(false)
      return
    }

    setCheckingUser(true)
    const timer = setTimeout(async () => {
      try {
        const exists = await checkUsername(username)
        setUsernameTaken(exists)
      } catch {
        setUsernameTaken(false)
      } finally {
        setCheckingUser(false)
      }
    }, 400)

    return () => clearTimeout(timer)
  }, [username, usernameFormatErr])

  const usernameErr = usernameFormatErr || (usernameTaken ? 'Username already taken' : '')

  function getBorderClass(fieldTouched, fieldErr, value) {
    if (!fieldTouched && !value) return 'border-gray-300 dark:border-slate-700'
    if (fieldErr) return 'border-red-500'
    return 'border-green-500'
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setTouched({ fullName: true, username: true, email: true, password: true })
    setError('')

    if (fullNameErr || usernameErr || emailErr || passwordErr) return

    setSubmitting(true)
    try {
      await register({ fullName, username, email, password })
      navigate('/dashboard', { replace: true })
    } catch (err) {
      setError(err.message || 'Registration failed')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-8 dark:bg-slate-950">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg dark:bg-slate-900">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Create Account</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Fill in your details to register
        </p>

        {error && (
          <div className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-600 dark:bg-red-950/60 dark:text-red-300">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300">
              Full Name
            </label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value)
                setTouched((prev) => ({ ...prev, fullName: true }))
              }}
              onBlur={() => setTouched((prev) => ({ ...prev, fullName: true }))}
              placeholder="Jane Doe"
              className={`w-full rounded-lg border px-3 py-2 text-sm outline-none dark:bg-slate-950 dark:text-white ${getBorderClass(
                touched.fullName,
                fullNameErr,
                fullName
              )}`}
            />
            {touched.fullName && fullNameErr && (
              <p className="mt-1 text-xs text-red-500">{fullNameErr}</p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300">
              Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value)
                setTouched((prev) => ({ ...prev, username: true }))
              }}
              onBlur={() => setTouched((prev) => ({ ...prev, username: true }))}
              placeholder="jane_doe"
              className={`w-full rounded-lg border px-3 py-2 text-sm outline-none dark:bg-slate-950 dark:text-white ${getBorderClass(
                touched.username,
                usernameErr,
                username
              )}`}
            />
            {checkingUser && (
              <p className="mt-1 text-xs text-slate-500">Checking username...</p>
            )}
            {touched.username && usernameErr && !checkingUser && (
              <p className="mt-1 text-xs text-red-500">{usernameErr}</p>
            )}
            {touched.username && !usernameErr && !checkingUser && username && (
              <p className="mt-1 text-xs text-green-600">Username is available</p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value)
                setTouched((prev) => ({ ...prev, email: true }))
              }}
              onBlur={() => setTouched((prev) => ({ ...prev, email: true }))}
              placeholder="jane@example.com"
              className={`w-full rounded-lg border px-3 py-2 text-sm outline-none dark:bg-slate-950 dark:text-white ${getBorderClass(
                touched.email,
                emailErr,
                email
              )}`}
            />
            {touched.email && emailErr && (
              <p className="mt-1 text-xs text-red-500">{emailErr}</p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value)
                  setTouched((prev) => ({ ...prev, password: true }))
                }}
                onBlur={() => setTouched((prev) => ({ ...prev, password: true }))}
                placeholder="At least 6 characters"
                className={`w-full rounded-lg border px-3 py-2 pr-14 text-sm outline-none dark:bg-slate-950 dark:text-white ${getBorderClass(
                  touched.password,
                  passwordErr,
                  password
                )}`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute top-1/2 right-3 -translate-y-1/2 text-xs font-medium text-indigo-600 dark:text-indigo-400"
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
            {touched.password && passwordErr && (
              <p className="mt-1 text-xs text-red-500">{passwordErr}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={submitting || checkingUser}
            className="w-full rounded-lg bg-indigo-600 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-60"
          >
            {submitting ? 'Creating account...' : 'Register'}
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-slate-600 dark:text-slate-400">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400">
            Login
          </Link>
        </p>
      </div>
    </div>
  )
}
