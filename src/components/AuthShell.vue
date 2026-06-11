<script setup lang="ts">
import { ref } from 'vue'
import heroImage from '@/assets/auth-hero.png'
import { languages } from '@/constants/auth'
import { useAuthActions } from '@/composables/useAuthActions'
import type { LanguageOption } from '@/types/auth'
import AgreementText from '@/features/auth/components/AgreementText.vue'
import AuthFooter from './AuthFooter.vue'
import BrandLogo from './BrandLogo.vue'
import LanguageSelector from './LanguageSelector.vue'

withDefaults(
  defineProps<{
    title: string
    showAgreement?: boolean
    hideTitle?: boolean
  }>(),
  {
    showAgreement: false,
    hideTitle: false,
  },
)

const selectedLanguage = ref<LanguageOption>(languages[0]!)
const { demoOnly, notify } = useAuthActions()

function handleLanguageSelect(language: LanguageOption): void {
  notify.success(`语言已切换到 ${language.label}`)
}
</script>

<template>
  <div class="min-h-svh overflow-x-hidden bg-auth-bg text-white">
    <header
      class="fixed inset-x-0 top-0 z-30 flex h-[60px] items-center justify-between border-b border-white/5 bg-auth-bg/90 px-10 backdrop-blur-xl max-sm:h-[58px] max-sm:px-3.5"
    >
      <BrandLogo @demo="demoOnly" />
      <LanguageSelector v-model="selectedLanguage" @select="handleLanguageSelect" />
    </header>

    <main class="grid min-h-svh grid-cols-[minmax(0,1fr)_minmax(520px,1fr)] max-[980px]:grid-cols-1">
      <section
        class="auth-visual relative min-h-svh border-r border-white/5 bg-[#050506] bg-cover bg-center max-[980px]:mt-[60px] max-[980px]:min-h-[238px] max-[980px]:bg-[center_42%] max-sm:mt-[58px] max-sm:min-h-[188px]"
        :style="{ backgroundImage: `url(${heroImage})` }"
        aria-hidden="true"
      >
        <div class="auth-visual-shade"></div>
      </section>

      <section
        class="flex min-h-svh min-w-0 flex-col items-center justify-center bg-auth-bg px-14 pb-6 pt-24 max-[980px]:min-h-[calc(100svh-298px)] max-[980px]:px-5 max-[980px]:py-8 max-sm:min-h-[calc(100svh-246px)] max-sm:px-4 max-sm:py-6"
        :aria-labelledby="`${title}-title`"
      >
        <div class="mb-16 mt-auto w-full max-w-[340px] max-[980px]:mb-11 max-[980px]:max-w-[420px] max-sm:mb-9">
          <h1
            :id="`${title}-title`"
            class="mb-3.5 text-center text-[19px] font-extrabold leading-tight text-white max-sm:text-lg"
            :class="{ 'sr-only': hideTitle }"
          >
            {{ title }}
          </h1>

          <AgreementText v-if="showAgreement" @demo="demoOnly" />

          <slot />
        </div>

        <AuthFooter @demo="demoOnly" />
      </section>
    </main>
  </div>
</template>
