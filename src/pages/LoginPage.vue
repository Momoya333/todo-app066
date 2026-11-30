<template>
  <q-page class="flex flex-center bg-grey-2 q-pa-md">
    <q-card class="q-pa-lg" style="width: 100%; max-width: 400px">
      <div class="text-h6 q-mb-xs">เข้าสู่ระบบ</div>
      <!-- <div class="text-caption text-grey-7 q-mb-md">
        บัญชีผู้ใช้เพื่อจัดการรายการ
      </div> -->

      <q-form @submit.prevent="onSubmit" class="q-gutter-md">
        <q-input
          v-model="username"
          label="Username"
          outlined
          dense
          :rules="[(val) => Boolean(val && val.trim()) || 'กรุณากรอก Username']"
        />
        <q-input
          v-model="password"
          label="Password"
          type="password"
          outlined
          dense
          :rules="[(val) => Boolean(val) || 'กรุณากรอก Password']"
        />

        <q-banner v-if="store.errorMessage" dense class="bg-red-1 text-negative rounded-borders">
          {{ store.errorMessage }}
        </q-banner>

        <q-btn
          type="submit"
          color="primary"
          label="เข้าสู่ระบบ"
          class="full-width"
          :loading="store.loading"
        />
      </q-form>

      <q-separator class="q-my-md" />

      <div class="row items-center justify-between">
        <span class="text-caption text-grey-7">บัญชีเทส: admin / 123456</span>
      </div>
    </q-card>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useTodoStore } from '../stores/todo-store'

const router = useRouter()
const store = useTodoStore()

const username = ref('')
const password = ref('')

async function onSubmit() {
  const ok = await store.login(username.value, password.value)
  if (ok) {
    router.push('/tasks')
  }
}
</script>