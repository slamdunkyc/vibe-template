<template>
  <div class="dashboard">
    <div class="dashboard-header">
      <h1 class="page-title">系統儀錶板</h1>
      <p class="page-subtitle">歡迎使用 Vibe Coding 管理後台</p>
    </div>

    <div class="dashboard-content">
      <!-- 使用者資訊卡片 -->
      <div class="info-card">
        <h3 class="card-title">使用者資訊</h3>
        <div class="user-details">
          <div class="detail-item">
            <span class="label">姓名：</span>
            <span class="value">{{ employee?.empName }}</span>
          </div>
          <div class="detail-item">
            <span class="label">員工編號：</span>
            <span class="value">{{ employee?.empNo }}</span>
          </div>
          <div class="detail-item">
            <span class="label">部門：</span>
            <span class="value">{{ employee?.deptNo }}</span>
          </div>
          <div class="detail-item">
            <span class="label">職稱：</span>
            <span class="value">{{ employee?.jobTitle }}</span>
          </div>
          <div class="detail-item">
            <span class="label">角色：</span>
            <span class="value">{{ userRoles.join(', ') }}</span>
          </div>
        </div>
      </div>

      <!-- 系統資訊卡片 -->
      <div class="info-card">
        <h3 class="card-title">系統資訊</h3>
        <div class="system-info">
          <div class="detail-item">
            <span class="label">應用名稱：</span>
            <span class="value">{{ appName }}</span>
          </div>
          <div class="detail-item">
            <span class="label">認證模式：</span>
            <span class="value">{{ authMode === 'sso' ? 'SSO 單一登入' : '本地認證' }}</span>
          </div>
          <div class="detail-item">
            <span class="label">版本：</span>
            <span class="value">v1.0.0</span>
          </div>
          <div class="detail-item">
            <span class="label">登入時間：</span>
            <span class="value">{{ currentTime }}</span>
          </div>
        </div>
      </div>

      <!-- 快捷功能卡片 -->
      <div class="info-card full-width">
        <h3 class="card-title">快捷功能</h3>
        <div class="quick-actions">
          <router-link 
            v-if="hasAnyRole(['admin'])" 
            to="/settings" 
            class="quick-action-item"
          >
            <div class="action-icon">⚙️</div>
            <div class="action-text">
              <div class="action-title">系統設定</div>
              <div class="action-desc">管理系統配置和參數</div>
            </div>
          </router-link>
          
          <div class="quick-action-item disabled">
            <div class="action-icon">📊</div>
            <div class="action-text">
              <div class="action-title">數據報表</div>
              <div class="action-desc">查看系統使用統計 (開發中)</div>
            </div>
          </div>
          
          <div class="quick-action-item disabled">
            <div class="action-icon">👥</div>
            <div class="action-text">
              <div class="action-title">使用者管理</div>
              <div class="action-desc">管理系統使用者權限 (開發中)</div>
            </div>
          </div>
        </div>
      </div>

      <!-- 最近活動 -->
      <div class="info-card full-width">
        <h3 class="card-title">最近活動</h3>
        <div class="activity-list">
          <div class="activity-item">
            <div class="activity-time">{{ currentTime }}</div>
            <div class="activity-desc">使用者登入系統</div>
          </div>
          <div class="activity-item">
            <div class="activity-time">{{ currentTime }}</div>
            <div class="activity-desc">訪問儀表板頁面</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useAuthStore } from '@/stores/auth';

const authStore = useAuthStore();

const currentTime = ref('');

const employee = computed(() => authStore.employee);
const userRoles = computed(() => authStore.userRoles);
const hasAnyRole = computed(() => authStore.hasAnyRole);
const appName = computed(() => import.meta.env.VITE_APP_NAME || 'Vibe Coding Admin');
const authMode = computed(() => import.meta.env.VITE_AUTH_MODE);

const updateTime = () => {
  currentTime.value = new Date().toLocaleString('zh-TW');
};

onMounted(() => {
  updateTime();
  // 每分鐘更新一次時間
  setInterval(updateTime, 60000);
});
</script>

<style scoped>
.dashboard {
  max-width: 1200px;
  margin: 0 auto;
}

.dashboard-header {
  margin-bottom: 32px;
}

.page-title {
  font-size: 28px;
  font-weight: 600;
  color: #333;
  margin: 0 0 8px;
}

.page-subtitle {
  font-size: 16px;
  color: #666;
  margin: 0;
}

.dashboard-content {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
}

.info-card {
  background: white;
  border-radius: 8px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border: 1px solid #e9ecef;
}

.info-card.full-width {
  grid-column: 1 / -1;
}

.card-title {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin: 0 0 16px;
  padding-bottom: 8px;
  border-bottom: 2px solid #007bff;
}

.user-details,
.system-info {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.detail-item {
  display: flex;
  align-items: center;
}

.label {
  font-weight: 500;
  color: #666;
  min-width: 100px;
}

.value {
  color: #333;
  font-weight: 500;
}

.quick-actions {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 16px;
}

.quick-action-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px;
  border: 1px solid #e9ecef;
  border-radius: 6px;
  text-decoration: none;
  color: inherit;
  transition: all 0.2s;
  cursor: pointer;
}

.quick-action-item:hover:not(.disabled) {
  border-color: #007bff;
  background: #f8f9fa;
  transform: translateY(-1px);
}

.quick-action-item.disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.action-icon {
  font-size: 24px;
  width: 40px;
  text-align: center;
}

.action-text {
  flex: 1;
}

.action-title {
  font-weight: 600;
  color: #333;
  margin-bottom: 4px;
}

.action-desc {
  font-size: 14px;
  color: #666;
}

.activity-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.activity-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 12px 0;
  border-bottom: 1px solid #f0f0f0;
}

.activity-item:last-child {
  border-bottom: none;
}

.activity-time {
  font-size: 12px;
  color: #999;
  white-space: nowrap;
  min-width: 120px;
}

.activity-desc {
  color: #666;
  font-size: 14px;
}

@media (max-width: 768px) {
  .dashboard-content {
    grid-template-columns: 1fr;
  }
  
  .quick-actions {
    grid-template-columns: 1fr;
  }
  
  .activity-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
  }
  
  .activity-time {
    min-width: auto;
  }
}
</style>
