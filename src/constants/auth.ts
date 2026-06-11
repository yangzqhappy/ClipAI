import type { AuthTab, LanguageOption, LoginTabKey, RegisterTabKey } from '@/types/auth'

export const languages = [
  { code: 'zh-CN', label: '简体中文' },
  { code: 'zh-TW', label: '繁體中文' },
  { code: 'en', label: 'English' },
  { code: 'vi', label: 'Tiếng Việt' },
] satisfies LanguageOption[]

export const footerLinks = [
  '帮助中心',
  '账单帮助',
  '联系我们',
  '无障碍设施',
  'Cookie设置',
  '使用条款',
  '退款政策',
  '隐私政策',
  '数据主体权利',
] as const

export const loginTabs = [
  { key: 'password', tab: '密码登录' },
  { key: 'code', tab: '验证码登录' },
] satisfies AuthTab<LoginTabKey>[]

export const registerTabs = [
  { key: 'phone', tab: '手机号注册' },
  { key: 'email', tab: '邮箱注册' },
] satisfies AuthTab<RegisterTabKey>[]
