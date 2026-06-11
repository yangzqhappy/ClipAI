import { ref } from 'vue'
import type { AuthAction } from '@/types/auth'
import { useNotifier } from './useNotifier'

export function useAuthActions() {
  const busyAction = ref('')
  const { notify } = useNotifier()

  async function runDemo(action: AuthAction, message: string): Promise<void> {
    busyAction.value = action

    await new Promise((resolve) => {
      window.setTimeout(resolve, 700)
    })

    busyAction.value = ''
    notify.success(message)
  }

  function demoOnly(message: string): void {
    notify.info(message)
  }

  function report(message: string): boolean {
    if (message) {
      notify.error(message)
      return false
    }

    return true
  }

  return {
    busyAction,
    demoOnly,
    notify,
    report,
    runDemo,
  }
}
