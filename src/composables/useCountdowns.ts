import { onBeforeUnmount, reactive } from 'vue'
import type { CountdownKey } from '@/types/auth'

export function useCountdowns<TKey extends CountdownKey>(keys: TKey[]) {
  const timers = reactive<Record<CountdownKey, number>>({
    login: 0,
    registerPhone: 0,
    registerEmail: 0,
    reset: 0,
  })
  const handles: Partial<Record<CountdownKey, number>> = {}

  keys.forEach((key) => {
    timers[key] = 0
  })

  function startCountdown(key: TKey, duration = 60): void {
    window.clearInterval(handles[key])
    timers[key] = duration

    handles[key] = window.setInterval(() => {
      if (timers[key] <= 1) {
        window.clearInterval(handles[key])
        timers[key] = 0
        return
      }

      timers[key] -= 1
    }, 1000)
  }

  onBeforeUnmount(() => {
    Object.values(handles).forEach((handle) => {
      if (handle !== undefined) {
        window.clearInterval(handle)
      }
    })
  })

  return {
    timers: timers as Record<TKey, number>,
    startCountdown,
  }
}
