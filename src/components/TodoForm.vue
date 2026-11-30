<!-- <template>
    <div class="q-pa-md">
        <q-input v-model="text" label="สิ่งที่ต้องทำ"></q-input> 
        <q-select v-model="priority" 
        :options="['High', 'Medium', 'Low']" 
        label="ความสำคัญ"></q-select>
        <div>
            <q-btn label="Add" color="primary" @click="submitForm"></q-btn>
            <q-btn label="Reset" color="grey" @click="resetForm" ></q-btn>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue'
const text = ref('')
const priority = ref('Medium')
const emit = defineEmits(['addtodo'])
const submitForm = () => {
  if (!text.value) 
  return
  emit('addtodo', {
    text: text.value,
    priority: priority.value
  })
  resetForm()
}

const resetForm = () => {
  text.value = ''
  priority.value = 'Medium'
}
</script> -->