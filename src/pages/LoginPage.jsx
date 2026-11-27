import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { validateEmail, validatePassword } from '../utils/validation'

export default function LoginPage() {
  const { login, isAuthenticated, isLoading } = useAuth()
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(true)
  const [showPassword, setShowPassword] = useState(false)
  const [touched, setTouched] = useState({ email: false, password: false })
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (!isLoading && isAuthenticated()) {
      navigate('/dashboard', { replace: true })
    }
  }, [isLoading, isAuthenticated, navigate])

  const emailErr = validateEmail(email)
  const passwordErr = validatePassword(password, true)

  function getBorderClass(fieldTouched, fieldErr, value) {
    if (!fieldTouched && !value) return 'border-gray-300 dark:border-slate-700'
    if (fieldErr) return 'border-red-500'
    return 'border-green-500'
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setTouched({ email: true, password: true })
    setError('')

    if (emailErr || passwordErr) return

    setSubmitting(true)
    try {
      await login({ email, password, rememberMe })
      navigate('/dashboard', { replace: true })
    } catch (err) {
      setError(err.message || 'Login failed')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4 dark:bg-slate-950">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg dark:bg-slate-900">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Sign In</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Login with your account details
        </p>

        {error && (
          <div className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-600 dark:bg-red-950/60 dark:text-red-300">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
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
              placeholder="john@example.com"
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
                placeholder="Enter password"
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

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="h-4 w-4 rounded"
              />
              Remember me
            </label>

            <button
              type="button"
              onClick={() => {
                setEmail('john@example.com')
                setPassword('password123')
                setTouched({ email: true, password: true })
              }}
              className="text-xs font-medium text-indigo-600 hover:underline dark:text-indigo-400"
            >
              Fill demo user
            </button>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-lg bg-indigo-600 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-60"
          >
            {submitting ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-slate-600 dark:text-slate-400">
          Don&apos;t have an account?{' '}
          <Link to="/register" className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400">
            Register
          </Link>
        </p>
      </div>
    </div>
  )
}
