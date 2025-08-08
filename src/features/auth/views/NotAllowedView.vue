<template>
  <div class="not-allowed-container">
    <div class="not-allowed-content">
      <div class="icon">🚫</div>
      <h1 class="title">無權限訪問</h1>
      <p class="description">
        抱歉，您沒有權限訪問此頁面。<br>
        請聯繫系統管理員獲取相關權限。
      </p>
      
      <div class="user-info">
        <p><strong>當前使用者：</strong> {{ userName }}</p>
        <p><strong>使用者角色：</strong> {{ userRoles.join(', ') }}</p>
      </div>
      
      <div class="actions">
        <button @click="goBack" class="action-button secondary">
          返回上一頁
        </button>
        <button @click="goDashboard" class="action-button primary">
          回到首頁
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth';

const router = useRouter();
const authStore = useAuthStore();

const userName = computed(() => authStore.userName);
const userRoles = computed(() => authStore.userRoles);

const goBack = () => {
  window.history.back();
};

const goDashboard = () => {
  router.push('/dashboard');
};
</script>

<style scoped>
.not-allowed-container {
  min-height: calc(100vh - 60px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
}

.not-allowed-content {
  text-align: center;
  max-width: 500px;
}

.icon {
  font-size: 80px;
  margin-bottom: 24px;
}

.title {
  font-size: 32px;
  font-weight: 600;
  color: #333;
  margin: 0 0 16px;
}

.description {
  font-size: 16px;
  color: #666;
  line-height: 1.6;
  margin: 0 0 32px;
}

.user-info {
  background: #f8f9fa;
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 32px;
  text-align: left;
}

.user-info p {
  margin: 0 0 8px;
  font-size: 14px;
  color: #666;
}

.user-info p:last-child {
  margin-bottom: 0;
}

.user-info strong {
  color: #333;
}

.actions {
  display: flex;
  gap: 16px;
  justify-content: center;
}

.action-button {
  padding: 12px 24px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
  border: none;
}

.action-button.primary {
  background: #007bff;
  color: white;
}

.action-button.primary:hover {
  background: #0056b3;
}

.action-button.secondary {
  background: #f8f9fa;
  color: #666;
  border: 1px solid #ddd;
}

.action-button.secondary:hover {
  background: #e9ecef;
  color: #333;
}

@media (max-width: 768px) {
  .actions {
    flex-direction: column;
  }
  
  .action-button {
    width: 100%;
  }
}
</style>
