<script setup lang="ts">
withDefaults(
  defineProps<{
    loading?: boolean
  }>(),
  {
    loading: false,
  },
)
</script>

<template>
  <a-button class="auth-primary mt-3" type="primary" block html-type="submit" :loading="loading">
    <slot />
  </a-button>
</template>
