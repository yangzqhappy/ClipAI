export type LanguageCode = 'zh-CN' | 'zh-TW' | 'en' | 'vi'

export interface LanguageOption {
  code: LanguageCode
  label: string
}

export type LoginTabKey = 'password' | 'code'
export type RegisterTabKey = 'phone' | 'email'

export interface AuthTab<TKey extends string> {
  key: TKey
  tab: string
}

export type CountdownKey = 'login' | 'registerPhone' | 'registerEmail' | 'reset'

export type AuthAction =
  | 'password-login'
  | 'code-login'
  | 'phone-register'
  | 'email-register'
  | 'reset-password'

export interface DemoAccount {
  account: string
  phone: string
  username: string
  password: string
  displayName: string
}

export interface SessionUser {
  account: string
  displayName: string
}
