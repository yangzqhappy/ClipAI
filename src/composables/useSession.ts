import { demoAccount, sessionStorageKey } from '@/constants/session'
import type { SessionUser } from '@/types/auth'

function isBrowserStorageAvailable(): boolean {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined'
}

export function readSession(): SessionUser | null {
  if (!isBrowserStorageAvailable()) {
    return null
  }

  const rawSession = window.localStorage.getItem(sessionStorageKey)

  if (!rawSession) {
    return null
  }

  try {
    return JSON.parse(rawSession) as SessionUser
  } catch {
    window.localStorage.removeItem(sessionStorageKey)
    return null
  }
}

export function createSession(account = demoAccount.account): SessionUser {
  const user: SessionUser = {
    account,
    displayName: demoAccount.displayName,
  }

  if (isBrowserStorageAvailable()) {
    window.localStorage.setItem(sessionStorageKey, JSON.stringify(user))
  }

  return user
}

export function clearSession(): void {
  if (isBrowserStorageAvailable()) {
    window.localStorage.removeItem(sessionStorageKey)
  }
}

export function isAuthenticated(): boolean {
  return readSession() !== null
}

export function isDemoPasswordLogin(account: string, password: string): boolean {
  const normalizedAccount = account.trim().toLowerCase()
  const acceptedAccounts = [demoAccount.account, demoAccount.phone, demoAccount.username]

  return acceptedAccounts.includes(normalizedAccount) && password === demoAccount.password
}
