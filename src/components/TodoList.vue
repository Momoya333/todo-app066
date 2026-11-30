<!-- <template>
  <q-list separator>
    <q-item 
      v-for="todo in todos" 
      :key="todo.id"
      class="q-my-sm"
      :class="{
        'bg-red': todo.priority === 'High',
        'bg-orange': todo.priority === 'Medium',
        'bg-green': todo.priority === 'Low',
        'text-strike text-grey': todo.completed
      }"
      @click="$emit('change-status', todo.id)"
    >
      <q-item-section>
        <q-item-label>{{ todo.text }}</q-item-label>
      </q-item-section>

      <q-item-section side>
        <q-item-label>{{ todo.priority }}</q-item-label>
      </q-item-section>

      <q-item-section side>
        <q-icon 
          name="check" 
          :color="todo.completed ? 'primary' : 'grey'" 
        />
      </q-item-section>
    </q-item>
  </q-list>
</template>

<script setup>
defineProps({
  todos: {
    type: Array,
    required: true
  }
})

defineEmits(['change-status'])
</script> -->