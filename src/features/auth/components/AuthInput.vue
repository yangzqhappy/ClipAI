<script setup lang="ts">
import { computed } from 'vue'
import { Input, InputPassword } from 'ant-design-vue'

type InputType = 'email' | 'password' | 'tel' | 'text'

const props = withDefaults(
  defineProps<{
    modelValue?: string
    label: string
    autocomplete?: string
    inputmode?: string
    password?: boolean
    placeholder: string
    type?: InputType
  }>(),
  {
    modelValue: '',
    autocomplete: '',
    inputmode: '',
    password: false,
    type: 'text',
  },
)

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()
const control = computed(() => (props.password ? InputPassword : Input))
</script>

<template>
  <component
    :is="control"
    class="auth-input"
    :autocomplete="autocomplete"
    :aria-label="label"
    :inputmode="inputmode"
    :placeholder="placeholder"
    :type="type"
    :value="modelValue"
    @update:value="emit('update:modelValue', $event)"
  >
    <template #prefix>
      <slot name="prefix" />
    </template>

    <template v-if="$slots.suffix" #suffix>
      <slot name="suffix" />
    </template>
  </component>
</template>
