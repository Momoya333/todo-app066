<template>
  <q-layout view="lHh Lpr lFf">
    <q-header elevated class="bg-primary text-white">
      <q-toolbar>
        <q-toolbar-title>Lab 8 - To-Do Manager</q-toolbar-title>
        <q-btn flat no-caps label="รายการงาน" to="/tasks" />
        <q-btn flat no-caps label="สรุปผล" to="/summary" />
        <q-btn flat no-caps icon="logout" label="ออกจากระบบ" @click="handleLogout" />
      </q-toolbar>
    </q-header>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useTodoStore } from '../stores/todo-store'

const router = useRouter()
const store = useTodoStore()

function handleLogout() {
  store.logout()
  router.push('/login')
}
</script>