<template>
  <TodoPage />
</template>

<script>
import Vue from "vue";
import TodoPage from './pages/TodoPage.vue'
import Toast from "vue-toastification";
import "vue-toastification/dist/index.css";

// Register toast notifications plugin and render the Todo page as the root view

Vue.use(Toast);

export default {
  name: 'App',
  components: {
    TodoPage
  }
}
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
}
</style>
