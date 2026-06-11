<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import type { UploadProps } from 'ant-design-vue'
import { PlusOutlined, UploadOutlined } from '@ant-design/icons-vue'
import AppTopNav from '@/components/AppTopNav.vue'
import { homeProjects, projectTabs } from '@/constants/home'
import type { HomeProject } from '@/constants/home'
import { clearSession, readSession } from '@/composables/useSession'
import { useAuthActions } from '@/composables/useAuthActions'

const router = useRouter()
const { demoOnly, notify } = useAuthActions()
const user = ref(readSession())
const projects = ref<HomeProject[]>(homeProjects.map((project) => ({ ...project })))
const activeTab = ref<(typeof projectTabs)[number]['key']>('created')
const isCreateModalOpen = ref(false)
const projectName = ref('')
const coverFileName = ref('')

const projectCountLabel = computed(() => `${projects.value.length} 个项目`)

const handleCoverUpload: UploadProps['beforeUpload'] = (file) => {
  coverFileName.value = file.name
  notify.success('封面图已选择，本地演示不会上传文件')
  return false
}

function formatDateTime(date: Date): string {
  const pad = (value: number) => `${value}`.padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`
}

function resetCreateForm(): void {
  projectName.value = ''
  coverFileName.value = ''
}

function openCreateModal(): void {
  resetCreateForm()
  isCreateModalOpen.value = true
}

function closeCreateModal(): void {
  isCreateModalOpen.value = false
}

function saveProject(): void {
  const name = projectName.value.trim()

  if (!name) {
    notify.error('请输入项目名称')
    return
  }

  projects.value.unshift({
    id: crypto.randomUUID(),
    name,
    owner: '我',
    createdAt: formatDateTime(new Date()),
    coverTone: coverFileName.value ? 'soft' : 'blank',
  })

  notify.success('项目已创建')
  closeCreateModal()
}

function openProject(project: HomeProject): void {
  router.push({
    name: 'creator',
    query: {
      memoId: project.id,
      name: project.name,
    },
  })
}

function logout(): void {
  clearSession()
  router.push('/user/login')
}
</script>

<template>
  <div class="min-h-svh bg-[#f7f8fb] text-[#1f2633]">
    <AppTopNav :user="user" @demo="demoOnly" @logout="logout" />

    <main class="px-10 py-11 max-md:px-4 max-md:py-7">
      <section class="flex items-center justify-between gap-4">
        <div>
          <h1 class="m-0 text-[26px] font-extrabold leading-none text-[#1f2633]">项目管理</h1>
        </div>

        <div class="rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#5d6472] shadow-[0_6px_18px_rgba(31,38,51,0.08)]">
          {{ projectCountLabel }}
        </div>
      </section>

      <section class="mt-12">
        <nav class="flex border-b border-[#e4e8f0]" aria-label="项目分类">
          <button
            v-for="tab in projectTabs"
            :key="tab.key"
            class="h-10 min-w-16 border-b-2 border-transparent px-3 text-sm font-semibold text-[#8a92a2]"
            :class="{
              'border-[#6263ee] text-[#6263ee]': activeTab === tab.key,
              'cursor-not-allowed opacity-35': tab.disabled,
            }"
            type="button"
            :disabled="tab.disabled"
            @click="activeTab = tab.key"
          >
            {{ tab.label }}
          </button>
        </nav>

        <div class="mt-8 grid grid-cols-[repeat(auto-fill,minmax(300px,380px))] gap-8 max-sm:grid-cols-1">
          <button
            class="flex aspect-[1.2] min-h-[250px] flex-col items-center justify-center rounded-lg border border-dashed border-[#c9ced8] bg-white text-[#273040] transition hover:border-[#6263ee] hover:shadow-[0_14px_34px_rgba(31,38,51,0.08)]"
            type="button"
            @click="openCreateModal"
          >
            <span class="grid size-14 place-items-center rounded-full border border-[#edf0f5] bg-white text-3xl text-[#718097] shadow-sm">
              <PlusOutlined />
            </span>
            <span class="mt-7 text-xl font-extrabold">创建新项目</span>
          </button>

          <button
            v-for="project in projects"
            :key="project.id"
            class="overflow-hidden rounded-lg border border-[#e4e7ef] bg-white text-left transition hover:-translate-y-0.5 hover:shadow-[0_16px_36px_rgba(31,38,51,0.10)]"
            type="button"
            @click="openProject(project)"
          >
            <div
              class="h-[212px] border-b border-[#eef1f6]"
              :class="project.coverTone === 'soft' ? 'bg-[#f0f3f9]' : 'bg-white'"
            ></div>
            <div class="px-5 py-5">
              <h2 class="m-0 truncate text-lg font-extrabold text-[#111827]">{{ project.name }}</h2>
              <div class="mt-7 flex items-center justify-between gap-4 text-sm text-[#767f91]">
                <div class="flex min-w-0 items-center gap-1">
                  <span>创建人:</span>
                  <span class="grid size-5 place-items-center rounded-full bg-[#6263ee] text-xs font-bold text-white">
                    {{ project.owner }}
                  </span>
                </div>
                <span class="shrink-0">{{ project.createdAt }}</span>
              </div>
            </div>
          </button>
        </div>
      </section>
    </main>

    <a-modal v-model:open="isCreateModalOpen" centered :footer="null" width="522px" @cancel="closeCreateModal">
      <template #title>
        <span class="text-lg font-extrabold text-[#1f2633]">新建项目</span>
      </template>

      <div class="pt-2 text-[#1f2633]">
        <label class="block text-sm font-bold">
          <span class="text-[#f04438]">*</span>
          项目名称
        </label>
        <a-input
          v-model:value="projectName"
          class="mt-2"
          placeholder="输入项目名称..."
          :maxlength="32"
          @press-enter="saveProject"
        />

        <div class="mt-7">
          <label class="block text-sm font-bold">
            <span class="text-[#f04438]">*</span>
            项目成员
          </label>
          <p class="m-0 mt-2 text-sm text-[#778195]">
            当前版本仅限个人使用，如需协作请联系客服开通团队版
          </p>
          <a-select class="mt-3 w-full" disabled value="me">
            <a-select-option value="me">我</a-select-option>
          </a-select>
        </div>

        <div class="mt-7">
          <label class="block text-sm font-bold">
            项目封面
            <span class="ml-1 font-normal text-[#8a92a2]">(选填)</span>
          </label>
          <a-upload accept="image/*" :before-upload="handleCoverUpload" :show-upload-list="false">
            <div
              class="mt-3 flex aspect-video w-full flex-col items-center justify-center rounded-lg border border-dashed border-[#d3d8e5] bg-[#f7f8fb] text-[#8b94a6] hover:border-[#6263ee]"
            >
              <UploadOutlined class="text-2xl" />
              <span class="mt-3 text-sm font-semibold text-[#717b8e]">
                {{ coverFileName || '点击上传封面图' }}
              </span>
              <span class="mt-2 text-xs">建议尺寸 1600x900 (16:9)</span>
            </div>
          </a-upload>
        </div>

        <div class="mt-6 flex justify-end gap-3">
          <a-button @click="closeCreateModal">关闭</a-button>
          <a-button type="primary" @click="saveProject">保存</a-button>
        </div>
      </div>
    </a-modal>
  </div>
</template>
