import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import { isAuthenticated } from '@/composables/useSession'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    redirect: '/home',
  },
  {
    path: '/home',
    name: 'home',
    component: () => import('@/features/home/views/HomeView.vue'),
    meta: { title: 'ClipsAI - 项目管理', requiresAuth: true },
  },
  {
    path: '/creator',
    name: 'creator',
    component: () => import('@/features/creator/views/CreatorView.vue'),
    meta: { title: 'ClipsAI - 素材生成', requiresAuth: true },
  },
  {
    path: '/user/login',
    name: 'login',
    component: () => import('@/features/auth/views/LoginView.vue'),
    meta: { title: 'ClipsAI - 登录' },
  },
  {
    path: '/user/register',
    name: 'register',
    component: () => import('@/features/auth/views/RegisterView.vue'),
    meta: { title: 'ClipsAI - 注册' },
  },
  {
    path: '/user/forget',
    name: 'reset-password',
    component: () => import('@/features/auth/views/ResetPasswordView.vue'),
    meta: { title: 'ClipsAI - 重置密码' },
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/user/login',
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to) => {
  if (to.meta.requiresAuth && !isAuthenticated()) {
    return {
      path: '/user/login',
      query: { redirect: to.fullPath },
    }
  }

  if ((to.name === 'login' || to.name === 'register') && isAuthenticated()) {
    return '/home'
  }

  return true
})

router.afterEach((to) => {
  document.title = to.meta.title || 'ClipsAI Auth'
})

export default router
