import { api } from '../boot/axios'

export const authService = {
  async login(username, password) {
    const res = await api.get('/users')
    const list = Array.isArray(res.data) ? res.data : []
    const found = list.find(
      (u) => String(u.username) === String(username) && String(u.password) === String(password)
    )
    if (!found) {
      throw new Error('Username หรือ Password ไม่ถูกต้อง')
    }
    const safeUser = { ...found }
    delete safeUser.password
    return {
      user: safeUser,
      token: `lab8_token_${btoa(String(safeUser.id))}`
    }
  }
}

export const todoService = {
  async fetchAll() {
    const res = await api.get('/todos')
    return Array.isArray(res.data) ? res.data : []
  },
  async create(payload) {
    const res = await api.post('/todos', {
      title: payload.title,
      priority: payload.priority || 'medium',
      completed: false
    })
    return res.data
  },
  async update(id, updates) {
    const res = await api.put(`/todos/${id}`, updates)
    return res.data
  },
  async remove(id) {
    await api.delete(`/todos/${id}`)
    return id
  }
}