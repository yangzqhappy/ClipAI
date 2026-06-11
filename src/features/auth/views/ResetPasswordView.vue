<script setup lang="ts">
import { reactive } from 'vue'
import { useRouter } from 'vue-router'
import { LockOutlined, SafetyCertificateOutlined, UserOutlined } from '@ant-design/icons-vue'
import AuthShell from '@/components/AuthShell.vue'
import { useAuthActions } from '@/composables/useAuthActions'
import { useCountdowns } from '@/composables/useCountdowns'
import { validateCode, validateContact, validatePassword, validateRequired } from '@/utils/validators'
import AuthInput from '../components/AuthInput.vue'
import AuthSubmitButton from '../components/AuthSubmitButton.vue'
import CodeButton from '../components/CodeButton.vue'
import ReturnToLogin from '../components/ReturnToLogin.vue'

interface ResetPasswordForm {
  account: string
  code: string
  password: string
  confirm: string
}

const form = reactive<ResetPasswordForm>({ account: '', code: '', password: '', confirm: '' })
const router = useRouter()
const { timers, startCountdown } = useCountdowns(['reset'])
const { busyAction, notify, report, runDemo } = useAuthActions()

function sendResetCode(): void {
  if (!report(validateContact(form.account))) {
    return
  }

  startCountdown('reset')
  notify.success('验证码已发送，演示模式不会真正发送短信或邮件')
}

async function submitReset(): Promise<void> {
  if (
    !report(validateContact(form.account)) ||
    !report(validateCode(form.code)) ||
    !report(validatePassword(form.password)) ||
    !report(validateRequired(form.confirm, '确认密码'))
  ) {
    return
  }

  if (form.password !== form.confirm) {
    notify.error('两次输入的密码不一致')
    return
  }

  await runDemo('reset-password', '密码已重置，请返回登录')
  router.push('/user/login')
}
</script>

<template>
  <AuthShell title="重置密码" hide-title>
    <form class="grid gap-[15px] pt-11" novalidate @submit.prevent="submitReset">
      <AuthInput v-model="form.account" label="手机号或邮箱" autocomplete="username" placeholder="请输入手机号/邮箱">
        <template #prefix>
          <UserOutlined />
        </template>
      </AuthInput>

      <AuthInput v-model="form.code" label="验证码" inputmode="numeric" placeholder="请输入验证码">
        <template #prefix>
          <SafetyCertificateOutlined />
        </template>
        <template #suffix>
          <CodeButton :seconds="timers.reset" @send="sendResetCode" />
        </template>
      </AuthInput>

      <AuthInput v-model="form.password" label="新密码" autocomplete="new-password" password placeholder="请输入密码">
        <template #prefix>
          <LockOutlined />
        </template>
      </AuthInput>

      <AuthInput v-model="form.confirm" label="确认密码" autocomplete="new-password" password placeholder="请再次输入密码">
        <template #prefix>
          <LockOutlined />
        </template>
      </AuthInput>

      <AuthSubmitButton :loading="busyAction === 'reset-password'">重置密码</AuthSubmitButton>
    </form>

    <ReturnToLogin />
  </AuthShell>
</template>
