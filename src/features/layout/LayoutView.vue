<template>
  <div class="layout">
    <!-- Header -->
    <header class="layout-header">
      <div class="header-left">
        <button
          class="menu-toggle"
          @click="toggleSidebar"
          :class="{ active: sidebarVisible }"
        >
          ☰
        </button>
        <h1 class="app-title">{{ appName }}</h1>
      </div>
      
      <div class="header-right">
        <div class="user-info">
          <span class="user-name">{{ userName }}</span>
          <span class="user-role">({{ userRoles.join(', ') }})</span>
        </div>
        <button class="logout-btn" @click="handleLogout">登出</button>
      </div>
    </header>

    <!-- Main Content Area -->
    <div class="layout-main">
      <!-- Sidebar -->
      <aside 
        class="layout-sidebar" 
        :class="{ 
          visible: sidebarVisible,
          drawer: isDrawerMode 
        }"
      >
        <nav class="sidebar-nav">
          <ul class="nav-menu">
            <li v-for="item in menuItems" :key="item.name" class="nav-item">
              <router-link 
                :to="{ name: item.name }" 
                class="nav-link"
                @click="handleMenuClick"
              >
                <span class="nav-icon">{{ item.meta?.icon }}</span>
                <span class="nav-text">{{ item.meta?.title }}</span>
              </router-link>
            </li>
          </ul>
        </nav>
      </aside>

      <!-- Sidebar Overlay (for drawer mode) -->
      <div 
        v-if="isDrawerMode && sidebarVisible" 
        class="sidebar-overlay"
        @click="closeSidebar"
      ></div>

      <!-- Content -->
      <main class="layout-content">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth';
import { routes } from '@/router';
import type { MenuItem } from '@/types/menu';

const router = useRouter();
const authStore = useAuthStore();

// 響應式數據
const sidebarVisible = ref(true);
const windowWidth = ref(window.innerWidth);

// 計算屬性
const appName = computed(() => import.meta.env.VITE_APP_NAME || 'Vibe Coding Admin');
const userName = computed(() => authStore.userName);
const userRoles = computed(() => authStore.userRoles);
const isDrawerMode = computed(() => windowWidth.value < 1366);

// 過濾選單項目（根據權限）
const menuItems = computed(() => {
  const filterMenuItems = (items: MenuItem[]): MenuItem[] => {
    return items
      .filter((item) => {
        // 排除不需要顯示在選單中的路由
        if (!item.children && (!item.meta?.title || item.meta.hidden)) {
          return false;
        }
        
        // 檢查權限
        if (item.roles && !authStore.checkPermission(item.roles)) {
          return false;
        }
        
        return true;
      })
      .map((item) => ({
        ...item,
        children: item.children ? filterMenuItems(item.children) : undefined,
      }));
  };
  
  return filterMenuItems(routes);
});

// 方法
const toggleSidebar = () => {
  sidebarVisible.value = !sidebarVisible.value;
};

const closeSidebar = () => {
  if (isDrawerMode.value) {
    sidebarVisible.value = false;
  }
};

const handleMenuClick = () => {
  if (isDrawerMode.value) {
    closeSidebar();
  }
};

const handleLogout = async () => {
  if (confirm('確定要登出嗎？')) {
    authStore.logout();
    await router.push('/login');
  }
};

const handleResize = () => {
  windowWidth.value = window.innerWidth;
  
  // 當從桌面模式切換到手機模式時，隱藏側邊欄
  if (isDrawerMode.value) {
    sidebarVisible.value = false;
  } else {
    sidebarVisible.value = true;
  }
};

// 生命週期
onMounted(() => {
  window.addEventListener('resize', handleResize);
  handleResize(); // 初始化
});

onUnmounted(() => {
  window.removeEventListener('resize', handleResize);
});
</script>

<style scoped>
.layout {
  height: 100vh;
  display: flex;
  flex-direction: column;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
}

/* Header */
.layout-header {
  height: 60px;
  background: #f8f9fa;
  border-bottom: 1px solid #e9ecef;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  position: sticky;
  top: 0;
  z-index: 1000;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 16px;
}

.menu-toggle {
  width: 40px;
  height: 40px;
  border: none;
  background: none;
  cursor: pointer;
  font-size: 18px;
  border-radius: 4px;
  transition: background-color 0.2s;
}

.menu-toggle:hover {
  background-color: #e9ecef;
}

.menu-toggle.active {
  background-color: #007bff;
  color: white;
}

.app-title {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin: 0;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 16px;
}

.user-info {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  font-size: 14px;
}

.user-name {
  font-weight: 500;
  color: #333;
}

.user-role {
  color: #666;
  font-size: 12px;
}

.logout-btn {
  padding: 8px 16px;
  border: 1px solid #007bff;
  background: white;
  color: #007bff;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.2s;
}

.logout-btn:hover {
  background: #007bff;
  color: white;
}

/* Main Content */
.layout-main {
  flex: 1;
  display: flex;
  overflow: hidden;
}

/* Sidebar */
.layout-sidebar {
  width: 250px;
  background: white;
  border-right: 1px solid #e9ecef;
  transition: transform 0.3s ease;
  overflow-y: auto;
}

.layout-sidebar:not(.visible) {
  transform: translateX(-100%);
}

.layout-sidebar.drawer {
  position: fixed;
  top: 60px;
  left: 0;
  bottom: 0;
  z-index: 999;
  box-shadow: 2px 0 8px rgba(0, 0, 0, 0.1);
}

.sidebar-overlay {
  position: fixed;
  top: 60px;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 998;
}

.sidebar-nav {
  padding: 20px 0;
}

.nav-menu {
  list-style: none;
  margin: 0;
  padding: 0;
}

.nav-item {
  margin-bottom: 2px;
}

.nav-link {
  display: flex;
  align-items: center;
  padding: 12px 20px;
  color: #666;
  text-decoration: none;
  transition: all 0.2s;
  border-left: 3px solid transparent;
}

.nav-link:hover {
  background-color: #f8f9fa;
  color: #007bff;
}

.nav-link.router-link-active {
  background-color: #e7f3ff;
  color: #007bff;
  border-left-color: #007bff;
}

.nav-icon {
  margin-right: 12px;
  font-size: 16px;
  width: 20px;
  text-align: center;
}

.nav-text {
  font-size: 14px;
  font-weight: 500;
}

/* Content */
.layout-content {
  flex: 1;
  overflow-y: auto;
  background: #f8f9fa;
  padding: 20px;
}

/* 響應式調整 */
@media (min-width: 1366px) {
  .layout-main {
    margin-left: 0;
  }
  
  .layout-sidebar:not(.visible) {
    margin-left: -250px;
  }
  
  .layout-content {
    margin-left: 0;
    transition: margin-left 0.3s ease;
  }
  
  .layout-sidebar.visible + .layout-content {
    margin-left: 0;
  }
}
</style>
