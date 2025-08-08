import { createRouter, createWebHistory } from 'vue-router';
import type { MenuItem } from '@/types/menu';
import { useAuthStore } from '@/stores/auth';

// 導入頁面組件
const LayoutView = () => import('@/features/layout/LayoutView.vue');
const LoginView = () => import('@/features/auth/views/LoginView.vue');
const SsoCallbackView = () => import('@/features/auth/views/SsoCallbackView.vue');
const DashboardView = () => import('@/features/dashboard/DashboardView.vue');
const SettingsView = () => import('@/features/settings/SettingsView.vue');
const NotAllowedView = () => import('@/features/auth/views/NotAllowedView.vue');

// 路由配置
export const routes: MenuItem[] = [
  {
    path: '/',
    name: 'Home',
    redirect: '/dashboard',
  },
  {
    path: '/login',
    name: 'Login',
    component: LoginView,
    meta: { 
      requiresAuth: false,
      title: '登入',
    },
  },
  {
    path: '/sso-callback',
    name: 'SsoCallback',
    component: SsoCallbackView,
    meta: { 
      requiresAuth: false,
      title: 'SSO 回調處理',
    },
  },
  {
    path: '/not-allowed',
    name: 'NotAllowed',
    component: NotAllowedView,
    meta: { 
      requiresAuth: true,
      title: '無權限',
    },
  },
  {
    path: '/',
    component: LayoutView,
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: DashboardView,
        roles: ['viewer', 'editor', 'admin'],
        meta: { 
          requiresAuth: true,
          title: '系統儀錶板',
          icon: '📊',
        },
      },
      {
        path: 'settings',
        name: 'Settings',
        component: SettingsView,
        roles: ['admin'],
        meta: { 
          requiresAuth: true,
          title: '系統設定',
          icon: '⚙️',
        },
      },
    ],
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    redirect: '/dashboard',
  },
];

// 創建路由實例
const router = createRouter({
  history: createWebHistory(),
  routes,
});

// 路由守衛
router.beforeEach(async (to, from, next) => {
  const authStore = useAuthStore();
  
  // 初始化認證狀態（僅在應用啟動時）
  if (!authStore.isAuthenticated) {
    authStore.initAuth();
  }
  
  const requiresAuth = to.meta?.requiresAuth !== false;
  const requiredRoles = to.roles as string[] | undefined;
  
  // 不需要認證的路由
  if (!requiresAuth) {
    next();
    return;
  }
  
  // 檢查是否已登入
  if (!authStore.isAuthenticated) {
    next({ name: 'Login', query: { redirect: to.fullPath } });
    return;
  }
  
  // 檢查角色權限
  if (requiredRoles && !authStore.checkPermission(requiredRoles)) {
    next({ name: 'NotAllowed' });
    return;
  }
  
  next();
});

// 路由後守衛 - 設定頁面標題
router.afterEach((to) => {
  const appName = import.meta.env.VITE_APP_NAME || 'Vibe Coding Admin';
  const pageTitle = to.meta?.title as string;
  
  document.title = pageTitle ? `${pageTitle} - ${appName}` : appName;
});

export default router;
