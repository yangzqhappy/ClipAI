import { message } from 'ant-design-vue'

type NotifyFn = (content: string) => void

export interface Notifier {
  success: NotifyFn
  error: NotifyFn
  info: NotifyFn
}

message.config({
  duration: 3,
  top: '84px',
})

export function useNotifier(): { notify: Notifier } {
  function success(content: string): void {
    message.success(content)
  }

  function error(content: string): void {
    message.error(content)
  }

  function info(content: string): void {
    message.info(content)
  }

  return {
    notify: {
      success,
      error,
      info,
    },
  }
}
