<template>
  <div class="sso-callback-container">
    <div class="callback-card">
      <div class="loading-spinner" v-if="loading">
        <div class="spinner"></div>
        <p>處理 SSO 登入中...</p>
      </div>
      
      <div class="error-state" v-else-if="error">
        <div class="error-icon">❌</div>
        <h3>登入失敗</h3>
        <p class="error-message">{{ error }}</p>
        <button @click="redirectToLogin" class="retry-button">
          重新登入
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useAuthStore } from '@/stores/auth';

const router = useRouter();
const route = useRoute();
const authStore = useAuthStore();

const loading = ref(true);
const error = ref('');

const redirectToLogin = () => {
  router.push('/login');
};

const handleSsoCallback = async () => {
  try {
    // 從 URL 參數獲取 sessionid
    const sessionId = route.query.sessionid as string;
    
    if (!sessionId) {
      throw new Error('未收到有效的 session ID');
    }
    
    // 使用 sessionId 進行登入
    const success = await authStore.loginWithSSO(sessionId);
    
    if (success) {
      // 登入成功，獲取之前儲存的重導向頁面
      const redirect = sessionStorage.getItem('sso_redirect') || '/dashboard';
      sessionStorage.removeItem('sso_redirect');
      
      // 稍微延遲以顯示成功狀態
      setTimeout(() => {
        router.push(redirect);
      }, 1000);
    } else {
      throw new Error('SSO 驗證失敗');
    }
  } catch (err) {
    console.error('SSO callback error:', err);
    error.value = err instanceof Error ? err.message : 'SSO 登入處理失敗';
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  // 延遲執行以確保頁面已載入
  setTimeout(() => {
    handleSsoCallback();
  }, 500);
});
</script>

<style scoped>
.sso-callback-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
}

.callback-card {
  width: 100%;
  max-width: 400px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  padding: 48px 32px;
  text-align: center;
}

.loading-spinner {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
}

.spinner {
  width: 40px;
  height: 40px;
  border: 4px solid #f3f3f3;
  border-top: 4px solid #007bff;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.loading-spinner p {
  margin: 0;
  font-size: 16px;
  color: #666;
}

.error-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}

.error-icon {
  font-size: 48px;
}

.error-state h3 {
  margin: 0;
  font-size: 20px;
  color: #333;
}

.error-message {
  margin: 0;
  font-size: 14px;
  color: #666;
  line-height: 1.5;
}

.retry-button {
  padding: 12px 24px;
  background: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 14px;
  cursor: pointer;
  transition: background-color 0.2s;
}

.retry-button:hover {
  background: #0056b3;
}
</style>
