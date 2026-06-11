<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  FolderOpenOutlined,
  MenuFoldOutlined,
  PictureOutlined,
  PlusOutlined,
  SearchOutlined,
  SoundOutlined,
  UploadOutlined,
} from '@ant-design/icons-vue'
import { assetTabs, referenceAssets, referenceAssetTypes } from '@/constants/creator'
import type { AssetTabKey } from '@/constants/creator'

const emit = defineEmits<{
  demo: [message: string]
}>()

const activeTab = ref<AssetTabKey>('role')
const keyword = ref('')
const isCreateOpen = ref(false)
const isFolderAsideCollapsed = ref(false)
const selectedType = ref<(typeof referenceAssetTypes)[number]>('真人角色')

const activeTabConfig = computed(() => {
  return assetTabs.find((tab) => tab.key === activeTab.value) ?? assetTabs[0]
})

const filteredAssets = computed(() => {
  const normalizedKeyword = keyword.value.trim().toLowerCase()

  return referenceAssets.filter((asset) => {
    return asset.tab === activeTab.value && (!normalizedKeyword || asset.name.toLowerCase().includes(normalizedKeyword))
  })
})

function openCreateModal(): void {
  isCreateOpen.value = true
}

function toggleFolderAside(): void {
  isFolderAsideCollapsed.value = !isFolderAsideCollapsed.value
}
</script>

<template>
  <section class="min-h-[calc(100svh-58px)] bg-[#f6f7fb]">
    <div class="border-b border-[#e8ebf2] bg-white px-9 max-md:px-4">
      <div class="flex min-h-14 items-center justify-between gap-4 max-md:flex-col max-md:items-stretch max-md:py-3">
        <div class="flex h-14 items-end gap-8" role="tablist" aria-label="资产类型">
          <button
            v-for="tab in assetTabs"
            :key="tab.key"
            class="h-14 border-b-2 border-transparent px-1 text-sm font-semibold text-[#4e5564]"
            :class="{ 'border-[#6263ee] text-[#6263ee]': activeTab === tab.key }"
            type="button"
            role="tab"
            :aria-selected="activeTab === tab.key"
            @click="activeTab = tab.key"
          >
            {{ tab.label }}
          </button>
        </div>

        <a-input
          v-model:value="keyword"
          class="max-w-[220px] max-md:max-w-none"
          placeholder="按名称搜索"
          allow-clear
        >
          <template #prefix>
            <SearchOutlined />
          </template>
        </a-input>
      </div>
    </div>

    <div
      class="grid max-lg:grid-cols-1"
      :class="isFolderAsideCollapsed ? 'grid-cols-[52px_minmax(0,1fr)]' : 'grid-cols-[236px_minmax(0,1fr)]'"
    >
      <aside
        class="flex min-h-[calc(100svh-114px)] flex-col border-r border-[#e8ebf2] bg-white py-5 transition-all max-lg:min-h-0"
        :class="isFolderAsideCollapsed ? 'px-2' : 'px-4'"
      >
        <div>
          <div
            class="flex min-h-8 items-center gap-3 px-2"
            :class="isFolderAsideCollapsed ? 'justify-center' : 'justify-between'"
            style="margin-bottom: 10px"
          >
            <p
              v-show="!isFolderAsideCollapsed"
              class="flex h-8 items-center text-sm font-semibold text-[#343b48]"
              style="margin: 0; line-height: 1"
            >
              自定义文件夹
            </p>
            <button
              class="grid size-8 shrink-0 place-items-center rounded-md text-[#667085] hover:bg-[#f4f6fb]"
              type="button"
              :aria-expanded="!isFolderAsideCollapsed"
              :aria-label="isFolderAsideCollapsed ? '展开菜单' : '折叠菜单'"
              @click="toggleFolderAside"
            >
              <MenuFoldOutlined class="transition-transform" :class="{ 'rotate-180': isFolderAsideCollapsed }" />
            </button>
          </div>

          <button v-show="!isFolderAsideCollapsed" class="mt-4 h-10 w-full rounded-md bg-[#f1f3ff] px-3 text-left text-sm font-semibold text-[#6263ee]" type="button">
            {{ activeTabConfig.allLabel }}
          </button>
        </div>

        <div v-show="!isFolderAsideCollapsed" style="margin-top: auto">
          <button class="inline-flex h-10 w-full items-center justify-center gap-2 rounded-md border border-dashed border-[#cfd5e3] text-sm font-semibold text-[#4d5666] hover:border-[#6263ee] hover:text-[#6263ee]" type="button" @click="emit('demo', '新建文件夹可接入资产目录 API')">
            <PlusOutlined />
            新建文件夹
          </button>
        </div>
      </aside>

      <main class="min-w-0 px-8 py-6 max-md:px-4">
        <div class="flex min-h-16 items-center border-b border-[#e8ebf2]">
          <h2 class="m-0 text-lg font-extrabold text-[#1f2633]">{{ activeTabConfig.allLabel }}</h2>
        </div>

        <div v-if="activeTab === 'role' || filteredAssets.length > 0" class="mt-12 grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-8 max-sm:grid-cols-1">
          <button
            class="flex aspect-square flex-col items-center justify-center rounded-lg border border-dashed border-[#d5dcec] bg-white text-[#273040] transition hover:border-[#6263ee] hover:shadow-[0_14px_34px_rgba(31,38,51,0.08)]"
            type="button"
            @click="openCreateModal"
          >
            <span class="grid size-[40px] place-items-center rounded-full bg-[#eef0ff] text-[16px] text-[#6263ee]">
              <PlusOutlined />
            </span>
            <span class="mt-8 text-[14px] font-medium">{{ activeTabConfig.actionLabel }}</span>
          </button>

          <article
            v-for="asset in filteredAssets"
            :key="asset.id"
            class="overflow-hidden rounded-lg border border-[#e5e9f2] bg-white shadow-sm"
          >
            <div class="grid aspect-square place-items-center text-[44px] text-[#7064f5]" :style="{ background: asset.previewBackground }">
              <FolderOpenOutlined />
            </div>
            <div class="border-t border-[#eef1f6] px-12 py-4">
              <h3 class="m-0 truncate text-[16px] font-bold text-[#111827]">{{ asset.name }}</h3>
            </div>
          </article>
        </div>

        <div v-else class="grid min-h-[360px] place-items-center text-center">
          <div>
            <div class="mx-auto grid size-20 place-items-center rounded-lg bg-[#eef1f7] text-4xl text-[#c8cfdd]">
              <PictureOutlined />
            </div>
            <p class="mt-5 text-sm text-[#7b8391]">暂无生成记录，快去创作你的第一个作品吧！</p>
          </div>
        </div>
      </main>
    </div>

    <a-modal v-model:open="isCreateOpen" centered :footer="null" width="720px">
      <template #title>
        <span class="text-lg font-bold text-[#1f2633]">{{ activeTabConfig.actionLabel }}</span>
      </template>

      <div class="pt-2 text-[#1f2633]">
        <label class="block text-sm font-bold">
          <span class="text-[#f04438]">*</span>
          多视角拼接图
        </label>
        <p class="m-0 mt-2 text-sm text-[#7a8291]">上传近身或多视角拼图，以提升角色一致性, 图片&lt;= 30MB, 视频&lt;=50M, 15S</p>
        <button class="mt-3 flex min-h-32 w-full flex-col items-center justify-center rounded-lg border border-dashed border-[#cfd5e3] bg-[#f8f9fc] text-sm font-semibold text-[#667085]" type="button" @click="emit('demo', '本地文件和素材库上传入口可接入真实素材选择器')">
          <UploadOutlined class="text-2xl" />
          <span class="mt-2">点击/拖拽图片/视频上传</span>
          <span class="mt-3 flex gap-2">
            <span class="rounded-md bg-white px-3 py-1 shadow-sm">本地文件</span>
            <span class="rounded-md bg-white px-3 py-1 shadow-sm">素材库</span>
          </span>
        </button>

        <div class="mt-5 grid grid-cols-[1fr_auto] items-end gap-3 max-md:grid-cols-1">
          <label class="block text-sm font-bold">
            Seedance 2.0 绑定ID
            <a-input class="mt-2" placeholder="点击申请获得资产ID" />
          </label>
          <a-button @click="emit('demo', '申请资产 ID 可接入资产审核服务')">申请资产ID</a-button>
        </div>

        <div class="mt-5 grid grid-cols-2 gap-4 max-md:grid-cols-1">
          <label class="block text-sm font-bold">
            <span class="text-[#f04438]">*</span>
            角色名称
            <a-input class="mt-2" placeholder="请输入角色名称" />
          </label>
          <div>
            <p class="m-0 text-sm font-bold">
              <span class="text-[#f04438]">*</span>
              类型
            </p>
            <div class="mt-2 flex flex-wrap gap-2">
              <button
                v-for="type in referenceAssetTypes"
                :key="type"
                class="h-9 rounded-md border px-3 text-sm font-semibold"
                :class="selectedType === type ? 'border-[#6263ee] bg-[#eef0ff] text-[#6263ee]' : 'border-[#dfe3ee] text-[#4d5666]'"
                type="button"
                @click="selectedType = type"
              >
                {{ type }}
              </button>
            </div>
          </div>
        </div>

        <label class="mt-5 block text-sm font-bold">
          定位
          <a-input class="mt-2" placeholder="例如：反派 / 治愈系" />
        </label>

        <label class="mt-5 block text-sm font-bold">
          <span class="text-[#f04438]">*</span>
          描述
          <button class="ml-3 rounded-md border border-[#dfe3ee] px-2 py-1 text-xs font-semibold text-[#9aa2b1]" type="button" disabled>根据图片生成描述</button>
          <textarea
            class="mt-2 min-h-24 w-full resize-none rounded-lg border border-[#dfe3ee] bg-white p-3 text-sm leading-6 outline-none focus:border-[#6263ee]"
            placeholder="描述你想要的角色的年龄，性别，外貌，穿着等信息"
          ></textarea>
        </label>

        <div class="mt-5">
          <p class="m-0 text-sm font-bold">语音绑定</p>
          <button class="mt-2 flex min-h-20 w-full flex-col items-center justify-center rounded-lg border border-dashed border-[#cfd5e3] bg-[#f8f9fc] text-sm text-[#667085]" type="button" @click="emit('demo', '语音绑定可接入音频上传和历史素材')">
            <SoundOutlined />
            <span class="mt-1 font-semibold">上传音频</span>
            <span class="text-xs">支持.mp3,.wav格式，时长3-5秒，大小不超过5MB</span>
            <span class="mt-2 flex gap-2">
              <span class="rounded-md bg-white px-3 py-1 shadow-sm">本地上传</span>
              <span class="rounded-md bg-white px-3 py-1 shadow-sm">从历史添加</span>
            </span>
          </button>
        </div>

        <div class="mt-6 flex justify-end gap-3">
          <a-button @click="isCreateOpen = false">取消</a-button>
          <a-button type="primary" @click="isCreateOpen = false">应用</a-button>
        </div>
      </div>
    </a-modal>
  </section>
</template>
