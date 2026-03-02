<template>
  <div class="todo-list">
    <TodoItem
      v-for="todo in todos"
      :key="todo._id"
      :todo="todo"
      @toggle="$emit('toggle', $event)"
      @remove="$emit('remove', $event)"
    />
  </div>
</template>

<script>
import TodoItem from "./TodoItem.vue";

export default {
  name: "TodoList",
  components: { TodoItem },

  props: {
    todos: {
      type: Array,
      required: true,
    },
  },
};
</script>

<style scoped>
.todo-list {
  border-top: 1px solid #eee;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
</style>
