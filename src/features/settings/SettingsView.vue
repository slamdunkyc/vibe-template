<template>
  <div class="settings">
    <div class="settings-header">
      <h1 class="page-title">系統設定</h1>
      <p class="page-subtitle">管理系統配置和參數設定</p>
    </div>

    <div class="settings-content">
      <!-- 一般設定 -->
      <div class="settings-section">
        <h2 class="section-title">一般設定</h2>
        <div class="settings-form">
          <div class="form-group">
            <label class="form-label">系統名稱</label>
            <input 
              v-model="settings.appName"
              type="text" 
              class="form-input"
              placeholder="請輸入系統名稱"
            />
          </div>
          
          <div class="form-group">
            <label class="form-label">API 基礎 URL</label>
            <input 
              v-model="settings.apiBaseUrl"
              type="url" 
              class="form-input"
              placeholder="https://api.example.com"
            />
          </div>
          
          <div class="form-group">
            <label class="form-label">認證模式</label>
            <select v-model="settings.authMode" class="form-select">
              <option value="local">本地認證</option>
              <option value="sso">SSO 單一登入</option>
            </select>
          </div>
          
          <div v-if="settings.authMode === 'sso'" class="form-group">
            <label class="form-label">SSO 登入 URL</label>
            <input 
              v-model="settings.ssoLoginUrl"
              type="url" 
              class="form-input"
              placeholder="https://sso.example.com/auth"
            />
          </div>
        </div>
      </div>

      <!-- 權限設定 -->
      <div class="settings-section">
        <h2 class="section-title">權限管理</h2>
        <div class="permission-info">
          <h3>系統角色說明</h3>
          <div class="role-list">
            <div class="role-item">
              <strong>admin</strong>：系統管理員，擁有所有功能權限
            </div>
            <div class="role-item">
              <strong>editor</strong>：編輯者，可以編輯內容但無法進行系統設定
            </div>
            <div class="role-item">
              <strong>viewer</strong>：觀看者，僅能查看內容
            </div>
          </div>
        </div>
      </div>

      <!-- 系統資訊 -->
      <div class="settings-section">
        <h2 class="section-title">系統資訊</h2>
        <div class="system-info">
          <div class="info-group">
            <div class="info-item">
              <span class="info-label">版本：</span>
              <span class="info-value">v1.0.0</span>
            </div>
            <div class="info-item">
              <span class="info-label">框架：</span>
              <span class="info-value">Vue 3 + Vite + TypeScript</span>
            </div>
            <div class="info-item">
              <span class="info-label">狀態管理：</span>
              <span class="info-value">Pinia</span>
            </div>
            <div class="info-item">
              <span class="info-label">路由：</span>
              <span class="info-value">Vue Router</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 操作按鈕 -->
      <div class="settings-actions">
        <button @click="saveSettings" class="btn btn-primary" :disabled="saving">
          {{ saving ? '儲存中...' : '儲存設定' }}
        </button>
        <button @click="resetSettings" class="btn btn-secondary">
          重設為預設值
        </button>
      </div>

      <!-- 成功訊息 -->
      <div v-if="showSuccess" class="success-message">
        設定已儲存成功！
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue';

// 設定數據
const settings = reactive({
  appName: '',
  apiBaseUrl: '',
  authMode: 'local',
  ssoLoginUrl: '',
});

const saving = ref(false);
const showSuccess = ref(false);

// 載入當前設定
const loadSettings = () => {
  settings.appName = import.meta.env.VITE_APP_NAME || '';
  settings.apiBaseUrl = import.meta.env.VITE_API_BASE_URL || '';
  settings.authMode = import.meta.env.VITE_AUTH_MODE || 'local';
  settings.ssoLoginUrl = import.meta.env.VITE_SSO_LOGIN_URL || '';
};

// 儲存設定
const saveSettings = async () => {
  saving.value = true;
  
  try {
    // 模擬 API 請求
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // 在實際應用中，這裡會發送請求到後端保存設定
    console.log('Settings saved:', settings);
    
    showSuccess.value = true;
    setTimeout(() => {
      showSuccess.value = false;
    }, 3000);
  } catch (error) {
    console.error('Failed to save settings:', error);
    alert('儲存設定失敗，請稍後再試');
  } finally {
    saving.value = false;
  }
};

// 重設設定
const resetSettings = () => {
  if (confirm('確定要重設為預設值嗎？')) {
    loadSettings();
  }
};

onMounted(() => {
  loadSettings();
});
</script>

<style scoped>
.settings {
  max-width: 800px;
  margin: 0 auto;
}

.settings-header {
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

.settings-content {
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.settings-section {
  background: white;
  border-radius: 8px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border: 1px solid #e9ecef;
}

.section-title {
  font-size: 20px;
  font-weight: 600;
  color: #333;
  margin: 0 0 20px;
  padding-bottom: 8px;
  border-bottom: 2px solid #007bff;
}

.settings-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.form-label {
  font-weight: 500;
  color: #333;
  font-size: 14px;
}

.form-input,
.form-select {
  padding: 12px 16px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  transition: border-color 0.2s;
}

.form-input:focus,
.form-select:focus {
  outline: none;
  border-color: #007bff;
}

.permission-info h3 {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin: 0 0 16px;
}

.role-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.role-item {
  padding: 12px;
  background: #f8f9fa;
  border-radius: 4px;
  font-size: 14px;
  color: #666;
  border-left: 4px solid #007bff;
}

.role-item strong {
  color: #007bff;
}

.system-info {
  background: #f8f9fa;
  border-radius: 6px;
  padding: 16px;
}

.info-group {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.info-item {
  display: flex;
  align-items: center;
}

.info-label {
  font-weight: 500;
  color: #666;
  min-width: 100px;
}

.info-value {
  color: #333;
  font-weight: 500;
}

.settings-actions {
  display: flex;
  gap: 16px;
  justify-content: flex-start;
}

.btn {
  padding: 12px 24px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
  border: none;
}

.btn-primary {
  background: #007bff;
  color: white;
}

.btn-primary:hover:not(:disabled) {
  background: #0056b3;
}

.btn-primary:disabled {
  background: #ccc;
  cursor: not-allowed;
}

.btn-secondary {
  background: #f8f9fa;
  color: #666;
  border: 1px solid #ddd;
}

.btn-secondary:hover {
  background: #e9ecef;
  color: #333;
}

.success-message {
  padding: 12px 16px;
  background: #d4edda;
  color: #155724;
  border: 1px solid #c3e6cb;
  border-radius: 4px;
  font-size: 14px;
}

@media (max-width: 768px) {
  .settings-actions {
    flex-direction: column;
  }
  
  .btn {
    width: 100%;
  }
}
</style>
