import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

export default function DashboardPage() {
  const { user, logout, fetchCurrentUser } = useAuth()
  const navigate = useNavigate()

  const [refreshing, setRefreshing] = useState(false)
  const [darkMode, setDarkMode] = useState(false)

  function toggleDarkMode() {
    document.documentElement.classList.toggle('dark')
    setDarkMode(!darkMode)
  }

  async function handleRefresh() {
    setRefreshing(true)
    await fetchCurrentUser()
    setRefreshing(false)
  }

  function handleLogout() {
    logout()
    navigate('/login', { replace: true })
  }

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-100 dark:bg-slate-950">
        <p className="text-sm text-slate-600 dark:text-slate-300">Loading profile...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950">
      <nav className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4">
          <h1 className="text-lg font-bold text-slate-900 dark:text-white">
            User Dashboard
          </h1>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleDarkMode}
              className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {darkMode ? 'Light Mode' : 'Dark Mode'}
            </button>

            <button
              type="button"
              onClick={handleRefresh}
              disabled={refreshing}
              className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {refreshing ? 'Refreshing...' : 'Refresh'}
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="rounded-lg bg-red-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-red-700"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-4xl px-4 py-8">
        <div className="rounded-2xl bg-white p-6 shadow-sm sm:p-8 dark:bg-slate-900">
          <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
            <img
              src={user.avatar}
              alt={user.fullName}
              className="h-20 w-20 rounded-full border border-slate-200 object-cover dark:border-slate-700"
            />
            <div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                {user.fullName}
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                @{user.username}
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-950">
              <p className="text-xs text-slate-500 dark:text-slate-400">User ID</p>
              <p className="mt-1 font-medium text-slate-900 dark:text-white">#{user.id}</p>
            </div>

            <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-950">
              <p className="text-xs text-slate-500 dark:text-slate-400">Email</p>
              <p className="mt-1 font-medium text-slate-900 dark:text-white">{user.email}</p>
            </div>

            <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-950">
              <p className="text-xs text-slate-500 dark:text-slate-400">Username</p>
              <p className="mt-1 font-medium text-slate-900 dark:text-white">{user.username}</p>
            </div>

            <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-950">
              <p className="text-xs text-slate-500 dark:text-slate-400">Joined</p>
              <p className="mt-1 font-medium text-slate-900 dark:text-white">
                {new Date(user.createdAt).toLocaleDateString()}
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
