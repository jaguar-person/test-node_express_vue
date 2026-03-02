// Top-level page component that orchestrates loading and managing todo items

<template>
  <TodoLayout>
    <TodoInput @add="addTodo" />

    <TodoList :todos="todos" @toggle="toggleTodo" @remove="removeTodo" />
  </TodoLayout>
</template>

<script>
import TodoLayout from "../components/todo/TodoLayout.vue";
import TodoInput from "../components/todo/TodoInput.vue";
import TodoList from "../components/todo/TodoList.vue";

import API from "@/api";

export default {
  name: "TodoPage",
  components: {
    TodoLayout,
    TodoInput,
    TodoList,
  },

  data() {
    return {
      todos: [],
    };
  },

  async created() {
    const response = await API.getTodos();
    this.todos = response.todos;
    this.$toast.success(response.message);
  },

  methods: {
    async addTodo(text) {
      const response = await API.addTodo({ content: text, completed: false });
      this.todos.push(response.todo);
      this.$toast.success(response.message);
    },

    async toggleTodo(id) {
      const todo = this.todos.find((t) => t._id === id);
      if (todo) todo.completed = !todo.completed;
      const response = await API.toggleTodo(id, todo.completed);
      this.$toast.success(response.message);
    },

    async removeTodo(id) {
      this.todos = this.todos.filter((t) => t._id !== id);
      const response = await API.deleteTodo(id);
      this.$toast.success(response.message);
    },
  },
};
</script>
