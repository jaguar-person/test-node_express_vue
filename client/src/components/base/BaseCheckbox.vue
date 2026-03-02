<template>
  <input
    type="checkbox"
    :checked="checked"
    @change="$emit('change', $event.target.checked)"
  />
</template>

<script>
export default {
  name: 'BaseCheckbox',
  props: {
    checked: Boolean
  }
}
</script>