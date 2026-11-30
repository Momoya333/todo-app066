const routes = [
  {
    path: '/',
    component: () => import('../layouts/MainLayout.vue'),
    children: [
      { path: '', redirect: '/tasks' },
      { path: 'login', component: () => import('../pages/LoginPage.vue'), meta: { guestOnly: true } },
      { path: 'tasks', component: () => import('../pages/TasksPage.vue'), meta: { requiresAuth: true } },
      { path: 'summary', component: () => import('../pages/SummaryPage.vue'), meta: { requiresAuth: true } }
    ]
  },
  {
    path: '/:catchAll(.*)*',
    redirect: '/tasks'
  }
]

export default routes