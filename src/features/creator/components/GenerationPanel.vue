<script setup lang="ts">
import { ref } from 'vue'
import type { Component } from 'vue'
import {
  AppstoreAddOutlined,
  CloseOutlined,
  DeleteOutlined,
  DownOutlined,
  DownloadOutlined,
  EyeOutlined,
  InboxOutlined,
  PictureOutlined,
  PlusOutlined,
  SearchOutlined,
  SoundOutlined,
  VideoCameraOutlined,
} from '@ant-design/icons-vue'
import { creatorFilters, generatorTools } from '@/constants/creator'
import type { GeneratorToolKey } from '@/constants/creator'

const emit = defineEmits<{
  demo: [message: string]
  submit: []
}>()

const activeTool = ref<GeneratorToolKey>('image')
const searchKeyword = ref('')
const showProjectAssets = ref(false)
const showBatchActions = ref(false)

const toolIconMap = {
  image: PictureOutlined,
  variation: AppstoreAddOutlined,
  video: VideoCameraOutlined,
  'reference-video': VideoCameraOutlined,
  'video-edit': AppstoreAddOutlined,
  'lip-sync': EyeOutlined,
  audio: SoundOutlined,
} satisfies Record<GeneratorToolKey, Component>
</script>

<template>
  <section class="flex min-h-11 items-center justify-between gap-4 border-b border-[#e8ebf2] bg-white px-9 text-sm max-lg:flex-col max-lg:items-stretch max-md:px-4">
    <label class="inline-flex items-center gap-2 text-[#343b48]">
      <a-checkbox v-model:checked="showProjectAssets" />
      查看项目素材
    </label>

    <div class="flex flex-wrap items-center justify-end gap-3 text-[#2b313d]">
      <button
        class="inline-flex h-8 items-center gap-1 rounded-md px-2 hover:bg-[#f3f5fb]"
        type="button"
        v-show="!showBatchActions"
        :aria-expanded="showBatchActions"
        @click="showBatchActions = true"
      >
        <AppstoreAddOutlined />
        批量操作
      </button>

      <span v-show="!showBatchActions" class="h-5 w-px bg-[#dfe3ee]"></span>

      <button
        v-for="filter in creatorFilters"
        :key="filter"
        v-show="!showBatchActions"
        class="inline-flex h-8 items-center gap-1 rounded-md px-2 hover:bg-[#f3f5fb]"
        type="button"
        @click="emit('demo', `${filter}筛选可接入素材查询条件`)"
      >
        {{ filter }}
        <DownOutlined v-if="filter === '全部'" class="text-xs" />
      </button>

      <a-input
        v-show="!showBatchActions"
        v-model:value="searchKeyword"
        class="creator-search"
        style="width: 128px; min-width: 128px"
        placeholder="搜索"
        allow-clear
      >
        <template #prefix>
          <SearchOutlined />
        </template>
      </a-input>

      <div v-show="showBatchActions" class="flex flex-wrap items-center gap-2">
        <button 
         class="inline-flex h-8 items-center gap-1 rounded-md px-2 hover:bg-[#f3f5fb]"
         type="button">移动到文件夹
        </button>
        <button 
          class="inline-flex h-8 items-center gap-1 rounded-md px-2 hover:bg-[#f3f5fb]"
          type="button">
          <DownloadOutlined />
          下载
        </button>
        <button 
          class="inline-flex h-8 items-center gap-1 rounded-md px-2 hover:bg-[#f3f5fb]"
          type="button" 
          @click="showBatchActions = false">
          <CloseOutlined />
          取消选择
        </button>
      </div>
    </div>
  </section>

  <section class="grid min-h-[320px] place-items-center px-6 py-16 text-center">
    <div>
      <div class="mx-auto grid size-20 place-items-center rounded-lg bg-[#eef1f7] text-4xl text-[#c8cfdd]">
        <InboxOutlined />
      </div>
      <p class="mt-5 text-sm text-[#7b8391]">暂无生成记录，快去创作你的第一个作品吧！</p>
    </div>
  </section>

  <section class="fixed bottom-5 left-1/2 z-20 w-[min(862px,calc(100vw-32px))] -translate-x-1/2 overflow-hidden rounded-lg border border-[#e3e7f0] bg-white shadow-[0_14px_40px_rgba(31,38,51,0.12)]">
    <div class="flex min-h-11 items-center overflow-x-auto border-b border-[#edf0f6] px-4">
      <button
        v-for="tool in generatorTools"
        :key="tool.key"
        class="inline-flex h-11 shrink-0 items-center gap-2 border-b-2 border-transparent px-3 text-sm font-semibold text-[#303746]"
        :class="{ 'border-[#6263ee] text-[#6263ee]': activeTool === tool.key }"
        type="button"
        @click="activeTool = tool.key"
      >
        <component :is="toolIconMap[tool.key]" />
        {{ tool.label }}
      </button>

      <button class="ml-auto grid size-9 shrink-0 place-items-center rounded-md text-[#7a8291] hover:bg-[#f3f5fb]" type="button" aria-label="清空">
        <DeleteOutlined />
      </button>
    </div>

    <div class="p-4">
      <div class="flex min-h-28 gap-4">
        <button class="grid size-[60px] shrink-0 place-items-center rounded-lg border border-dashed border-[#d3d8e5] bg-[#f6f7fb] text-2xl text-[#1f2633]" type="button" @click="emit('demo', '素材上传可接入图片、视频和音频文件')">
          <PlusOutlined />
        </button>
        <textarea
          class="min-h-24 flex-1 resize-none border-0 bg-transparent pt-2 text-sm leading-6 text-[#1f2633] outline-none placeholder:text-[#a2a8b5]"
          placeholder="直接描述你想如何调整图片"
        ></textarea>
      </div>

      <div class="mt-4 flex items-center justify-between gap-3 max-md:flex-col max-md:items-stretch">
        <div class="flex flex-wrap gap-2">
          <button class="h-9 rounded-full border border-[#dfe3ee] px-4 text-sm font-medium text-[#323947]" type="button">Nano Banana 2</button>
          <button class="h-9 rounded-full border border-[#dfe3ee] px-4 text-sm font-medium text-[#323947]" type="button">16:9</button>
          <button class="h-9 rounded-full border border-[#dfe3ee] px-4 text-sm font-medium text-[#323947]" type="button">1K</button>
          <button class="h-9 rounded-full border border-[#dfe3ee] px-4 text-sm font-medium text-[#323947]" type="button">4宫格模版</button>
        </div>

        <div class="flex items-center justify-end gap-2">
          <a-button @click="emit('demo', '提示词增强可接入模型优化')">优化</a-button>
          <a-button type="primary" @click="emit('submit')">生成</a-button>
        </div>
      </div>
    </div>
  </section>
</template>
