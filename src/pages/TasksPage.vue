<template>
  <q-page class="q-pa-md" style="max-width: 820px; margin: 0 auto">
    <div class="row items-center justify-between q-mb-md">
      <div>
        <div class="text-h5">My List</div>
        <div class="text-caption text-grey-7">
          ผู้ใช้: {{ store.user?.name || store.user?.username }}
        </div>
      </div>
      <q-btn flat icon="refresh" label="รีเฟรช" @click="store.fetchTodos()" :loading="store.loading" />
    </div>

    <q-card class="q-pa-md q-mb-md">
      <q-form @submit.prevent="handleAdd" class="row q-col-gutter-sm items-center">
        <div class="col-12 col-sm-7">
          <q-input v-model="newTitle" label="ชื่องานใหม่" outlined dense />
        </div>
        <div class="col-12 col-sm-3">
          <q-select
            v-model="newPriority"
            :options="priorityOptions"
            emit-value
            map-options
            label="ความสำคัญ"
            outlined
            dense
          />
        </div>
        <div class="col-12 col-sm-2">
          <q-btn type="submit" color="primary" label="เพิ่ม" class="full-width" :loading="store.loading" />
        </div>
      </q-form>
    </q-card>

    <q-banner v-if="store.errorMessage" dense class="bg-red-1 text-negative q-mb-md rounded-borders">
      {{ store.errorMessage }}
    </q-banner>

    <q-list bordered separator class="bg-white rounded-borders">
      <q-item v-for="todo in store.todos" :key="todo.id">
        <q-item-section side>
          <q-checkbox :model-value="Boolean(todo.completed)" @update:model-value="store.toggleTodo(todo)" />
        </q-item-section>

        <q-item-section>
          <q-item-label :class="{ 'text-strike text-grey': todo.completed }">
            {{ todo.title }}
          </q-item-label>
          <q-item-label caption>
            ความสำคัญ: {{ priorityLabel(todo.priority) }}
          </q-item-label>
        </q-item-section>

        <q-item-section side>
          <div class="row q-gutter-xs">
            <q-btn flat dense round icon="edit" color="primary" @click="openEdit(todo)" />
            <q-btn flat dense round icon="delete" color="negative" @click="store.deleteTodo(todo.id)" />
          </div>
        </q-item-section>
      </q-item>

      <q-item v-if="!store.loading && store.todos.length === 0">
        <q-item-section class="text-center text-grey q-pa-md">ยังไม่มีรายการ</q-item-section>
      </q-item>
    </q-list>

    <q-dialog v-model="editDialog">
      <q-card style="min-width: 340px" class="q-pa-md">
        <div class="text-subtitle1 q-mb-sm">แก้ไขรายการ</div>
        <q-input v-model="editTitle" label="ชื่องาน" outlined dense class="q-mb-sm" />
        <q-select
          v-model="editPriority"
          :options="priorityOptions"
          emit-value
          map-options
          label="ความสำคัญ"
          outlined
          dense
          class="q-mb-md"
        />
        <div class="row justify-end q-gutter-sm">
          <q-btn flat label="ยกเลิก" v-close-popup />
          <q-btn color="primary" label="บันทึก" @click="saveEdit" />
        </div>
      </q-card>
    </q-dialog>
  </q-page>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { useTodoStore } from '../stores/todo-store'

const store = useTodoStore()

const newTitle = ref('')
const newPriority = ref('medium')

const editDialog = ref(false)
const editingItem = ref(null)
const editTitle = ref('')
const editPriority = ref('medium')

const priorityOptions = [
  { label: 'ต่ำ', value: 'low' },
  { label: 'กลาง', value: 'medium' },
  { label: 'สูง', value: 'high' }
]

function priorityLabel(val) {
  return priorityOptions.find((o) => o.value === val)?.label || 'กลาง'
}

async function handleAdd() {
  if (!newTitle.value.trim()) return
  await store.addTodo(newTitle.value, newPriority.value)
  newTitle.value = ''
}

function openEdit(todo) {
  editingItem.value = todo
  editTitle.value = todo.title
  editPriority.value = todo.priority || 'medium'
  editDialog.value = true
}

async function saveEdit() {
  if (!editingItem.value || !editTitle.value.trim()) return
  await store.editTodo(editingItem.value, editTitle.value, editPriority.value)
  editDialog.value = false
  editingItem.value = null
}

onMounted(() => {
  store.fetchTodos()
})
</script>