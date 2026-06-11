<script setup lang="ts">
withDefaults(
  defineProps<{
    seconds?: number
  }>(),
  {
    seconds: 0,
  },
)

defineEmits<{
  send: []
}>()
</script>

<template>
  <button
    class="min-w-[76px] rounded-md border-0 bg-transparent px-1 text-[13px] font-bold text-[#1673c4] disabled:text-[#898995] max-sm:min-w-[70px] max-sm:text-xs"
    type="button"
    :disabled="seconds > 0"
    @click="$emit('send')"
  >
    {{ seconds > 0 ? `${seconds}s` : '发送验证码' }}
  </button>
</template>
