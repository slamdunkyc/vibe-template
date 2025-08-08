<template>
  <div class="login-container">
    <div class="login-card">
      <div class="login-header">
        <h1 class="login-title">{{ appName }}</h1>
        <p class="login-subtitle">系統管理後台</p>
      </div>

      <div class="login-tabs">
        <button 
          class="tab-button"
          :class="{ active: loginMode === 'local' }"
          @click="loginMode = 'local'"
        >
          本地登入
        </button>
        <button 
          class="tab-button"
          :class="{ active: loginMode === 'sso' }"
          @click="loginMode = 'sso'"
        >
          SSO 登入
        </button>
      </div>

      <!-- 本地登入表單 -->
      <form v-if="loginMode === 'local'" @submit.prevent="handleLocalLogin" class="login-form">
        <div class="form-group">
          <label for="username" class="form-label">帳號</label>
          <input
            id="username"
            v-model="loginForm.username"
            type="text"
            class="form-input"
            placeholder="請輸入帳號"
            required
            :disabled="loading"
          />
        </div>

        <div class="form-group">
          <label for="password" class="form-label">密碼</label>
          <input
            id="password"
            v-model="loginForm.password"
            type="password"
            class="form-input"
            placeholder="請輸入密碼"
            required
            :disabled="loading"
          />
        </div>

        <div v-if="errorMessage" class="error-message">
          {{ errorMessage }}
        </div>

        <button 
          type="submit" 
          class="login-button"
          :disabled="loading"
        >
          {{ loading ? '登入中...' : '登入' }}
        </button>

        <!-- 測試帳號提示 -->
        <div class="test-accounts">
          <h4>測試帳號：</h4>
          <ul>
            <li>admin / admin123 (管理員)</li>
            <li>editor / editor123 (編輯者)</li>
            <li>viewer / viewer123 (觀看者)</li>
          </ul>
        </div>
      </form>

      <!-- SSO 登入 -->
      <div v-else class="sso-login">
        <p class="sso-description">
          點擊下方按鈕將導向企業 SSO 登入系統
        </p>
        <button 
          @click="handleSsoLogin" 
          class="sso-button"
          :disabled="loading"
        >
          {{ loading ? '跳轉中...' : '企業 SSO 登入' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useAuthStore } from '@/stores/auth';

const router = useRouter();
const route = useRoute();
const authStore = useAuthStore();

// 響應式數據
const loginMode = ref<'local' | 'sso'>('local');
const loading = ref(false);
const errorMessage = ref('');
const loginForm = ref({
  username: '',
  password: '',
});

// 計算屬性
const appName = computed(() => import.meta.env.VITE_APP_NAME || 'Vibe Coding Admin');

// 方法
const handleLocalLogin = async () => {
  loading.value = true;
  errorMessage.value = '';

  try {
    const success = await authStore.login(loginForm.value);
    
    if (success) {
      // 登入成功，導向目標頁面
      const redirect = (route.query.redirect as string) || '/dashboard';
      await router.push(redirect);
    } else {
      errorMessage.value = '帳號或密碼錯誤';
    }
  } catch (error) {
    errorMessage.value = error instanceof Error ? error.message : '登入失敗';
  } finally {
    loading.value = false;
  }
};

const handleSsoLogin = () => {
  loading.value = true;
  
  try {
    const ssoUrl = import.meta.env.VITE_SSO_LOGIN_URL;
    if (ssoUrl) {
      // 儲存當前要重導向的頁面
      const redirect = (route.query.redirect as string) || '/dashboard';
      sessionStorage.setItem('sso_redirect', redirect);
      
      // 跳轉到 SSO 登入頁
      window.location.href = ssoUrl;
    } else {
      errorMessage.value = 'SSO 登入 URL 未設定';
      loading.value = false;
    }
  } catch (error) {
    errorMessage.value = 'SSO 登入失敗';
    loading.value = false;
  }
};

// 生命週期
onMounted(() => {
  // 如果已經登入，直接導向目標頁面
  if (authStore.isAuthenticated) {
    const redirect = (route.query.redirect as string) || '/dashboard';
    router.push(redirect);
  }
  
  // 根據環境變數設定預設登入模式
  const authMode = import.meta.env.VITE_AUTH_MODE;
  if (authMode === 'sso') {
    loginMode.value = 'sso';
  }
});
</script>

<style scoped>
.login-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
}

.login-card {
  width: 100%;
  max-width: 400px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  padding: 32px;
}

.login-header {
  text-align: center;
  margin-bottom: 32px;
}

.login-title {
  font-size: 24px;
  font-weight: 600;
  color: #333;
  margin: 0 0 8px;
}

.login-subtitle {
  font-size: 14px;
  color: #666;
  margin: 0;
}

.login-tabs {
  display: flex;
  margin-bottom: 24px;
  border-bottom: 1px solid #e9ecef;
}

.tab-button {
  flex: 1;
  padding: 12px 16px;
  border: none;
  background: none;
  color: #666;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  border-bottom: 2px solid transparent;
  transition: all 0.2s;
}

.tab-button:hover {
  color: #007bff;
}

.tab-button.active {
  color: #007bff;
  border-bottom-color: #007bff;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-group {
  display: flex;
  flex-direction: column;
}

.form-label {
  font-size: 14px;
  font-weight: 500;
  color: #333;
  margin-bottom: 6px;
}

.form-input {
  padding: 12px 16px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  transition: border-color 0.2s;
}

.form-input:focus {
  outline: none;
  border-color: #007bff;
}

.form-input:disabled {
  background-color: #f8f9fa;
  cursor: not-allowed;
}

.error-message {
  color: #dc3545;
  font-size: 14px;
  padding: 8px 12px;
  background-color: #f8d7da;
  border: 1px solid #f5c6cb;
  border-radius: 4px;
}

.login-button {
  padding: 12px 16px;
  background: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s;
}

.login-button:hover:not(:disabled) {
  background: #0056b3;
}

.login-button:disabled {
  background: #ccc;
  cursor: not-allowed;
}

.test-accounts {
  margin-top: 24px;
  padding: 16px;
  background: #f8f9fa;
  border-radius: 4px;
}

.test-accounts h4 {
  margin: 0 0 12px;
  font-size: 14px;
  color: #666;
}

.test-accounts ul {
  margin: 0;
  padding-left: 16px;
  font-size: 13px;
  color: #666;
}

.test-accounts li {
  margin-bottom: 4px;
}

.sso-login {
  text-align: center;
}

.sso-description {
  font-size: 14px;
  color: #666;
  margin-bottom: 24px;
  line-height: 1.5;
}

.sso-button {
  width: 100%;
  padding: 12px 16px;
  background: #28a745;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s;
}

.sso-button:hover:not(:disabled) {
  background: #218838;
}

.sso-button:disabled {
  background: #ccc;
  cursor: not-allowed;
}
</style>
