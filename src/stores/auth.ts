import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { EmployeeInfo, LoginCredentials, AuthState } from '@/types/employee';
import http from '@/utils/http';

export const useAuthStore = defineStore('auth', () => {
  // 狀態
  const token = ref<string | null>(null);
  const employee = ref<EmployeeInfo | null>(null);
  const isAuthenticated = ref<boolean>(false);

  // Getters
  const userRoles = computed(() => employee.value?.roles || []);
  const userName = computed(() => employee.value?.empName || '');
  const hasRole = computed(() => (role: string) => userRoles.value.includes(role));
  const hasAnyRole = computed(() => (roles: string[]) => 
    roles.some(role => userRoles.value.includes(role))
  );

  // Actions
  const initAuth = () => {
    // 從 localStorage 恢復認證狀態
    const savedToken = localStorage.getItem('auth_token');
    const savedEmployee = localStorage.getItem('auth_employee');
    
    if (savedToken && savedEmployee) {
      token.value = savedToken;
      employee.value = JSON.parse(savedEmployee);
      isAuthenticated.value = true;
    }
  };

  const login = async (credentials: LoginCredentials): Promise<boolean> => {
    try {
      // 硬編碼的測試帳號
      const testUsers = [
        { username: 'admin', password: 'admin123', employee: { empNo: 'A001', empName: '系統管理員', deptNo: 'IT', jobTitle: '系統管理員', roles: ['admin', 'editor', 'viewer'] } },
        { username: 'editor', password: 'editor123', employee: { empNo: 'E001', empName: '編輯者', deptNo: 'EDIT', jobTitle: '編輯', roles: ['editor', 'viewer'] } },
        { username: 'viewer', password: 'viewer123', employee: { empNo: 'V001', empName: '觀看者', deptNo: 'VIEW', jobTitle: '一般使用者', roles: ['viewer'] } }
      ];

      const user = testUsers.find(u => 
        u.username === credentials.username && u.password === credentials.password
      );

      if (user) {
        // 模擬 JWT token
        const mockToken = `mock-jwt-token-${user.username}-${Date.now()}`;
        
        token.value = mockToken;
        employee.value = user.employee;
        isAuthenticated.value = true;
        
        // 持久化
        localStorage.setItem('auth_token', mockToken);
        localStorage.setItem('auth_employee', JSON.stringify(user.employee));
        
        return true;
      }
      
      throw new Error('帳號或密碼錯誤');
    } catch (error) {
      console.error('Login failed:', error);
      return false;
    }
  };

  const loginWithSSO = async (sessionId: string): Promise<boolean> => {
    try {
      // 使用 sessionId 向後端換取 JWT 和使用者資訊
      const response = await http.get(`/auth/me?sessionid=${sessionId}`);
      const employeeData: EmployeeInfo = response.data;
      
      // 假設後端也會回傳 JWT token
      const jwtToken = response.headers.authorization?.replace('Bearer ', '') || 
                      `sso-jwt-token-${employeeData.empNo}-${Date.now()}`;
      
      token.value = jwtToken;
      employee.value = employeeData;
      isAuthenticated.value = true;
      
      // 持久化
      localStorage.setItem('auth_token', jwtToken);
      localStorage.setItem('auth_employee', JSON.stringify(employeeData));
      
      return true;
    } catch (error) {
      console.error('SSO login failed:', error);
      return false;
    }
  };

  const logout = () => {
    token.value = null;
    employee.value = null;
    isAuthenticated.value = false;
    
    // 清除持久化資料
    localStorage.removeItem('auth_token');
    localStorage.removeItem('auth_employee');
  };

  const checkPermission = (requiredRoles: string[]): boolean => {
    if (!isAuthenticated.value || !employee.value) {
      return false;
    }
    
    // 如果沒有指定角色要求，則只需要登入即可
    if (!requiredRoles || requiredRoles.length === 0) {
      return true;
    }
    
    return hasAnyRole.value(requiredRoles);
  };

  return {
    // State
    token,
    employee,
    isAuthenticated,
    // Getters
    userRoles,
    userName,
    hasRole,
    hasAnyRole,
    // Actions
    initAuth,
    login,
    loginWithSSO,
    logout,
    checkPermission,
  };
});
