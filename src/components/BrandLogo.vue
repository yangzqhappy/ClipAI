<script setup lang="ts">
import { RocketOutlined } from '@ant-design/icons-vue'

defineEmits<{
  demo: [message: string]
}>()
</script>

<template>
  <a
    class="inline-flex min-h-10 items-center gap-2.5 text-[25px] font-extrabold text-white hover:text-white max-sm:text-xl"
    href="/home"
    aria-label="ClipsAI home"
    @click.prevent="$emit('demo', '首页入口已保留，可接入你的产品首页')"
  >
    <span class="brand-mark" aria-hidden="true">
      <RocketOutlined />
    </span>
    <span>ClipsAI</span>
  </a>
</template>
