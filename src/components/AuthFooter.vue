<script setup lang="ts">
import { footerLinks } from '@/constants/auth'

defineEmits<{
  demo: [message: string]
}>()
</script>

<template>
  <footer
    class="mt-auto w-full max-w-[494px] border-t border-white/70 pt-4 text-center text-xs leading-7 text-[#858591] max-sm:text-[11px]"
  >
    <nav class="flex flex-wrap justify-center gap-x-2" aria-label="页脚链接">
      <a
        v-for="(link, index) in footerLinks"
        :key="link"
        class="text-[#92929f] hover:text-[#b8b8c4]"
        href="#"
        @click.prevent="$emit('demo', `${link} 页面可在这里接入`)"
      >
        {{ link }}<span v-if="index < footerLinks.length - 1" class="ml-2 text-[#676773]">·</span>
      </a>
    </nav>

    <p class="m-0 mt-2">ClipsAI 2026 © All rights Reserved</p>
  </footer>
</template>
