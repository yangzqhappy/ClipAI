export function isPhone(value: string): boolean {
  return /^1[3-9]\d{9}$/.test(value.trim())
}

export function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
}

export function validateRequired(value: string, label: string): string {
  return value.trim() ? '' : `${label}不能为空`
}

export function validatePassword(value: string): string {
  const required = validateRequired(value, '密码')

  if (required) {
    return required
  }

  return value.length >= 6 ? '' : '密码至少需要 6 位'
}

export function validateCode(value: string): string {
  const required = validateRequired(value, '验证码')

  if (required) {
    return required
  }

  return /^\d{4,6}$/.test(value.trim()) ? '' : '请输入 4-6 位数字验证码'
}

export function validatePhone(value: string): string {
  const required = validateRequired(value, '手机号码')

  if (required) {
    return required
  }

  return isPhone(value) ? '' : '请输入有效的中国大陆手机号码'
}

export function validateEmail(value: string): string {
  const required = validateRequired(value, '邮箱')

  if (required) {
    return required
  }

  return isEmail(value) ? '' : '请输入有效的邮箱地址'
}

export function validateContact(value: string): string {
  const required = validateRequired(value, '手机号/邮箱')

  if (required) {
    return required
  }

  return isPhone(value) || isEmail(value) ? '' : '请输入有效的手机号或邮箱'
}
