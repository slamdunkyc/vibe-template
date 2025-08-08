import { describe, it, expect } from 'vitest';
import { useAuthStore } from '@/stores/auth';
import { createPinia, setActivePinia } from 'pinia';

describe('Auth Store', () => {
  beforeEach(() => {
    setActivePinia(createPinia());
  });

  it('should initialize with unauthenticated state', () => {
    const authStore = useAuthStore();
    
    expect(authStore.isAuthenticated).toBe(false);
    expect(authStore.token).toBeNull();
    expect(authStore.employee).toBeNull();
    expect(authStore.userRoles).toEqual([]);
  });

  it('should login with valid credentials', async () => {
    const authStore = useAuthStore();
    
    const success = await authStore.login({
      username: 'admin',
      password: 'admin123'
    });
    
    expect(success).toBe(true);
    expect(authStore.isAuthenticated).toBe(true);
    expect(authStore.employee?.empName).toBe('系統管理員');
    expect(authStore.userRoles).toContain('admin');
  });

  it('should fail login with invalid credentials', async () => {
    const authStore = useAuthStore();
    
    const success = await authStore.login({
      username: 'invalid',
      password: 'invalid'
    });
    
    expect(success).toBe(false);
    expect(authStore.isAuthenticated).toBe(false);
  });

  it('should check permissions correctly', () => {
    const authStore = useAuthStore();
    
    // 模擬登入狀態
    authStore.employee = {
      empNo: 'A001',
      empName: '系統管理員',
      deptNo: 'IT',
      jobTitle: '系統管理員',
      roles: ['admin', 'editor', 'viewer']
    };
    authStore.isAuthenticated = true;
    
    expect(authStore.checkPermission(['admin'])).toBe(true);
    expect(authStore.checkPermission(['editor'])).toBe(true);
    expect(authStore.checkPermission(['superuser'])).toBe(false);
  });

  it('should logout correctly', () => {
    const authStore = useAuthStore();
    
    // 先設定為已登入狀態
    authStore.token = 'test-token';
    authStore.isAuthenticated = true;
    authStore.employee = {
      empNo: 'A001',
      empName: '系統管理員',
      deptNo: 'IT',
      jobTitle: '系統管理員',
      roles: ['admin']
    };
    
    authStore.logout();
    
    expect(authStore.isAuthenticated).toBe(false);
    expect(authStore.token).toBeNull();
    expect(authStore.employee).toBeNull();
  });
});
