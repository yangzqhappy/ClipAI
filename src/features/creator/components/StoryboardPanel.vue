<script setup lang="ts">
import { ref } from 'vue'
import {
  ArrowLeftOutlined,
  EyeOutlined,
  FileTextOutlined,
  PictureOutlined,
  PlusOutlined,
  UploadOutlined,
} from '@ant-design/icons-vue'
import { storyboardParts, storyboardProjects, storyboardRoles } from '@/constants/creator'
import type { StoryboardProject } from '@/constants/creator'

const emit = defineEmits<{
  demo: [message: string]
}>()

const fallbackProject: StoryboardProject = storyboardProjects[0] ?? {
  id: 'default',
  name: '主角',
  type: '分镜',
  ratio: '9:16',
  status: '已入库',
  previewBackground: 'linear-gradient(135deg, #eef2ff 0%, #f8fafc 50%, #ffffff 100%)',
}

const viewMode = ref<'list' | 'detail'>('list')
const activeProject = ref<StoryboardProject>(fallbackProject)

function openProject(project: StoryboardProject): void {
  activeProject.value = project
  viewMode.value = 'detail'
}
</script>

<template>
  <section class="min-h-[calc(100svh-58px)] bg-[#f6f7fb]">
    <template v-if="viewMode === 'list'">
      <div class="px-9 py-7 max-md:px-4">
        <div class="mb-7 flex items-center gap-4">
          <button class="text-sm font-semibold text-[#4d5666] hover:text-[#6263ee]" type="button" @click="emit('demo', '上传脚本可接入脚本文档解析')">
            上传脚本
          </button>
          <button class="text-sm font-semibold text-[#4d5666] hover:text-[#6263ee]" type="button" @click="emit('demo', '创意生成可接入故事板生成向导')">
            创意生成
          </button>
        </div>

        <div class="grid grid-cols-[repeat(auto-fill,minmax(260px,320px))] gap-6">
          <button
            v-for="project in storyboardProjects"
            :key="project.id"
            class="overflow-hidden rounded-lg border border-[#e5e9f2] bg-white text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(31,38,51,0.08)]"
            type="button"
            @click="openProject(project)"
          >
            <div class="grid aspect-[16/10] place-items-center text-4xl text-[#6263ee]" :style="{ background: project.previewBackground }">
              <FileTextOutlined />
            </div>
            <div class="p-4">
              <h3 class="m-0 flex items-center gap-2 text-lg font-extrabold text-[#1f2633]">
                <span>{{ project.name }}</span>
                <span class="rounded bg-[#eef0ff] px-2 py-0.5 text-xs font-semibold text-[#6263ee]">{{ project.type }}</span>
                <span class="rounded bg-[#f4f6fb] px-2 py-0.5 text-xs font-semibold text-[#6f7787]">{{ project.ratio }}</span>
              </h3>
            </div>
          </button>
        </div>
      </div>
    </template>

    <template v-else>
      <div class="border-b border-[#e8ebf2] bg-white px-9 max-md:px-4">
        <nav class="flex min-h-12 items-center gap-7 text-sm font-semibold text-[#4d5666]" aria-label="故事板步骤">
          <button class="inline-flex items-center gap-2 text-[#1f2633] hover:text-[#6263ee]" type="button" @click="viewMode = 'list'">
            <ArrowLeftOutlined />
            返回
          </button>
          <span class="text-[#6263ee]">上传脚本</span>
          <span>角色场景</span>
          <span>片段生成</span>
        </nav>
      </div>

      <div class="grid grid-cols-[310px_minmax(0,1fr)] gap-0 max-lg:grid-cols-1">
        <aside class="min-h-[calc(100svh-106px)] border-r border-[#e8ebf2] bg-white px-5 py-5 max-lg:min-h-0">
          <h3 class="m-0 text-lg font-extrabold text-[#1f2633]">项目设置</h3>

          <div class="mt-5 rounded-lg bg-[#f1f3ff] px-4 py-3 text-sm font-semibold text-[#6263ee]">
            角色和道具
          </div>
          <button class="mt-3 h-10 w-full rounded-lg border border-[#dfe3ee] text-sm font-semibold text-[#4d5666] hover:border-[#6263ee] hover:text-[#6263ee]" type="button" @click="emit('demo', '旁白设置可接入音色与字幕配置')">
            旁白
          </button>

          <section class="mt-6">
            <div class="flex items-center justify-between">
              <p class="m-0 text-sm font-extrabold text-[#1f2633]">角色</p>
              <span class="text-xs text-[#8a92a2]">仅支持图片资产</span>
            </div>

            <div class="mt-3 grid gap-3">
              <div
                v-for="role in storyboardRoles"
                :key="role"
                class="flex items-center gap-3 rounded-lg border border-[#edf0f6] bg-[#f8f9fc] p-2"
              >
                <div class="grid size-12 place-items-center rounded-md bg-white text-[#6263ee]">
                  <PictureOutlined />
                </div>
                <span class="min-w-0 flex-1 truncate text-sm font-semibold text-[#1f2633]">{{ role }}</span>
                <button class="grid size-8 place-items-center rounded-md text-[#667085] hover:bg-white" type="button" aria-label="预览">
                  <EyeOutlined />
                </button>
              </div>
            </div>
          </section>

          <section class="mt-6">
            <p class="m-0 text-sm font-extrabold text-[#1f2633]">道具</p>
            <div class="mt-3 grid min-h-28 place-items-center rounded-lg bg-[#f8f9fc] text-center text-sm text-[#8a92a2]">
              <div>
                <PictureOutlined class="text-3xl text-[#c8cfdd]" />
                <p class="m-0 mt-2">暂无道具，请添加</p>
              </div>
            </div>
          </section>

          <a-button class="mt-6 w-full" type="primary" @click="emit('demo', '一键生成角色和场景会消耗 20 点额度')">
            一键生成角色和场景 20
          </a-button>
        </aside>

        <main class="min-w-0 px-8 py-5 max-md:px-4">
          <div class="flex items-center justify-between gap-4">
            <div>
              <p class="m-0 text-sm font-semibold text-[#7a8291]">场景预览图</p>
              <h2 class="m-0 mt-2 text-xl font-extrabold text-[#1f2633]">{{ activeProject.name }}</h2>
            </div>
            <a-button @click="emit('demo', '上传脚本会更新 Part 内容')">
              <template #icon>
                <UploadOutlined />
              </template>
              上传脚本
            </a-button>
          </div>

          <div class="mt-5 rounded-lg border border-[#e5e9f2] bg-white p-4">
            <p class="m-0 text-sm font-extrabold text-[#1f2633]">Part内容</p>

            <div class="mt-4 divide-y divide-[#edf0f6]">
              <article
                v-for="part in storyboardParts"
                :key="part.id"
                class="grid grid-cols-[150px_minmax(0,1fr)] gap-4 py-5 first:pt-0 last:pb-0 max-md:grid-cols-1"
              >
                <div>
                  <div class="grid aspect-video place-items-center rounded-lg bg-[#f1f3f8] text-[#6263ee]">
                    <PictureOutlined />
                  </div>
                  <p class="m-0 mt-2 text-sm font-semibold text-[#1f2633]">{{ part.scene }}</p>
                </div>
                <div>
                  <div class="mb-2 flex items-center justify-between gap-3">
                    <h3 class="m-0 text-base font-extrabold text-[#1f2633]">{{ part.title }}</h3>
                    <div class="flex gap-2">
                      <button class="grid size-8 place-items-center rounded-md border border-[#dfe3ee] text-[#667085]" type="button" aria-label="上传图片">
                        <UploadOutlined />
                      </button>
                      <button class="grid size-8 place-items-center rounded-md border border-[#dfe3ee] text-[#667085]" type="button" aria-label="生成图片">
                        <PlusOutlined />
                      </button>
                    </div>
                  </div>
                  <p class="m-0 text-sm leading-7 text-[#4d5666]">{{ part.text }}</p>
                </div>
              </article>
            </div>
          </div>

          <div class="mt-5 flex justify-end">
            <a-button disabled>下一步</a-button>
          </div>
        </main>
      </div>
    </template>
  </section>
</template>
