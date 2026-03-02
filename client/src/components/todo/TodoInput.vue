// Input field and button for creating a new todo

<template>
  <div class="todo-input">
    <BaseInput
      v-model="text"
      placeholder="Add new todo..."
    />
    <BaseButton @click="handleAdd">
      Add
    </BaseButton>
  </div>
</template>

<script>
import BaseInput from '../base/BaseInput.vue'
import BaseButton from '../base/BaseButton.vue'


export default {
  name: 'TodoInput',
  components: { BaseInput, BaseButton },

  data() {
    return {
      text: ''
    }
  },

  methods: {
    handleAdd() {
      if (!this.text.trim()) return
      this.$emit('add', this.text.trim())
      this.text = ''
    }
  }
}
</script>

<style scoped>
.todo-input {
  display: flex;
  gap: 16px;
  margin-bottom: 16px;
}
</style>