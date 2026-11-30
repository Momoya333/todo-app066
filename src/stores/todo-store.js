import { defineStore } from 'pinia'
import { authService, todoService } from '../services/api.service'

const STORAGE_KEY = 'lab8_todo_auth_v1'

function loadSavedAuth() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : { user: null, token: '' }
  } catch {
    return { user: null, token: '' }
  }
}

export const useTodoStore = defineStore('todoLab8', {
  state: () => {
    const saved = loadSavedAuth()
    return {
      user: saved.user,
      token: saved.token,
      todos: [],
      loading: false,
      errorMessage: ''
    }
  },
  getters: {
    isAuthenticated: (state) => Boolean(state.token && state.user),
    totalCount: (state) => state.todos.length,
    completedCount: (state) => state.todos.filter((t) => Boolean(t.completed)).length,
    pendingCount: (state) => state.todos.filter((t) => !t.completed).length,
    completionRate() {
      if (this.totalCount === 0) return 0
      return Math.round((this.completedCount / this.totalCount) * 100)
    }
  },
  actions: {
    async login(username, password) {
      this.loading = true
      this.errorMessage = ''
      try {
        const result = await authService.login(username.trim(), password)
        this.user = result.user
        this.token = result.token
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ user: this.user, token: this.token }))
        return true
      } catch (err) {
        this.errorMessage = err?.message || 'เข้าสู่ระบบไม่สำเร็จ'
        return false
      } finally {
        this.loading = false
      }
    },
    logout() {
      this.user = null
      this.token = ''
      this.todos = []
      localStorage.removeItem(STORAGE_KEY)
    },
    async fetchTodos() {
      this.loading = true
      this.errorMessage = ''
      try {
        this.todos = await todoService.fetchAll()
      } catch (err) {
        this.errorMessage = err?.message || 'ดึงรายการงานไม่สำเร็จ'
      } finally {
        this.loading = false
      }
    },
    async addTodo(title, priority = 'medium') {
      if (!title || !title.trim()) return
      this.loading = true
      this.errorMessage = ''
      try {
        const created = await todoService.create({ title: title.trim(), priority })
        this.todos.unshift(created)
      } catch (err) {
        this.errorMessage = err?.message || 'เพิ่มงานไม่สำเร็จ'
      } finally {
        this.loading = false
      }
    },
    async toggleTodo(todo) {
      const nextCompleted = !todo.completed
      try {
        const updated = await todoService.update(todo.id, { ...todo, completed: nextCompleted })
        const idx = this.todos.findIndex((item) => item.id === todo.id)
        if (idx !== -1) this.todos[idx] = updated
      } catch (err) {
        this.errorMessage = err?.message || 'อัปเดตสถานะไม่สำเร็จ'
      }
    },
    async editTodo(todo, newTitle, newPriority) {
      if (!newTitle || !newTitle.trim()) return
      this.loading = true
      this.errorMessage = ''
      try {
        const updated = await todoService.update(todo.id, {
          ...todo,
          title: newTitle.trim(),
          priority: newPriority || todo.priority
        })
        const idx = this.todos.findIndex((item) => item.id === todo.id)
        if (idx !== -1) this.todos[idx] = updated
      } catch (err) {
        this.errorMessage = err?.message || 'แก้ไขงานไม่สำเร็จ'
      } finally {
        this.loading = false
      }
    },
    async deleteTodo(id) {
      this.loading = true
      this.errorMessage = ''
      try {
        await todoService.remove(id)
        this.todos = this.todos.filter((item) => item.id !== id)
      } catch (err) {
        this.errorMessage = err?.message || 'ลบงานไม่สำเร็จ'
      } finally {
        this.loading = false
      }
    }
  }
})