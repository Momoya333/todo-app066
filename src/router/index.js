import { createRouter, createWebHashHistory } from 'vue-router'
import routes from './routes'
import { useTodoStore } from '../stores/todo-store'

export default function ({ store: pinia }) {
  const Router = createRouter({
    scrollBehavior: () => ({ left: 0, top: 0 }),
    routes,
    history: createWebHashHistory()
  })

  Router.beforeEach((to) => {
    const store = useTodoStore(pinia)
    const requiresAuth = to.matched.some((record) => record.meta.requiresAuth)
    const guestOnly = to.matched.some((record) => record.meta.guestOnly)

    if (requiresAuth && !store.isAuthenticated) {
      return { path: '/login' }
    }
    if (guestOnly && store.isAuthenticated) {
      return { path: '/tasks' }
    }
    return true
  })

  return Router
}