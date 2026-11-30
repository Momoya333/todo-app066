<template>
  <q-page class="q-pa-md" style="max-width: 820px; margin: 0 auto">
    <div class="text-h5 q-mb-md">สรุปความคืบหน้าและข้อมูลผู้ใช้</div>

    <div class="row q-col-gutter-md q-mb-md">
      <div class="col-12 col-sm-4">
        <q-card class="q-pa-md">
          <div class="text-caption text-grey-7">งานทั้งหมด</div>
          <div class="text-h4 text-primary">{{ store.totalCount }}</div>
        </q-card>
      </div>
      <div class="col-12 col-sm-4">
        <q-card class="q-pa-md">
          <div class="text-caption text-grey-7">เสร็จแล้ว</div>
          <div class="text-h4 text-positive">{{ store.completedCount }}</div>
        </q-card>
      </div>
      <div class="col-12 col-sm-4">
        <q-card class="q-pa-md">
          <div class="text-caption text-grey-7">ค้างอยู่</div>
          <div class="text-h4 text-warning">{{ store.pendingCount }}</div>
        </q-card>
      </div>
    </div>

    <q-card class="q-pa-md q-mb-md">
      <div class="text-subtitle2 q-mb-xs">ความคืบหน้ารวม: {{ store.completionRate }}%</div>
      <q-linear-progress :value="store.completionRate / 100" size="14px" rounded color="positive" />
    </q-card>

    <q-card class="q-pa-md">
      <div class="text-subtitle2 q-mb-xs">ข้อมูลผู้ใช้งานปัจจุบัน</div>
      <div>ชื่อ: {{ store.user?.name || '-' }}</div>
      <div>Username: {{ store.user?.username || '-' }}</div>
    </q-card>
  </q-page>
</template>

<script setup>
import { useTodoStore } from '../stores/todo-store'

const store = useTodoStore()
</script>