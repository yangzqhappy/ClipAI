<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import {
  CreditCardOutlined,
  GlobalOutlined,
  InboxOutlined,
  LogoutOutlined,
  RocketOutlined,
  UserOutlined,
} from '@ant-design/icons-vue'
import type { SessionUser } from '@/types/auth'

const props = defineProps<{
  user: SessionUser | null
}>()

const emit = defineEmits<{
  demo: [message: string]
  logout: []
}>()

const router = useRouter()

const avatarLetter = computed(() => props.user?.displayName.slice(0, 1).toUpperCase() ?? 'D')

function goHome(): void {
  router.push('/home')
}

function handleMenuClick({ key }: { key: string }): void {
  if (key === 'logout') {
    emit('logout')
    return
  }

  emit('demo', '个人中心可接入账号资料、账单和安全设置')
}
</script>

<template>
  <header class="sticky top-0 z-30 border-b border-[#eceef4] bg-white/95 backdrop-blur">
    <div class="flex h-[58px] min-w-0 items-center justify-between px-9 max-md:px-4">
      <div class="flex min-w-0 flex-1 items-center gap-4">
        <button
          class="inline-flex shrink-0 items-center gap-2.5 text-[25px] font-extrabold text-[#222633] hover:text-[#222633] max-sm:text-xl"
          type="button"
          aria-label="ClipsAI home"
          @click="goHome"
        >
          <span class="brand-mark" aria-hidden="true">
            <RocketOutlined />
          </span>
          <span>ClipsAI</span>
        </button>

        <slot name="context"></slot>
      </div>

      <div class="flex shrink-0 items-center gap-3">
        <a-button class="workspace-language" shape="round" size="small" @click="emit('demo', '语言切换可接入 i18n 配置')">
          <template #icon>
            <GlobalOutlined />
          </template>
          简体中文
        </a-button>

        <button
          class="grid size-8 place-items-center rounded-full text-[#1d2430] hover:bg-[#f3f5fb]"
          type="button"
          aria-label="收件箱"
          @click="emit('demo', '消息收件箱可接入系统通知')"
        >
          <InboxOutlined />
        </button>

        <button
          class="inline-flex h-8 items-center gap-2 rounded-full bg-[#f4f6fc] px-3 text-sm font-semibold text-[#5d60de] hover:bg-[#eef0fb]"
          type="button"
          @click="emit('demo', '充值入口可接入支付和额度套餐')"
        >
          <CreditCardOutlined />
          <span>0</span>
          <span class="h-4 w-px bg-[#d8dce8]"></span>
          <span>充值</span>
        </button>

        <a-dropdown trigger="click">
          <button
            class="grid size-9 place-items-center rounded-full bg-[#6263ee] text-sm font-bold text-white shadow-[0_6px_16px_rgba(98,99,238,0.28)]"
            type="button"
            :aria-label="`当前用户 ${user?.displayName ?? 'Demo Creator'}`"
          >
            {{ avatarLetter }}
          </button>
          <template #overlay>
            <a-menu @click="handleMenuClick">
              <a-menu-item key="profile">
                <UserOutlined />
                个人中心
              </a-menu-item>
              <a-menu-item key="logout">
                <LogoutOutlined />
                退出登录
              </a-menu-item>
            </a-menu>
          </template>
        </a-dropdown>
      </div>
    </div>
  </header>
</template>
