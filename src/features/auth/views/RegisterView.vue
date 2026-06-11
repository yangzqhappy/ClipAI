<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { LockOutlined, MailOutlined, MobileOutlined, SafetyCertificateOutlined } from '@ant-design/icons-vue'
import AuthShell from '@/components/AuthShell.vue'
import { registerTabs } from '@/constants/auth'
import { useAuthActions } from '@/composables/useAuthActions'
import { useCountdowns } from '@/composables/useCountdowns'
import { createSession } from '@/composables/useSession'
import type { RegisterTabKey } from '@/types/auth'
import { validateCode, validateEmail, validatePassword, validatePhone } from '@/utils/validators'
import AuthInput from '../components/AuthInput.vue'
import AuthSubmitButton from '../components/AuthSubmitButton.vue'
import CodeButton from '../components/CodeButton.vue'
import ReturnToLogin from '../components/ReturnToLogin.vue'

interface PhoneRegisterForm {
  phone: string
  code: string
  password: string
}

interface EmailRegisterForm {
  email: string
  code: string
  password: string
}

const activeTab = ref<RegisterTabKey>('phone')
const phoneForm = reactive<PhoneRegisterForm>({ phone: '', code: '', password: '' })
const emailForm = reactive<EmailRegisterForm>({ email: '', code: '', password: '' })
const router = useRouter()
const { timers, startCountdown } = useCountdowns(['registerPhone', 'registerEmail'])
const { busyAction, notify, report, runDemo } = useAuthActions()

function sendPhoneCode(): void {
  if (!report(validatePhone(phoneForm.phone))) {
    return
  }

  startCountdown('registerPhone')
  notify.success('验证码已发送，演示模式不会真正发送短信')
}

function sendEmailCode(): void {
  if (!report(validateEmail(emailForm.email))) {
    return
  }

  startCountdown('registerEmail')
  notify.success('验证码已发送，演示模式不会真正发送邮件')
}

async function submitPhoneRegister(): Promise<void> {
  if (!report(validatePhone(phoneForm.phone)) || !report(validateCode(phoneForm.code)) || !report(validatePassword(phoneForm.password))) {
    return
  }

  createSession(phoneForm.phone)
  await runDemo('phone-register', '注册成功，已为你创建演示账号')
  router.push('/home')
}

async function submitEmailRegister(): Promise<void> {
  if (!report(validateEmail(emailForm.email)) || !report(validateCode(emailForm.code)) || !report(validatePassword(emailForm.password))) {
    return
  }

  createSession(emailForm.email)
  await runDemo('email-register', '注册成功，已为你创建演示账号')
  router.push('/home')
}
</script>

<template>
  <AuthShell title="欢迎使用 ClipsAI" show-agreement>
    <a-tabs v-model:activeKey="activeTab" class="auth-tabs" centered>
      <a-tab-pane v-for="item in registerTabs" :key="item.key" :tab="item.tab" />
    </a-tabs>

    <form v-if="activeTab === 'phone'" class="grid gap-[15px]" novalidate @submit.prevent="submitPhoneRegister">
      <AuthInput v-model="phoneForm.phone" label="手机号码" autocomplete="tel" placeholder="请输入手机号码" type="tel">
        <template #prefix>
          <MobileOutlined />
        </template>
      </AuthInput>

      <AuthInput v-model="phoneForm.code" label="验证码" inputmode="numeric" placeholder="请输入验证码">
        <template #prefix>
          <SafetyCertificateOutlined />
        </template>
        <template #suffix>
          <CodeButton :seconds="timers.registerPhone" @send="sendPhoneCode" />
        </template>
      </AuthInput>

      <AuthInput v-model="phoneForm.password" label="密码" autocomplete="new-password" password placeholder="请输入密码">
        <template #prefix>
          <LockOutlined />
        </template>
      </AuthInput>

      <AuthSubmitButton :loading="busyAction === 'phone-register'">快速注册</AuthSubmitButton>
    </form>

    <form v-else class="grid gap-[15px]" novalidate @submit.prevent="submitEmailRegister">
      <AuthInput v-model="emailForm.email" label="邮箱" autocomplete="email" placeholder="请输入邮箱" type="email">
        <template #prefix>
          <MailOutlined />
        </template>
      </AuthInput>

      <AuthInput v-model="emailForm.code" label="验证码" inputmode="numeric" placeholder="请输入验证码">
        <template #prefix>
          <SafetyCertificateOutlined />
        </template>
        <template #suffix>
          <CodeButton :seconds="timers.registerEmail" @send="sendEmailCode" />
        </template>
      </AuthInput>

      <AuthInput v-model="emailForm.password" label="密码" autocomplete="new-password" password placeholder="请输入密码">
        <template #prefix>
          <LockOutlined />
        </template>
      </AuthInput>

      <AuthSubmitButton :loading="busyAction === 'email-register'">快速注册</AuthSubmitButton>
    </form>

    <ReturnToLogin />
  </AuthShell>
</template>
