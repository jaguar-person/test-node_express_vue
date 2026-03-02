<template>
  <div class="layout">
    <h1>Todo List with Real-Time Updates</h1>
    <slot />
  </div>
</template>

<script>
export default {
  name: 'TodoLayout'
}
</script>

<style scoped>
.layout {
  max-width: 500px;
  margin: 40px auto;
}
</style>