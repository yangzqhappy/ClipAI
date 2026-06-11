<script setup lang="ts">
import { computed } from 'vue'
import type { MenuProps } from 'ant-design-vue'
import { GlobalOutlined } from '@ant-design/icons-vue'
import { languages } from '@/constants/auth'
import type { LanguageCode, LanguageOption } from '@/types/auth'

const props = defineProps<{
  modelValue: LanguageOption
}>()

const emit = defineEmits<{
  'update:modelValue': [language: LanguageOption]
  select: [language: LanguageOption]
}>()

const activeKey = computed(() => props.modelValue.code)

const handleSelect: MenuProps['onClick'] = ({ key }) => {
  const language = languages.find((item) => item.code === (key as LanguageCode))

  if (!language) {
    return
  }

  emit('update:modelValue', language)
  emit('select', language)
}
</script>

<template>
  <a-dropdown overlay-class-name="language-menu" placement="bottomRight" trigger="click">
    <a-button class="language-trigger" shape="round">
      <GlobalOutlined />
      <span>{{ modelValue.label }}</span>
    </a-button>

    <template #overlay>
      <a-menu :selected-keys="[activeKey]" @click="handleSelect">
        <a-menu-item v-for="language in languages" :key="language.code">
          {{ language.label }}
        </a-menu-item>
      </a-menu>
    </template>
  </a-dropdown>
</template>
