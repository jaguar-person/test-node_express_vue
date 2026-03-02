<template>
  <input
    :value="value"
    :placeholder="placeholder"
    class="base-input"
    @input="$emit('input', $event.target.value)"
  />
</template>

<script>
export default {
  name: 'BaseInput',
  props: {
    value: String,
    placeholder: String
  }
}
</script>

<style scoped>
.base-input {
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 4px;
}
</style>