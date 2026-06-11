<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ArrowLeftOutlined } from '@ant-design/icons-vue'
import AppTopNav from '@/components/AppTopNav.vue'
import AssetManagementPanel from '@/features/creator/components/AssetManagementPanel.vue'
import GenerationPanel from '@/features/creator/components/GenerationPanel.vue'
import StoryboardPanel from '@/features/creator/components/StoryboardPanel.vue'
import { creatorSections } from '@/constants/creator'
import type { CreatorSectionKey } from '@/constants/creator'
import { clearSession, readSession } from '@/composables/useSession'
import { useAuthActions } from '@/composables/useAuthActions'

const router = useRouter()
const route = useRoute()
const { demoOnly, notify } = useAuthActions()
const user = ref(readSession())
const activeSection = ref<CreatorSectionKey>('generate')

const projectName = computed(() => {
  const routeName = route.query.name
  return typeof routeName === 'string' && routeName.trim() ? routeName : 'yangzhiqiang'
})

function logout(): void {
  clearSession()
  router.push('/user/login')
}

function backHome(): void {
  router.push('/home')
}

function submitGeneration(): void {
  notify.info('演示版已保留生成入口，可接入你的 AI 生成接口')
}
</script>

<template>
  <div class="min-h-svh bg-[#f4f5f8] text-[#1f2633]">
    <AppTopNav :user="user" @demo="demoOnly" @logout="logout">
      <template #context>
        <div class="hidden h-7 w-px bg-[#e3e6ee] md:block"></div>
        <button
          class="hidden min-w-0 items-center gap-2 rounded-md px-2 py-1 text-sm font-semibold text-[#252b36] hover:bg-[#f2f4fb] md:inline-flex"
          type="button"
          @click="backHome"
        >
          <ArrowLeftOutlined />
          <span class="truncate">{{ projectName }}</span>
        </button>

        <nav class="ml-4 hidden rounded-md bg-[#f5f6fb] p-1 md:flex" aria-label="项目功能">
          <button
            v-for="section in creatorSections"
            :key="section.key"
            class="h-8 rounded px-5 text-sm font-semibold text-[#4e5564] transition hover:bg-white"
            :class="{ 'bg-white text-[#6263ee] shadow-sm': activeSection === section.key }"
            type="button"
            @click="activeSection = section.key"
          >
            {{ section.label }}
          </button>
        </nav>
      </template>
    </AppTopNav>

    <nav class="flex overflow-x-auto border-b border-[#e8ebf2] bg-white px-4 md:hidden" aria-label="项目功能">
      <button
        v-for="section in creatorSections"
        :key="section.key"
        class="h-11 shrink-0 border-b-2 border-transparent px-4 text-sm font-semibold text-[#4e5564]"
        :class="{ 'border-[#6263ee] text-[#6263ee]': activeSection === section.key }"
        type="button"
        @click="activeSection = section.key"
      >
        {{ section.label }}
      </button>
    </nav>

    <main
      class="relative min-h-[calc(100svh-58px)]"
      :class="activeSection === 'generate' ? 'pb-72' : 'pb-8'"
    >
      <GenerationPanel
        v-if="activeSection === 'generate'"
        @demo="demoOnly"
        @submit="submitGeneration"
      />
      <AssetManagementPanel
        v-else-if="activeSection === 'assets'"
        @demo="demoOnly"
      />
      <StoryboardPanel
        v-else
        @demo="demoOnly"
      />
    </main>
  </div>
</template>
