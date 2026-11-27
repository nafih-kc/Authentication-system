import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:3001'
})

export async function registerUser(userData) {
  const res = await api.post('/users', userData)
  return res.data
}

export async function getUserByEmail(email) {
  const res = await api.get('/users', {
    params: { email }
  })
  return res.data
}

export async function getUserById(id) {
  const res = await api.get(`/users/${id}`)
  return res.data
}

export async function getUserByUsername(username) {
  const res = await api.get('/users', {
    params: { username }
  })
  return res.data
}
