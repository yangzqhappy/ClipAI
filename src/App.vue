<script setup lang="ts">
import { RouterView } from 'vue-router'
import { antTheme } from '@/config/antTheme'
</script>

<template>
  <a-config-provider :theme="antTheme">
    <RouterView />
  </a-config-provider>
</template>
