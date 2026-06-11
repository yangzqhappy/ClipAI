<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  LockOutlined,
  MobileOutlined,
  SafetyCertificateOutlined,
  UserOutlined,
} from '@ant-design/icons-vue'
import AuthShell from '@/components/AuthShell.vue'
import { loginTabs } from '@/constants/auth'
import { useAuthActions } from '@/composables/useAuthActions'
import { useCountdowns } from '@/composables/useCountdowns'
import { createSession, isDemoPasswordLogin } from '@/composables/useSession'
import { demoAccount } from '@/constants/session'
import type { LoginTabKey } from '@/types/auth'
import { validateCode, validatePassword, validatePhone, validateRequired } from '@/utils/validators'
import AuthInput from '../components/AuthInput.vue'
import AuthSubmitButton from '../components/AuthSubmitButton.vue'
import CodeButton from '../components/CodeButton.vue'

interface PasswordLoginForm {
  account: string
  password: string
}

interface CodeLoginForm {
  phone: string
  code: string
}

const activeTab = ref<LoginTabKey>('password')
const passwordForm = reactive<PasswordLoginForm>({ account: '', password: '' })
const codeForm = reactive<CodeLoginForm>({ phone: '', code: '' })
const route = useRoute()
const router = useRouter()
const { timers, startCountdown } = useCountdowns(['login'])
const { busyAction, notify, report, runDemo } = useAuthActions()

function redirectAfterLogin(): void {
  const redirect = typeof route.query.redirect === 'string' ? route.query.redirect : '/home'
  router.push(redirect)
}

function sendLoginCode(): void {
  if (!report(validatePhone(codeForm.phone))) {
    return
  }

  startCountdown('login')
  notify.success('验证码已发送，演示模式不会真正发送短信或邮件')
}

async function submitPasswordLogin(): Promise<void> {
  if (!report(validateRequired(passwordForm.account, '账号')) || !report(validatePassword(passwordForm.password))) {
    return
  }

  if (!isDemoPasswordLogin(passwordForm.account, passwordForm.password)) {
    notify.error(`请使用测试账号：${demoAccount.account} / ${demoAccount.password}`)
    return
  }

  createSession(passwordForm.account)
  await runDemo('password-login', '登录成功，正在进入演示工作台')
  redirectAfterLogin()
}

async function submitCodeLogin(): Promise<void> {
  if (!report(validatePhone(codeForm.phone)) || !report(validateCode(codeForm.code))) {
    return
  }

  createSession(codeForm.phone)
  await runDemo('code-login', '验证码登录成功')
  redirectAfterLogin()
}
</script>

<template>
  <AuthShell title="欢迎使用 ClipsAI" show-agreement>
    <a-tabs v-model:activeKey="activeTab" class="auth-tabs" centered>
      <a-tab-pane v-for="item in loginTabs" :key="item.key" :tab="item.tab" />
    </a-tabs>

    <form v-if="activeTab === 'password'" class="grid gap-[15px]" novalidate @submit.prevent="submitPasswordLogin">
      <AuthInput v-model="passwordForm.account" label="账号" autocomplete="username" placeholder="请输入手机号/邮箱/账号">
        <template #prefix>
          <UserOutlined />
        </template>
      </AuthInput>

      <AuthInput
        v-model="passwordForm.password"
        label="密码"
        autocomplete="current-password"
        password
        placeholder="请输入密码"
      >
        <template #prefix>
          <LockOutlined />
        </template>
      </AuthInput>

      <AuthSubmitButton :loading="busyAction === 'password-login'">登 录</AuthSubmitButton>

      <p class="m-0 rounded-lg border border-white/10 bg-white/[0.045] px-3 py-2 text-xs leading-5 text-[#9da0ad]">
        测试账号：{{ demoAccount.account }} / {{ demoAccount.password }}
      </p>
    </form>

    <form v-else class="grid gap-[15px]" novalidate @submit.prevent="submitCodeLogin">
      <AuthInput v-model="codeForm.phone" label="手机号码" autocomplete="tel" placeholder="请输入手机号码" type="tel">
        <template #prefix>
          <MobileOutlined />
        </template>
      </AuthInput>

      <AuthInput v-model="codeForm.code" label="验证码" inputmode="numeric" placeholder="请输入验证码">
        <template #prefix>
          <SafetyCertificateOutlined />
        </template>
        <template #suffix>
          <CodeButton :seconds="timers.login" @send="sendLoginCode" />
        </template>
      </AuthInput>

      <AuthSubmitButton :loading="busyAction === 'code-login'">登 录</AuthSubmitButton>
    </form>

    <div class="mt-3 flex min-h-7 items-center justify-center gap-2 text-[13px] text-[#868692]">
      <RouterLink to="/user/register">快速注册</RouterLink>
      <span aria-hidden="true">|</span>
      <RouterLink to="/user/forget">忘记密码</RouterLink>
    </div>

    <!-- <button
      class="mx-auto mt-4 grid size-11 place-items-center rounded-full border-0 bg-transparent text-[25px] text-[#20c76b] hover:bg-[#20c76b]/10"
      type="button"
      aria-label="微信登录"
      @click="demoOnly('微信登录入口已准备好，可接入后端 OAuth')"
    >
      <WechatFilled />
    </button> -->
  </AuthShell>
</template>
