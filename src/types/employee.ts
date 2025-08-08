export interface EmployeeInfo {
  empNo: string;
  empName: string;
  deptNo: string;
  jobTitle: string;
  roles: string[];
}

export interface ApiError {
  code: string;
  message: string;
  traceId?: string;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  token: string | null;
  employee: EmployeeInfo | null;
}
