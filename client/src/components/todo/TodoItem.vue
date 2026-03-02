// Single todo row with toggle and delete actions

<template>
  <div class="todo-item">
    <BaseCheckbox
      :checked="todo.completed"
      @change="$emit('toggle', todo._id)"
    />

    <span :class="{ completed: todo.completed }">
      {{ todo.content }}
    </span>

    <BaseButton @click="$emit('remove', todo._id)" color="red">
      Delete
    </BaseButton>
  </div>
</template>

<script>
import BaseCheckbox from '../base/BaseCheckbox.vue'
import BaseButton from '../base/BaseButton.vue'


export default {
  name: 'TodoItem',
  components: { BaseCheckbox, BaseButton },

  props: {
    todo: {
      type: Object,
      required: true
    }
  }
}
</script>

<style scoped>

.todo-item {
  display: flex;
  align-items: center;
  padding: 8px;
  justify-content: space-between;
  background-color: #eee;
  border-radius: 4px;
}

.completed {
  text-decoration: line-through;
  opacity: 0.6;
}
</style>