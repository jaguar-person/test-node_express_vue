// Reusable styled button component with optional color and type props

<template>
  <button
    :type="type"
    :class="color == 'red' ? 'base-button red' : 'base-button'"
    @click="$emit('click')"
  >
    <slot />
  </button>
</template>

<script>
export default {
  name: 'BaseButton',
  props: {
    type: {
      type: String,
      default: 'button'
    },
    color: {
      type: String,
      default: 'green'
    }
  }
}
</script>

<style scoped>
.base-button {
  padding: 8px 12px;
  border: none;
  background: #42b983;
  color: white;
  cursor: pointer;
  border-radius: 4px;
}

.red {
    background: #ff4d4f;
}
</style>