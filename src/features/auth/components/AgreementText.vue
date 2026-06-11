<script setup lang="ts">
defineEmits<{
  demo: [message: string]
}>()
</script>

<template>
  <p class="mb-4 text-center text-xs leading-6 text-[#8c8c99] max-sm:text-[11px]">
    通过注册，您登录即同意我们的
    <a href="/protocol/user" @click.prevent="$emit('demo', '用户协议页面可在这里接入')">《用户协议》</a>
    和
    <a href="/protocol/privacy" @click.prevent="$emit('demo', '隐私政策页面可在这里接入')">《隐私政策》</a>
    ，未注册的手机号码将自动创建平台账号
  </p>
</template>
