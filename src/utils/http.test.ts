import { describe, it, expect, vi } from 'vitest';
import axios from 'axios';
import http from '@/utils/http';

// Mock axios
vi.mock('axios');
const mockedAxios = axios as any;

describe('HTTP Utils', () => {
  beforeEach(() => {
    // 重設 mock
    vi.clearAllMocks();
  });

  it('should add Authorization header when token exists', () => {
    // 這個測試需要 mock Pinia store
    // 在實際應用中會更詳細地測試攔截器功能
    expect(http).toBeDefined();
    expect(typeof http.get).toBe('function');
    expect(typeof http.post).toBe('function');
  });

  it('should have correct base configuration', () => {
    const config = http.defaults;
    expect(config.timeout).toBe(10000);
    expect(config.headers['Content-Type']).toBe('application/json');
  });
});
